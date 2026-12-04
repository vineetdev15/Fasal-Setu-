import { useState } from "react";
import { Sprout } from "lucide-react";
import type { Product, ExpertProfile } from "../types";

export function AnimatedFieldIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 160"
      className={`w-full h-auto select-none ${className}`}
      role="img"
      aria-label="Animated agricultural field illustration with rising sun, green hills, irrigated rows, and swaying crops"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EAF3E4" />
          <stop offset="100%" stopColor="#FDF5DC" />
        </linearGradient>
        <linearGradient id="hillBack" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5C9A3C" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#1F4D2B" stopOpacity="0.65" />
        </linearGradient>
        <linearGradient id="fieldFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5C9A3C" />
          <stop offset="100%" stopColor="#1F4D2B" />
        </linearGradient>
      </defs>

      <rect width="360" height="160" rx="12" fill="url(#skyGrad)" />

      {/* Sun with subtle compositor pulse */}
      <g className="animate-sun">
        <circle cx="295" cy="42" r="24" fill="#F0B429" fillOpacity="0.22" />
        <circle cx="295" cy="42" r="14" fill="#F0B429" />
      </g>

      {/* Drifting soft cloud */}
      <g className="animate-cloud" fill="#FFFFFF" fillOpacity="0.82">
        <rect x="44" y="26" width="54" height="14" rx="7" />
        <circle cx="62" cy="26" r="10" />
        <circle cx="78" cy="28" r="8" />
      </g>

      {/* Distant rolling fields */}
      <path d="M0 105 Q95 72 195 96 T360 88 L360 160 L0 160 Z" fill="url(#hillBack)" />
      <path d="M0 116 Q130 92 245 112 T360 106 L360 160 L0 160 Z" fill="url(#fieldFront)" />

      {/* Furrow irrigation lines */}
      <path d="M25 154 Q130 124 260 144" stroke="#EAF3E4" strokeOpacity="0.35" strokeWidth="1.5" fill="none" />
      <path d="M55 158 Q165 132 325 148" stroke="#EAF3E4" strokeOpacity="0.3" strokeWidth="1.5" fill="none" />

      {/* Swaying golden & green crop stalks */}
      {[42, 72, 102, 134, 176, 212, 248, 286, 318].map((x, idx) => (
        <g key={x} className="animate-sway" style={{ animationDelay: `${idx * 180}ms` }}>
          <path
            d={`M${x} 138 Q${x - 3} 118 ${x + (idx % 2 === 0 ? 4 : -4)} 98`}
            stroke={idx % 3 === 0 ? "#F0B429" : "#EAF3E4"}
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse
            cx={x + (idx % 2 === 0 ? 4 : -4)}
            cy="97"
            rx="3.5"
            ry="6"
            fill={idx % 2 === 0 ? "#F0B429" : "#CFE8BE"}
          />
        </g>
      ))}
    </svg>
  );
}

export function ProductVisual({ product }: { product: Product }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.imageUrl && !imgFailed) {
    return (
      <img
        src={product.imageUrl}
        alt={product.name.en}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }

  // Bespoke agricultural studio SVG illustrations for secondary product categories
  const bgMap: Record<Product["svgVariant"], string> = {
    seeds: "from-[#F5F1E6] to-[#E6DEC8]",
    vegetable: "from-[#EEF6EA] to-[#D8EAD0]",
    tools: "from-[#EFF2EE] to-[#DDE4DB]",
    fertilizer: "from-[#EFECE2] to-[#DDD5C1]",
    pesticide: "from-[#ECF5E8] to-[#D4E7CB]",
    medicine: "from-[#F4F6EE] to-[#DCE8D5]",
  };

  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${bgMap[product.svgVariant]} flex items-center justify-center p-6`}
      aria-label={product.name.en}
    >
      {product.svgVariant === "vegetable" && (
        <svg viewBox="0 0 160 120" className="w-40 h-32">
          <ellipse cx="80" cy="102" rx="46" ry="8" fill="#1F4D2B" fillOpacity="0.12" />
          <circle cx="72" cy="68" r="24" fill="#D9482B" />
          <circle cx="96" cy="74" r="18" fill="#E35D3E" />
          <path d="M72 44 L64 36 M72 44 L80 35 M72 44 L72 32" stroke="#1F4D2B" strokeWidth="3" strokeLinecap="round" />
          <path d="M96 56 L90 48 M96 56 L103 49" stroke="#1F4D2B" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="26" y="42" width="28" height="44" rx="4" fill="#F9F5EB" stroke="#1F4D2B" strokeWidth="1.5" />
          <circle cx="40" cy="62" r="7" fill="#5C9A3C" />
        </svg>
      )}
      {product.svgVariant === "pesticide" && (
        <svg viewBox="0 0 160 120" className="w-40 h-32">
          <ellipse cx="80" cy="104" rx="42" ry="7" fill="#1F4D2B" fillOpacity="0.12" />
          <rect x="58" y="34" width="44" height="64" rx="8" fill="#1F4D2B" />
          <rect x="68" y="22" width="24" height="12" rx="3" fill="#F0B429" />
          <rect x="64" y="48" width="32" height="34" rx="4" fill="#EAF3E4" />
          <path d="M80 56 C86 62 86 72 80 76 C74 72 74 62 80 56 Z" fill="#5C9A3C" />
        </svg>
      )}
      {product.svgVariant === "medicine" && (
        <svg viewBox="0 0 160 120" className="w-40 h-32">
          <ellipse cx="80" cy="104" rx="44" ry="7" fill="#1F4D2B" fillOpacity="0.12" />
          <rect x="48" y="30" width="64" height="68" rx="8" fill="#FFFFFF" stroke="#1F4D2B" strokeWidth="2" />
          <rect x="48" y="30" width="64" height="16" rx="6" fill="#5C9A3C" />
          <path d="M80 58 V78 M70 68 H90" stroke="#1F4D2B" strokeWidth="4" strokeLinecap="round" />
          <circle cx="116" cy="84" r="14" fill="#F0B429" fillOpacity="0.25" />
        </svg>
      )}
      {(product.svgVariant === "seeds" ||
        product.svgVariant === "tools" ||
        product.svgVariant === "fertilizer") && (
        <div className="flex flex-col items-center gap-2 text-[#1F4D2B]">
          <Sprout className="w-10 h-10 text-[#5C9A3C]" />
          <span className="text-xs font-medium text-center">{product.unit}</span>
        </div>
      )}
    </div>
  );
}

export function ExpertAvatar({ expert }: { expert: ExpertProfile }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (expert.avatarUrl && !imgFailed) {
    return (
      <img
        src={expert.avatarUrl}
        alt={expert.name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-20 h-20 rounded-xl object-cover shrink-0 border border-[#1F4D2B]/15"
      />
    );
  }

  return (
    <div
      className="w-20 h-20 rounded-xl shrink-0 bg-[#EAF3E4] border border-[#1F4D2B]/15 flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <svg viewBox="0 0 80 80" className="w-full h-full">
        <rect width="80" height="80" fill={expert.avatarVariant === "female-scientist" ? "#E3EFE0" : "#EBF2E4"} />
        <circle cx="40" cy="30" r="14" fill={expert.avatarVariant === "female-scientist" ? "#B87C58" : "#A66B47"} />
        <path
          d={
            expert.avatarVariant === "female-scientist"
              ? "M25 29 C25 15 55 15 55 29 C53 22 47 20 40 20 C33 20 27 22 25 29 Z"
              : "M26 27 C26 16 54 16 54 27 C50 22 30 22 26 27 Z"
          }
          fill="#222923"
        />
        <path d="M16 74 C16 54 64 54 64 74 Z" fill={expert.avatarVariant === "female-scientist" ? "#1F4D2B" : "#5C9A3C"} />
        <path d="M36 56 L40 65 L44 56" fill="#F0B429" />
      </svg>
    </div>
  );
}
