import { useEffect, useRef, useState } from "react";
import {
  BookmarkPlus,
  Bot,
  Loader2,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Volume2,
  VolumeX,
  AlertCircle,
} from "lucide-react";
import { LANGUAGE_OPTIONS } from "../i18n/translations";
import type { UIStrings } from "../i18n/translations";
import type { ChatMessage, LanguageCode, SavedRecommendation } from "../types";

interface AiAssistantSectionProps {
  t: UIStrings;
  language: LanguageCode;
  selectedCrops: string[];
  messages: ChatMessage[];
  onMessagesChange: (messages: ChatMessage[]) => void;
  onSaveRecommendation: (rec: SavedRecommendation) => void;
  onNotify: (msg: string) => void;
  externalPrompt?: string | null;
  onConsumeExternalPrompt?: () => void;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
}

export function AiAssistantSection({
  t,
  language,
  selectedCrops,
  messages,
  onMessagesChange,
  onSaveRecommendation,
  onNotify,
  externalPrompt,
  onConsumeExternalPrompt,
}: AiAssistantSectionProps) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, loading]);

  useEffect(() => {
    if (externalPrompt && externalPrompt.trim().length > 0) {
      setInput(externalPrompt);
      onConsumeExternalPrompt?.();
    }
  }, [externalPrompt, onConsumeExternalPrompt]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const currentSpeechLocale =
    LANGUAGE_OPTIONS.find((l) => l.code === language)?.speechLocale ?? "en-IN";

  const sendMessage = async (questionText?: string) => {
    const text = (questionText ?? input).trim();
    if (!text || loading) return;

    setErrorMsg(null);
    if (!questionText) {
      setInput("");
    }

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text,
      timestamp: new Date().toISOString(),
      language,
    };

    const nextMessages = [...messages, userMsg];
    onMessagesChange(nextMessages);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          language,
          selectedCrops,
          history: nextMessages.slice(-6).map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      const isJson = res.headers.get("content-type")?.includes("application/json");
      if (!isJson) {
        throw new Error(
          "AI backend API is unavailable on static hosting. Run the Fasal Setu Node server with GEMINI_API_KEY configured."
        );
      }

      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        throw new Error(data.error || "Unable to get a response from Gemini AI.");
      }

      const botMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: data.reply,
        timestamp: new Date().toISOString(),
        language,
      };
      onMessagesChange([...nextMessages, botMsg]);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Network error while contacting AI.";
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  const toggleVoiceInput = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const RecognitionCtor = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!RecognitionCtor) {
      setErrorMsg("Voice input is not supported in this browser. Please type your question.");
      return;
    }

    setErrorMsg(null);
    const recognition = new RecognitionCtor();
    recognition.lang = currentSpeechLocale;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript?.trim();
      if (transcript) {
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };

    recognition.onerror = () => {
      setIsListening(false);
      setErrorMsg("Could not capture voice audio. Check microphone permissions or type your question.");
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  const toggleSpeak = (msg: ChatMessage) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      onNotify("Text-to-speech is not available in this browser.");
      return;
    }

    if (speakingId === msg.id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(msg.text.replace(/[*#]/g, ""));
    utterance.lang =
      LANGUAGE_OPTIONS.find((l) => l.code === msg.language)?.speechLocale ?? currentSpeechLocale;
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    setSpeakingId(msg.id);
    window.speechSynthesis.speak(utterance);
  };

  const handleSaveAnswer = (msg: ChatMessage) => {
    const firstLine = msg.text.split("\n").find((l) => l.trim().length > 0) || "AI Crop Guidance";
    onSaveRecommendation({
      id: `rec-${Date.now()}`,
      source: "assistant",
      title: firstLine.replace(/[*#]/g, "").slice(0, 80),
      summary: msg.text,
      createdAt: new Date().toISOString(),
    });
    onNotify(t.assistant.savedToast);
  };

  return (
    <section id="assistant" className="py-10 sm:py-14 border-t border-[#1F4D2B]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#132A19] tracking-tight">
              {t.assistant.title}
            </h2>
            <p className="text-sm sm:text-base text-[#132A19]/75 mt-1">
              {t.assistant.subtitle}
            </p>
          </div>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => {
                onMessagesChange([]);
                setErrorMsg(null);
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#1F4D2B]/20 bg-white text-xs font-semibold text-[#1F4D2B] hover:bg-[#EAF3E4] cursor-pointer self-start md:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.assistant.clearChat}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Quick Sample Questions Panel */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-[#1F4D2B]/12 p-5">
            <h3 className="font-display font-semibold text-base text-[#1F4D2B] mb-3">
              {t.assistant.quickTitle}
            </h3>
            <div className="flex flex-col gap-2">
              {t.assistant.examples.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={loading}
                  onClick={() => sendMessage(q)}
                  className="text-left px-3.5 py-2.5 rounded-xl bg-[#EAF3E4]/65 hover:bg-[#EAF3E4] text-sm text-[#132A19] border border-[#1F4D2B]/10 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
            <p className="mt-4 pt-4 border-t border-[#1F4D2B]/10 text-xs text-[#132A19]/70 leading-relaxed">
              {t.assistant.cautionNote}
            </p>
          </div>

          {/* Interactive Chat Panel */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#1F4D2B]/12 flex flex-col overflow-hidden">
            <div className="p-5 sm:p-6 min-h-[340px] max-h-[480px] overflow-y-auto space-y-4 bg-[#FAFDF8]">
              {/* Welcome Message */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#1F4D2B] text-[#F0B429] flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-white border border-[#1F4D2B]/12 rounded-xl px-4 py-3 text-sm text-[#132A19] leading-relaxed max-w-2xl">
                  {t.assistant.welcomeMessage}
                </div>
              </div>

              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-8 h-8 rounded-lg bg-[#1F4D2B] text-[#F0B429] flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`rounded-xl px-4 py-3 text-sm leading-relaxed max-w-2xl ${
                      msg.role === "user"
                        ? "bg-[#1F4D2B] text-white"
                        : "bg-white border border-[#1F4D2B]/12 text-[#132A19]"
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{msg.text}</div>

                    {msg.role === "assistant" && (
                      <div className="mt-3 pt-2.5 border-t border-[#1F4D2B]/10 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleSpeak(msg)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#EAF3E4] text-[#1F4D2B] text-xs font-medium hover:bg-[#dcebd3] cursor-pointer"
                        >
                          {speakingId === msg.id ? (
                            <>
                              <VolumeX className="w-3.5 h-3.5" />
                              <span>{t.assistant.stopAudio}</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>{t.assistant.listenAnswer}</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSaveAnswer(msg)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#1F4D2B]/20 text-[#1F4D2B] text-xs font-medium hover:bg-[#EAF3E4] cursor-pointer"
                        >
                          <BookmarkPlus className="w-3.5 h-3.5" />
                          <span>{t.assistant.saveTip}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-3 text-sm text-[#1F4D2B]">
                  <div className="w-8 h-8 rounded-lg bg-[#1F4D2B] text-[#F0B429] flex items-center justify-center shrink-0">
                    <Loader2 className="w-4 h-4 animate-spin" />
                  </div>
                  <span>{t.assistant.thinking}</span>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
                >
                  <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-4 border-t border-[#1F4D2B]/12 bg-white flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.assistant.placeholder}
                aria-label={t.assistant.placeholder}
                className="flex-1 px-4 py-2.5 rounded-xl border border-[#1F4D2B]/20 bg-[#FAFDF8] text-sm text-[#132A19] placeholder:text-[#132A19]/45 focus:outline-none focus:border-[#1F4D2B]"
              />
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={toggleVoiceInput}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    isListening
                      ? "bg-[#F0B429] text-[#132A19] border-[#F0B429]"
                      : "bg-[#EAF3E4] text-[#1F4D2B] border-[#1F4D2B]/20 hover:bg-[#dcebd3]"
                  }`}
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  <span>{isListening ? t.assistant.listening : t.assistant.voiceAsk}</span>
                </button>

                <button
                  type="submit"
                  disabled={loading || input.trim().length === 0}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1F4D2B] text-white text-xs sm:text-sm font-semibold hover:bg-[#173a20] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Send className="w-4 h-4 text-[#F0B429]" />
                  <span>{t.assistant.send}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
