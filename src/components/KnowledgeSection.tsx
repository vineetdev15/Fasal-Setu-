import { useEffect, useState } from "react";
import { BookOpen, Bot, CloudSun, Droplets, IndianRupee, Wind, X } from "lucide-react";
import { KNOWLEDGE_ARTICLES, SAMPLE_MANDI_PRICES, WEATHER_HUBS } from "../data/farmData";
import type { UIStrings } from "../i18n/translations";
import type { KnowledgeArticle, LanguageCode, WeatherData } from "../types";

interface KnowledgeSectionProps {
  t: UIStrings;
  language: LanguageCode;
  onAskAiWithPrompt: (prompt: string) => void;
}

export function KnowledgeSection({ t, language, onAskAiWithPrompt }: KnowledgeSectionProps) {
  const [selectedHub, setSelectedHub] = useState("lucknow");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [mandiFilter, setMandiFilter] = useState("");
  const [activeArticle, setActiveArticle] = useState<KnowledgeArticle | null>(null);

  useEffect(() => {
    let cancelled = false;
    const hubInfo = WEATHER_HUBS.find((h) => h.key === selectedHub) ?? WEATHER_HUBS[0];
    const [hubCity, hubState] = hubInfo.label.split(",").map((s) => s.trim());

    fetch(`/api/weather?hub=${encodeURIComponent(selectedHub)}`)
      .then((res) => {
        const isJson = res.headers.get("content-type")?.includes("application/json");
        if (!res.ok || !isJson) {
          throw new Error("Weather backend unavailable");
        }
        return res.json() as Promise<WeatherData>;
      })
      .then((data: WeatherData) => {
        if (!cancelled) setWeather(data);
      })
      .catch(() => {
        if (!cancelled) {
          setWeather({
            source: "sample",
            hub: hubCity || "Lucknow",
            state: hubState || "UP",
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
    return () => {
      cancelled = true;
    };
  }, [selectedHub]);

  const filteredMandi = SAMPLE_MANDI_PRICES.filter((row) => {
    const q = mandiFilter.trim().toLowerCase();
    if (!q) return true;
    return row.crop.toLowerCase().includes(q) || row.market.toLowerCase().includes(q);
  });

  return (
    <section id="knowledge" className="py-10 sm:py-14 border-t border-[#1F4D2B]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#132A19] tracking-tight">
            {t.knowledge.title}
          </h2>
          <p className="text-sm sm:text-base text-[#132A19]/75 mt-1">
            {t.knowledge.subtitle}
          </p>
        </div>

        {/* Regional Weather + Mandi Prices Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Weather Card */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#1F4D2B]/12 p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display font-bold text-lg text-[#1F4D2B]">
                  {t.knowledge.weatherTitle}
                </h3>
                <p className="text-xs text-[#5C9A3C] font-medium mt-0.5">
                  {weather?.source === "live"
                    ? t.knowledge.liveWeatherLabel
                    : t.knowledge.sampleWeatherLabel}
                </p>
              </div>
              <select
                aria-label="Select agricultural region"
                value={selectedHub}
                onChange={(e) => setSelectedHub(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-[#1F4D2B]/20 bg-[#EAF3E4]/60 text-xs font-semibold text-[#1F4D2B]"
              >
                {WEATHER_HUBS.map((hub) => (
                  <option key={hub.key} value={hub.key}>
                    {hub.label}
                  </option>
                ))}
              </select>
            </div>

            {weather && (
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#EAF3E4]/65 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-[#1F4D2B]/75 mb-1">
                    <CloudSun className="w-4 h-4 text-[#F0B429]" />
                    <span>Temp</span>
                  </div>
                  <p className="font-display font-bold text-2xl text-[#1F4D2B] tabular-nums">
                    {weather.temperatureC}°C
                  </p>
                  <p className="text-[11px] text-[#132A19]/65 tabular-nums">
                    {weather.minTempC}° – {weather.maxTempC}°C
                  </p>
                </div>

                <div className="rounded-xl bg-[#EAF3E4]/65 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-[#1F4D2B]/75 mb-1">
                    <Droplets className="w-4 h-4 text-[#5C9A3C]" />
                    <span>Humidity / Rain</span>
                  </div>
                  <p className="font-display font-bold text-2xl text-[#1F4D2B] tabular-nums">
                    {weather.humidityPercent}%
                  </p>
                  <p className="text-[11px] text-[#132A19]/65 tabular-nums">
                    Rain chance: {weather.rainChancePercent}%
                  </p>
                </div>

                <div className="rounded-xl bg-[#FAFDF8] border border-[#1F4D2B]/10 p-3.5 col-span-2 flex items-center justify-between text-xs text-[#132A19]/80">
                  <span className="font-medium">
                    {weather.hub}, {weather.state}
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Wind className="w-3.5 h-3.5 text-[#5C9A3C]" />
                    {weather.windKmh} km/h
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Mandi Prices Table (Clearly Labeled Sample Data) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#1F4D2B]/12 p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="font-display font-bold text-lg text-[#1F4D2B] flex items-center gap-1.5">
                  <IndianRupee className="w-4 h-4 text-[#F0B429]" />
                  <span>{t.knowledge.mandiTitle}</span>
                </h3>
                <p className="text-xs text-[#132A19]/65 mt-0.5">
                  {t.knowledge.sampleMandiLabel}
                </p>
              </div>
              <input
                type="search"
                value={mandiFilter}
                onChange={(e) => setMandiFilter(e.target.value)}
                placeholder="Filter crop or mandi..."
                aria-label="Filter mandi prices"
                className="px-3 py-1.5 rounded-lg border border-[#1F4D2B]/20 text-xs bg-[#FAFDF8] focus:outline-none focus:border-[#1F4D2B]"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#1F4D2B]/15 text-[#1F4D2B]/75">
                    <th className="py-2 pr-3 font-semibold">Crop</th>
                    <th className="py-2 pr-3 font-semibold">Mandi</th>
                    <th className="py-2 pr-3 font-semibold text-right">Min (₹)</th>
                    <th className="py-2 pr-3 font-semibold text-right">Max (₹)</th>
                    <th className="py-2 font-semibold text-right">Modal (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1F4D2B]/10 tabular-nums">
                  {filteredMandi.map((row) => (
                    <tr key={`${row.crop}-${row.market}`} className="hover:bg-[#EAF3E4]/40">
                      <td className="py-2.5 pr-3 font-medium text-[#132A19]">{row.crop}</td>
                      <td className="py-2.5 pr-3 text-[#132A19]/75">{row.market}</td>
                      <td className="py-2.5 pr-3 text-right text-[#132A19]/80">₹{row.minInr}</td>
                      <td className="py-2.5 pr-3 text-right text-[#132A19]/80">₹{row.maxInr}</td>
                      <td className="py-2.5 text-right font-bold text-[#1F4D2B]">₹{row.modalInr}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 8 Agricultural Knowledge Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {KNOWLEDGE_ARTICLES.map((article, index) => (
            <article
              key={article.id}
              className="bg-white rounded-2xl border border-[#1F4D2B]/12 p-5 flex flex-col justify-between gap-4 hover:border-[#5C9A3C] transition-colors"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-[#5C9A3C] font-medium mb-2">
                  <span>0{index + 1}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="font-display font-bold text-base text-[#132A19] mb-2">
                  {article.title[language]}
                </h3>
                <p className="text-xs sm:text-sm text-[#132A19]/75 leading-relaxed">
                  {article.summary[language]}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveArticle(article)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F4D2B] hover:text-[#5C9A3C] cursor-pointer self-start"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{t.knowledge.readGuide}</span>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Knowledge Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#132A19]/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title[language]}
        >
          <div className="bg-white rounded-2xl border border-[#1F4D2B]/15 max-w-lg w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#5C9A3C]">
                  {activeArticle.topicKey} · {activeArticle.readTime}
                </p>
                <h3 className="font-display font-bold text-xl text-[#132A19] mt-0.5">
                  {activeArticle.title[language]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close guide"
                className="w-8 h-8 rounded-lg border border-[#1F4D2B]/15 flex items-center justify-center text-[#1F4D2B] hover:bg-[#EAF3E4] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[#132A19]/80 leading-relaxed">
              {activeArticle.summary[language]}
            </p>

            <ul className="space-y-2.5 text-sm text-[#132A19] list-disc pl-5 bg-[#EAF3E4]/55 rounded-xl p-4">
              {activeArticle.keyPoints[language].map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>

            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  const prompt = activeArticle.aiPrompt[language];
                  setActiveArticle(null);
                  onAskAiWithPrompt(prompt);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1F4D2B] text-white text-xs font-semibold hover:bg-[#173a20] cursor-pointer"
              >
                <Bot className="w-4 h-4 text-[#F0B429]" />
                <span>{t.knowledge.askAiAbout}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
