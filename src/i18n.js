import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import enTranslation from "./locales/en/translation.json";
import urTranslation from "./locales/ur/translation.json";
import arTranslation from "./locales/ar/translation.json";

const RTL_LANGUAGES = ["ar", "ur"];

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    resources: {
      en: {
        translation: enTranslation,
      },
      ur: {
        translation: urTranslation,
      },
      ar: {
        translation: arTranslation,
      },
    },
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  });

// Update HTML dir and lang attributes whenever language changes
const updateDirection = (lng) => {
  const dir = RTL_LANGUAGES.includes(lng) ? "rtl" : "ltr";
  document.documentElement.setAttribute("dir", dir);
  document.documentElement.setAttribute("lang", lng);
};

updateDirection(i18n.language);
i18n.on("languageChanged", updateDirection);

export default i18n;
