import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from './locales/en.json'
import om from './locales/om.json'
import am from './locales/am.json'

const supportedLanguages = ['en', 'om', 'am']
const storedLanguage =
  typeof window !== 'undefined' ? window.localStorage.getItem('hss-language') : null

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    om: { translation: om },
    am: { translation: am },
  },
  lng: supportedLanguages.includes(storedLanguage) ? storedLanguage : 'en',
  fallbackLng: 'en',
  supportedLngs: supportedLanguages,
  interpolation: { escapeValue: false },
})

i18n.on('languageChanged', (language) => {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = language
  }
  if (typeof window !== 'undefined') {
    window.localStorage.setItem('hss-language', language)
  }
})

if (typeof document !== 'undefined') {
  document.documentElement.lang = i18n.language
}

export default i18n
