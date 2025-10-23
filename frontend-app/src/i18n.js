import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  lng: "en", // اللغة الافتراضية
  fallbackLng: ["en", "ar", "fr"], // اللغات المدعومة
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;