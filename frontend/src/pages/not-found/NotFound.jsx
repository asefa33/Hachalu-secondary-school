import { ArrowLeft, ArrowRight, Compass, Home, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

import { goldButton, lightOutlineButton } from '../../components/common/buttonStyles'

function NotFound() {
  return (
    <main className="overflow-hidden bg-white">
      <section className="relative overflow-hidden bg-[#123D28] px-6 py-20 text-white sm:px-8 sm:py-28 lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#D8A62A]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-green-400/10 blur-3xl"
        />

        <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-[#F2C75C]">
            <Compass size={34} aria-hidden="true" />
          </div>

          <p className="mt-8 text-7xl font-extrabold leading-none tracking-tight text-[#F2C75C] sm:text-8xl">
            404
          </p>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Page Not Found
          </h1>

          <p className="mt-4 max-w-xl leading-8 text-green-100 sm:text-lg">
            The page you are looking for does not exist or may have been moved.
            Use the links below to continue exploring Hachalu Secondary School.
          </p>

          <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
            <Link to="/" className={goldButton}>
              <Home size={18} aria-hidden="true" />
              Back to Home
            </Link>
            <Link to="/contact" className={lightOutlineButton}>
              <Mail size={18} aria-hidden="true" />
              Contact the School
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-green-100">
            <Link to="/academics" className="inline-flex items-center gap-1.5 transition hover:text-[#F2C75C]">
              <ArrowRight size={14} aria-hidden="true" />
              Academics
            </Link>
            <Link to="/admissions" className="inline-flex items-center gap-1.5 transition hover:text-[#F2C75C]">
              <ArrowRight size={14} aria-hidden="true" />
              Admissions
            </Link>
            <Link to="/news" className="inline-flex items-center gap-1.5 transition hover:text-[#F2C75C]">
              <ArrowRight size={14} aria-hidden="true" />
              News & Events
            </Link>
            <Link to="/gallery" className="inline-flex items-center gap-1.5 transition hover:text-[#F2C75C]">
              <ArrowRight size={14} aria-hidden="true" />
              Gallery
            </Link>
          </div>

          <Link
            to="/"
            className="mt-10 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-green-100/70 transition hover:text-[#F2C75C]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Hachalu Secondary School
          </Link>
        </div>
      </section>
    </main>
  )
}

export default NotFound
