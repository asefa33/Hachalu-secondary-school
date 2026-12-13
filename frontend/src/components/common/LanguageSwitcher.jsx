import { ChevronDown, Globe } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const languages = [
  { code: 'en', label: 'English' },
  { code: 'om', label: 'Afaan Oromo' },
  { code: 'am', label: 'አማርኛ' },
]

function LanguageSwitcher({ className = '' }) {
  const { i18n, t } = useTranslation()
  const current = i18n.resolvedLanguage || i18n.language || 'en'

  return (
    <label
      className={`relative inline-flex items-center gap-1.5 rounded-lg text-sm font-medium text-gray-600 transition-colors hover:text-[#176B39] ${className}`}
    >
      <Globe size={16} aria-hidden="true" />
      <span className="sr-only">{t('common.language')}</span>
      <select
        value={current}
        onChange={(event) => i18n.changeLanguage(event.target.value)}
        aria-label={t('common.language')}
        className="cursor-pointer appearance-none rounded-lg bg-transparent py-1.5 pl-0.5 pr-5 text-sm font-medium text-current outline-none focus-visible:ring-2 focus-visible:ring-[#176B39]"
      >
        {languages.map((language) => (
          <option key={language.code} value={language.code} className="text-gray-900">
            {language.label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={14}
        aria-hidden="true"
        className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2"
      />
    </label>
  )
}

export default LanguageSwitcher
