import { useState } from "react";
import type { FormEvent } from "react";
import { ChevronDown, Mail, MapPin, Phone, Sprout } from "lucide-react";
import { FAQ_ITEMS } from "../data/farmData";
import type { UIStrings } from "../i18n/translations";
import type { LanguageCode, SectionId } from "../types";

interface AboutFooterSectionProps {
  t: UIStrings;
  language: LanguageCode;
  onNavigate: (section: SectionId) => void;
}

export function AboutFooterSection({ t, language, onNavigate }: AboutFooterSectionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMsg, setContactMsg] = useState("");
  const [contactSent, setContactSent] = useState(false);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (contactName.trim().length < 2 || contactMsg.trim().length < 5) return;
    setContactSent(true);
    setContactName("");
    setContactEmail("");
    setContactMsg("");
  };

  return (
    <>
      <section id="about" className="py-10 sm:py-14 border-t border-[#1F4D2B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          {/* About Mission */}
          <div className="bg-white rounded-2xl border border-[#1F4D2B]/12 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#132A19] tracking-tight">
                {t.about.title}
              </h2>
              <p className="text-base sm:text-lg font-semibold text-[#1F4D2B]">
                {t.about.mission}
              </p>
              <p className="text-sm sm:text-base text-[#132A19]/75 leading-relaxed">
                {t.about.story}
              </p>
            </div>
            <div className="lg:col-span-5 bg-[#EAF3E4] rounded-xl p-5 space-y-2 text-sm text-[#1F4D2B]">
              <p className="font-display font-bold text-base">
                {t.footer.developedBy}
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#132A19]/80">
                {t.footer.event}
              </p>
              <p className="text-xs text-[#132A19]/70 pt-2 border-t border-[#1F4D2B]/15">
                {t.footer.disclaimer}
              </p>
            </div>
          </div>

          {/* FAQ + Contact Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#1F4D2B]/12 p-6 space-y-4">
              <h3 className="font-display font-bold text-xl text-[#132A19]">
                {t.about.faqTitle}
              </h3>
              <div className="divide-y divide-[#1F4D2B]/12">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx} className="py-3">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-3 text-left text-sm font-semibold text-[#1F4D2B] cursor-pointer py-1"
                      >
                        <span>{item.q[language]}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="text-sm text-[#132A19]/75 leading-relaxed mt-2">
                          {item.a[language]}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="lg:col-span-5 bg-white rounded-2xl border border-[#1F4D2B]/12 p-6 space-y-4"
            >
              <h3 className="font-display font-bold text-xl text-[#132A19]">
                {t.about.contactTitle}
              </h3>
              {contactSent && (
                <p className="text-xs text-[#1F4D2B] bg-[#EAF3E4] border border-[#5C9A3C]/40 rounded-lg px-3 py-2.5">
                  {t.about.contactSuccess}
                </p>
              )}
              <input
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Your Name"
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#1F4D2B]/20 bg-[#FAFDF8] text-sm"
              />
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="Email Address"
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#1F4D2B]/20 bg-[#FAFDF8] text-sm"
              />
              <textarea
                rows={3}
                value={contactMsg}
                onChange={(e) => setContactMsg(e.target.value)}
                placeholder="Message or feedback for Innovation Carnival 2026..."
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#1F4D2B]/20 bg-[#FAFDF8] text-sm"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#1F4D2B] text-white text-sm font-semibold hover:bg-[#173a20] cursor-pointer"
              >
                {t.about.contactSubmit}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1F4D2B] text-white mt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <Sprout className="w-5 h-5 text-[#F0B429]" />
              <span className="font-display font-bold text-lg tracking-tight">
                FASAL SETU 🌱
              </span>
            </div>
            <p className="text-sm text-white/85">“{t.footer.tagline}”</p>
            <div className="pt-2 text-xs text-[#F0B429] font-medium space-y-0.5">
              <p>{t.footer.developedBy}</p>
              <p className="text-white/80">{t.footer.event}</p>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <p className="font-display font-semibold text-[#F0B429]">Navigation</p>
            <div className="grid grid-cols-2 gap-1.5 text-white/80 text-xs sm:text-sm">
              {(["home", "assistant", "disease", "marketplace", "experts", "knowledge", "dashboard", "about"] as SectionId[]).map(
                (id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="text-left hover:text-white cursor-pointer"
                  >
                    {t.nav[id]}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="space-y-2.5 text-xs sm:text-sm text-white/80">
            <p className="font-display font-semibold text-[#F0B429] text-sm">
              Contact Placeholders
            </p>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#F0B429]" />
              <span>support@fasalsetu-demo.example</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#F0B429]" />
              <span>1800-000-0000 (Demo Helpline Placeholder)</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#F0B429]" />
              <span>Innovation Carnival 2026 Campus Showcase</span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/15 py-4 px-4 sm:px-6 text-center text-xs text-white/70">
          {t.footer.disclaimer}
        </div>
      </footer>
    </>
  );
}
