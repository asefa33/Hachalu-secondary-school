import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  ArrowRight,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'

import { site } from '../../data/site'

function Footer() {
  const { t } = useTranslation()

  const quickLinks = [
    { key: 'home', to: '/' },
    { key: 'about', to: '/about' },
    { key: 'academics', to: '/academics' },
    { key: 'admissions', to: '/admissions' },
    { key: 'contact', to: '/contact' },
  ]

  const exploreLinks = [
    { key: 'news', to: '/news' },
    { key: 'gallery', to: '/gallery' },
    { key: 'calendar', to: '/calendar' },
    { key: 'studentLife', to: '/student-life' },
    { key: 'faq', to: '/faq' },
    { key: 'resources', to: '/resources' },
  ]

  return (
    <footer className="bg-[#123D28] text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-16 sm:grid-cols-2 sm:px-8 sm:py-20 lg:grid-cols-4 lg:gap-12 lg:px-10 xl:px-12">
        {/* School information */}
        <div>
          <Link to="/" className="mb-5 flex items-center gap-3" aria-label={t('nav.home')}>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D8A62A] text-[#123D28] shadow-sm">
              <GraduationCap size={30} aria-hidden="true" />
            </div>

            <div>
              <span className="block text-lg font-bold tracking-tight">Hachalu Secondary</span>
              <span className="block text-[11px] font-semibold tracking-[0.18em] text-green-200">
                SCHOOL
              </span>
            </div>
          </Link>

          <p className="max-w-xs text-sm leading-7 text-green-100/90">
            Welcome to Hachalu Secondary School. Our website connects students,
            parents, teachers and the wider school community.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {site.socialLinks.map((social) => (
              <span
                key={social.name}
                title={social.status}
                aria-disabled="true"
                className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-green-100/80"
              >
                {social.name}
                <span className="text-[9px] font-bold uppercase tracking-wide text-[#F2C75C]">
                  Pending
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-5 text-base font-semibold uppercase tracking-wider text-white/90">
            {t('footer.quickLinks')}
          </h3>

          <ul className="space-y-3.5 text-sm text-green-100">
            {quickLinks.map((item) => (
              <li key={item.key}>
                <Link
                  to={item.to}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#F2C75C]"
                >
                  <ArrowRight size={14} aria-hidden="true" />
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Explore */}
        <div>
          <h3 className="mb-5 text-base font-semibold uppercase tracking-wider text-white/90">
            {t('footer.explore')}
          </h3>

          <ul className="space-y-3.5 text-sm text-green-100">
            {exploreLinks.map((item) => (
              <li key={item.key}>
                <Link
                  to={item.to}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#F2C75C]"
                >
                  <ArrowRight size={14} aria-hidden="true" />
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-base font-semibold uppercase tracking-wider text-white/90">
            {t('footer.contactUs')}
          </h3>

          <ul className="space-y-4 text-sm text-green-100">
            <li className="flex items-start gap-3">
              <MapPin className="mt-1 shrink-0 text-[#F2C75C]" size={19} aria-hidden="true" />
              <span>{site.location}</span>
            </li>

            <li className="flex items-start gap-3">
              <Phone className="mt-1 shrink-0 text-[#F2C75C]" size={19} aria-hidden="true" />
              <span>{site.phone}</span>
            </li>

            <li className="flex items-start gap-3">
              <Mail className="mt-1 shrink-0 text-[#F2C75C]" size={19} aria-hidden="true" />
              <span>{site.email}</span>
            </li>
          </ul>

          <Link
            to="/contact"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#D8A62A] px-4 py-2.5 text-sm font-bold text-[#123D28] transition duration-300 hover:-translate-y-0.5 hover:bg-[#F2C75C]"
          >
            {t('common.contactUs')}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-center text-xs text-green-100/80 sm:flex-row sm:px-8 lg:px-10 xl:px-12">
          <p>
            © {new Date().getFullYear()} Hachalu Secondary School. {t('footer.rights')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link to="/privacy-policy" className="transition-colors hover:text-[#F2C75C]">
              {t('nav.privacy')}
            </Link>
            <span aria-hidden="true" className="text-green-100/30">•</span>
            <p>{t('footer.tagline')}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
