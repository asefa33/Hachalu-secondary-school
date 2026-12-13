import { ArrowRight, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'

import Reveal from './Reveal'
import { goldButton, lightOutlineButton } from './buttonStyles'

function PageCTA({ title, description, primary, secondary }) {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-[#176B39] px-6 py-12 text-center text-white sm:px-14 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#D8A62A]/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-green-950/20 blur-3xl"
            />
            <div className="relative mx-auto max-w-3xl">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-[#F2C75C]">
                <GraduationCap size={34} aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {title}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl leading-8 text-green-50">{description}</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                {primary && (
                  <Link to={primary.to} className={goldButton}>
                    {primary.label}
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                )}
                {secondary && (
                  <Link to={secondary.to} className={lightOutlineButton}>
                    {secondary.label}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default PageCTA
