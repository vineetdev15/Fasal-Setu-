import { useState } from "react";
import { ArrowRight, Bot, PhoneCall, ShoppingBag, Sparkles } from "lucide-react";
import { GENERATED_IMAGES } from "../data/farmData";
import type { UIStrings } from "../i18n/translations";
import type { SectionId } from "../types";
import { AnimatedFieldIllustration } from "./AgriIllustrations";

interface HeroSectionProps {
  t: UIStrings;
  onNavigate: (section: SectionId) => void;
}

export function HeroSection({ t, onNavigate }: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="home" className="pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left editorial column */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-white rounded-2xl border border-[#1F4D2B]/12 p-6 sm:p-10 shadow-sm">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#5C9A3C] mb-3">
                {t.hero.kicker}
              </p>

              <div className="flex items-baseline gap-3 mb-3">
                <span className="font-display font-bold text-xl text-[#1F4D2B]">
                  {t.brandName}
                </span>
                <span className="text-sm text-[#1F4D2B]/65 font-medium">
                  {t.brandSub}
                </span>
              </div>

              <h1
                className="font-display font-bold text-[#132A19] tracking-tight leading-[1.12] mb-4"
                style={{ fontSize: "clamp(2rem, 3.6vw, 3.25rem)", textWrap: "balance" }}
              >
                {t.hero.headline}
              </h1>

              <p className="text-lg sm:text-xl font-semibold text-[#1F4D2B] mb-3">
                “{t.hero.tagline}”
              </p>

              <p className="text-base text-[#132A19]/75 leading-relaxed max-w-xl mb-8">
                {t.hero.subtext}
              </p>
            </div>

            {/* Three prominent action buttons with clear hierarchy */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate("assistant")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1F4D2B] text-white text-sm font-semibold hover:bg-[#173a20] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4D2B]"
              >
                <Bot className="w-4 h-4 text-[#F0B429]" />
                <span>{t.hero.ctaAssistant}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("marketplace")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F0B429] text-[#132A19] text-sm font-semibold hover:bg-[#e0a61d] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4D2B]"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{t.hero.ctaProducts}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate("experts")}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-[#1F4D2B]/25 bg-[#EAF3E4]/50 text-[#1F4D2B] text-sm font-semibold hover:bg-[#EAF3E4] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4D2B]"
              >
                <PhoneCall className="w-4 h-4 text-[#5C9A3C]" />
                <span>{t.hero.ctaExpert}</span>
              </button>
            </div>
          </div>

          {/* Right visual showcase: golden-hour farmland photo + animated field illustration */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="relative flex-1 min-h-[260px] rounded-2xl overflow-hidden border border-[#1F4D2B]/12 bg-[#1F4D2B]">
              {!heroImgFailed ? (
                <img
                  src={GENERATED_IMAGES.hero}
                  alt="Indian farmer inspecting healthy wheat and mustard crops with a digital tablet at sunrise"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-white">
                  <Sparkles className="w-10 h-10 text-[#F0B429]" />
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#132A19]/75 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white text-xs sm:text-sm font-medium">
                <span>{t.brandName}</span>
                <span className="text-[#F0B429]">{t.hero.tagline}</span>
              </div>
            </div>

            {/* Animated agricultural vector scene (sunlight, fields, swaying crops) */}
            <div className="bg-white rounded-2xl border border-[#1F4D2B]/12 p-3">
              <AnimatedFieldIllustration />
            </div>
          </div>
        </div>

        {/* Full-width 3-column capability strip below the hero split */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 bg-white rounded-2xl border border-[#1F4D2B]/12 divide-y md:divide-y-0 md:divide-x divide-[#1F4D2B]/12">
          <div className="p-5 sm:p-6">
            <h2 className="font-display font-semibold text-base text-[#1F4D2B] mb-1">
              01. {t.hero.highlight1Title}
            </h2>
            <p className="text-sm text-[#132A19]/75 leading-relaxed">
              {t.hero.highlight1Desc}
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <h2 className="font-display font-semibold text-base text-[#1F4D2B] mb-1">
              02. {t.hero.highlight2Title}
            </h2>
            <p className="text-sm text-[#132A19]/75 leading-relaxed">
              {t.hero.highlight2Desc}
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <h2 className="font-display font-semibold text-base text-[#1F4D2B] mb-1">
              03. {t.hero.highlight3Title}
            </h2>
            <p className="text-sm text-[#132A19]/75 leading-relaxed">
              {t.hero.highlight3Desc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
