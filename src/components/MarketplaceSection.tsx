import { useMemo, useState } from "react";
import { Info, Plus, Search, ShoppingBag } from "lucide-react";
import { DEMO_PRODUCTS } from "../data/farmData";
import type { UIStrings } from "../i18n/translations";
import type { LanguageCode, Product, ProductCategory } from "../types";
import { ProductVisual } from "./AgriIllustrations";

interface MarketplaceSectionProps {
  t: UIStrings;
  language: LanguageCode;
  onAddToCart: (product: Product) => void;
  onOpenCart: () => void;
  cartCount: number;
}

const CATEGORIES: ProductCategory[] = [
  "all",
  "seeds",
  "vegetables",
  "tools",
  "fertilizers",
  "pesticides",
  "medicines",
];

export function MarketplaceSection({
  t,
  language,
  onAddToCart,
  onOpenCart,
  cartCount,
}: MarketplaceSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DEMO_PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === "all" || p.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const name = p.name[language].toLowerCase();
      const desc = p.description[language].toLowerCase();
      const enName = p.name.en.toLowerCase();
      return name.includes(q) || desc.includes(q) || enName.includes(q);
    });
  }, [language, searchQuery, selectedCategory]);

  return (
    <section id="marketplace" className="py-10 sm:py-14 border-t border-[#1F4D2B]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#132A19] tracking-tight">
              {t.marketplace.title}
            </h2>
            <p className="text-sm sm:text-base text-[#132A19]/75 mt-1">
              {t.marketplace.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1F4D2B] text-white text-xs sm:text-sm font-semibold hover:bg-[#173a20] transition-colors self-start md:self-auto cursor-pointer whitespace-nowrap"
          >
            <ShoppingBag className="w-4 h-4 text-[#F0B429]" />
            <span>{t.marketplace.cartTitle}</span>
            <span className="tabular-nums text-[#F0B429]">({cartCount})</span>
          </button>
        </div>

        {/* Clear Demo Data Banner */}
        <div className="flex items-start gap-2.5 rounded-xl bg-[#EAF3E4] border border-[#1F4D2B]/15 px-4 py-3 text-xs sm:text-sm text-[#1F4D2B] mb-6">
          <Info className="w-4 h-4 text-[#5C9A3C] shrink-0 mt-0.5" />
          <span>{t.marketplace.demoBanner}</span>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-[#1F4D2B]/12">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? "bg-[#1F4D2B] text-white"
                      : "text-[#1F4D2B]/80 hover:bg-[#EAF3E4]"
                  }`}
                >
                  {t.marketplace.categories[cat]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#1F4D2B]/55 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.marketplace.searchPlaceholder}
              aria-label={t.marketplace.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#1F4D2B]/20 bg-white text-sm text-[#132A19] placeholder:text-[#132A19]/45 focus:outline-none focus:border-[#1F4D2B]"
            />
          </div>
        </div>

        {/* Uniform Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#1F4D2B]/12 p-10 text-center text-sm text-[#132A19]/70">
            {t.dashboard.emptyState}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group bg-white rounded-2xl border border-[#1F4D2B]/12 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5F7F2]">
                  <ProductVisual product={product} />
                </div>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#5C9A3C] font-medium mb-1.5">
                      <span>{t.marketplace.categories[product.category]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.unit}</span>
                    </div>

                    <h3 className="font-display font-semibold text-base text-[#132A19] leading-snug mb-1.5">
                      {product.name[language]}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#132A19]/75 leading-relaxed">
                      {product.description[language]}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#1F4D2B]/10 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-lg font-bold text-[#1F4D2B] tabular-nums">
                        ₹{product.priceInr}
                      </span>
                      <span className="block text-[11px] text-[#132A19]/55">Demo Price</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F0B429] text-[#132A19] text-xs font-semibold hover:bg-[#e0a61d] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{t.marketplace.addToCart}</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
