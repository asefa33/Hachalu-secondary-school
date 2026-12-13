import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import PageHero from '../../components/common/PageHero'
import SectionHeading from '../../components/common/SectionHeading'
import Reveal from '../../components/common/Reveal'
import DemoNotice from '../../components/common/DemoNotice'
import FAQAccordion from '../../components/common/FAQAccordion'
import {
  admissionSteps,
  eligibilityItems,
  importantAdmissionNotes,
  registrationGuidelines,
  requiredDocuments,
} from '../../data/admissions'
import { faqCategories } from '../../data/faqs'
import { site } from '../../data/site'
import {
  cardBase,
  cardHover,
  goldButton,
  lightOutlineButton,
  outlineButton,
  primaryButton,
} from '../../components/common/buttonStyles'

const admissionFaqs =
  faqCategories.find((category) => category.id === 'admissions')?.faqs ?? []

function Admissions() {
  return (
    <main className="overflow-hidden bg-white">
      <PageHero
        eyebrow="Admissions"
        title="Begin Your Journey"
        accent="With Hachalu"
        description="General guidance for families interested in secondary education at Hachalu Secondary School in Buusaa, Ethiopia."
        icon={ClipboardList}
        breadcrumb="Admissions"
      >
        <Link to="/contact" className={goldButton}>
          Contact the School
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link to="/academics" className={lightOutlineButton}>
          Explore Academics
        </Link>
      </PageHero>

      {/* INTRODUCTION */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 sm:px-8 lg:grid-cols-[1.3fr_1fr] lg:gap-16 lg:px-10 xl:px-12">
          <Reveal>
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#176B39]">
                Join Our School
              </p>
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">
                Admissions and Enrollment
              </h2>
              <p className="mt-6 leading-8 text-gray-600">
                Hachalu Secondary School welcomes families seeking secondary
                education for students in Grades 9–12. This page explains the
                general admission process so that families know what to expect.
              </p>
              <p className="mt-4 leading-8 text-gray-600">
                Official admission dates, fees and document requirements have
                not been published on this website. Families should always
                confirm current information directly with the school office
                before preparing an application.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/contact" className={primaryButton}>
                  Ask About Admissions
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link to="/resources" className={outlineButton}>
                  <FileText size={18} aria-hidden="true" />
                  Documents and Forms
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="rounded-3xl bg-gradient-to-br from-green-50 to-yellow-50 p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#176B39] text-white">
                <GraduationCap size={30} aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-[#123D28]">
                Before You Begin
              </h3>
              <ul className="mt-5 space-y-4">
                {[
                  'Contact the school office to confirm the current intake.',
                  'Ask for the official document checklist.',
                  'Wait for confirmed dates and fees before making arrangements.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-7 text-gray-700">
                    <CheckCircle2
                      size={18}
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-[#176B39]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ELIGIBILITY */}
      <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Who Can Apply"
              title="Eligibility Guidance"
              description="General guidance for prospective students and families. The school confirms final eligibility for each application."
            />
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2">
            {eligibilityItems.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.07} className="h-full">
                <div className={`${cardBase} ${cardHover} h-full p-6 sm:p-7`}>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-[#176B39]">
                    <Users size={24} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DOCUMENTS */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Prepare Ahead"
              title="Possible Required Documents"
              description="A general checklist of documents commonly requested during school registration."
            />
          </Reveal>

          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
            <Reveal>
              <div className={`${cardBase} p-6 sm:p-8`}>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-[#176B39]">
                    <ClipboardList size={24} aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Document checklist</h3>
                </div>

                <ul className="mt-6 divide-y divide-gray-100">
                  {requiredDocuments.map((document) => (
                    <li key={document.name} className="flex items-start gap-3 py-4 first:pt-0 last:pb-0">
                      <FileText
                        size={19}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-[#176B39]"
                      />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{document.name}</p>
                        <p className="mt-1 text-sm leading-6 text-gray-500">{document.note}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="space-y-4">
                <DemoNotice title="Official checklist pending">
                  This list is general guidance only. The school office provides the final
                  document checklist and confirms which originals and copies are required.
                </DemoNotice>
                <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5">
                  <div className="flex items-start gap-3">
                    <Clock
                      size={20}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-[#176B39]"
                    />
                    <div>
                      <p className="font-bold text-gray-900">No published deadlines</p>
                      <p className="mt-1 text-sm leading-6 text-gray-600">
                        Admission dates and deadlines are not stated on this website because
                        they have not been confirmed.
                      </p>
                    </div>
                  </div>
                </div>
                <Link to="/resources" className={`${outlineButton} w-full`}>
                  View Resources
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="How to Apply"
              title="The Admission Process"
              description="A general step-by-step guide. The school office confirms the official process for each intake."
            />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {admissionSteps.map((step, index) => (
              <Reveal key={step.step} delay={index * 0.07} className="h-full">
                <div className={`${cardBase} h-full p-6`}>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#176B39] text-sm font-extrabold text-white">
                    {step.step}
                  </div>
                  <h3 className="mt-4 text-base font-bold leading-6 text-gray-900">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-600">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* GUIDELINES */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Registration Guidance"
              title="Helpful Registration Guidelines"
              description="Practical advice to help families prepare for a smooth registration experience."
            />
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {registrationGuidelines.map((guideline, index) => (
              <Reveal key={guideline.title} delay={index * 0.06} className="h-full">
                <div className="flex h-full gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-100 text-[#176B39]">
                    <BookOpen size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{guideline.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-gray-600">{guideline.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-8 rounded-2xl border border-[#D8A62A]/35 bg-[#FFF8E7] p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <AlertCircle
                  size={20}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[#B8860B]"
                />
                <div>
                  <p className="font-bold text-[#6B4F0F]">Important admission information</p>
                  <ul className="mt-3 space-y-2">
                    {importantAdmissionNotes.map((note) => (
                      <li key={note} className="text-sm leading-6 text-[#6B4F0F]/90">
                        • {note}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-4xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Admission Questions"
              title="Frequently Asked Questions"
              description="Common questions from families about applying to Hachalu Secondary School."
            />
          </Reveal>
          <Reveal>
            <FAQAccordion items={admissionFaqs} />
          </Reveal>
          <Reveal>
            <p className="mt-6 text-center text-sm text-gray-500">
              Looking for more answers?{' '}
              <Link to="/faq" className="font-bold text-[#176B39] hover:underline">
                Read the full FAQ
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* CONTACT SUPPORT */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <div className="overflow-hidden rounded-3xl bg-[#176B39] text-white">
              <div className="grid gap-8 p-8 sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
                <div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-[#F2C75C]">
                    <MessageSquare size={28} aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 text-3xl font-extrabold tracking-tight">
                    Need Admission Support?
                  </h2>
                  <p className="mt-4 max-w-xl leading-8 text-green-50">
                    Contact the school office for official admission information,
                    current requirements and available places.
                  </p>
                  <Link to="/contact" className={`${goldButton} mt-7`}>
                    Contact the School
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </div>

                <ul className="space-y-4 rounded-2xl bg-white/10 p-6 text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin size={19} aria-hidden="true" className="mt-0.5 shrink-0 text-[#F2C75C]" />
                    <span>{site.location}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone size={19} aria-hidden="true" className="mt-0.5 shrink-0 text-[#F2C75C]" />
                    <span>{site.phone}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail size={19} aria-hidden="true" className="mt-0.5 shrink-0 text-[#F2C75C]" />
                    <span>{site.email}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock size={19} aria-hidden="true" className="mt-0.5 shrink-0 text-[#F2C75C]" />
                    <span>{site.officeHours}</span>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}

export default Admissions
