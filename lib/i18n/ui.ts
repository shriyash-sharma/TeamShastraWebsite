// Interface text (header, footer, language menu, translated page frame) in each language.
// No imports beyond ./locales, so client components can use it.
//
// Hindi is live. Marathi, Gujarati and Bengali are shown only once that language has pages
// (lib/i18n/paths.ts `liveLocales`); have a native speaker review them with that content.

import type { Locale, TranslatedLocale } from "./locales";

/** Every English interface string a translated page frame needs. The English text is the key. */
const chromeKeys = [
  // Header
  "Features",
  "Solutions",
  "Locations",
  "Industries",
  "Pricing",
  "Blog",
  "About",
  "Contact",
  "Login",
  "Start Free",
  "Create company",
  "Get it on Google Play",
  "Install Free App on Google Play",
  "Install app",
  "Open menu",
  "Close menu",
  "Primary navigation",
  "TeamShastra home",
  "Skip to main content",
  // Language menu
  "Language",
  "Choose language",
  // Footer
  "Product",
  "Company",
  "Legal",
  "Get started",
  "Free tools",
  "Help guides",
  "FAQ",
  "Compare",
  "Privacy Policy",
  "Terms",
  "Cookies",
  "Account Deletion",
  "Install TeamShastra from Google Play",
  "Log in to the web app",
  "Create an account",
  "Open the app",
  "TeamShastra is field service management software for owners, managers, and technicians.",
  "Operated by",
  "All rights reserved."
] as const;

export type ChromeKey = (typeof chromeKeys)[number];

const chrome: Readonly<Record<TranslatedLocale, Readonly<Record<ChromeKey, string>>>> = {
  hi: {
    Features: "फ़ीचर",
    Solutions: "सॉल्यूशन",
    Locations: "शहर",
    Industries: "इंडस्ट्री",
    Pricing: "कीमत",
    Blog: "ब्लॉग",
    About: "हमारे बारे में",
    Contact: "संपर्क",
    Login: "लॉग इन",
    "Start Free": "फ्री शुरू करें",
    "Create company": "कंपनी बनाएँ",
    "Get it on Google Play": "Google Play से ऐप लें",
    "Install Free App on Google Play": "Google Play पर फ्री ऐप इंस्टॉल करें",
    "Install app": "ऐप इंस्टॉल करें",
    "Open menu": "मेन्यू खोलें",
    "Close menu": "मेन्यू बंद करें",
    "Primary navigation": "मुख्य नेविगेशन",
    "TeamShastra home": "TeamShastra होम",
    "Skip to main content": "मुख्य सामग्री पर जाएँ",
    Language: "भाषा",
    "Choose language": "भाषा चुनें",
    Product: "प्रोडक्ट",
    Company: "कंपनी",
    Legal: "कानूनी",
    "Get started": "शुरू करें",
    "Free tools": "फ्री टूल",
    "Help guides": "मदद गाइड",
    FAQ: "सवाल-जवाब",
    Compare: "तुलना",
    "Privacy Policy": "प्राइवेसी पॉलिसी",
    Terms: "नियम और शर्तें",
    Cookies: "कुकीज़",
    "Account Deletion": "अकाउंट डिलीट करें",
    "Install TeamShastra from Google Play": "Google Play से TeamShastra इंस्टॉल करें",
    "Log in to the web app": "वेब ऐप में लॉग इन करें",
    "Create an account": "अकाउंट बनाएँ",
    "Open the app": "ऐप खोलें",
    "TeamShastra is field service management software for owners, managers, and technicians.":
      "TeamShastra मालिकों, मैनेजरों और टेक्नीशियन के लिए फील्ड सर्विस मैनेजमेंट सॉफ्टवेयर है।",
    "Operated by": "संचालक:",
    "All rights reserved.": "सर्वाधिकार सुरक्षित।"
  },
  mr: {
    Features: "फीचर्स",
    Solutions: "सोल्यूशन्स",
    Locations: "शहरे",
    Industries: "उद्योग",
    Pricing: "किंमत",
    Blog: "ब्लॉग",
    About: "आमच्याबद्दल",
    Contact: "संपर्क",
    Login: "लॉग इन",
    "Start Free": "मोफत सुरू करा",
    "Create company": "कंपनी तयार करा",
    "Get it on Google Play": "Google Play वरून ॲप घ्या",
    "Install Free App on Google Play": "Google Play वर फ्री ॲप इन्स्टॉल करा",
    "Install app": "ॲप इन्स्टॉल करा",
    "Open menu": "मेन्यू उघडा",
    "Close menu": "मेन्यू बंद करा",
    "Primary navigation": "मुख्य नेव्हिगेशन",
    "TeamShastra home": "TeamShastra मुख्यपृष्ठ",
    "Skip to main content": "मुख्य मजकुराकडे जा",
    Language: "भाषा",
    "Choose language": "भाषा निवडा",
    Product: "प्रॉडक्ट",
    Company: "कंपनी",
    Legal: "कायदेशीर",
    "Get started": "सुरुवात करा",
    "Free tools": "मोफत टूल्स",
    "Help guides": "मदत मार्गदर्शक",
    FAQ: "प्रश्नोत्तरे",
    Compare: "तुलना",
    "Privacy Policy": "गोपनीयता धोरण",
    Terms: "अटी व शर्ती",
    Cookies: "कुकीज",
    "Account Deletion": "खाते हटवा",
    "Install TeamShastra from Google Play": "Google Play वरून TeamShastra इन्स्टॉल करा",
    "Log in to the web app": "वेब ॲपमध्ये लॉग इन करा",
    "Create an account": "खाते तयार करा",
    "Open the app": "ॲप उघडा",
    "TeamShastra is field service management software for owners, managers, and technicians.":
      "TeamShastra हे मालक, मॅनेजर आणि टेक्निशियनसाठी फील्ड सर्व्हिस मॅनेजमेंट सॉफ्टवेअर आहे.",
    "Operated by": "संचालक:",
    "All rights reserved.": "सर्व हक्क राखीव."
  },
  gu: {
    Features: "ફીચર્સ",
    Solutions: "સોલ્યુશન્સ",
    Locations: "શહેરો",
    Industries: "ઉદ્યોગો",
    Pricing: "કિંમત",
    Blog: "બ્લોગ",
    About: "અમારા વિશે",
    Contact: "સંપર્ક",
    Login: "લૉગ ઇન",
    "Start Free": "ફ્રી શરૂ કરો",
    "Create company": "કંપની બનાવો",
    "Get it on Google Play": "Google Play પરથી ઍપ લો",
    "Install Free App on Google Play": "Google Play પર ફ્રી ઍપ ઇન્સ્ટોલ કરો",
    "Install app": "ઍપ ઇન્સ્ટોલ કરો",
    "Open menu": "મેનૂ ખોલો",
    "Close menu": "મેનૂ બંધ કરો",
    "Primary navigation": "મુખ્ય નેવિગેશન",
    "TeamShastra home": "TeamShastra હોમ",
    "Skip to main content": "મુખ્ય સામગ્રી પર જાઓ",
    Language: "ભાષા",
    "Choose language": "ભાષા પસંદ કરો",
    Product: "પ્રોડક્ટ",
    Company: "કંપની",
    Legal: "કાનૂની",
    "Get started": "શરૂ કરો",
    "Free tools": "ફ્રી ટૂલ્સ",
    "Help guides": "મદદ ગાઇડ",
    FAQ: "સવાલ-જવાબ",
    Compare: "સરખામણી",
    "Privacy Policy": "પ્રાઇવસી પૉલિસી",
    Terms: "નિયમો અને શરતો",
    Cookies: "કૂકીઝ",
    "Account Deletion": "એકાઉન્ટ ડિલીટ કરો",
    "Install TeamShastra from Google Play": "Google Play પરથી TeamShastra ઇન્સ્ટોલ કરો",
    "Log in to the web app": "વેબ ઍપમાં લૉગ ઇન કરો",
    "Create an account": "એકાઉન્ટ બનાવો",
    "Open the app": "ઍપ ખોલો",
    "TeamShastra is field service management software for owners, managers, and technicians.":
      "TeamShastra માલિકો, મેનેજરો અને ટેકનિશિયન માટે ફીલ્ડ સર્વિસ મેનેજમેન્ટ સોફ્ટવેર છે.",
    "Operated by": "સંચાલક:",
    "All rights reserved.": "સર્વાધિકાર સુરક્ષિત."
  },
  bn: {
    Features: "ফিচার",
    Solutions: "সলিউশন",
    Locations: "শহর",
    Industries: "ইন্ডাস্ট্রি",
    Pricing: "দাম",
    Blog: "ব্লগ",
    About: "আমাদের সম্পর্কে",
    Contact: "যোগাযোগ",
    Login: "লগ ইন",
    "Start Free": "ফ্রি শুরু করুন",
    "Create company": "কোম্পানি তৈরি করুন",
    "Get it on Google Play": "Google Play থেকে অ্যাপ নিন",
    "Install Free App on Google Play": "Google Play-তে ফ্রি অ্যাপ ইনস্টল করুন",
    "Install app": "অ্যাপ ইনস্টল করুন",
    "Open menu": "মেনু খুলুন",
    "Close menu": "মেনু বন্ধ করুন",
    "Primary navigation": "প্রধান নেভিগেশন",
    "TeamShastra home": "TeamShastra হোম",
    "Skip to main content": "মূল অংশে যান",
    Language: "ভাষা",
    "Choose language": "ভাষা বেছে নিন",
    Product: "প্রোডাক্ট",
    Company: "কোম্পানি",
    Legal: "আইনি",
    "Get started": "শুরু করুন",
    "Free tools": "ফ্রি টুল",
    "Help guides": "সাহায্য গাইড",
    FAQ: "প্রশ্নোত্তর",
    Compare: "তুলনা",
    "Privacy Policy": "প্রাইভেসি পলিসি",
    Terms: "শর্তাবলি",
    Cookies: "কুকিজ",
    "Account Deletion": "অ্যাকাউন্ট ডিলিট",
    "Install TeamShastra from Google Play": "Google Play থেকে TeamShastra ইনস্টল করুন",
    "Log in to the web app": "ওয়েব অ্যাপে লগ ইন করুন",
    "Create an account": "অ্যাকাউন্ট তৈরি করুন",
    "Open the app": "অ্যাপ খুলুন",
    "TeamShastra is field service management software for owners, managers, and technicians.":
      "TeamShastra হলো মালিক, ম্যানেজার ও টেকনিশিয়ানদের জন্য ফিল্ড সার্ভিস ম্যানেজমেন্ট সফটওয়্যার।",
    "Operated by": "পরিচালনায়:",
    "All rights reserved.": "সর্বস্বত্ব সংরক্ষিত।"
  }
};

/** Interface text in a language; English returns the key itself. */
export function t(locale: Locale, key: ChromeKey): string {
  return locale === "en" ? key : chrome[locale][key];
}

/** Text a language menu option shows in its own language. */
export const localeLinkText: Readonly<Record<Locale, { readThisPage: string; home: string }>> = {
  en: { readThisPage: "Read this page in English", home: "Home" },
  hi: { readThisPage: "यह पेज हिंदी में पढ़ें", home: "होम" },
  mr: { readThisPage: "हे पान मराठीत वाचा", home: "मुख्यपृष्ठ" },
  gu: { readThisPage: "આ પેજ ગુજરાતીમાં વાંચો", home: "હોમ" },
  bn: { readThisPage: "এই পেজটি বাংলায় পড়ুন", home: "হোম" }
};

/** Fixed text of a translated landing page (components/seo/LocalizedPageView.tsx). */
export type LocalizedPageStrings = {
  home: string;
  features: string;
  industries: string;
  getApp: string;
  installApp: string;
  startTrial: string;
  useWeb: string;
  login: string;
  createCompany: string;
  faqTitle: string;
  faqIntro: string;
  moreInLanguage: string;
  languageHome: string;
  pricingInEnglish: string;
  bannerTitle: string;
  bannerText: string;
  askOnWhatsApp: string;
};

export const localizedPageStrings: Readonly<Record<TranslatedLocale, LocalizedPageStrings>> = {
  hi: {
    home: "होम",
    features: "फ़ीचर",
    industries: "इंडस्ट्री",
    getApp: "Google Play से ऐप लें",
    installApp: "Google Play पर फ्री ऐप इंस्टॉल करें",
    startTrial: "फ्री शुरू करें",
    useWeb: "वेब पर",
    login: "लॉग इन",
    createCompany: "कंपनी बनाएँ",
    faqTitle: "सवाल-जवाब",
    faqIntro: "मालिक और मैनेजर अक्सर यही पूछते हैं।",
    moreInLanguage: "हिंदी में और पढ़ें",
    languageHome: "हिंदी होम",
    pricingInEnglish: "कीमत (English)",
    bannerTitle: "अपनी टीम के साथ आज़माइए",
    bannerText:
      "हर नई कंपनी को 30 दिन का फ्री Growth ट्रायल मिलता है, सारे फ़ीचर के साथ। सवाल हो तो WhatsApp कीजिए, सोमवार से शनिवार, सुबह 10 से शाम 7 बजे तक।",
    askOnWhatsApp: "WhatsApp पर 2 मिनट का हिंदी डेमो लें"
  },
  mr: {
    home: "मुख्यपृष्ठ",
    features: "फीचर्स",
    industries: "उद्योग",
    getApp: "Google Play वरून ॲप घ्या",
    installApp: "Google Play वर फ्री ॲप इन्स्टॉल करा",
    startTrial: "मोफत सुरू करा",
    useWeb: "वेबवर",
    login: "लॉग इन",
    createCompany: "कंपनी तयार करा",
    faqTitle: "प्रश्नोत्तरे",
    faqIntro: "मालक आणि मॅनेजर हेच प्रश्न नेहमी विचारतात.",
    moreInLanguage: "मराठीत आणखी वाचा",
    languageHome: "मराठी मुख्यपृष्ठ",
    pricingInEnglish: "किंमत (English)",
    bannerTitle: "तुमच्या टीमसोबत वापरून पाहा",
    bannerText:
      "प्रत्येक नवीन कंपनीला सर्व फीचर्ससह 30 दिवसांचा मोफत Growth ट्रायल मिळतो. काही प्रश्न असल्यास WhatsApp करा, सोमवार ते शनिवार, सकाळी 10 ते संध्याकाळी 7.",
    askOnWhatsApp: "WhatsApp वर 2 मिनिटांचा हिंदी डेमो घ्या"
  },
  gu: {
    home: "હોમ",
    features: "ફીચર્સ",
    industries: "ઉદ્યોગો",
    getApp: "Google Play પરથી ઍપ લો",
    installApp: "Google Play પર ફ્રી ઍપ ઇન્સ્ટોલ કરો",
    startTrial: "ફ્રી શરૂ કરો",
    useWeb: "વેબ પર",
    login: "લૉગ ઇન",
    createCompany: "કંપની બનાવો",
    faqTitle: "સવાલ-જવાબ",
    faqIntro: "માલિકો અને મેનેજરો મોટે ભાગે આ જ પૂછે છે.",
    moreInLanguage: "ગુજરાતીમાં વધુ વાંચો",
    languageHome: "ગુજરાતી હોમ",
    pricingInEnglish: "કિંમત (English)",
    bannerTitle: "તમારી ટીમ સાથે અજમાવો",
    bannerText:
      "દરેક નવી કંપનીને બધા ફીચર્સ સાથે 30 દિવસની ફ્રી Growth ટ્રાયલ મળે છે. સવાલ હોય તો WhatsApp કરો, સોમવારથી શનિવાર, સવારે 10 થી સાંજે 7 વાગ્યા સુધી.",
    askOnWhatsApp: "WhatsApp પર 2 મિનિટનો હિન્દી ડેમો લો"
  },
  bn: {
    home: "হোম",
    features: "ফিচার",
    industries: "ইন্ডাস্ট্রি",
    getApp: "Google Play থেকে অ্যাপ নিন",
    installApp: "Google Play-তে ফ্রি অ্যাপ ইনস্টল করুন",
    startTrial: "ফ্রি শুরু করুন",
    useWeb: "ওয়েবে",
    login: "লগ ইন",
    createCompany: "কোম্পানি তৈরি করুন",
    faqTitle: "প্রশ্নোত্তর",
    faqIntro: "মালিক আর ম্যানেজাররা সাধারণত এগুলোই জিজ্ঞেস করেন।",
    moreInLanguage: "বাংলায় আরও পড়ুন",
    languageHome: "বাংলা হোম",
    pricingInEnglish: "দাম (English)",
    bannerTitle: "আপনার টিমের সঙ্গে চালিয়ে দেখুন",
    bannerText:
      "প্রতিটি নতুন কোম্পানি সব ফিচারসহ 30 দিনের ফ্রি Growth ট্রায়াল পায়। প্রশ্ন থাকলে WhatsApp করুন, সোমবার থেকে শনিবার, সকাল 10টা থেকে সন্ধ্যা 7টা।",
    askOnWhatsApp: "WhatsApp-এ 2 মিনিটের হিন্দি ডেমো নিন"
  }
};
