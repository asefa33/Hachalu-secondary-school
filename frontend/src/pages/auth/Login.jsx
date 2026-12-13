import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Eye,
  EyeOff,
  GraduationCap,
  Info,
  LifeBuoy,
  Lock,
  LogIn,
  Mail,
  Megaphone,
} from 'lucide-react'

import Reveal from '../../components/common/Reveal'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const portalPoints = [
  { icon: Megaphone, text: 'School notices and announcements' },
  { icon: BookOpen, text: 'Academic resources and updates' },
  { icon: LifeBuoy, text: 'Help from the school office' },
]

function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')

  const emailRef = useRef(null)
  const passwordRef = useRef(null)

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: '' }))
    setNotice('')
  }

  const handleSupportLink = (event) => {
    event.preventDefault()
    navigate('/')
    window.setTimeout(() => {
      document
        .getElementById('contact')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 200)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}
    const email = form.email.trim()

    if (!email) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!emailPattern.test(email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!form.password) {
      nextErrors.password = 'Please enter your password.'
    }

    setErrors(nextErrors)

    if (nextErrors.email) {
      emailRef.current?.focus()
      return
    }

    if (nextErrors.password) {
      passwordRef.current?.focus()
      return
    }

    setNotice(
      'Online sign-in is not available yet. Please contact the school office for account access.'
    )
  }

  const emailError = errors.email
  const passwordError = errors.password

  return (
    <main className="bg-[#F4F7F2] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
        <Reveal>
          <div className="grid overflow-hidden rounded-3xl border border-green-950/5 bg-white shadow-[0_1px_2px_rgba(18,61,40,0.05),0_24px_60px_-32px_rgba(18,61,40,0.35)] lg:grid-cols-2">

            <section
              aria-label="School portal introduction"
              className="relative overflow-hidden bg-[#123D28] px-6 py-8 text-white sm:px-10 sm:py-10 lg:flex lg:flex-col lg:justify-between lg:px-12 lg:py-14"
            >
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#D8A62A]/15 blur-3xl" />
                <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#176B39] blur-3xl" />
                <div className="absolute right-10 top-1/3 h-40 w-40 rounded-full border border-white/10" />
                <div className="absolute -right-8 bottom-8 h-24 w-24 rotate-12 rounded-3xl border border-[#D8A62A]/20" />
              </div>

              <div className="relative">
                <a
                  href="/"
                  aria-label="Hachalu Secondary School home"
                  className="inline-flex items-center gap-3"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#F2C75C] ring-1 ring-white/15">
                    <GraduationCap size={30} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-lg font-bold leading-tight tracking-tight sm:text-xl">
                      Hachalu Secondary
                    </span>
                    <span className="block text-[11px] font-semibold tracking-[0.18em] text-white/60">
                      SCHOOL PORTAL
                    </span>
                  </span>
                </a>

                <div className="mt-6 h-1 w-12 rounded-full bg-[#D8A62A] lg:mt-8" aria-hidden="true" />

                <h2 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-[2.1rem] xl:text-4xl">
                  Welcome back to your learning community.
                </h2>

                <p className="mt-4 hidden max-w-md text-sm leading-7 text-green-100/90 sm:block sm:text-base">
                  Sign in to stay connected with school notices, academic resources, and
                  the people who make Hachalu Secondary a great place to learn.
                </p>

                <ul className="mt-9 hidden space-y-4 text-sm text-green-50/90 lg:block">
                  {portalPoints.map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F2C75C]">
                        <Icon size={15} aria-hidden="true" />
                      </span>
                      <span className="leading-6">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="relative mt-10 hidden border-t border-white/10 pt-5 text-xs text-white/50 lg:block">
                Buusaa, Ethiopia · Learning with purpose
              </p>
            </section>

            <section
              aria-labelledby="login-heading"
              className="flex items-center px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14"
            >
              <div className="mx-auto w-full max-w-md">
                <a
                  href="/"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition-colors duration-200 hover:text-[#176B39]"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  Back to home
                </a>

                <h1
                  id="login-heading"
                  className="mt-6 text-3xl font-extrabold tracking-tight text-[#123D28] sm:text-[2rem]"
                >
                  Welcome Back
                </h1>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Sign in with your school account to continue.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Email address
                    </label>
                    <div className="group relative">
                      <Mail
                        size={19}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition-colors duration-200 group-focus-within:text-[#176B39]"
                      />
                      <input
                        ref={emailRef}
                        id="email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={updateField('email')}
                        aria-invalid={Boolean(emailError)}
                        aria-describedby={emailError ? 'email-error' : undefined}
                        className={`w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-sm text-gray-900 shadow-sm outline-none transition duration-200 placeholder:text-gray-400 focus:ring-4 ${
                          emailError
                            ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
                            : 'border-gray-200 focus:border-[#176B39] focus:ring-[#176B39]/10'
                        }`}
                      />
                    </div>
                    {emailError && (
                      <p
                        id="email-error"
                        className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600"
                      >
                        <AlertCircle size={14} aria-hidden="true" />
                        {emailError}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="password"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Password
                    </label>
                    <div className="group relative">
                      <Lock
                        size={19}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition-colors duration-200 group-focus-within:text-[#176B39]"
                      />
                      <input
                        ref={passwordRef}
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        value={form.password}
                        onChange={updateField('password')}
                        aria-invalid={Boolean(passwordError)}
                        aria-describedby={passwordError ? 'password-error' : undefined}
                        className={`w-full rounded-xl border bg-white py-3 pl-11 pr-12 text-sm text-gray-900 shadow-sm outline-none transition duration-200 placeholder:text-gray-400 focus:ring-4 ${
                          passwordError
                            ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
                            : 'border-gray-200 focus:border-[#176B39] focus:ring-[#176B39]/10'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((visible) => !visible)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        aria-pressed={showPassword}
                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-gray-400 transition-colors duration-200 hover:bg-gray-100 hover:text-[#176B39]"
                      >
                        {showPassword ? (
                          <EyeOff size={18} aria-hidden="true" />
                        ) : (
                          <Eye size={18} aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    {passwordError && (
                      <p
                        id="password-error"
                        className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600"
                      >
                        <AlertCircle size={14} aria-hidden="true" />
                        {passwordError}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-gray-600">
                      <input
                        type="checkbox"
                        name="remember"
                        checked={remember}
                        onChange={(event) => setRemember(event.target.checked)}
                        className="h-4 w-4 rounded border-gray-300 accent-[#176B39]"
                      />
                      Remember me
                    </label>

                    <a
                      href="/#contact"
                      onClick={handleSupportLink}
                      title="Password resets are handled by the school office"
                      className="text-sm font-semibold text-[#176B39] underline-offset-4 transition-colors duration-200 hover:text-[#123D28] hover:underline"
                    >
                      Forgot password?
                    </a>
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#176B39] px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_-12px_rgba(23,107,57,0.7)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#123D28] hover:shadow-[0_14px_28px_-14px_rgba(18,61,40,0.65)]"
                  >
                    Sign In
                    <LogIn
                      size={18}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </button>

                  {notice && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="flex items-start gap-3 rounded-xl border border-[#D8A62A]/30 bg-[#D8A62A]/10 p-4 text-sm leading-6 text-[#7A5A10]"
                    >
                      <Info size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#B8860B]" />
                      <p>{notice}</p>
                    </div>
                  )}
                </form>

                <p className="mt-6 text-xs leading-6 text-gray-400">
                  Password resets and account help are handled by the school office.
                </p>
              </div>
            </section>
          </div>
        </Reveal>
      </div>
    </main>
  )
}

export default Login
