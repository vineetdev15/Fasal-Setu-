import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import {
  AlertTriangle,
  BookmarkPlus,
  Camera,
  CheckCircle2,
  Loader2,
  Upload,
  Volume2,
  VolumeX,
} from "lucide-react";
import { GENERATED_IMAGES, SUPPORTED_CROPS } from "../data/farmData";
import { LANGUAGE_OPTIONS } from "../i18n/translations";
import type { UIStrings } from "../i18n/translations";
import type { DiseaseAnalysisResult, LanguageCode, SavedRecommendation } from "../types";

interface DiseaseDetectionSectionProps {
  t: UIStrings;
  language: LanguageCode;
  onSaveRecommendation: (rec: SavedRecommendation) => void;
  onNotify: (msg: string) => void;
}

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export function DiseaseDetectionSection({
  t,
  language,
  onSaveRecommendation,
  onNotify,
}: DiseaseDetectionSectionProps) {
  const [selectedCrop, setSelectedCrop] = useState("Tomato");
  const [notes, setNotes] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>("image/jpeg");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<DiseaseAnalysisResult | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    setAnalysis(null);

    if (!ALLOWED_TYPES.has(file.type)) {
      setErrorMsg("Please upload a JPG, PNG, or WebP image file.");
      return;
    }
    if (file.size > MAX_SIZE_BYTES) {
      setErrorMsg("Image file size must be 5 MB or smaller.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const resultStr = String(reader.result || "");
      setPreviewUrl(resultStr);
      setImageBase64(resultStr);
      setMimeType(file.type);
    };
    reader.readAsDataURL(file);
  };

  const handleLoadSample = async () => {
    try {
      setErrorMsg(null);
      setAnalysis(null);
      setSelectedCrop("Tomato");
      const response = await fetch(GENERATED_IMAGES.sampleLeaf);
      const blob = await response.blob();
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = String(reader.result || "");
        setPreviewUrl(dataUrl);
        setImageBase64(dataUrl);
        setMimeType(blob.type || "image/jpeg");
      };
      reader.readAsDataURL(blob);
    } catch {
      setErrorMsg("Could not load sample leaf image.");
    }
  };

  const handleAnalyze = async () => {
    if (!imageBase64 || loading) return;
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/disease-detect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64,
          mimeType,
          crop: selectedCrop,
          language,
          notes,
        }),
      });

      const isJson = res.headers.get("content-type")?.includes("application/json");
      if (!isJson) {
        throw new Error(
          "AI Disease Detection backend API is unavailable on static hosting. Run the Fasal Setu Node server with GEMINI_API_KEY configured."
        );
      }

      const data = (await res.json()) as { result?: DiseaseAnalysisResult; error?: string };
      if (!res.ok || !data.result) {
        throw new Error(data.error || "Unable to inspect the image right now.");
      }
      setAnalysis(data.result);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Image analysis failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleReadAloud = () => {
    if (!analysis || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const textParts = [
      analysis.imageQualityNote,
      ...(analysis.visibleSymptoms || []),
      ...(analysis.possibleConditions || []).map((c) => `${c.name}: ${c.likelihoodNote}`),
      ...(analysis.treatmentSuggestions || []),
      analysis.expertVerificationAdvice,
    ]
      .filter(Boolean)
      .join(". ");

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(textParts);
    utterance.lang =
      LANGUAGE_OPTIONS.find((l) => l.code === language)?.speechLocale ?? "en-IN";
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleSaveReport = () => {
    if (!analysis) return;
    const topCondition = analysis.possibleConditions?.[0]?.name || `${selectedCrop} Leaf Check`;
    const summaryText = [
      ...(analysis.visibleSymptoms || []),
      ...(analysis.treatmentSuggestions || []),
    ]
      .slice(0, 4)
      .join(" · ");

    onSaveRecommendation({
      id: `dis-${Date.now()}`,
      source: "disease",
      crop: selectedCrop,
      title: `${selectedCrop}: ${topCondition}`,
      summary: summaryText || analysis.imageQualityNote || "Preliminary leaf screening saved.",
      createdAt: new Date().toISOString(),
    });
    onNotify(t.assistant.savedToast);
  };

  return (
    <section id="disease" className="py-10 sm:py-14 border-t border-[#1F4D2B]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#132A19] tracking-tight">
            {t.disease.title}
          </h2>
          <p className="text-sm sm:text-base text-[#132A19]/75 mt-1">
            {t.disease.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Crop selection & Image uploader */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#1F4D2B]/12 p-5 sm:p-6 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-[#1F4D2B] mb-2">
                {t.disease.selectCrop}
              </label>
              <div className="flex flex-wrap gap-2">
                {SUPPORTED_CROPS.map((crop) => {
                  const active = selectedCrop === crop.id;
                  return (
                    <button
                      key={crop.id}
                      type="button"
                      onClick={() => setSelectedCrop(crop.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? "bg-[#1F4D2B] text-white"
                          : "bg-[#EAF3E4] text-[#1F4D2B] hover:bg-[#dcebd3]"
                      }`}
                    >
                      {crop.labels[language]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="sr-only"
                aria-label={t.disease.uploadTitle}
              />

              {previewUrl ? (
                <div className="space-y-3">
                  <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#1F4D2B]/15 bg-[#EAF3E4]">
                    <img
                      src={previewUrl}
                      alt={`${selectedCrop} uploaded leaf preview`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3 py-2 rounded-lg border border-[#1F4D2B]/20 text-xs font-semibold text-[#1F4D2B] hover:bg-[#EAF3E4] cursor-pointer"
                    >
                      {t.disease.uploadTitle}
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadSample}
                      className="px-3 py-2 rounded-lg bg-[#EAF3E4] text-xs font-semibold text-[#1F4D2B] hover:bg-[#dcebd3] cursor-pointer"
                    >
                      {t.disease.loadSample}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="border-2 border-dashed border-[#1F4D2B]/25 rounded-xl p-6 text-center bg-[#FAFDF8]">
                  <Camera className="w-8 h-8 text-[#5C9A3C] mx-auto mb-2" />
                  <p className="text-sm font-semibold text-[#1F4D2B]">
                    {t.disease.uploadTitle}
                  </p>
                  <p className="text-xs text-[#132A19]/65 mt-1 mb-4">
                    {t.disease.uploadHint}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1F4D2B] text-white text-xs font-semibold hover:bg-[#173a20] cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5 text-[#F0B429]" />
                      <span>{t.disease.uploadTitle}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadSample}
                      className="px-3.5 py-2 rounded-lg bg-[#F0B429]/25 text-[#132A19] text-xs font-semibold hover:bg-[#F0B429]/40 cursor-pointer"
                    >
                      {t.disease.loadSample}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div>
              <label htmlFor="leaf-notes" className="block text-xs font-semibold text-[#1F4D2B] mb-1.5">
                {t.disease.notesLabel}
              </label>
              <input
                id="leaf-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t.disease.notesPlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#1F4D2B]/20 bg-[#FAFDF8] text-sm text-[#132A19] focus:outline-none focus:border-[#1F4D2B]"
              />
            </div>

            <button
              type="button"
              disabled={!imageBase64 || loading}
              onClick={handleAnalyze}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1F4D2B] text-white text-sm font-semibold hover:bg-[#173a20] disabled:opacity-50 transition-colors cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#F0B429]" />
                  <span>{t.disease.analyzing}</span>
                </>
              ) : (
                <span>{t.disease.analyzeBtn}</span>
              )}
            </button>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-900"
              >
                {errorMsg}
              </div>
            )}
          </div>

          {/* Right: Structured Diagnostic Screening Output */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#1F4D2B]/12 p-5 sm:p-6 space-y-5">
            {/* Mandatory Preliminary Screening Disclaimer */}
            <div className="flex items-start gap-3 rounded-xl bg-[#F0B429]/15 border border-[#F0B429]/40 p-4">
              <AlertTriangle className="w-5 h-5 text-[#9A6700] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-[#132A19] leading-relaxed">
                {t.disease.disclaimer}
              </p>
            </div>

            {!analysis && !loading && (
              <div className="py-12 text-center text-sm text-[#132A19]/65">
                {t.disease.subtitle}
              </div>
            )}

            {loading && (
              <div className="py-12 flex flex-col items-center justify-center gap-3 text-sm text-[#1F4D2B]">
                <Loader2 className="w-7 h-7 animate-spin text-[#5C9A3C]" />
                <span>{t.disease.analyzing}</span>
              </div>
            )}

            {analysis && (
              <div className="space-y-5">
                {analysis.imageQualityNote && (
                  <p className="text-sm text-[#1F4D2B] bg-[#EAF3E4]/70 rounded-xl px-4 py-3">
                    {analysis.imageQualityNote}
                  </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-[#1F4D2B]/12 p-4">
                    <h3 className="font-display font-semibold text-sm text-[#1F4D2B] mb-2">
                      {t.disease.symptomsTitle}
                    </h3>
                    <ul className="space-y-1.5 text-sm text-[#132A19]/85 list-disc pl-4">
                      {(analysis.visibleSymptoms || []).map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-[#1F4D2B]/12 p-4">
                    <h3 className="font-display font-semibold text-sm text-[#1F4D2B] mb-2">
                      {t.disease.conditionsTitle}
                    </h3>
                    <div className="space-y-2">
                      {(analysis.possibleConditions || []).map((cond, idx) => (
                        <div key={idx} className="text-sm">
                          <div className="font-semibold text-[#132A19]">{cond.name}</div>
                          <div className="text-xs text-[#132A19]/70">{cond.likelihoodNote}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-[#1F4D2B]/12 p-4">
                    <h3 className="font-display font-semibold text-sm text-[#1F4D2B] mb-2">
                      {t.disease.causesTitle}
                    </h3>
                    <ul className="space-y-1.5 text-sm text-[#132A19]/85 list-disc pl-4">
                      {(analysis.possibleCauses || []).map((c, idx) => (
                        <li key={idx}>{c}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-[#1F4D2B]/12 p-4">
                    <h3 className="font-display font-semibold text-sm text-[#1F4D2B] mb-2">
                      {t.disease.treatmentTitle}
                    </h3>
                    <ul className="space-y-1.5 text-sm text-[#132A19]/85 list-disc pl-4">
                      {(analysis.treatmentSuggestions || []).map((tr, idx) => (
                        <li key={idx}>{tr}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-xl border border-[#1F4D2B]/12 p-4">
                  <h3 className="font-display font-semibold text-sm text-[#1F4D2B] mb-2">
                    {t.disease.preventionTitle}
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[#132A19]/85 list-disc pl-4">
                    {(analysis.preventiveMeasures || []).map((pm, idx) => (
                      <li key={idx}>{pm}</li>
                    ))}
                  </ul>
                </div>

                {analysis.expertVerificationAdvice && (
                  <div className="flex items-start gap-2.5 rounded-xl bg-[#EAF3E4] p-4 text-sm text-[#1F4D2B]">
                    <CheckCircle2 className="w-4 h-4 text-[#5C9A3C] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold">{t.disease.expertTitle}: </span>
                      <span>{analysis.expertVerificationAdvice}</span>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleSaveReport}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1F4D2B] text-white text-xs font-semibold hover:bg-[#173a20] cursor-pointer"
                  >
                    <BookmarkPlus className="w-3.5 h-3.5 text-[#F0B429]" />
                    <span>{t.disease.saveReport}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReadAloud}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#1F4D2B]/20 text-[#1F4D2B] text-xs font-semibold hover:bg-[#EAF3E4] cursor-pointer"
                  >
                    {isSpeaking ? (
                      <>
                        <VolumeX className="w-3.5 h-3.5" />
                        <span>{t.assistant.stopAudio}</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{t.disease.listenReport}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
