import { initReactI18next } from 'react-i18next';

import i18n from 'i18next';
import detector from 'i18next-browser-languagedetector';
import resourcesToBackend from 'i18next-resources-to-backend';

// import EN from "./locales/en.json";
// the translations
// (tip move them in a JSON file and import them,
// or even better, manage them separated from your code: https://react.i18next.com/guides/multiple-translation-files)

export const LANGUAGES = ['en', 'zh-Hans'];

// const resources = {
//   en: {
//     translation: EN,
//   },
// };

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .use(detector)
  .use(
    resourcesToBackend((language: string, namespace: string) => {
      if (language === 'dev') return;
      return import(`@/i18n/locales/${language}/${namespace}.json`);
    }),
  )
  .init({
    // fallbackLng: "en",
    supportedLngs: LANGUAGES,
    lng: 'en', // language to use, more information here: https://www.i18next.com/overview/configuration-options#languages-namespaces-resources
    // you can use the i18n.changeLanguage function to change the language manually: https://www.i18next.com/overview/api#changelanguage
    // if you're using a language detector, do not define the lng option

    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export default i18n;
