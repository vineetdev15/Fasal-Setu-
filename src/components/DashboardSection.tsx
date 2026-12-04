import { useState } from "react";
import type { FormEvent } from "react";
import { RotateCcw, Save, Trash2, User } from "lucide-react";
import { SUPPORTED_CROPS } from "../data/farmData";
import type { UIStrings } from "../i18n/translations";
import type {
  ChatMessage,
  DemoOrder,
  ExpertCallbackRequest,
  FarmerProfile,
  LanguageCode,
  SavedRecommendation,
} from "../types";

interface DashboardSectionProps {
  t: UIStrings;
  language: LanguageCode;
  profile: FarmerProfile;
  onSaveProfile: (profile: FarmerProfile) => void;
  savedRecs: SavedRecommendation[];
  onDeleteRec: (id: string) => void;
  chatMessages: ChatMessage[];
  orders: DemoOrder[];
  callbacks: ExpertCallbackRequest[];
  onResetAll: () => void;
  onNotify: (msg: string) => void;
}

export function DashboardSection({
  t,
  language,
  profile,
  onSaveProfile,
  savedRecs,
  onDeleteRec,
  chatMessages,
  orders,
  callbacks,
  onResetAll,
  onNotify,
}: DashboardSectionProps) {
  const [name, setName] = useState(profile.name);
  const [districtState, setDistrictState] = useState(profile.districtState);
  const [farmSizeAcres, setFarmSizeAcres] = useState(profile.farmSizeAcres);
  const [irrigationType, setIrrigationType] = useState(profile.irrigationType);

  const toggleCrop = (cropId: string) => {
    const exists = profile.selectedCrops.includes(cropId);
    const updatedCrops = exists
      ? profile.selectedCrops.filter((c) => c !== cropId)
      : [...profile.selectedCrops, cropId];
    onSaveProfile({
      name,
      districtState,
      farmSizeAcres,
      irrigationType,
      selectedCrops: updatedCrops,
    });
  };

  const handleProfileSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      name: name.trim() || "Kisan User",
      districtState: districtState.trim() || "Uttar Pradesh",
      farmSizeAcres: farmSizeAcres.trim() || "2.5",
      irrigationType,
      selectedCrops: profile.selectedCrops,
    });
    onNotify(t.assistant.savedToast);
  };

  const recentConversations = chatMessages.slice(-6).reverse();

  return (
    <section id="dashboard" className="py-10 sm:py-14 border-t border-[#1F4D2B]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#132A19] tracking-tight">
              {t.dashboard.title}
            </h2>
            <p className="text-sm sm:text-base text-[#132A19]/75 mt-1">
              {t.dashboard.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#1F4D2B]/20 bg-white text-xs font-semibold text-[#1F4D2B] hover:bg-red-50 hover:text-red-800 hover:border-red-200 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.dashboard.resetDemo}</span>
          </button>
        </div>

        {/* Summary Counters Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-[#1F4D2B]/12 p-4">
            <p className="text-xs text-[#132A19]/65">{t.dashboard.cropsTitle}</p>
            <p className="font-display font-bold text-2xl text-[#1F4D2B] tabular-nums mt-1">
              {profile.selectedCrops.length}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-[#1F4D2B]/12 p-4">
            <p className="text-xs text-[#132A19]/65">{t.dashboard.savedAiTitle}</p>
            <p className="font-display font-bold text-2xl text-[#1F4D2B] tabular-nums mt-1">
              {savedRecs.length}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-[#1F4D2B]/12 p-4">
            <p className="text-xs text-[#132A19]/65">{t.dashboard.ordersTitle}</p>
            <p className="font-display font-bold text-2xl text-[#1F4D2B] tabular-nums mt-1">
              {orders.length}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-[#1F4D2B]/12 p-4">
            <p className="text-xs text-[#132A19]/65">{t.dashboard.callbacksTitle}</p>
            <p className="font-display font-bold text-2xl text-[#1F4D2B] tabular-nums mt-1">
              {callbacks.length}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Farmer Profile & Crop Selection */}
          <div className="lg:col-span-5 space-y-6">
            <form
              onSubmit={handleProfileSubmit}
              className="bg-white rounded-2xl border border-[#1F4D2B]/12 p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center gap-2 text-[#1F4D2B]">
                <User className="w-5 h-5" />
                <h3 className="font-display font-bold text-base">
                  {t.dashboard.profileTitle}
                </h3>
              </div>

              <div className="space-y-3">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Farmer Name"
                  aria-label="Farmer Name"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#1F4D2B]/20 bg-[#FAFDF8] text-sm"
                />
                <input
                  type="text"
                  value={districtState}
                  onChange={(e) => setDistrictState(e.target.value)}
                  placeholder="District, State"
                  aria-label="District and State"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#1F4D2B]/20 bg-[#FAFDF8] text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={farmSizeAcres}
                    onChange={(e) => setFarmSizeAcres(e.target.value)}
                    placeholder="Acres (e.g. 2.5)"
                    aria-label="Farm Size in Acres"
                    className="w-full px-3.5 py-2 rounded-xl border border-[#1F4D2B]/20 bg-[#FAFDF8] text-sm tabular-nums"
                  />
                  <select
                    value={irrigationType}
                    onChange={(e) => setIrrigationType(e.target.value)}
                    aria-label="Irrigation Type"
                    className="w-full px-3 py-2 rounded-xl border border-[#1F4D2B]/20 bg-white text-sm"
                  >
                    <option value="Tube-well / Canal">Tube-well / Canal</option>
                    <option value="Drip Irrigation">Drip Irrigation</option>
                    <option value="Rainfed">Rainfed</option>
                    <option value="Sprinkler">Sprinkler</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1F4D2B] text-white text-xs font-semibold hover:bg-[#173a20] cursor-pointer"
              >
                <Save className="w-3.5 h-3.5 text-[#F0B429]" />
                <span>{t.dashboard.saveProfile}</span>
              </button>
            </form>

            <div className="bg-white rounded-2xl border border-[#1F4D2B]/12 p-5 sm:p-6">
              <h3 className="font-display font-bold text-base text-[#1F4D2B] mb-3">
                {t.dashboard.cropsTitle}
              </h3>
              <div className="flex flex-wrap gap-2">
                {SUPPORTED_CROPS.map((crop) => {
                  const selected = profile.selectedCrops.includes(crop.id);
                  return (
                    <button
                      key={crop.id}
                      type="button"
                      onClick={() => toggleCrop(crop.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        selected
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
          </div>

          {/* Saved Recommendations, Chats, Orders, Callbacks */}
          <div className="lg:col-span-7 space-y-6">
            {/* Saved AI Recommendations */}
            <div className="bg-white rounded-2xl border border-[#1F4D2B]/12 p-5 sm:p-6">
              <h3 className="font-display font-bold text-base text-[#1F4D2B] mb-3">
                {t.dashboard.savedAiTitle}
              </h3>
              {savedRecs.length === 0 ? (
                <p className="text-sm text-[#132A19]/60">{t.dashboard.emptyState}</p>
              ) : (
                <div className="space-y-3">
                  {savedRecs.map((rec) => (
                    <div
                      key={rec.id}
                      className="rounded-xl border border-[#1F4D2B]/12 bg-[#FAFDF8] p-3.5 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-xs text-[#5C9A3C] font-medium">
                          {rec.source === "disease" ? "Disease Screening" : "AI Assistant"} ·{" "}
                          {new Date(rec.createdAt).toLocaleDateString()}
                        </div>
                        <p className="text-sm font-semibold text-[#132A19] mt-0.5">
                          {rec.title}
                        </p>
                        <p className="text-xs text-[#132A19]/75 line-clamp-2 mt-1">
                          {rec.summary}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label="Delete saved recommendation"
                        onClick={() => onDeleteRec(rec.id)}
                        className="p-1.5 rounded-lg text-red-700 hover:bg-red-50 shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Chatbot Conversations */}
            <div className="bg-white rounded-2xl border border-[#1F4D2B]/12 p-5 sm:p-6">
              <h3 className="font-display font-bold text-base text-[#1F4D2B] mb-3">
                {t.dashboard.recentChatTitle}
              </h3>
              {recentConversations.length === 0 ? (
                <p className="text-sm text-[#132A19]/60">{t.dashboard.emptyState}</p>
              ) : (
                <div className="space-y-2.5 max-h-56 overflow-y-auto">
                  {recentConversations.map((m) => (
                    <div
                      key={m.id}
                      className="text-xs rounded-lg border border-[#1F4D2B]/10 p-3 bg-[#FAFDF8]"
                    >
                      <span className="font-semibold text-[#1F4D2B]">
                        {m.role === "user" ? "Farmer" : "Fasal Setu AI"}:
                      </span>{" "}
                      <span className="text-[#132A19]/80">
                        {m.text.slice(0, 180)}
                        {m.text.length > 180 ? "..." : ""}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Demo Orders & Expert Requests */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-[#1F4D2B]/12 p-5">
                <h3 className="font-display font-bold text-base text-[#1F4D2B] mb-3">
                  {t.dashboard.ordersTitle}
                </h3>
                {orders.length === 0 ? (
                  <p className="text-sm text-[#132A19]/60">{t.dashboard.emptyState}</p>
                ) : (
                  <div className="space-y-2.5">
                    {orders.map((ord) => (
                      <div
                        key={ord.id}
                        className="rounded-xl border border-[#1F4D2B]/10 bg-[#FAFDF8] p-3 text-xs"
                      >
                        <div className="flex justify-between font-semibold text-[#1F4D2B]">
                          <span>{ord.id}</span>
                          <span className="tabular-nums">₹{ord.totalInr}</span>
                        </div>
                        <p className="text-[#132A19]/75 mt-1">
                          {ord.items.map((i) => `${i.name} ×${i.quantity}`).join(", ")}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl border border-[#1F4D2B]/12 p-5">
                <h3 className="font-display font-bold text-base text-[#1F4D2B] mb-3">
                  {t.dashboard.callbacksTitle}
                </h3>
                {callbacks.length === 0 ? (
                  <p className="text-sm text-[#132A19]/60">{t.dashboard.emptyState}</p>
                ) : (
                  <div className="space-y-2.5">
                    {callbacks.map((cb) => (
                      <div
                        key={cb.id}
                        className="rounded-xl border border-[#1F4D2B]/10 bg-[#FAFDF8] p-3 text-xs"
                      >
                        <div className="font-semibold text-[#1F4D2B]">
                          {cb.cropName} · {cb.preferredTime}
                        </div>
                        <p className="text-[#132A19]/75 mt-0.5">{cb.expertName}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
