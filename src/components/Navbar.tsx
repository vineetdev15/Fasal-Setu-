import { useState } from "react";
import { Menu, ShoppingBag, Sprout, X, Globe } from "lucide-react";
import { LANGUAGE_OPTIONS } from "../i18n/translations";
import type { UIStrings } from "../i18n/translations";
import type { LanguageCode, SectionId } from "../types";

interface NavbarProps {
  t: UIStrings;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ORDER: SectionId[] = [
  "home",
  "assistant",
  "disease",
  "marketplace",
  "experts",
  "knowledge",
  "dashboard",
  "about",
];

export function Navbar({
  t,
  language,
  onLanguageChange,
  activeSection,
  onNavigate,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: SectionId) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#1F4D2B]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-2 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1F4D2B] rounded-lg px-1 py-1 cursor-pointer"
        >
          <span className="w-8 h-8 rounded-lg bg-[#1F4D2B] text-[#F0B429] flex items-center justify-center shrink-0">
            <Sprout className="w-5 h-5" />
          </span>
          <span className="font-display font-bold text-lg tracking-tight text-[#1F4D2B]">
            {t.brandName}
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-5 text-sm font-medium text-[#1F4D2B]/80"
        >
          {NAV_ORDER.map((id) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNavClick(id)}
                className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1F4D2B] ${
                  isActive
                    ? "border-[#1F4D2B] text-[#1F4D2B] font-semibold"
                    : "border-transparent hover:text-[#1F4D2B] hover:border-[#5C9A3C]/50"
                }`}
              >
                {t.nav[id]}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Selector + Cart + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative flex items-center">
            <Globe className="w-4 h-4 text-[#1F4D2B] absolute left-2.5 pointer-events-none" />
            <select
              aria-label="Select Language"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              className="pl-8 pr-3 py-2 text-xs font-semibold bg-[#EAF3E4] text-[#1F4D2B] border border-[#1F4D2B]/20 rounded-lg cursor-pointer hover:border-[#1F4D2B]/40 focus-visible:outline-2 focus-visible:outline-[#1F4D2B] whitespace-nowrap"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.nativeLabel}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={t.marketplace.cartTitle}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#1F4D2B] text-white text-xs font-semibold hover:bg-[#173a20] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4D2B]"
          >
            <ShoppingBag className="w-4 h-4 text-[#F0B429]" />
            <span className="tabular-nums">{cartCount}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#1F4D2B]/20 text-[#1F4D2B] hover:bg-[#EAF3E4] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive navigation drawer for mobile/tablet */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#1F4D2B]/12 bg-white px-4 py-3">
          <nav className="grid grid-cols-2 sm:grid-cols-4 gap-2" aria-label="Mobile Navigation">
            {NAV_ORDER.map((id) => {
              const isActive = activeSection === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNavClick(id)}
                  className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#1F4D2B] text-white"
                      : "bg-[#EAF3E4]/65 text-[#1F4D2B] hover:bg-[#EAF3E4]"
                  }`}
                >
                  {t.nav[id]}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
