export type LanguageCode = "en" | "hi" | "mr" | "te" | "bho" | "ur";

export type SectionId =
  | "home"
  | "assistant"
  | "disease"
  | "marketplace"
  | "experts"
  | "knowledge"
  | "dashboard"
  | "about";

export type ProductCategory =
  | "all"
  | "seeds"
  | "vegetables"
  | "tools"
  | "fertilizers"
  | "pesticides"
  | "medicines";

export interface Product {
  id: string;
  category: Exclude<ProductCategory, "all">;
  priceInr: number;
  unit: string;
  imageUrl?: string;
  svgVariant: "seeds" | "vegetable" | "tools" | "fertilizer" | "pesticide" | "medicine";
  name: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
  language: LanguageCode;
}

export interface DiseaseAnalysisResult {
  imageQualityNote?: string;
  visibleSymptoms?: string[];
  possibleConditions?: Array<{ name: string; likelihoodNote: string }>;
  possibleCauses?: string[];
  treatmentSuggestions?: string[];
  preventiveMeasures?: string[];
  expertVerificationAdvice?: string;
}

export interface SavedRecommendation {
  id: string;
  source: "assistant" | "disease";
  title: string;
  summary: string;
  crop?: string;
  createdAt: string;
}

export interface DemoOrder {
  id: string;
  items: Array<{ productId: string; name: string; quantity: number; priceInr: number }>;
  totalInr: number;
  customerName: string;
  villageCity: string;
  phone: string;
  paymentMethod: "cod" | "upi-demo";
  createdAt: string;
}

export interface ExpertCallbackRequest {
  id: string;
  expertName: string;
  farmerName: string;
  mobile: string;
  cropName: string;
  problemDescription: string;
  preferredTime: string;
  createdAt: string;
}

export interface FarmerProfile {
  name: string;
  districtState: string;
  farmSizeAcres: string;
  irrigationType: string;
  selectedCrops: string[];
}

export interface ExpertProfile {
  id: string;
  name: string;
  avatarUrl?: string;
  avatarVariant: "photo" | "female-scientist" | "soil-specialist";
  specialization: Record<LanguageCode, string>;
  experienceYears: number;
  availability: Record<LanguageCode, string>;
  languages: string;
}

export interface KnowledgeArticle {
  id: string;
  topicKey: string;
  title: Record<LanguageCode, string>;
  summary: Record<LanguageCode, string>;
  readTime: string;
  keyPoints: Record<LanguageCode, string[]>;
  aiPrompt: Record<LanguageCode, string>;
}

export interface WeatherData {
  source: "live" | "sample";
  hub: string;
  state: string;
  temperatureC: number;
  humidityPercent: number;
  windKmh: number;
  rainChancePercent: number;
  maxTempC: number;
  minTempC: number;
  updatedAt: string;
}
