import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(Backend) // load translation files
  .use(LanguageDetector) // detetct browser language
  .use(initReactI18next)
  .init({
    debug: false, // show logs in console
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // to apply </b> and other text styles
    },
    react: {
      useSuspense: false,
    },
  });
