import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { Calendar, CheckCircle2, Info, PhoneCall } from "lucide-react";
import { DEMO_EXPERTS } from "../data/farmData";
import type { UIStrings } from "../i18n/translations";
import type { ExpertCallbackRequest, LanguageCode } from "../types";
import { ExpertAvatar } from "./AgriIllustrations";

interface ExpertsSectionProps {
  t: UIStrings;
  language: LanguageCode;
  onSubmitCallback: (req: ExpertCallbackRequest) => void;
}

export function ExpertsSection({ t, language, onSubmitCallback }: ExpertsSectionProps) {
  const [selectedExpert, setSelectedExpert] = useState(DEMO_EXPERTS[0].name);
  const [farmerName, setFarmerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [cropName, setCropName] = useState("");
  const [problemDescription, setProblemDescription] = useState("");
  const [preferredTime, setPreferredTime] = useState(t.experts.timeOptions[0]);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const formRef = useRef<HTMLFormElement | null>(null);

  const handleSelectExpert = (expertName: string) => {
    setSelectedExpert(expertName);
    setSubmitted(false);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (farmerName.trim().length < 2) {
      setFormError("Please enter farmer name (minimum 2 characters).");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(mobile.trim())) {
      setFormError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (cropName.trim().length < 2) {
      setFormError("Please specify the crop name.");
      return;
    }
    if (problemDescription.trim().length < 10) {
      setFormError("Please describe the crop problem (minimum 10 characters).");
      return;
    }

    onSubmitCallback({
      id: `cb-${Date.now()}`,
      expertName: selectedExpert,
      farmerName: farmerName.trim(),
      mobile: mobile.trim(),
      cropName: cropName.trim(),
      problemDescription: problemDescription.trim(),
      preferredTime,
      createdAt: new Date().toISOString(),
    });

    setSubmitted(true);
    setFarmerName("");
    setMobile("");
    setCropName("");
    setProblemDescription("");
  };

  return (
    <section id="experts" className="py-10 sm:py-14 border-t border-[#1F4D2B]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-5">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#132A19] tracking-tight">
            {t.experts.title}
          </h2>
          <p className="text-sm sm:text-base text-[#132A19]/75 mt-1">
            {t.experts.subtitle}
          </p>
        </div>

        <div className="flex items-start gap-2.5 rounded-xl bg-[#EAF3E4] border border-[#1F4D2B]/15 px-4 py-3 text-xs sm:text-sm text-[#1F4D2B] mb-6">
          <Info className="w-4 h-4 text-[#5C9A3C] shrink-0 mt-0.5" />
          <span>{t.experts.demoNotice}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Expert Sample Directory */}
          <div className="lg:col-span-7 space-y-4">
            {DEMO_EXPERTS.map((expert) => {
              const isSelected = selectedExpert === expert.name;
              return (
                <article
                  key={expert.id}
                  className={`bg-white rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                    isSelected ? "border-[#1F4D2B]" : "border-[#1F4D2B]/12"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <ExpertAvatar expert={expert} />
                    <div>
                      <h3 className="font-display font-bold text-base text-[#132A19]">
                        {expert.name}
                      </h3>
                      <p className="text-sm font-medium text-[#1F4D2B] mt-0.5">
                        {expert.specialization[language]}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#132A19]/65 mt-2">
                        <span className="tabular-nums font-medium">
                          {expert.experienceYears} {t.experts.experienceSuffix}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{expert.languages}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-[#5C9A3C] font-medium mt-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{expert.availability[language]}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectExpert(expert.name)}
                    className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#1F4D2B] text-white"
                        : "bg-[#EAF3E4] text-[#1F4D2B] hover:bg-[#dcebd3]"
                    }`}
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>{t.experts.requestCallback}</span>
                  </button>
                </article>
              );
            })}
          </div>

          {/* Callback Request Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="lg:col-span-5 bg-white rounded-2xl border border-[#1F4D2B]/12 p-5 sm:p-6 space-y-4"
          >
            <div>
              <h3 className="font-display font-bold text-lg text-[#132A19]">
                {t.experts.formTitle}
              </h3>
              <p className="text-xs text-[#5C9A3C] font-medium mt-0.5">
                {selectedExpert}
              </p>
            </div>

            {submitted && (
              <div className="rounded-xl bg-[#EAF3E4] border border-[#5C9A3C]/40 p-4 flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#1F4D2B] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#1F4D2B]">
                    {t.experts.successTitle}
                  </p>
                  <p className="text-xs text-[#132A19]/75 mt-0.5">
                    {t.experts.successDesc}
                  </p>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#1F4D2B] mb-1">
                {t.experts.farmerName}
              </label>
              <input
                type="text"
                value={farmerName}
                onChange={(e) => setFarmerName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#1F4D2B]/20 bg-[#FAFDF8] text-sm focus:outline-none focus:border-[#1F4D2B]"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#1F4D2B] mb-1">
                  {t.experts.mobileNumber}
                </label>
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="9876543210"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#1F4D2B]/20 bg-[#FAFDF8] text-sm focus:outline-none focus:border-[#1F4D2B]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F4D2B] mb-1">
                  {t.experts.cropName}
                </label>
                <input
                  type="text"
                  value={cropName}
                  onChange={(e) => setCropName(e.target.value)}
                  placeholder="Wheat / Tomato"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#1F4D2B]/20 bg-[#FAFDF8] text-sm focus:outline-none focus:border-[#1F4D2B]"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F4D2B] mb-1">
                {t.experts.problemDesc}
              </label>
              <textarea
                rows={3}
                value={problemDescription}
                onChange={(e) => setProblemDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#1F4D2B]/20 bg-[#FAFDF8] text-sm focus:outline-none focus:border-[#1F4D2B]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F4D2B] mb-1">
                {t.experts.preferredTime}
              </label>
              <select
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#1F4D2B]/20 bg-white text-sm"
              >
                {t.experts.timeOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {formError && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#1F4D2B] text-white text-sm font-semibold hover:bg-[#173a20] transition-colors cursor-pointer"
            >
              {t.experts.submitBtn}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
