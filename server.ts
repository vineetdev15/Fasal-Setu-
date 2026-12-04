import "dotenv/config";
import express from "express";
import type { Request, Response } from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";
import type { GenerateContentResponse } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === "production";

const SUPPORTED_LANGUAGES = new Set([
  "en",
  "hi",
  "mr",
  "te",
  "bho",
  "ur",
]);

const LANGUAGE_LABELS: Record<string, string> = {
  en: "English",
  hi: "Hindi (Devanagari script)",
  mr: "Marathi (Devanagari script)",
  te: "Telugu (Telugu script)",
  bho: "Bhojpuri (Devanagari script, natural Bhojpuri phrasing)",
  ur: "Urdu (Urdu Nastaliq/Arabic script)",
};

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

// Strict allowlist of Indian agricultural hubs for weather lookup (no arbitrary URLs)
const AGRI_HUBS: Record<string, { name: string; state: string; lat: number; lon: number }> = {
  lucknow: { name: "Lucknow", state: "Uttar Pradesh", lat: 26.8467, lon: 80.9462 },
  ludhiana: { name: "Ludhiana", state: "Punjab", lat: 30.901, lon: 75.8573 },
  nashik: { name: "Nashik", state: "Maharashtra", lat: 19.9975, lon: 73.7898 },
  guntur: { name: "Guntur", state: "Andhra Pradesh", lat: 16.3067, lon: 80.4365 },
  patna: { name: "Patna", state: "Bihar", lat: 25.5941, lon: 85.1376 },
  varanasi: { name: "Varanasi", state: "Uttar Pradesh", lat: 25.3176, lon: 82.9739 },
  indore: { name: "Indore", state: "Madhya Pradesh", lat: 22.7196, lon: 75.8577 },
};

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function mapGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const lower = raw.toLowerCase();
  if (lower.includes("api_key_invalid") || lower.includes("permission_denied") || lower.includes("403")) {
    return {
      status: 403,
      message: "Gemini API key is missing or invalid. Please configure GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  if (lower.includes("resource_exhausted") || lower.includes("429") || lower.includes("quota")) {
    return {
      status: 429,
      message: "AI request quota temporarily reached. Please wait a moment and try again.",
    };
  }
  return {
    status: 500,
    message: "Unable to complete the AI request right now. Please try again.",
  };
}

async function startServer() {
  const app = express();
  app.disable("x-powered-by");

  // Parse JSON safely with room for validated 5MB base64 leaf uploads
  app.use(express.json({ limit: "8mb" }));

  // Health endpoint
  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ status: "ok", geminiConfigured: Boolean(createGeminiClient()) });
  });

  // Multilingual AI Crop Assistant powered by Gemini
  app.post("/api/chat", async (req: Request, res: Response) => {
    try {
      const { message, language = "en", history = [], selectedCrops = [] } = req.body ?? {};

      if (typeof message !== "string" || message.trim().length === 0) {
        return res.status(400).json({ error: "Please enter a farming question." });
      }
      if (message.trim().length > 2000) {
        return res.status(400).json({ error: "Question is too long (max 2000 characters)." });
      }

      const langCode = typeof language === "string" && SUPPORTED_LANGUAGES.has(language) ? language : "en";
      const targetLanguage = LANGUAGE_LABELS[langCode] || "English";

      const ai = createGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error: "Gemini AI service is not configured yet. Please add GEMINI_API_KEY in Settings > Secrets.",
        });
      }

      const safeHistory = Array.isArray(history)
        ? history
            .slice(-6)
            .filter(
              (item): item is { role: "user" | "assistant"; text: string } =>
                Boolean(item) &&
                (item.role === "user" || item.role === "assistant") &&
                typeof item.text === "string" &&
                item.text.trim().length > 0
            )
        : [];

      const safeCrops = Array.isArray(selectedCrops)
        ? selectedCrops.filter((c): c is string => typeof c === "string").slice(0, 8)
        : [];

      const conversationContext =
        safeHistory.length > 0
          ? safeHistory
              .map((h) => `${h.role === "user" ? "Farmer" : "Fasal Setu Advisor"}: ${h.text.slice(0, 600)}`)
              .join("\n")
          : "";

      const systemInstruction = [
        "You are Fasal Setu AI Crop Assistant, a practical, empathetic agronomy advisor for Indian farmers.",
        `Respond strictly in ${targetLanguage}. Even if the user writes in another script, reply in ${targetLanguage} in simple, clear everyday farmer-friendly language.`,
        "Follow this clear 5-part structure with clean headings:",
        "1. Possible Problem",
        "2. Possible Causes",
        "3. Practical Solutions (step-by-step field actions, irrigation, fertilizer, or organic/safe pest management)",
        "4. Preventive Measures",
        "5. Expert Advice Note (when to contact an agricultural officer or Krishi Vigyan Kendra)",
        "CRITICAL RULES:",
        "- Never state uncertain field diagnoses as confirmed facts. Use careful phrasing like 'could indicate', 'common causes include', or 'check whether'.",
        "- Keep dosages general and advise checking product labels or local KVK guidance before chemical spraying.",
        "- Keep total length concise and scannable (around 160-260 words).",
        safeCrops.length > 0 ? `Farmer's active crops on profile: ${safeCrops.join(", ")}.` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const prompt = conversationContext
        ? `Previous context:\n${conversationContext}\n\nCurrent farmer question: ${message.trim()}`
        : message.trim();

      const response: GenerateContentResponse = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction,
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        return res.status(502).json({ error: "No response received from Gemini AI. Please try again." });
      }

      return res.json({ reply, language: langCode });
    } catch (err) {
      const mapped = mapGeminiError(err);
      return res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // Multimodal Crop Disease Detection powered by Gemini
  app.post("/api/disease-detect", async (req: Request, res: Response) => {
    try {
      const { imageBase64, mimeType, crop = "Tomato", language = "en", notes = "" } = req.body ?? {};

      if (typeof mimeType !== "string" || !ALLOWED_IMAGE_MIME_TYPES.has(mimeType)) {
        return res.status(400).json({
          error: "Unsupported image format. Please upload a JPG, PNG, or WebP photograph.",
        });
      }

      if (typeof imageBase64 !== "string" || imageBase64.trim().length < 32) {
        return res.status(400).json({ error: "Please upload a valid crop or leaf image." });
      }

      const cleanedBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "").trim();
      const byteLength = Buffer.byteLength(cleanedBase64, "base64");
      if (byteLength === 0 || byteLength > MAX_IMAGE_BYTES) {
        return res.status(400).json({ error: "Image file must be under 5 MB." });
      }

      const langCode = typeof language === "string" && SUPPORTED_LANGUAGES.has(language) ? language : "en";
      const targetLanguage = LANGUAGE_LABELS[langCode] || "English";
      const safeCrop = typeof crop === "string" ? crop.slice(0, 50).trim() || "Crop" : "Crop";
      const safeNotes = typeof notes === "string" ? notes.slice(0, 300).trim() : "";

      const ai = createGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error: "Gemini AI service is not configured yet. Please add GEMINI_API_KEY in Settings > Secrets.",
        });
      }

      const promptText = [
        `Analyze this photograph for ${safeCrop} leaf or crop health.`,
        safeNotes ? `Farmer observation: ${safeNotes}` : "",
        `Write ALL fields in ${targetLanguage} using simple, practical language for an Indian farmer.`,
        "Guidelines:",
        "- Describe only visible symptoms actually observable in the photograph.",
        "- If the photo is blurry, dark, or not clearly a plant leaf, state that clearly in imageQualityNote and avoid guessing specific diseases.",
        "- Present possible conditions cautiously (preliminary visual possibilities, not confirmed lab diagnoses).",
        "- Only include an indicative visual confidence note when leaf symptoms are clear and well-lit; otherwise state why visual confidence is limited.",
      ]
        .filter(Boolean)
        .join("\n");

      const response: GenerateContentResponse = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: {
          parts: [
            {
              inlineData: {
                mimeType,
                data: cleanedBase64,
              },
            },
            { text: promptText },
          ],
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              imageQualityNote: {
                type: Type.STRING,
                description: "Short note on image clarity and whether leaf symptoms are clearly visible.",
              },
              visibleSymptoms: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of visible symptoms observed on the leaf or plant.",
              },
              possibleConditions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    likelihoodNote: {
                      type: Type.STRING,
                      description: "Cautious visual match note (e.g. Moderate visual match, or Low if unclear).",
                    },
                  },
                },
              },
              possibleCauses: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              treatmentSuggestions: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              preventiveMeasures: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              expertVerificationAdvice: {
                type: Type.STRING,
              },
            },
          },
        },
      });

      const rawJson = (response.text ?? "{}").trim();
      let parsed: Record<string, unknown>;
      try {
        parsed = JSON.parse(rawJson);
      } catch {
        return res.status(502).json({ error: "Could not parse AI diagnostic output. Please try again." });
      }

      return res.json({ result: parsed, crop: safeCrop, language: langCode });
    } catch (err) {
      const mapped = mapGeminiError(err);
      return res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // Optional live regional weather via Open-Meteo (with explicit sample fallback if offline)
  app.get("/api/weather", async (req: Request, res: Response) => {
    const hubKey = typeof req.query.hub === "string" && req.query.hub in AGRI_HUBS ? req.query.hub : "lucknow";
    const hub = AGRI_HUBS[hubKey];

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${hub.lat}&longitude=${hub.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FKolkata&forecast_days=3`;
      const weatherRes = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!weatherRes.ok) {
        throw new Error(`Weather API status ${weatherRes.status}`);
      }
      const data = (await weatherRes.json()) as {
        current?: {
          temperature_2m?: number;
          relative_humidity_2m?: number;
          wind_speed_10m?: number;
          precipitation?: number;
        };
        daily?: {
          temperature_2m_max?: number[];
          temperature_2m_min?: number[];
          precipitation_probability_max?: number[];
        };
      };

      return res.json({
        source: "live",
        hub: hub.name,
        state: hub.state,
        temperatureC: Math.round(data.current?.temperature_2m ?? 26),
        humidityPercent: Math.round(data.current?.relative_humidity_2m ?? 58),
        windKmh: Math.round(data.current?.wind_speed_10m ?? 9),
        rainChancePercent: Math.round(data.daily?.precipitation_probability_max?.[0] ?? 15),
        maxTempC: Math.round(data.daily?.temperature_2m_max?.[0] ?? 30),
        minTempC: Math.round(data.daily?.temperature_2m_min?.[0] ?? 17),
        updatedAt: new Date().toISOString(),
      });
    } catch {
      return res.json({
        source: "sample",
        hub: hub.name,
        state: hub.state,
        temperatureC: 27,
        humidityPercent: 56,
        windKmh: 10,
        rainChancePercent: 15,
        maxTempC: 31,
        minTempC: 18,
        updatedAt: new Date().toISOString(),
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get("*", (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Fasal Setu server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
