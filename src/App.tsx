import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { LANGUAGE_OPTIONS, TRANSLATIONS } from "./i18n/translations";
import type {
  CartItem,
  ChatMessage,
  DemoOrder,
  ExpertCallbackRequest,
  FarmerProfile,
  LanguageCode,
  Product,
  SavedRecommendation,
  SectionId,
} from "./types";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AiAssistantSection } from "./components/AiAssistantSection";
import { DiseaseDetectionSection } from "./components/DiseaseDetectionSection";
import { MarketplaceSection } from "./components/MarketplaceSection";
import { CartDrawer } from "./components/CartDrawer";
import { ExpertsSection } from "./components/ExpertsSection";
import { KnowledgeSection } from "./components/KnowledgeSection";
import { DashboardSection } from "./components/DashboardSection";
import { AboutFooterSection } from "./components/AboutFooterSection";

const STORAGE_KEYS = {
  language: "fasal_setu_lang_v1",
  cart: "fasal_setu_cart_v1",
  profile: "fasal_setu_profile_v1",
  savedRecs: "fasal_setu_saved_recs_v1",
  chat: "fasal_setu_chat_v1",
  orders: "fasal_setu_orders_v1",
  callbacks: "fasal_setu_callbacks_v1",
};

const DEFAULT_PROFILE: FarmerProfile = {
  name: "Rameshwar Patel",
  districtState: "Barabanki, Uttar Pradesh",
  farmSizeAcres: "3.5",
  irrigationType: "Tube-well / Canal",
  selectedCrops: ["Wheat", "Rice", "Tomato"],
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>(() => {
    const saved = readStorage<LanguageCode>(STORAGE_KEYS.language, "en");
    return saved in TRANSLATIONS ? saved : "en";
  });
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = readStorage<CartItem[]>(STORAGE_KEYS.cart, []);
    return Array.isArray(saved) ? saved : [];
  });
  const [cartOpen, setCartOpen] = useState(false);

  const [profile, setProfile] = useState<FarmerProfile>(() => {
    const saved = readStorage<FarmerProfile>(STORAGE_KEYS.profile, DEFAULT_PROFILE);
    return saved && Array.isArray(saved.selectedCrops) ? saved : DEFAULT_PROFILE;
  });
  const [savedRecs, setSavedRecs] = useState<SavedRecommendation[]>(() => {
    const saved = readStorage<SavedRecommendation[]>(STORAGE_KEYS.savedRecs, []);
    return Array.isArray(saved) ? saved : [];
  });
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const saved = readStorage<ChatMessage[]>(STORAGE_KEYS.chat, []);
    return Array.isArray(saved) ? saved : [];
  });
  const [orders, setOrders] = useState<DemoOrder[]>(() => {
    const saved = readStorage<DemoOrder[]>(STORAGE_KEYS.orders, []);
    return Array.isArray(saved) ? saved : [];
  });
  const [callbacks, setCallbacks] = useState<ExpertCallbackRequest[]>(() => {
    const saved = readStorage<ExpertCallbackRequest[]>(STORAGE_KEYS.callbacks, []);
    return Array.isArray(saved) ? saved : [];
  });

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [externalAiPrompt, setExternalAiPrompt] = useState<string | null>(null);

  const safeLanguage: LanguageCode = language in TRANSLATIONS ? language : "en";
  const t = TRANSLATIONS[safeLanguage];
  const dir = LANGUAGE_OPTIONS.find((l) => l.code === safeLanguage)?.dir ?? "ltr";

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
  }, [language, dir]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.language, JSON.stringify(language));
    } catch {
      // ignore storage quota errors
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // ignore
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.savedRecs, JSON.stringify(savedRecs));
    } catch {
      // ignore
    }
  }, [savedRecs]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.chat, JSON.stringify(chatMessages.slice(-24)));
    } catch {
      // ignore
    }
  }, [chatMessages]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.callbacks, JSON.stringify(callbacks));
    } catch {
      // ignore
    }
  }, [callbacks]);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = setTimeout(() => setToastMsg(null), 2800);
    return () => clearTimeout(timer);
  }, [toastMsg]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
  };

  const navigateToSection = (section: SectionId) => {
    setActiveSection(section);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { productId: product.id, quantity: 1 }];
    });
    showToast(`${product.name[language]} — ${t.marketplace.addToCart}`);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  };

  const handlePlaceDemoOrder = (order: DemoOrder) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    showToast(t.marketplace.orderConfirmed);
  };

  const handleSaveRecommendation = (rec: SavedRecommendation) => {
    setSavedRecs((prev) => [rec, ...prev]);
  };

  const handleDeleteRec = (id: string) => {
    setSavedRecs((prev) => prev.filter((r) => r.id !== id));
  };

  const handleSubmitCallback = (req: ExpertCallbackRequest) => {
    setCallbacks((prev) => [req, ...prev]);
    showToast(t.experts.successTitle);
  };

  const handleResetAll = () => {
    setProfile(DEFAULT_PROFILE);
    setSavedRecs([]);
    setChatMessages([]);
    setOrders([]);
    setCallbacks([]);
    setCart([]);
    showToast("Local dashboard data reset.");
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div dir={dir} className="min-h-screen bg-[#EAF3E4] text-[#132A19] flex flex-col">
      <Navbar
        t={t}
        language={language}
        onLanguageChange={setLanguage}
        activeSection={activeSection}
        onNavigate={navigateToSection}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        <HeroSection t={t} onNavigate={navigateToSection} />

        <AiAssistantSection
          t={t}
          language={language}
          selectedCrops={profile.selectedCrops}
          messages={chatMessages}
          onMessagesChange={setChatMessages}
          onSaveRecommendation={handleSaveRecommendation}
          onNotify={showToast}
          externalPrompt={externalAiPrompt}
          onConsumeExternalPrompt={() => setExternalAiPrompt(null)}
        />

        <DiseaseDetectionSection
          t={t}
          language={language}
          onSaveRecommendation={handleSaveRecommendation}
          onNotify={showToast}
        />

        <MarketplaceSection
          t={t}
          language={language}
          onAddToCart={handleAddToCart}
          onOpenCart={() => setCartOpen(true)}
          cartCount={cartCount}
        />

        <ExpertsSection
          t={t}
          language={language}
          onSubmitCallback={handleSubmitCallback}
        />

        <KnowledgeSection
          t={t}
          language={language}
          onAskAiWithPrompt={(prompt) => {
            setExternalAiPrompt(prompt);
            navigateToSection("assistant");
          }}
        />

        <DashboardSection
          t={t}
          language={language}
          profile={profile}
          onSaveProfile={setProfile}
          savedRecs={savedRecs}
          onDeleteRec={handleDeleteRec}
          chatMessages={chatMessages}
          orders={orders}
          callbacks={callbacks}
          onResetAll={handleResetAll}
          onNotify={showToast}
        />

        <AboutFooterSection
          t={t}
          language={language}
          onNavigate={navigateToSection}
        />
      </main>

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        t={t}
        language={language}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onPlaceDemoOrder={handlePlaceDemoOrder}
      />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl bg-[#1F4D2B] text-white px-4 py-3 text-xs sm:text-sm font-medium shadow-lg border border-[#F0B429]/40"
        >
          <CheckCircle2 className="w-4 h-4 text-[#F0B429] shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
