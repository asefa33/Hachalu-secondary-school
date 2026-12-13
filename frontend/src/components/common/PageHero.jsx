import { GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import Reveal from './Reveal'
import { site } from '../../data/site'

function PageHero({
  eyebrow,
  title,
  accent,
  description,
  icon: Icon = GraduationCap,
  breadcrumb,
  children,
}) {
  const { t } = useTranslation()

  return (
    <section className="relative overflow-hidden bg-[#123D28] py-16 text-white sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#D8A62A]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-green-400/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-1/3 h-48 w-48 rounded-full border border-white/5"
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
        <Reveal>
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-green-100/70"
          >
            <Link to="/" className="transition-colors hover:text-[#F2C75C]">
              {t('nav.home')}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#F2C75C]">{breadcrumb || eyebrow}</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F2C75C]">
                {eyebrow}
              </p>
              <h1 className="mt-4 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl">
                {title}
                {accent && <span className="block text-[#F2C75C]">{accent}</span>}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-green-100 sm:text-lg">
                {description}
              </p>

              {children && (
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                  {children}
                </div>
              )}
            </div>

            <div className="hidden justify-center lg:flex">
              <div className="relative flex h-64 w-64 items-center justify-center rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center backdrop-blur-sm">
                <div aria-hidden="true" className="absolute inset-4 rounded-[1.5rem] border border-white/5" />
                <div className="relative">
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-[#D8A62A] text-[#123D28] shadow-2xl">
                    <Icon size={46} aria-hidden="true" />
                  </div>
                  <p className="mt-6 text-base font-bold">{site.shortName}</p>
                  <p className="mt-1 text-sm text-green-100">{site.location}</p>
                  <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#F2C75C]">
                    {site.grades}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default PageHero
