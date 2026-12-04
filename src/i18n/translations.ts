import type { LanguageCode } from "../types";

export const LANGUAGE_OPTIONS: Array<{
  code: LanguageCode;
  nativeLabel: string;
  englishLabel: string;
  speechLocale: string;
  dir: "ltr" | "rtl";
}> = [
  { code: "en", nativeLabel: "English", englishLabel: "English", speechLocale: "en-IN", dir: "ltr" },
  { code: "hi", nativeLabel: "हिन्दी", englishLabel: "Hindi", speechLocale: "hi-IN", dir: "ltr" },
  { code: "mr", nativeLabel: "मराठी", englishLabel: "Marathi", speechLocale: "mr-IN", dir: "ltr" },
  { code: "te", nativeLabel: "తెలుగు", englishLabel: "Telugu", speechLocale: "te-IN", dir: "ltr" },
  { code: "bho", nativeLabel: "भोजपुरी", englishLabel: "Bhojpuri", speechLocale: "hi-IN", dir: "ltr" },
  { code: "ur", nativeLabel: "اردو", englishLabel: "Urdu", speechLocale: "ur-PK", dir: "rtl" },
];

export interface UIStrings {
  brandName: string;
  brandSub: string;
  nav: {
    home: string;
    assistant: string;
    disease: string;
    marketplace: string;
    experts: string;
    knowledge: string;
    dashboard: string;
    about: string;
  };
  hero: {
    kicker: string;
    headline: string;
    tagline: string;
    subtext: string;
    ctaAssistant: string;
    ctaProducts: string;
    ctaExpert: string;
    highlight1Title: string;
    highlight1Desc: string;
    highlight2Title: string;
    highlight2Desc: string;
    highlight3Title: string;
    highlight3Desc: string;
  };
  assistant: {
    title: string;
    subtitle: string;
    placeholder: string;
    send: string;
    listening: string;
    voiceAsk: string;
    listenAnswer: string;
    stopAudio: string;
    saveTip: string;
    savedToast: string;
    clearChat: string;
    quickTitle: string;
    examples: string[];
    welcomeMessage: string;
    thinking: string;
    cautionNote: string;
  };
  disease: {
    title: string;
    subtitle: string;
    selectCrop: string;
    notesLabel: string;
    notesPlaceholder: string;
    uploadTitle: string;
    uploadHint: string;
    loadSample: string;
    analyzeBtn: string;
    analyzing: string;
    disclaimer: string;
    symptomsTitle: string;
    conditionsTitle: string;
    causesTitle: string;
    treatmentTitle: string;
    preventionTitle: string;
    expertTitle: string;
    saveReport: string;
    listenReport: string;
  };
  marketplace: {
    title: string;
    subtitle: string;
    demoBanner: string;
    searchPlaceholder: string;
    addToCart: string;
    cartTitle: string;
    emptyCart: string;
    browseProducts: string;
    subtotal: string;
    total: string;
    checkoutTitle: string;
    nameLabel: string;
    villageLabel: string;
    phoneLabel: string;
    paymentLabel: string;
    codOption: string;
    upiOption: string;
    placeOrder: string;
    orderConfirmed: string;
    categories: {
      all: string;
      seeds: string;
      vegetables: string;
      tools: string;
      fertilizers: string;
      pesticides: string;
      medicines: string;
    };
  };
  experts: {
    title: string;
    subtitle: string;
    demoNotice: string;
    experienceSuffix: string;
    requestCallback: string;
    formTitle: string;
    farmerName: string;
    mobileNumber: string;
    cropName: string;
    problemDesc: string;
    preferredTime: string;
    timeOptions: string[];
    submitBtn: string;
    successTitle: string;
    successDesc: string;
  };
  knowledge: {
    title: string;
    subtitle: string;
    weatherTitle: string;
    mandiTitle: string;
    sampleMandiLabel: string;
    liveWeatherLabel: string;
    sampleWeatherLabel: string;
    readGuide: string;
    askAiAbout: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    profileTitle: string;
    saveProfile: string;
    cropsTitle: string;
    savedAiTitle: string;
    recentChatTitle: string;
    ordersTitle: string;
    callbacksTitle: string;
    emptyState: string;
    resetDemo: string;
  };
  about: {
    title: string;
    mission: string;
    story: string;
    faqTitle: string;
    contactTitle: string;
    contactSubmit: string;
    contactSuccess: string;
  };
  footer: {
    tagline: string;
    developedBy: string;
    event: string;
    disclaimer: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, UIStrings> = {
  en: {
    brandName: "Fasal Setu",
    brandSub: "फसल सेतु",
    nav: {
      home: "Home",
      assistant: "AI Crop Assistant",
      disease: "Disease Detection",
      marketplace: "Marketplace",
      experts: "Crop Experts",
      knowledge: "Farming Knowledge",
      dashboard: "Farmer Dashboard",
      about: "About Us",
    },
    hero: {
      kicker: "Innovation Carnival 2026 · Smart Agriculture Platform",
      headline: "Smart Farming, Better Harvest, Brighter Future.",
      tagline: "Make growing food as easy as ordering food.",
      subtext:
        "Multilingual AI crop advice, leaf disease screening, curated farming inputs, and agronomy knowledge built for Indian farmers.",
      ctaAssistant: "AI Crop Assistant",
      ctaProducts: "Buy Farming Products",
      ctaExpert: "Talk to Crop Expert",
      highlight1Title: "6 Indian Languages",
      highlight1Desc: "Ask by text or voice in English, Hindi, Marathi, Telugu, Bhojpuri, or Urdu.",
      highlight2Title: "Leaf Photo Screening",
      highlight2Desc: "Upload a crop photo for preliminary symptom analysis and practical care steps.",
      highlight3Title: "Farmer Dashboard",
      highlight3Desc: "Keep your crops, saved AI tips, orders, and consultation requests in one place.",
    },
    assistant: {
      title: "AI Crop Assistant",
      subtitle: "Ask any question about crop care, fertilizers, pests, irrigation, or sowing seasons.",
      placeholder: "Ask about yellow tomato leaves, wheat pests, rice fertilizer...",
      send: "Ask AI",
      listening: "Listening...",
      voiceAsk: "Voice Input",
      listenAnswer: "Listen",
      stopAudio: "Stop",
      saveTip: "Save to Dashboard",
      savedToast: "Saved to your Farmer Dashboard.",
      clearChat: "New Chat",
      quickTitle: "Common Farmer Questions",
      examples: [
        "Why are my tomato leaves turning yellow?",
        "How can I protect my wheat crop from insects?",
        "Which fertilizer is suitable for rice?",
        "What is the best time to sow mustard?",
        "How can I improve soil fertility?",
      ],
      welcomeMessage:
        "Namaste! I am your Fasal Setu AI Crop Assistant. Ask any question in your chosen language using text or microphone.",
      thinking: "Analyzing your crop question...",
      cautionNote:
        "AI responses provide preliminary agricultural guidance. Confirm chemical treatments with a local Krishi Vigyan Kendra or crop expert.",
    },
    disease: {
      title: "AI Crop Disease Detection",
      subtitle: "Upload a clear photograph of an affected leaf or crop for preliminary AI visual screening.",
      selectCrop: "Select Crop",
      notesLabel: "Additional Field Observation (optional)",
      notesPlaceholder: "e.g., Spots started on lower leaves after recent rain...",
      uploadTitle: "Upload Crop or Leaf Photograph",
      uploadHint: "JPG, PNG, or WebP up to 5 MB",
      loadSample: "Try Sample Tomato Leaf",
      analyzeBtn: "Analyze Leaf Photo",
      analyzing: "Inspecting leaf symptoms...",
      disclaimer:
        "Preliminary Screening Notice: AI visual identification is not a laboratory diagnosis. Please verify with a qualified agricultural expert or local Krishi Vigyan Kendra before spraying.",
      symptomsTitle: "Visible Symptoms Observed",
      conditionsTitle: "Possible Conditions (Preliminary)",
      causesTitle: "Possible Causes",
      treatmentTitle: "Practical Management & Treatment",
      preventionTitle: "Preventive Measures",
      expertTitle: "Expert Verification Guidance",
      saveReport: "Save Report to Dashboard",
      listenReport: "Read Report Aloud",
    },
    marketplace: {
      title: "Buy Farming Products",
      subtitle: "Seeds, organic inputs, tools, and crop care products priced in Indian Rupees.",
      demoBanner:
        "Demo Catalog Notice: Products, prices, and checkout orders shown here are sample demonstration items with no live inventory or real payment processing.",
      searchPlaceholder: "Search seeds, fertilizers, tools...",
      addToCart: "Add to Cart",
      cartTitle: "Your Farming Cart",
      emptyCart: "Your cart is currently empty. Add seeds, fertilizers, or farming tools to preview an order.",
      browseProducts: "Browse Products",
      subtotal: "Subtotal",
      total: "Estimated Total",
      checkoutTitle: "Demo Order Details",
      nameLabel: "Farmer Name",
      villageLabel: "Village / District",
      phoneLabel: "10-Digit Mobile Number",
      paymentLabel: "Demo Payment Option",
      codOption: "Cash on Delivery (Demo)",
      upiOption: "UPI on Delivery (Demo)",
      placeOrder: "Place Demo Order",
      orderConfirmed: "Demo order saved to your Farmer Dashboard!",
      categories: {
        all: "All Products",
        seeds: "Seeds",
        vegetables: "Vegetables",
        tools: "Farming Tools",
        fertilizers: "Fertilizers",
        pesticides: "Organic Pesticides",
        medicines: "Plant Medicines",
      },
    },
    experts: {
      title: "Talk to Crop Doctors",
      subtitle: "Connect with sample agricultural advisor profiles for crop health and soil planning.",
      demoNotice:
        "Demo Directory Notice: Advisor profiles shown below are illustrative sample profiles for demonstration. Submitted callback requests are saved locally to your Farmer Dashboard.",
      experienceSuffix: "yrs experience",
      requestCallback: "Request Callback",
      formTitle: "Schedule a Callback Request",
      farmerName: "Farmer Name",
      mobileNumber: "Mobile Number (10 digits)",
      cropName: "Crop Name",
      problemDesc: "Describe Crop Problem",
      preferredTime: "Preferred Contact Time",
      timeOptions: ["Morning (8:00 AM – 11:00 AM)", "Afternoon (12:00 PM – 4:00 PM)", "Evening (4:00 PM – 7:00 PM)"],
      submitBtn: "Submit Callback Request",
      successTitle: "Demo Callback Request Recorded",
      successDesc: "Your sample consultation request has been saved in your Farmer Dashboard.",
    },
    knowledge: {
      title: "Farming Knowledge & Updates",
      subtitle: "Practical guides on modern agronomy, soil care, government schemes, regional weather, and mandi rates.",
      weatherTitle: "Regional Weather Advisory",
      mandiTitle: "Mandi Price Reference",
      sampleMandiLabel: "Sample Reference Rates (Demo Data) · ₹ / Quintal",
      liveWeatherLabel: "Live Open-Meteo Forecast",
      sampleWeatherLabel: "Sample Weather Data",
      readGuide: "Read Guide",
      askAiAbout: "Ask AI Assistant About This",
    },
    dashboard: {
      title: "Farmer Dashboard",
      subtitle: "Your personal farm workspace saved locally on this device (ready for future cloud sync).",
      profileTitle: "Farmer Profile",
      saveProfile: "Save Profile",
      cropsTitle: "My Selected Crops",
      savedAiTitle: "Saved AI Recommendations",
      recentChatTitle: "Recent Assistant Conversations",
      ordersTitle: "Demo Marketplace Orders",
      callbacksTitle: "Expert Callback Requests",
      emptyState: "Nothing saved here yet.",
      resetDemo: "Reset Local Data",
    },
    about: {
      title: "About Fasal Setu",
      mission: "Bridging Indian farms with accessible artificial intelligence and practical agronomy.",
      story:
        "Developed by Vineet Kr. Yadav (B.Tech 1st Year) for Innovation Carnival 2026, Fasal Setu brings multilingual crop guidance, visual leaf screening, curated farming knowledge, and agri-input discovery into a single farmer-friendly interface.",
      faqTitle: "Frequently Asked Questions",
      contactTitle: "Contact Project Team",
      contactSubmit: "Send Message",
      contactSuccess: "Thank you! Your message has been recorded in this demo.",
    },
    footer: {
      tagline: "Connecting Farmers with Smart Technology.",
      developedBy: "Developed by: Vineet Kr. Yadav",
      event: "B.Tech 1st Year | Innovation Carnival 2026",
      disclaimer:
        "Educational Innovation Carnival 2026 prototype. AI advice is preliminary; verify agricultural treatments with certified experts.",
    },
  },

  hi: {
    brandName: "फसल सेतु",
    brandSub: "Fasal Setu",
    nav: {
      home: "होम",
      assistant: "AI फसल सहायक",
      disease: "रोग पहचान",
      marketplace: "कृषि बाज़ार",
      experts: "फसल विशेषज्ञ",
      knowledge: "कृषि ज्ञान",
      dashboard: "किसान डैशबोर्ड",
      about: "हमारे बारे में",
    },
    hero: {
      kicker: "इनोवेशन कार्निवल 2026 · स्मार्ट कृषि मंच",
      headline: "स्मार्ट खेती, बेहतर फसल, उज्ज्वल भविष्य।",
      tagline: "खाना उगाना, खाना मंगाने जितना आसान बनाएं।",
      subtext:
        "भारतीय किसानों के लिए बहुभाषी AI फसल सलाह, पत्ती रोग जांच, कृषि उत्पाद बाज़ार और खेती की जानकारी एक ही स्थान पर।",
      ctaAssistant: "AI फसल सहायक",
      ctaProducts: "कृषि उत्पाद खरीदें",
      ctaExpert: "फसल विशेषज्ञ से बात करें",
      highlight1Title: "6 भारतीय भाषाएं",
      highlight1Desc: "अंग्रेजी, हिंदी, मराठी, तेलुगु, भोजपुरी या उर्दू में लिखकर या बोलकर पूछें।",
      highlight2Title: "पत्ती फोटो जांच",
      highlight2Desc: "फसल की पत्ती की फोटो अपलोड करें और शुरुआती लक्षण व देखभाल के उपाय जानें।",
      highlight3Title: "किसान डैशबोर्ड",
      highlight3Desc: "अपनी फसलें, सहेजे गए AI सुझाव, ऑर्डर और विशेषज्ञ अनुरोध एक जगह देखें।",
    },
    assistant: {
      title: "AI फसल सहायक",
      subtitle: "फसल की देखभाल, खाद, कीट, सिंचाई या बुवाई के समय से जुड़ा कोई भी प्रश्न पूछें।",
      placeholder: "टमाटर के पीले पत्तों, गेहूं के कीट या धान की खाद के बारे में पूछें...",
      send: "AI से पूछें",
      listening: "सुन रहे हैं...",
      voiceAsk: "बोलकर पूछें",
      listenAnswer: "सुनें",
      stopAudio: "रोकें",
      saveTip: "डैशबोर्ड में सहेजें",
      savedToast: "किसान डैशबोर्ड में सहेजा गया।",
      clearChat: "नई बातचीत",
      quickTitle: "किसानों के आम सवाल",
      examples: [
        "मेरे टमाटर के पत्ते पीले क्यों हो रहे हैं?",
        "मैं अपनी गेहूं की फसल को कीड़ों से कैसे बचाऊं?",
        "धान के लिए कौन सी खाद उपयुक्त है?",
        "सरसों बोने का सबसे अच्छा समय क्या है?",
        "मिट्टी की उपजाऊ शक्ति कैसे बढ़ाएं?",
      ],
      welcomeMessage:
        "नमस्ते! मैं आपका फसल सेतु AI फसल सहायक हूं। अपनी चुनी हुई भाषा में लिखकर या माइक से सवाल पूछें।",
      thinking: "आपकी फसल की समस्या का विश्लेषण हो रहा है...",
      cautionNote:
        "AI सलाह प्रारंभिक मार्गदर्शन के लिए है। किसी भी रासायनिक छिड़काव से पहले कृषि विज्ञान केंद्र या विशेषज्ञ से पुष्टि करें।",
    },
    disease: {
      title: "AI फसल रोग पहचान",
      subtitle: "प्रारंभिक AI जांच के लिए प्रभावित पत्ती या फसल की साफ फोटो अपलोड करें।",
      selectCrop: "फसल चुनें",
      notesLabel: "अतिरिक्त जानकारी (वैकल्पिक)",
      notesPlaceholder: "जैसे: बारिश के बाद निचली पत्तियों पर धब्बे दिखे...",
      uploadTitle: "फसल या पत्ती की फोटो अपलोड करें",
      uploadHint: "JPG, PNG या WebP (अधिकतम 5 MB)",
      loadSample: "सैंपल टमाटर पत्ती आज़माएं",
      analyzeBtn: "पत्ती की जांच करें",
      analyzing: "पत्ती के लक्षण जांचे जा रहे हैं...",
      disclaimer:
        "प्रारंभिक जांच सूचना: AI द्वारा पहचान प्रयोगशाला जांच नहीं है। उपचार से पहले कृषि विशेषज्ञ या स्थानीय कृषि विज्ञान केंद्र से सलाह लें।",
      symptomsTitle: "दिखाई देने वाले लक्षण",
      conditionsTitle: "संभावित समस्याएं (प्रारंभिक)",
      causesTitle: "संभावित कारण",
      treatmentTitle: "व्यावहारिक उपचार और प्रबंधन",
      preventionTitle: "रोकथाम के उपाय",
      expertTitle: "विशेषज्ञ सलाह",
      saveReport: "रिपोर्ट डैशबोर्ड में सहेजें",
      listenReport: "रिपोर्ट सुनें",
    },
    marketplace: {
      title: "कृषि उत्पाद खरीदें",
      subtitle: "बीज, जैविक खाद, कृषि औजार और पौध संरक्षण उत्पाद भारतीय रुपये (₹) में।",
      demoBanner:
        "डेमो कैटलॉग सूचना: यहां दिखाए गए उत्पाद, कीमतें और ऑर्डर केवल प्रदर्शन (Demo) के लिए हैं। वास्तविक डिलीवरी या भुगतान सक्रिय नहीं है।",
      searchPlaceholder: "बीज, खाद, औजार खोजें...",
      addToCart: "कार्ट में जोड़ें",
      cartTitle: "आपका कृषि कार्ट",
      emptyCart: "आपका कार्ट खाली है। ऑर्डर देखने के लिए बीज, खाद या औजार जोड़ें।",
      browseProducts: "उत्पाद देखें",
      subtotal: "उप-योग",
      total: "अनुमानित कुल",
      checkoutTitle: "डेमो ऑर्डर विवरण",
      nameLabel: "किसान का नाम",
      villageLabel: "गांव / जिला",
      phoneLabel: "10 अंकों का मोबाइल नंबर",
      paymentLabel: "डेमो भुगतान विकल्प",
      codOption: "डिलीवरी पर नकद (डेमो)",
      upiOption: "डिलीवरी पर UPI (डेमो)",
      placeOrder: "डेमो ऑर्डर करें",
      orderConfirmed: "डेमो ऑर्डर किसान डैशबोर्ड में सहेजा गया!",
      categories: {
        all: "सभी उत्पाद",
        seeds: "बीज",
        vegetables: "सब्जियां",
        tools: "कृषि औजार",
        fertilizers: "उर्वरक (खाद)",
        pesticides: "जैविक कीटनाशक",
        medicines: "पौध दवाइयां",
      },
    },
    experts: {
      title: "फसल डॉक्टर से बात करें",
      subtitle: "फसल स्वास्थ्य और मिट्टी प्रबंधन के लिए नमूना कृषि विशेषज्ञ प्रोफाइल देखें।",
      demoNotice:
        "डेमो निर्देशिका सूचना: नीचे दिए गए विशेषज्ञ प्रोफाइल केवल प्रदर्शन के लिए हैं। कॉल बैक अनुरोध आपके स्थानीय किसान डैशबोर्ड में सहेजे जाते हैं।",
      experienceSuffix: "वर्ष अनुभव",
      requestCallback: "कॉल बैक अनुरोध करें",
      formTitle: "कॉल बैक फॉर्म भरें",
      farmerName: "किसान का नाम",
      mobileNumber: "मोबाइल नंबर (10 अंक)",
      cropName: "फसल का नाम",
      problemDesc: "समस्या का विवरण",
      preferredTime: "संपर्क का पसंदीदा समय",
      timeOptions: ["सुबह (8:00 – 11:00 बजे)", "दोपहर (12:00 – 4:00 बजे)", "शाम (4:00 – 7:00 बजे)"],
      submitBtn: "अनुरोध भेजें",
      successTitle: "डेमो कॉल बैक अनुरोध दर्ज हुआ",
      successDesc: "आपका अनुरोध किसान डैशबोर्ड में सहेज लिया गया है।",
    },
    knowledge: {
      title: "कृषि ज्ञान और समाचार",
      subtitle: "आधुनिक खेती, जैविक कृषि, सरकारी योजनाएं, मौसम जानकारी और मंडी भाव।",
      weatherTitle: "क्षेत्रीय मौसम सलाह",
      mandiTitle: "मंडी भाव संदर्भ",
      sampleMandiLabel: "नमूना संदर्भ दरें (डेमो डेटा) · ₹ / क्विंटल",
      liveWeatherLabel: "लाइव मौसम पूर्वानुमान",
      sampleWeatherLabel: "नमूना मौसम डेटा",
      readGuide: "पूरा लेख पढ़ें",
      askAiAbout: "AI सहायक से इस बारे में पूछें",
    },
    dashboard: {
      title: "किसान डैशबोर्ड",
      subtitle: "आपका व्यक्तिगत खेती डेटा इस डिवाइस में सुरक्षित है।",
      profileTitle: "किसान प्रोफाइल",
      saveProfile: "प्रोफाइल सहेजें",
      cropsTitle: "मेरी चुनी हुई फसलें",
      savedAiTitle: "सहेजे गए AI सुझाव",
      recentChatTitle: "हाल की चैट बातचीत",
      ordersTitle: "डेमो कृषि ऑर्डर",
      callbacksTitle: "विशेषज्ञ कॉल बैक अनुरोध",
      emptyState: "अभी यहां कोई डेटा नहीं है।",
      resetDemo: "डेटा रीसेट करें",
    },
    about: {
      title: "फसल सेतु के बारे में",
      mission: "भारतीय खेतों को सरल आर्टिफिशियल इंटेलिजेंस और व्यावहारिक कृषि विज्ञान से जोड़ना।",
      story:
        "इनोवेशन कार्निवल 2026 के लिए विनीत कुमार यादव (B.Tech प्रथम वर्ष) द्वारा विकसित, फसल सेतु बहुभाषी फसल सहायता, पत्ती रोग जांच और कृषि ज्ञान को एक आसान मंच पर लाता है।",
      faqTitle: "अक्सर पूछे जाने वाले प्रश्न",
      contactTitle: "प्रोजेक्ट टीम से संपर्क करें",
      contactSubmit: "संदेश भेजें",
      contactSuccess: "धन्यवाद! आपका संदेश इस डेमो में सहेजा गया है।",
    },
    footer: {
      tagline: "किसानों को स्मार्ट तकनीक से जोड़ना।",
      developedBy: "निर्माता: विनीत कुमार यादव (Vineet Kr. Yadav)",
      event: "B.Tech प्रथम वर्ष | इनोवेशन कार्निवल 2026",
      disclaimer:
        "इनोवेशन कार्निवल 2026 शैक्षणिक प्रोटोटाइप। AI सलाह प्रारंभिक है; उपचार से पहले प्रमाणित विशेषज्ञ से सलाह लें।",
    },
  },

  mr: {
    brandName: "फसल सेतु",
    brandSub: "Fasal Setu",
    nav: {
      home: "मुख्यपृष्ठ",
      assistant: "AI पीक सहाय्यक",
      disease: "रोग तपासणी",
      marketplace: "शेतकरी बाजार",
      experts: "पीक तज्ज्ञ",
      knowledge: "शेती ज्ञान",
      dashboard: "शेतकरी डॅशबोर्ड",
      about: "आमच्याबद्दल",
    },
    hero: {
      kicker: "इनोव्हेशन कार्निव्हल 2026 · स्मार्ट शेती मंच",
      headline: "स्मार्ट शेती, उत्तम पीक, उज्ज्वल भविष्य.",
      tagline: "अन्न पिकवणे अन्न मागवण्याइतके सोपे करा.",
      subtext:
        "भारतीय शेतकऱ्यांसाठी बहुभाषिक AI पीक सल्ला, पानांचे रोग परीक्षण, शेती साहित्य बाजार आणि शेती माहिती एकाच ठिकाणी.",
      ctaAssistant: "AI पीक सहाय्यक",
      ctaProducts: "शेती साहित्य खरेदी करा",
      ctaExpert: "पीक तज्ज्ञांशी बोला",
      highlight1Title: "6 भारतीय भाषा",
      highlight1Desc: "इंग्रजी, हिंदी, मराठी, तेलुगु, भोजपुरी किंवा उर्दूमध्ये टाइप करून किंवा बोलून विचारा.",
      highlight2Title: "पानांच्या फोटोची तपासणी",
      highlight2Desc: "पिकाच्या पानाचा फोटो अपलोड करा आणि प्राथमिक लक्षणे व उपाय जाणून घ्या.",
      highlight3Title: "शेतकरी डॅशबोर्ड",
      highlight3Desc: "तुमची पिके, जतन केलेले AI सल्ले, ऑर्डर्स आणि तज्ज्ञ विनंत्या एकाच ठिकाणी.",
    },
    assistant: {
      title: "AI पीक सहाय्यक",
      subtitle: "पीक काळजी, खते, कीड नियंत्रण, सिंचन किंवा पेरणी हंगामाबद्दल कोणताही प्रश्न विचारा.",
      placeholder: "टोमॅटोची पाने पिवळी पडणे, गव्हावरील कीड किंवा भाताचे खत विचारा...",
      send: "AI ला विचारा",
      listening: "ऐकत आहे...",
      voiceAsk: "बोलून विचारा",
      listenAnswer: "ऐका",
      stopAudio: "थांबवा",
      saveTip: "डॅशबोर्डमध्ये जतन करा",
      savedToast: "शेतकरी डॅशबोर्डमध्ये जतन केले.",
      clearChat: "नवीन संवाद",
      quickTitle: "शेतकऱ्यांचे सामान्य प्रश्न",
      examples: [
        "माझ्या टोमॅटोची पाने पिवळी का पडत आहेत?",
        "गव्हाच्या पिकाचे किडींपासून संरक्षण कसे करावे?",
        "भात पिकासाठी कोणते खत योग्य आहे?",
        "मोहरी पेरणीची योग्य वेळ कोणती?",
        "जमिनीची सुपीकता कशी वाढवावी?",
      ],
      welcomeMessage:
        "नमस्कार! मी फसल सेतु AI पीक सहाय्यक आहे. तुमच्या निवडलेल्या भाषेत टाइप करून किंवा माइकद्वारे प्रश्न विचारा.",
      thinking: "तुमच्या पीक प्रश्नाचे विश्लेषण सुरू आहे...",
      cautionNote:
        "AI सल्ला प्राथमिक मार्गदर्शनासाठी आहे. रासायनिक फवारणीपूर्वी कृषी विज्ञान केंद्र किंवा तज्ज्ञांचा सल्ला घ्या.",
    },
    disease: {
      title: "AI पीक रोग तपासणी",
      subtitle: "प्राथमिक AI तपासणीसाठी रोगग्रस्त पानाचा स्पष्ट फोटो अपलोड करा.",
      selectCrop: "पीक निवडा",
      notesLabel: "अधिक माहिती (ऐच्छिक)",
      notesPlaceholder: "उदा. पावसाळ्यानंतर खालच्या पानांवर ठिपके दिसले...",
      uploadTitle: "पीक किंवा पानाचा फोटो अपलोड करा",
      uploadHint: "JPG, PNG किंवा WebP (कमाल 5 MB)",
      loadSample: "नमुना टोमॅटो पान वापरा",
      analyzeBtn: "पानाची तपासणी करा",
      analyzing: "पानांवरील लक्षणे तपासत आहे...",
      disclaimer:
        "प्राथमिक तपासणी सूचना: AI निदान अंतिम प्रयोगशाळा चाचणी नाही. उपचारापूर्वी कृषी तज्ज्ञांची खात्री करा.",
      symptomsTitle: "दिसणारी लक्षणे",
      conditionsTitle: "संभाव्य स्थिती (प्राथमिक)",
      causesTitle: "संभाव्य कारणे",
      treatmentTitle: "व्यावहारिक उपाय आणि व्यवस्थापन",
      preventionTitle: "प्रतिबंधात्मक उपाय",
      expertTitle: "तज्ज्ञ सल्ला",
      saveReport: "अहवाल जतन करा",
      listenReport: "अहवाल ऐका",
    },
    marketplace: {
      title: "शेती साहित्य खरेदी करा",
      subtitle: "बियाणे, सेंद्रिय खते, अवजारे आणि पीक संरक्षण उत्पादने भारतीय रुपयांत (₹).",
      demoBanner:
        "डेमो कॅटलॉग सूचना: येथील उत्पादने, किमती आणि ऑर्डर्स केवळ प्रात्यक्षिकासाठी (Demo) आहेत.",
      searchPlaceholder: "बियाणे, खते, अवजारे शोधा...",
      addToCart: "कार्टमध्ये जोडा",
      cartTitle: "तुमचे शेती कार्ट",
      emptyCart: "तुमचे कार्ट रिकामे आहे. ऑर्डर पाहण्यासाठी उत्पादने जोडा.",
      browseProducts: "उत्पादने पहा",
      subtotal: "उप-एकूण",
      total: "अंदाजित एकूण",
      checkoutTitle: "डेमो ऑर्डर तपशील",
      nameLabel: "शेतकऱ्याचे नाव",
      villageLabel: "गाव / जिल्हा",
      phoneLabel: "10 अंकी मोबाइल क्रमांक",
      paymentLabel: "डेमो पेमेंट पर्याय",
      codOption: "कॅश ऑन डिलिव्हरी (डेमो)",
      upiOption: "UPI डिलिव्हरीवर (डेमो)",
      placeOrder: "डेमो ऑर्डर नोंदवा",
      orderConfirmed: "डेमो ऑर्डर शेतकरी डॅशबोर्डमध्ये जतन झाली!",
      categories: {
        all: "सर्व उत्पादने",
        seeds: "बियाणे",
        vegetables: "भाजीपाला",
        tools: "शेती अवजारे",
        fertilizers: "खते",
        pesticides: "सेंद्रिय कीटकनाशके",
        medicines: "वनस्पती औषधे",
      },
    },
    experts: {
      title: "पीक डॉक्टरांशी बोला",
      subtitle: "पीक आरोग्य आणि माती व्यवस्थापनासाठी नमुना कृषी सल्लागार प्रोफाइल पहा.",
      demoNotice:
        "डेमो निर्देशिका सूचना: खालील तज्ज्ञ प्रोफाइल केवळ प्रात्यक्षिकासाठी आहेत. कॉलबॅक विनंत्या तुमच्या स्थानिक डॅशबोर्डमध्ये जतन होतात.",
      experienceSuffix: "वर्षे अनुभव",
      requestCallback: "कॉलबॅक विनंती करा",
      formTitle: "कॉलबॅक विनंती फॉर्म",
      farmerName: "शेतकऱ्याचे नाव",
      mobileNumber: "मोबाइल क्रमांक (10 अंक)",
      cropName: "पिकाचे नाव",
      problemDesc: "समस्येचे वर्णन",
      preferredTime: "संपर्काची सोयीची वेळ",
      timeOptions: ["सकाळ (8:00 – 11:00)", "दुपार (12:00 – 4:00)", "संध्याकाळ (4:00 – 7:00)"],
      submitBtn: "विनंती सबमिट करा",
      successTitle: "डेमो कॉलबॅक विनंती नोंदवली",
      successDesc: "तुमची विनंती शेतकरी डॅशबोर्डमध्ये जतन झाली आहे.",
    },
    knowledge: {
      title: "शेती ज्ञान आणि बातम्या",
      subtitle: "आधुनिक शेती तंत्र, सेंद्रिय शेती, सरकारी योजना, हवामान आणि बाजारभाव.",
      weatherTitle: "प्रादेशिक हवामान माहिती",
      mandiTitle: "बाजारभाव संदर्भ",
      sampleMandiLabel: "नमुना बाजारभाव (डेमो डेटा) · ₹ / क्विंटल",
      liveWeatherLabel: "थेट हवामान अंदाज",
      sampleWeatherLabel: "नमुना हवामान डेटा",
      readGuide: "मार्गदर्शक वाचा",
      askAiAbout: "AI सहाय्यकाला याबद्दल विचारा",
    },
    dashboard: {
      title: "शेतकरी डॅशबोर्ड",
      subtitle: "तुमची वैयक्तिक शेती माहिती या डिव्हाइसवर जतन केली आहे.",
      profileTitle: "शेतकरी प्रोफाइल",
      saveProfile: "प्रोफाइल जतन करा",
      cropsTitle: "निवडलेली पिके",
      savedAiTitle: "जतन केलेले AI सल्ले",
      recentChatTitle: "मागील चॅट संवाद",
      ordersTitle: "डेमो बाजार ऑर्डर्स",
      callbacksTitle: "तज्ज्ञ कॉलबॅक विनंत्या",
      emptyState: "अद्याप कोणतीही माहिती जतन केलेली नाही.",
      resetDemo: "डेटा रीसेट करा",
    },
    about: {
      title: "फसल सेतु बद्दल",
      mission: "भारतीय शेतीला सुलभ कृत्रिम बुद्धिमत्ता आणि व्यावहारिक कृषी विज्ञानाशी जोडणे.",
      story:
        "इनोव्हेशन कार्निव्हल 2026 साठी विनीत कुमार यादव (B.Tech प्रथम वर्ष) यांनी विकसित केलेला फसल सेतु शेतकऱ्यांसाठी बहुभाषिक AI मदत आणि शेती साधने एकत्र आणतो.",
      faqTitle: "नेहमी विचारले जाणारे प्रश्न",
      contactTitle: "प्रकल्प टीमशी संपर्क साधा",
      contactSubmit: "संदेश पाठवा",
      contactSuccess: "धन्यवाद! तुमचा संदेश या डेमोमध्ये नोंदवला गेला आहे.",
    },
    footer: {
      tagline: "शेतकऱ्यांना स्मार्ट तंत्रज्ञानाशी जोडत आहे.",
      developedBy: "निर्मिती: विनीत कुमार यादव (Vineet Kr. Yadav)",
      event: "B.Tech प्रथम वर्ष | इनोव्हेशन कार्निव्हल 2026",
      disclaimer:
        "शैक्षणिक इनोव्हेशन कार्निव्हल 2026 प्रोटोटाइप. AI सल्ला प्राथमिक आहे; उपचारापूर्वी तज्ज्ञांचा सल्ला घ्या.",
    },
  },

  te: {
    brandName: "ఫసల్ సేతు",
    brandSub: "Fasal Setu",
    nav: {
      home: "హోమ్",
      assistant: "AI పంట సహాయకుడు",
      disease: "వ్యాధి గుర్తింపు",
      marketplace: "వ్యవసాయ మార్కెట్",
      experts: "పంట నిపుణులు",
      knowledge: "వ్యవసాయ జ్ఞానం",
      dashboard: "రైతు డాష్‌బోర్డ్",
      about: "మా గురించి",
    },
    hero: {
      kicker: "ఇన్నోవేషన్ కార్నివాల్ 2026 · స్మార్ట్ వ్యవసాయ వేదిక",
      headline: "స్మార్ట్ వ్యవసాయం, మెరుగైన పంట, ఉజ్వల భవిష్యత్తు.",
      tagline: "ఆహారం పండించడాన్ని ఆహారం ఆర్డర్ చేసినంత సులభం చేయండి.",
      subtext:
        "భారతీయ రైతుల కోసం బహుభాషా AI పంట సలహాలు, ఆకు వ్యాధి పరిశీలన, వ్యవసాయ ఉత్పత్తులు మరియు సమాచారం ఒకే వేదికపై.",
      ctaAssistant: "AI పంట సహాయకుడు",
      ctaProducts: "వ్యవసాయ ఉత్పత్తులు కొనండి",
      ctaExpert: "పంట నిపుణులతో మాట్లాడండి",
      highlight1Title: "6 భారతీయ భాషలు",
      highlight1Desc: "ఇంగ్లీష్, హిందీ, మరాఠీ, తెలుగు, భోజ్‌పురి లేదా ఉర్దూలో టైప్ చేసి లేదా మాట్లాడి అడగండి.",
      highlight2Title: "ఆకు ఫోటో పరీక్ష",
      highlight2Desc: "పంట ఆకు ఫోటోను అప్‌లోడ్ చేసి ప్రాథమిక లక్షణాలు మరియు జాగ్రత్తలు తెలుసుకోండి.",
      highlight3Title: "రైతు డాష్‌బోర్డ్",
      highlight3Desc: "మీ పంటలు, సేవ్ చేసిన AI సూచనలు, ఆర్డర్లు మరియు అభ్యర్థనలు ఒకే చోట.",
    },
    assistant: {
      title: "AI పంట సహాయకుడు",
      subtitle: "పంట సంరక్షణ, ఎరువులు, తెగుళ్లు, నీటిపారుదల లేదా విత్తన సమయం గురించి అడగండి.",
      placeholder: "టమోటా ఆకులు పసుపు రంగులోకి మారడం, గోధుమ తెగుళ్లు గురించి అడగండి...",
      send: "AI ని అడగండి",
      listening: "వింటున్నాము...",
      voiceAsk: "మాట్లాడి అడగండి",
      listenAnswer: "వినండి",
      stopAudio: "ఆపండి",
      saveTip: "డాష్‌బోర్డ్‌లో సేవ్ చేయండి",
      savedToast: "రైతు డాష్‌బోర్డ్‌లో సేవ్ చేయబడింది.",
      clearChat: "కొత్త చాట్",
      quickTitle: "రైతుల సాధారణ ప్రశ్నలు",
      examples: [
        "నా టమోటా ఆకులు ఎందుకు పసుపు రంగులోకి మారుతున్నాయి?",
        "నా గోధుమ పంటను కీటకాల నుండి ఎలా రక్షించాలి?",
        "వరి పంటకు ఏ ఎరువు సరిపోతుంది?",
        "ఆవాలు విత్తడానికి సరైన సమయం ఏది?",
        "నేల సారాన్ని ఎలా పెంచాలి?",
      ],
      welcomeMessage:
        "నమస్తే! నేను మీ ఫసల్ సేతు AI పంట సహాయకుడిని. మీ భాషలో టైప్ చేసి లేదా మైక్ ద్వారా ప్రశ్నలు అడగండి.",
      thinking: "మీ పంట ప్రశ్నను విశ్లేషిస్తున్నాము...",
      cautionNote:
        "AI సలహా ప్రాథమిక మార్గదర్శకత్వం మాత్రమే. రసాయన పిచికారీకి ముందు కృషి విజ్ఞాన కేంద్రం లేదా నిపుణులను సంప్రదించండి.",
    },
    disease: {
      title: "AI పంట వ్యాధి గుర్తింపు",
      subtitle: "ప్రాథమిక AI పరిశీలన కోసం ప్రభావిత ఆకు లేదా పంట యొక్క స్పష్టమైన ఫోటోను అప్‌లోడ్ చేయండి.",
      selectCrop: "పంటను ఎంచుకోండి",
      notesLabel: "అదనపు వివరాలు (ఐచ్ఛికం)",
      notesPlaceholder: "ఉదా. వర్షం తర్వాత కింది ఆకులపై మచ్చలు వచ్చాయి...",
      uploadTitle: "పంట లేదా ఆకు ఫోటో అప్‌లోడ్ చేయండి",
      uploadHint: "JPG, PNG లేదా WebP (గరిష్టంగా 5 MB)",
      loadSample: "నమూనా టమోటా ఆకు ప్రయత్నించండి",
      analyzeBtn: "ఆకును పరిశీలించండి",
      analyzing: "ఆకు లక్షణాలను పరిశీలిస్తున్నాము...",
      disclaimer:
        "ప్రాథమిక పరిశీలన గమనిక: AI గుర్తింపు ప్రయోగశాల నిర్ధారణ కాదు. చికిత్సకు ముందు వ్యవసాయ నిపుణుడిని సంప్రదించండి.",
      symptomsTitle: "కనిపిస్తున్న లక్షణాలు",
      conditionsTitle: "సంభావ్య సమస్యలు (ప్రాథమిక)",
      causesTitle: "సంభావ్య కారణాలు",
      treatmentTitle: "ఆచరణాత్మక చికిత్స & నిర్వహణ",
      preventionTitle: "నివారణ చర్యలు",
      expertTitle: "నిపుణుల నిర్ధారణ సలహా",
      saveReport: "రిపోర్ట్ సేవ్ చేయండి",
      listenReport: "రిపోర్ట్ వినండి",
    },
    marketplace: {
      title: "వ్యవసాయ ఉత్పత్తులు కొనండి",
      subtitle: "విత్తనాలు, సేంద్రీయ ఎరువులు, పనిముట్లు మరియు మొక్కల మందులు రూపాయలలో (₹).",
      demoBanner:
        "డెమో కేటలాగ్ గమనిక: ఇక్కడ చూపిన ఉత్పత్తులు, ధరలు మరియు ఆర్డర్లు కేవలం ప్రదర్శన (Demo) కోసం మాత్రమే.",
      searchPlaceholder: "విత్తనాలు, ఎరువులు, పనిముట్లు వెతకండి...",
      addToCart: "కార్ట్‌లో వేయండి",
      cartTitle: "మీ వ్యవసాయ కార్ట్",
      emptyCart: "మీ కార్ట్ ఖాళీగా ఉంది. ఆర్డర్ చూడటానికి ఉత్పత్తులను జోడించండి.",
      browseProducts: "ఉత్పత్తులు చూడండి",
      subtotal: "ఉప-మొత్తం",
      total: "అంచనా మొత్తం",
      checkoutTitle: "డెమో ఆర్డర్ వివరాలు",
      nameLabel: "రైతు పేరు",
      villageLabel: "గ్రామం / జిల్లా",
      phoneLabel: "10 అంకెల మొబైల్ నంబర్",
      paymentLabel: "డెమో చెల్లింపు విధానం",
      codOption: "క్యాష్ ఆన్ డెలివరీ (డెమో)",
      upiOption: "డెలివరీ వద్ద UPI (డెమో)",
      placeOrder: "డెమో ఆర్డర్ చేయండి",
      orderConfirmed: "డెమో ఆర్డర్ మీ డాష్‌బోర్డ్‌లో సేవ్ చేయబడింది!",
      categories: {
        all: "అన్ని ఉత్పత్తులు",
        seeds: "విత్తనాలు",
        vegetables: "కూరగాయలు",
        tools: "వ్యవసాయ పనిముట్లు",
        fertilizers: "ఎరువులు",
        pesticides: "సేంద్రీయ పురుగుమందులు",
        medicines: "మొక్కల మందులు",
      },
    },
    experts: {
      title: "పంట డాక్టర్లతో మాట్లాడండి",
      subtitle: "పంట ఆరోగ్యం మరియు నేల ప్రణాళిక కోసం నమూనా వ్యవసాయ సలహాదారుల ప్రొఫైల్స్ చూడండి.",
      demoNotice:
        "డెమో డైరెక్టరీ గమనిక: ఈ నిపుణుల ప్రొఫైల్స్ ప్రదర్శన కోసం మాత్రమే. కాల్‌బ్యాక్ అభ్యర్థనలు మీ స్థానిక డాష్‌బోర్డ్‌లో సేవ్ చేయబడతాయి.",
      experienceSuffix: "సంవత్సరాల అనుభవం",
      requestCallback: "కాల్‌బ్యాక్ అభ్యర్థించండి",
      formTitle: "కాల్‌బ్యాక్ అభ్యర్థన ఫారమ్",
      farmerName: "రైతు పేరు",
      mobileNumber: "మొబైల్ నంబర్ (10 అంకెలు)",
      cropName: "పంట పేరు",
      problemDesc: "సమస్య వివరణ",
      preferredTime: "సంప్రదించాల్సిన సమయం",
      timeOptions: ["ఉదయం (8:00 – 11:00)", "మధ్యాహ్నం (12:00 – 4:00)", "సాయంత్రం (4:00 – 7:00)"],
      submitBtn: "అభ్యర్థన పంపండి",
      successTitle: "డెమో కాల్‌బ్యాక్ నమోదు చేయబడింది",
      successDesc: "మీ అభ్యర్థన రైతు డాష్‌బోర్డ్‌లో సేవ్ చేయబడింది.",
    },
    knowledge: {
      title: "వ్యవసాయ జ్ఞానం & వార్తలు",
      subtitle: "ఆధునిక వ్యవసాయం, సేంద్రీయ సాగు, ప్రభుత్వ పథకాలు, వాతావరణం మరియు మండి ధరలు.",
      weatherTitle: "ప్రాంతీయ వాతావరణ సూచన",
      mandiTitle: "మండి ధరల సూచన",
      sampleMandiLabel: "నమూనా ధరలు (డెమో డేటా) · ₹ / క్వింటాల్",
      liveWeatherLabel: "లైవ్ వాతావరణ అంచనా",
      sampleWeatherLabel: "నమూనా వాతావరణ డేటా",
      readGuide: "గైడ్ చదవండి",
      askAiAbout: "దీని గురించి AI ని అడగండి",
    },
    dashboard: {
      title: "రైతు డాష్‌బోర్డ్",
      subtitle: "మీ వ్యక్తిగత వ్యవసాయ సమాచారం ఈ పరికరంలో సేవ్ చేయబడింది.",
      profileTitle: "రైతు ప్రొఫైల్",
      saveProfile: "ప్రొఫైల్ సేవ్ చేయండి",
      cropsTitle: "నా ఎంచుకున్న పంటలు",
      savedAiTitle: "సేవ్ చేసిన AI సూచనలు",
      recentChatTitle: "ఇటీవలి చాట్ సంభాషణలు",
      ordersTitle: "డెమో మార్కెట్ ఆర్డర్లు",
      callbacksTitle: "నిపుణుల కాల్‌బ్యాక్ అభ్యర్థనలు",
      emptyState: "ఇక్కడ ఇంకా ఏమీ సేవ్ చేయలేదు.",
      resetDemo: "డేటా రీసెట్ చేయండి",
    },
    about: {
      title: "ఫసల్ సేతు గురించి",
      mission: "భారతీయ రైతులను సులభమైన కృత్రిమ మేధస్సు మరియు ఆచరణాత్మక వ్యవసాయ శాస్త్రంతో అనుసంధానించడం.",
      story:
        "ఇన్నోవేషన్ కార్నివాల్ 2026 కోసం వినీత్ కుమార్ యాదవ్ (B.Tech మొదటి సంవత్సరం) రూపొందించిన ఫసల్ సేతు బహుభాషా AI సహాయం మరియు వ్యవసాయ సమాచారాన్ని అందిస్తుంది.",
      faqTitle: "తరచుగా అడిగే ప్రశ్నలు",
      contactTitle: "ప్రాజెక్ట్ బృందాన్ని సంప్రదించండి",
      contactSubmit: "సందేశం పంపండి",
      contactSuccess: "ధన్యవాదాలు! మీ సందేశం ఈ డెమోలో నమోదు చేయబడింది.",
    },
    footer: {
      tagline: "రైతులను స్మార్ట్ టెక్నాలజీతో అనుసంధానిస్తోంది.",
      developedBy: "రూపకల్పన: వినీత్ కుమార్ యాదవ్ (Vineet Kr. Yadav)",
      event: "B.Tech 1st Year | Innovation Carnival 2026",
      disclaimer:
        "విద్యా ప్రదర్శన ప్రోటోటైప్. AI సలహా ప్రాథమికమైనది; పంట చికిత్సకు ముందు నిపుణులను సంప్రదించండి.",
    },
  },

  bho: {
    brandName: "फसल सेतु",
    brandSub: "Fasal Setu",
    nav: {
      home: "होम",
      assistant: "AI फसल मददगार",
      disease: "रोग जांच",
      marketplace: "खेती बाजार",
      experts: "फसल डाक्टर",
      knowledge: "खेती ज्ञान",
      dashboard: "किसान डैशबोर्ड",
      about: "हमरे बारे में",
    },
    hero: {
      kicker: "इनोवेशन कार्निवल 2026 · स्मार्ट खेती मंच",
      headline: "स्मार्ट खेती, बढ़िया फसल, उज्ज्वल भविष्य।",
      tagline: "अन्न उगावल, खाना मंगवला जइसन आसान बनाईं।",
      subtext:
        "किसान भाई लोग खातिर आपन भाषा में AI फसल सलाह, पत्ता के रोग जांच, खेती के सामान अउर उपयोगी जानकारी एकही जगह।",
      ctaAssistant: "AI फसल मददगार",
      ctaProducts: "खेती के सामान खरीदीं",
      ctaExpert: "फसल डाक्टर से बात करीं",
      highlight1Title: "6 भारतीय भाषा",
      highlight1Desc: "हिंदी, भोजपुरी, मराठी, तेलुगु, उर्दू या अंग्रेजी में लिख के या बोल के पूछीं।",
      highlight2Title: "पत्ता फोटो जांच",
      highlight2Desc: "फसल के पत्ता के फोटो डालीं अउर शुरुआती लक्षण अउर देखभाल के उपाय जानीं।",
      highlight3Title: "किसान डैशबोर्ड",
      highlight3Desc: "आपन फसल, बचावल AI सलाह, ऑर्डर अउर कॉल अनुरोध एकही जगह देखीं।",
    },
    assistant: {
      title: "AI फसल मददगार",
      subtitle: "फसल के देखभाल, खाद, कीड़ा, सिंचाई या बोआई के समय से जुड़ल कवनो सवाल पूछीं।",
      placeholder: "टमाटर के पत्ता पीला होखे, गेहूं के कीड़ा या धान के खाद के बारे में पूछीं...",
      send: "AI से पूछीं",
      listening: "सुनत बानी...",
      voiceAsk: "बोल के पूछीं",
      listenAnswer: "सुनीं",
      stopAudio: "रोकीं",
      saveTip: "डैशबोर्ड में सहेजीं",
      savedToast: "किसान डैशबोर्ड में सहेजल गइल।",
      clearChat: "नया बातचीत",
      quickTitle: "किसानन के आम सवाल",
      examples: [
        "हमरा टमाटर के पत्ता पीला काहे हो रहल बा?",
        "गेहूं के फसल के कीड़ा से कइसे बचाईं?",
        "धान खातिर कवन खाद बढ़िया रहेला?",
        "सरसों बोए के सबसे बढ़िया समय का बा?",
        "माटी के उर्वरा शक्ति कइसे बढ़ाईं?",
      ],
      welcomeMessage:
        "प्रणाम! हम रउआ के फसल सेतु AI फसल मददगार बानी। आपन भाषा में लिख के या माइक से सवाल पूछीं।",
      thinking: "रउआ के सवाल पर विचार हो रहल बा...",
      cautionNote:
        "ई AI सलाह शुरुआती जानकारी खातिर बा। कवनो दवाई छिड़के से पहिले कृषि विशेषज्ञ या कृषि विज्ञान केंद्र से जरूर पूछीं।",
    },
    disease: {
      title: "AI फसल रोग जांच",
      subtitle: "शुरुआती जांच खातिर रोग लागल पत्ता या फसल के साफ फोटो डालीं।",
      selectCrop: "फसल चुनीं",
      notesLabel: "अउर जानकारी (चाहीं त लिखीं)",
      notesPlaceholder: "जइसे: बरसात के बाद निचला पत्ता पर दाग दिखल...",
      uploadTitle: "फसल या पत्ता के फोटो डालीं",
      uploadHint: "JPG, PNG या WebP (5 MB तक)",
      loadSample: "नमूना टमाटर पत्ता देखीं",
      analyzeBtn: "पत्ता के जांच करीं",
      analyzing: "पत्ता के लक्षण देखल जा रहल बा...",
      disclaimer:
        "शुरुआती जांच सूचना: AI के जांच प्रयोगशाला के पक्का जांच ना ह। इलाज से पहिले कृषि विशेषज्ञ से सलाह लीं।",
      symptomsTitle: "लउकत लक्षण",
      conditionsTitle: "संभावित दिक्कत (शुरुआती)",
      causesTitle: "संभावित कारण",
      treatmentTitle: "इलाज अउर देखभाल",
      preventionTitle: "बचाव के उपाय",
      expertTitle: "विशेषज्ञ सलाह",
      saveReport: "रिपोर्ट सहेजीं",
      listenReport: "रिपोर्ट सुनीं",
    },
    marketplace: {
      title: "खेती के सामान खरीदीं",
      subtitle: "बीज, जैविक खाद, औजार अउर पौध दवाई भारतीय रुपया (₹) में।",
      demoBanner:
        "डेमो सूचना: ई सामान, दाम अउर ऑर्डर खाली देखावे (Demo) खातिर बा। असली खरीद-बिक्री अभी चालू नइखे।",
      searchPlaceholder: "बीज, खाद, औजार खोजीं...",
      addToCart: "झोला में डालीं",
      cartTitle: "रउआ के खेती झोला",
      emptyCart: "झोला खाली बा। ऑर्डर देखे खातिर सामान जोड़ीं।",
      browseProducts: "सामान देखीं",
      subtotal: "जोड़",
      total: "कुल अनुमानित दाम",
      checkoutTitle: "डेमो ऑर्डर जानकारी",
      nameLabel: "किसान के नाम",
      villageLabel: "गांव / जिला",
      phoneLabel: "10 अंक के मोबाइल नंबर",
      paymentLabel: "डेमो भुगतान तरीका",
      codOption: "सामान मिले पर नकद (डेमो)",
      upiOption: "सामान मिले पर UPI (डेमो)",
      placeOrder: "डेमो ऑर्डर करीं",
      orderConfirmed: "डेमो ऑर्डर डैशबोर्ड में दर्ज हो गइल!",
      categories: {
        all: "सब सामान",
        seeds: "बीज",
        vegetables: "सब्जी",
        tools: "खेती औजार",
        fertilizers: "खाद",
        pesticides: "जैविक कीटनाशक",
        medicines: "पौध दवाई",
      },
    },
    experts: {
      title: "फसल डाक्टर से बात करीं",
      subtitle: "फसल अउर माटी सलाह खातिर नमूना कृषि विशेषज्ञ प्रोफाइल देखीं।",
      demoNotice:
        "डेमो सूचना: नीचे दिहल प्रोफाइल खाली देखावे खातिर बा। कॉल अनुरोध रउआ के डैशबोर्ड में सहेजल जाला।",
      experienceSuffix: "साल अनुभव",
      requestCallback: "कॉल खातिर कही",
      formTitle: "कॉल बैक फॉर्म भरीं",
      farmerName: "किसान के नाम",
      mobileNumber: "मोबाइल नंबर (10 अंक)",
      cropName: "फसल के नाम",
      problemDesc: "दिक्कत के जानकारी",
      preferredTime: "बात करे के सही समय",
      timeOptions: ["सुबह (8:00 – 11:00)", "दोपहर (12:00 – 4:00)", "सांझ (4:00 – 7:00)"],
      submitBtn: "अनुरोध भेजीं",
      successTitle: "डेमो कॉल अनुरोध दर्ज भइल",
      successDesc: "रउआ के अनुरोध डैशबोर्ड में सहेज लिहल गइल बा।",
    },
    knowledge: {
      title: "खेती ज्ञान अउर खबर",
      subtitle: "आधुनिक खेती, जैविक खेती, सरकारी योजना, मौसम अउर मंडी भाव।",
      weatherTitle: "इलाका के मौसम जानकारी",
      mandiTitle: "मंडी भाव संदर्भ",
      sampleMandiLabel: "नमूना मंडी भाव (डेमो डेटा) · ₹ / क्विंटल",
      liveWeatherLabel: "ताजा मौसम जानकारी",
      sampleWeatherLabel: "नमूना मौसम डेटा",
      readGuide: "पूरा पढ़ीं",
      askAiAbout: "AI मददगार से ई बारे में पूछीं",
    },
    dashboard: {
      title: "किसान डैशबोर्ड",
      subtitle: "रउआ के खेती से जुड़ल जानकारी एह मोबाइल/कंप्यूटर में सुरक्षित बा।",
      profileTitle: "किसान जानकारी",
      saveProfile: "प्रोफाइल सहेजीं",
      cropsTitle: "हमर फसल",
      savedAiTitle: "बचावल AI सलाह",
      recentChatTitle: "हाल के बातचीत",
      ordersTitle: "डेमो बाजार ऑर्डर",
      callbacksTitle: "विशेषज्ञ कॉल अनुरोध",
      emptyState: "अभी इहां कुछ नइखे सहेजल गइल।",
      resetDemo: "डेटा साफ करीं",
    },
    about: {
      title: "फसल सेतु के बारे में",
      mission: "भारतीय किसानन के आसान AI तकनीक अउर खेती विज्ञान से जोड़ल।",
      story:
        "इनोवेशन कार्निवल 2026 खातिर विनीत कुमार यादव (B.Tech पहिला साल) द्वारा बनावल फसल सेतु किसानन खातिर आपन भाषा में AI मदद अउर खेती के जानकारी लेके आइल बा।",
      faqTitle: "अक्सर पूछल जाए वाला सवाल",
      contactTitle: "टीम से संपर्क करीं",
      contactSubmit: "संदेश भेजीं",
      contactSuccess: "धन्यवाद! रउआ के संदेश डेमो में दर्ज हो गइल।",
    },
    footer: {
      tagline: "किसानन के स्मार्ट तकनीक से जोड़त बानी।",
      developedBy: "निर्माता: विनीत कुमार यादव (Vineet Kr. Yadav)",
      event: "B.Tech 1st Year | Innovation Carnival 2026",
      disclaimer:
        "इनोवेशन कार्निवल 2026 शैक्षणिक प्रोटोटाइप। दवाई या इलाज खातिर विशेषज्ञ से जरूर पुष्टि करीं।",
    },
  },

  ur: {
    brandName: "فصل سیتو",
    brandSub: "Fasal Setu",
    nav: {
      home: "ہوم",
      assistant: "AI فصل معاون",
      disease: "بیماری کی شناخت",
      marketplace: "زرعی بازار",
      experts: "فصل ماہرین",
      knowledge: "زرعی معلومات",
      dashboard: "کسان ڈیش بورڈ",
      about: "ہمارے بارے میں",
    },
    hero: {
      kicker: "انوویشن کارنیول 2026 · اسمارٹ زرعی پلیٹ فارم",
      headline: "اسمارٹ کھیتی، بہتر فصل، روشن مستقبل۔",
      tagline: "غذا اگانے کو غذا منگوانے جتنا آسان بنائیں۔",
      subtext:
        "ہندوستانی کسانوں کے لیے کثیر لسانی AI فصل مشورہ، پتوں کی بیماری کی جانچ، زرعی مصنوعات اور کھیتی کی معلومات ایک ہی جگہ پر۔",
      ctaAssistant: "AI فصل معاون",
      ctaProducts: "زرعی مصنوعات خریدیں",
      ctaExpert: "فصل ماہر سے بات کریں",
      highlight1Title: "6 ہندوستانی زبانیں",
      highlight1Desc: "انگریزی، ہندی، مراٹھی، تیلگو، بھوجپوری یا اردو میں لکھ کر یا بول کر پوچھیں۔",
      highlight2Title: "پتوں کی تصویر سے جانچ",
      highlight2Desc: "فصل کے پتے کی تصویر اپ لوڈ کریں اور ابتدائی علامات اور دیکھ بھال کے طریقے جانیں۔",
      highlight3Title: "کسان ڈیش بورڈ",
      highlight3Desc: "اپنی فصلیں، محفوظ شدہ AI مشورے، آرڈرز اور ماہرین کی درخواستیں ایک جگہ دیکھیں۔",
    },
    assistant: {
      title: "AI فصل معاون",
      subtitle: "فصل کی دیکھ بھال، کھاد، کیڑوں، آبپاشی یا بوائی کے موسم کے بارے میں کوئی بھی سوال پوچھیں۔",
      placeholder: "ٹماٹر کے پیلے پتوں، گندم کے کیڑوں یا دھان کی کھاد کے بارے میں پوچھیں...",
      send: "AI سے پوچھیں",
      listening: "سن رہے ہیں...",
      voiceAsk: "آواز سے پوچھیں",
      listenAnswer: "سنیں",
      stopAudio: "روکیں",
      saveTip: "ڈیش بورڈ میں محفوظ کریں",
      savedToast: "کسان ڈیش بورڈ میں محفوظ ہو گیا۔",
      clearChat: "نئی گفتگو",
      quickTitle: "کسانوں کے عام سوالات",
      examples: [
        "میرے ٹماٹر کے پتے پیلے کیوں ہو رہے ہیں؟",
        "میں اپنی گندم کی فصل کو کیڑوں سے کیسے بچاؤں؟",
        "دھان کے لیے کون سی کھاد موزوں ہے؟",
        "سرسوں بونے کا بہترین وقت کیا ہے؟",
        "مٹی کی زرخیزی کیسے بڑھائی جائے؟",
      ],
      welcomeMessage:
        "آداب! میں آپ کا فصل سیتو AI فصل معاون ہوں۔ اپنی منتخب زبان میں لکھ کر یا مائیک کے ذریعے سوال پوچھیں۔",
      thinking: "آپ کے سوال کا تجزیہ کیا جا رہا ہے...",
      cautionNote:
        "AI مشورہ ابتدائی رہنمائی کے لیے ہے۔ کسی بھی کیمیائی علاج سے پہلے مقامی زرعی ماہر یا کرشی وگیان کیندر سے تصدیق کریں۔",
    },
    disease: {
      title: "AI فصل بیماری کی شناخت",
      subtitle: "ابتدائی AI بصری جانچ کے لیے متاثرہ پتے یا فصل کی واضح تصویر اپ لوڈ کریں۔",
      selectCrop: "فصل منتخب کریں",
      notesLabel: "اضافی مشاہدہ (اختیاری)",
      notesPlaceholder: "مثلاً: بارش کے بعد نچلے پتوں پر دھبے نمودار ہوئے...",
      uploadTitle: "فصل یا پتے کی تصویر اپ لوڈ کریں",
      uploadHint: "JPG، PNG یا WebP (زیادہ سے زیادہ 5 MB)",
      loadSample: "نمونہ ٹماٹر کا پتہ آزمائیں",
      analyzeBtn: "پتے کا تجزیہ کریں",
      analyzing: "پتے کی علامات کی جانچ ہو رہی ہے...",
      disclaimer:
        "ابتدائی جانچ کا نوٹ: AI شناخت لیبارٹری تشخیص نہیں ہے۔ علاج سے پہلے مستند زرعی ماہر سے مشورہ کریں۔",
      symptomsTitle: "ظاہری علامات",
      conditionsTitle: "ممکنہ مسائل (ابتدائی)",
      causesTitle: "ممکنہ وجوہات",
      treatmentTitle: "عملی علاج اور دیکھ بھال",
      preventionTitle: "بچاؤ کی تدابیر",
      expertTitle: "ماہر سے تصدیق کا مشورہ",
      saveReport: "رپورٹ محفوظ کریں",
      listenReport: "رپورٹ سنیں",
    },
    marketplace: {
      title: "زرعی مصنوعات خریدیں",
      subtitle: "بیج، نامیاتی کھاد، اوزار اور پودوں کی دوائیں ہندوستانی روپے (₹) میں۔",
      demoBanner:
        "ڈیمو کیٹلاگ نوٹ: یہاں دکھائی گئی مصنوعات، قیمتیں اور آرڈرز صرف نمائش (Demo) کے لیے ہیں۔",
      searchPlaceholder: "بیج، کھاد، اوزار تلاش کریں...",
      addToCart: "کارٹ میں شامل کریں",
      cartTitle: "آپ کا زرعی کارٹ",
      emptyCart: "آپ کا کارٹ خالی ہے۔ آرڈر دیکھنے کے لیے مصنوعات شامل کریں۔",
      browseProducts: "مصنوعات دیکھیں",
      subtotal: "ذیلی کل",
      total: "تخمینی کل",
      checkoutTitle: "ڈیمو آرڈر کی تفصیلات",
      nameLabel: "کسان کا نام",
      villageLabel: "گاؤں / ضلع",
      phoneLabel: "10 ہندسوں کا موبائل نمبر",
      paymentLabel: "ڈیمو ادائیگی کا طریقہ",
      codOption: "کیش آن ڈیلیوری (ڈیمو)",
      upiOption: "ڈیلیوری پر UPI (ڈیمو)",
      placeOrder: "ڈیمو آرڈر کریں",
      orderConfirmed: "ڈیمو آرڈر کسان ڈیش بورڈ میں محفوظ ہو گیا!",
      categories: {
        all: "تمام مصنوعات",
        seeds: "بیج",
        vegetables: "سبزیاں",
        tools: "زرعی اوزار",
        fertilizers: "کھادیں",
        pesticides: "نامیاتی کیڑے مار",
        medicines: "پودوں کی دوائیں",
      },
    },
    experts: {
      title: "فصل ڈاکٹروں سے بات کریں",
      subtitle: "فصل کی صحت اور مٹی کی منصوبہ بندی کے لیے نمونہ زرعی ماہرین کی پروفائلز دیکھیں۔",
      demoNotice:
        "ڈیمو ڈائریکٹری نوٹ: نیچے دی گئی پروفائلز صرف نمائش کے لیے ہیں۔ کال بیک درخواستیں آپ کے مقامی ڈیش بورڈ میں محفوظ ہوتی ہیں۔",
      experienceSuffix: "سال تجربہ",
      requestCallback: "کال بیک کی درخواست کریں",
      formTitle: "کال بیک فارم پُر کریں",
      farmerName: "کسان کا نام",
      mobileNumber: "موبائل نمبر (10 ہندسے)",
      cropName: "فصل کا نام",
      problemDesc: "مسئلے کی تفصیل",
      preferredTime: "رابطے کا پسندیدہ وقت",
      timeOptions: ["صبح (8:00 – 11:00)", "دوپہر (12:00 – 4:00)", "شام (4:00 – 7:00)"],
      submitBtn: "درخواست جمع کریں",
      successTitle: "ڈیمو کال بیک محفوظ ہو گیا",
      successDesc: "آپ کی درخواست کسان ڈیش بورڈ میں محفوظ کر لی گئی ہے۔",
    },
    knowledge: {
      title: "زرعی معلومات اور خبریں",
      subtitle: "جدید کھیتی، نامیاتی زراعت، سرکاری اسکیمیں، موسم اور منڈی نرخ۔",
      weatherTitle: "علاقائی موسم کی معلومات",
      mandiTitle: "منڈی نرخ کا حوالہ",
      sampleMandiLabel: "نمونہ نرخ (ڈیمو ڈیٹا) · ₹ / کوئنٹل",
      liveWeatherLabel: "براہ راست موسم کی پیش گوئی",
      sampleWeatherLabel: "نمونہ موسم ڈیٹا",
      readGuide: "رہنما پڑھیں",
      askAiAbout: "اس بارے میں AI سے پوچھیں",
    },
    dashboard: {
      title: "کسان ڈیش بورڈ",
      subtitle: "آپ کا ذاتی زرعی ڈیٹا اس ڈیوائس پر محفوظ ہے۔",
      profileTitle: "کسان پروفائل",
      saveProfile: "پروفائل محفوظ کریں",
      cropsTitle: "میری منتخب فصلیں",
      savedAiTitle: "محفوظ شدہ AI مشورے",
      recentChatTitle: "حالیہ گفتگو",
      ordersTitle: "ڈیمو بازار آرڈرز",
      callbacksTitle: "ماہرین کی کال درخواستیں",
      emptyState: "ابھی یہاں کچھ محفوظ نہیں ہے۔",
      resetDemo: "ڈیٹا ری سیٹ کریں",
    },
    about: {
      title: "فصل سیتو کے بارے میں",
      mission: "ہندوستانی کسانوں کو آسان مصنوعی ذہانت اور عملی زراعت سے جوڑنا۔",
      story:
        "انوویشن کارنیول 2026 کے لیے ونیت کمار یادو (B.Tech سال اول) کا تیار کردہ فصل سیتو کثیر لسانی AI مشورہ اور زرعی سہولیات ایک جگہ فراہم کرتا ہے۔",
      faqTitle: "اکثر پوچھے جانے والے سوالات",
      contactTitle: "پروجیکٹ ٹیم سے رابطہ کریں",
      contactSubmit: "پیغام بھیجیں",
      contactSuccess: "شکریہ! آپ کا پیغام اس ڈیمو میں محفوظ کر لیا گیا ہے۔",
    },
    footer: {
      tagline: "کسانوں کو اسمارٹ ٹیکنالوجی سے جوڑنا۔",
      developedBy: "تیار کردہ: ونیت کمار یادو (Vineet Kr. Yadav)",
      event: "B.Tech سال اول | انوویشن کارنیول 2026",
      disclaimer:
        "تعلیمی انوویشن کارنیول 2026 پروٹوٹائپ۔ AI مشورہ ابتدائی ہے؛ علاج سے پہلے مستند ماہر سے مشورہ کریں۔",
    },
  },
};
