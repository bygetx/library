import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import i18nextHttpBackend from "i18next-http-backend";

// Importing static translation files
import translationEnglish from "./translations/english/translation.json";
import translationArabic from "./translations/arabic/translation.json";

// Defining resources
const resources = {
  en: { translation: translationEnglish },
  ar: { translation: translationArabic },
};

i18n
  .use(i18nextHttpBackend) // Enable backend for dynamic missing key handling
  .use(initReactI18next) // Integrate with React
  .init({
    debug: true,
    resources, // Load static translations
    lng: "ar", // Default language
    fallbackLng: "ar", // Fallback if translation is missing
    interpolation: {
      escapeValue: false,
    },
    saveMissing: true, // Automatically detect missing translations
    backend: {
      loadPath: "/locales/{{lng}}/{{ns}}.json",
      addPath: "/locales/{{lng}}/{{ns}}.missing.json",
    },
  });

export default i18n;
