import { useRef, useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MessageSquare,
  Send,
  User,
} from 'lucide-react'

import DemoNotice from './DemoNotice'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const emptyForm = { fullName: '', email: '', subject: '', message: '' }

function ContactForm() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [success, setSuccess] = useState(false)

  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const subjectRef = useRef(null)
  const messageRef = useRef(null)

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: '' }))
    setFormError('')
    setSuccess(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.'
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject.'
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setFormError('Please correct the highlighted fields before continuing.')
      setSuccess(false)
      if (nextErrors.fullName) nameRef.current?.focus()
      else if (nextErrors.email) emailRef.current?.focus()
      else if (nextErrors.subject) subjectRef.current?.focus()
      else messageRef.current?.focus()
      return
    }

    setFormError('')
    setSuccess(true)
    setForm(emptyForm)
  }

  const fieldClass = (hasError) =>
    `w-full rounded-xl border bg-white py-3 text-sm text-gray-900 shadow-sm outline-none transition duration-200 placeholder:text-gray-400 focus:ring-4 ${
      hasError
        ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
        : 'border-gray-200 focus:border-[#176B39] focus:ring-[#176B39]/10'
    }`

  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] sm:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
          Send a message
        </h2>
        <p className="mt-2 text-sm leading-6 text-gray-500">
          Complete the fields below to preview the contact form.
        </p>
      </div>

      <div className="mb-6">
        <DemoNotice compact title="Demonstration form">
          Messages are not sent to a server or stored. Backend integration is pending.
        </DemoNotice>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-gray-700">
              Full name
            </label>
            <div className="group relative">
              <User
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-[#176B39]"
              />
              <input
                ref={nameRef}
                id="contact-name"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                value={form.fullName}
                onChange={updateField('fullName')}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'contact-name-error' : undefined}
                className={`${fieldClass(Boolean(errors.fullName))} pl-11 pr-4`}
              />
            </div>
            {errors.fullName && (
              <p id="contact-name-error" className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600">
                <AlertCircle size={14} aria-hidden="true" />
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-gray-700">
              Email address
            </label>
            <div className="group relative">
              <Mail
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-[#176B39]"
              />
              <input
                ref={emailRef}
                id="contact-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={updateField('email')}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className={`${fieldClass(Boolean(errors.email))} pl-11 pr-4`}
              />
            </div>
            {errors.email && (
              <p id="contact-email-error" className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600">
                <AlertCircle size={14} aria-hidden="true" />
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="mb-2 block text-sm font-semibold text-gray-700">
            Subject
          </label>
          <div className="group relative">
            <MessageSquare
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-[#176B39]"
            />
            <input
              ref={subjectRef}
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="What is your message about?"
              value={form.subject}
              onChange={updateField('subject')}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
              className={`${fieldClass(Boolean(errors.subject))} pl-11 pr-4`}
            />
          </div>
          {errors.subject && (
            <p id="contact-subject-error" className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600">
              <AlertCircle size={14} aria-hidden="true" />
              {errors.subject}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-gray-700">
            Message
          </label>
          <textarea
            ref={messageRef}
            id="contact-message"
            name="message"
            rows={5}
            placeholder="Write your message here"
            value={form.message}
            onChange={updateField('message')}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className={`${fieldClass(Boolean(errors.message))} resize-y px-4`}
          />
          {errors.message && (
            <p id="contact-message-error" className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600">
              <AlertCircle size={14} aria-hidden="true" />
              {errors.message}
            </p>
          )}
        </div>

        {formError && (
          <p
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-700"
          >
            <AlertCircle size={17} aria-hidden="true" className="mt-0.5 shrink-0" />
            {formError}
          </p>
        )}

        {success && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm leading-6 text-[#123D28]"
          >
            <CheckCircle2 size={19} aria-hidden="true" className="mt-0.5 shrink-0 text-[#176B39]" />
            <div>
              <p className="font-bold">Validation passed.</p>
              <p className="mt-1 text-gray-600">
                This is a frontend demonstration. Your message was not sent or stored. Once
                the backend is connected, this form can deliver messages to the school office.
              </p>
            </div>
          </div>
        )}

        <div className="pt-1">
          <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#176B39] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-[#123D28] hover:shadow-lg sm:w-auto">
            Submit message
            <Send size={17} aria-hidden="true" />
          </button>
          <p className="mt-3 text-xs leading-6 text-gray-400">
            No data is transmitted or stored by this demonstration form.
          </p>
        </div>
      </form>
    </div>
  )
}

export default ContactForm
