import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  CalendarDays,
  ChevronDown,
  FolderOpen,
  GraduationCap,
  HelpCircle,
  Images,
  Menu,
  Newspaper,
  Sparkles,
  X,
} from 'lucide-react'

import LanguageSwitcher from '../common/LanguageSwitcher'
import { primaryNavigation, secondaryNavigation } from '../../data/site'

const moreIcons = {
  news: Newspaper,
  gallery: Images,
  faq: HelpCircle,
  resources: FolderOpen,
  calendar: CalendarDays,
  studentLife: Sparkles,
}

const navLinkClass = ({ isActive }) =>
  `relative whitespace-nowrap py-2 text-sm transition-colors duration-200 after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:rounded-full after:bg-[#D8A62A] after:transition-transform after:duration-200 ${
    isActive
      ? 'font-semibold text-[#176B39] after:scale-x-100'
      : 'font-medium text-gray-700 after:scale-x-0 hover:text-[#176B39]'
  }`

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const moreRef = useRef(null)
  const location = useLocation()
  const { t } = useTranslation()

  const moreIsActive = secondaryNavigation.some((item) =>
    location.pathname.startsWith(item.to)
  )

  useEffect(() => {
    if (!moreOpen) return undefined

    const onPointerDown = (event) => {
      if (moreRef.current && !moreRef.current.contains(event.target)) {
        setMoreOpen(false)
      }
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMoreOpen(false)
    }

    document.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [moreOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-green-950/5 bg-white/95 shadow-[0_1px_2px_rgba(18,61,40,0.06)] backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4 sm:px-8 lg:gap-5 lg:px-10 xl:px-12">
        {/* School logo and name */}
        <Link
          to="/"
          onClick={() => {
            setMenuOpen(false)
            setMoreOpen(false)
          }}
          className="flex shrink-0 items-center gap-3"
          aria-label={t('nav.home')}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#176B39] text-white">
            <GraduationCap size={30} aria-hidden="true" />
          </div>

          <div>
            <span className="block text-lg font-bold leading-tight tracking-tight text-[#176B39] sm:text-xl">
              Hachalu Secondary
            </span>
            <span className="block text-[11px] font-semibold tracking-[0.18em] text-gray-500">
              SCHOOL
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-5 lg:flex xl:gap-6" aria-label="Primary">
          {primaryNavigation.map((item) => (
            <NavLink key={item.key} to={item.to} end={item.to === '/'} className={navLinkClass}>
              {t(`nav.${item.key}`)}
            </NavLink>
          ))}

          <div className="relative" ref={moreRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((open) => !open)}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 py-2 text-sm transition-colors duration-200 ${
                moreIsActive || moreOpen
                  ? 'font-semibold text-[#176B39]'
                  : 'font-medium text-gray-700 hover:text-[#176B39]'
              }`}
            >
              {t('nav.more')}
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {moreOpen && (
              <div className="absolute left-1/2 top-full z-50 mt-3 w-60 -translate-x-1/2 rounded-2xl border border-gray-100 bg-white p-2 shadow-[0_18px_40px_-12px_rgba(18,61,40,0.28)]">
                {secondaryNavigation.map((item) => {
                  const Icon = moreIcons[item.key] || Sparkles
                  const isActive = location.pathname.startsWith(item.to)

                  return (
                    <Link
                      key={item.key}
                      to={item.to}
                      onClick={() => setMoreOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                        isActive
                          ? 'bg-green-50 font-semibold text-[#176B39]'
                          : 'font-medium text-gray-600 hover:bg-gray-50 hover:text-[#176B39]'
                      }`}
                    >
                      <Icon size={17} aria-hidden="true" className="shrink-0 text-[#176B39]" />
                      {t(`nav.${item.key}`)}
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Language and login */}
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <Link
            to="/login"
            className="inline-flex items-center rounded-xl bg-[#176B39] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#123D28] hover:shadow-md"
          >
            {t('nav.login')}
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="rounded-xl p-2 text-[#176B39] transition hover:bg-green-50 lg:hidden"
          aria-label={menuOpen ? t('nav.close') : t('nav.menu')}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-gray-100 bg-white px-6 pb-6 pt-2 sm:px-8 lg:hidden"
        >
          {[...primaryNavigation, ...secondaryNavigation].map((item) => (
            <NavLink
              key={item.key}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between border-b border-gray-100 py-3.5 text-sm transition-colors ${
                  isActive
                    ? 'font-semibold text-[#176B39]'
                    : 'font-medium text-gray-700 hover:text-[#176B39]'
                }`
              }
            >
              {t(`nav.${item.key}`)}
              <ChevronDown size={15} aria-hidden="true" className="-rotate-90 text-gray-300" />
            </NavLink>
          ))}

          <div className="mt-5 flex items-center justify-between gap-4 rounded-xl bg-gray-50 px-4 py-3">
            <LanguageSwitcher className="text-gray-700" />
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center rounded-lg bg-[#176B39] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#123D28]"
            >
              {t('nav.login')}
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}

export default Header
