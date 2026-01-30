import i18next from "i18next";

i18next.init({
  lng: "en",
  fallbackLng: "en",
  supportedLngs: ["en", "th"],
  resources: {
    en: {
      translation: {},
    },
    th: {
      translation: {},
    },
  },
  interpolation: {
    escapeValue: false,
  },
});

export default i18next;
