import {
  ArrowRight,
  BookOpen,
  Calculator,
  CalendarDays,
  CheckCircle2,
  FlaskConical,
  Globe2,
  GraduationCap,
  Laptop,
  Languages,
  Palette,
  Target,
  Users,
  Library,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import PageHero from '../../components/common/PageHero'
import PageCTA from '../../components/common/PageCTA'
import SectionHeading from '../../components/common/SectionHeading'
import Reveal from '../../components/common/Reveal'
import DemoNotice from '../../components/common/DemoNotice'
import FAQAccordion from '../../components/common/FAQAccordion'
import EventCard from '../../components/common/EventCard'
import {
  academicNotes,
  assessmentGroups,
  gradeOverviews,
  learningApproach,
  subjectAreas,
} from '../../data/academics'
import { faqCategories } from '../../data/faqs'
import { upcomingEvents } from '../../data/events'
import {
  cardBase,
  cardHover,
  goldButton,
  lightOutlineButton,
  outlineButton,
} from '../../components/common/buttonStyles'

const subjectIcons = {
  languages: Languages,
  calculator: Calculator,
  flask: FlaskConical,
  globe: Globe2,
  laptop: Laptop,
  palette: Palette,
}

const approachIcons = {
  target: Target,
  users: Users,
  flask: FlaskConical,
  check: CheckCircle2,
}

const academicFaqs = faqCategories.find((category) => category.id === 'academics')?.faqs ?? []

function Academics() {
  return (
    <main className="overflow-hidden bg-white">
      <PageHero
        eyebrow="Academics"
        title="Learning That Builds"
        accent="Confident Futures"
        description="Hachalu Secondary School supports students in Grades 9–12 through a broad secondary curriculum, purposeful teaching, and steady academic guidance."
        icon={BookOpen}
        breadcrumb="Academics"
      >
        <Link to="/admissions" className={goldButton}>
          Admissions Information
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link to="/resources" className={lightOutlineButton}>
          Learning Resources
        </Link>
      </PageHero>

      {/* INTRODUCTION */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 xl:px-12">
          <Reveal>
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#176B39]">
                Our Academic Programme
              </p>
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">
                A secondary education built around growth
              </h2>
              <p className="mt-6 leading-8 text-gray-600">
                The academic programme at Hachalu Secondary School is designed to
                help students build knowledge step by step, from the foundations
                of Grade 9 through examination preparation in Grade 12.
              </p>
              <p className="mt-4 leading-8 text-gray-600">
                Teaching combines subject knowledge with practice, discussion and
                feedback. Students are encouraged to ask questions, work with
                others and take responsibility for their own learning.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link to="/calendar" className={outlineButton}>
                  <CalendarDays size={18} aria-hidden="true" />
                  View Academic Calendar
                </Link>
                <Link to="/contact" className={outlineButton}>
                  Contact the School
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="rounded-3xl bg-gradient-to-br from-green-50 to-yellow-50 p-8 sm:p-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#176B39] text-white">
                <GraduationCap size={34} aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-2xl font-extrabold text-[#123D28]">
                Four Grade Levels
              </h3>
              <p className="mt-3 leading-7 text-gray-600">
                Each year of secondary school has its own focus, from building
                foundations to preparing for life after Grade 12.
              </p>
              <ul className="mt-6 space-y-3">
                {gradeOverviews.map((grade) => (
                  <li key={grade.id}>
                    <a
                      href={`#${grade.id}`}
                      className="flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#123D28] shadow-sm transition hover:text-[#176B39]"
                    >
                      <span>{grade.grade}</span>
                      <span className="text-xs font-medium text-gray-500">{grade.subtitle}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* GRADE LEVELS */}
      <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Grade Levels"
              title="Secondary School at Every Stage"
              description="An overview of what students focus on as they progress through Grades 9 to 12."
            />
          </Reveal>

          <div className="space-y-5">
            {gradeOverviews.map((grade, index) => (
              <Reveal key={grade.id} delay={index * 0.06}>
                <article
                  id={grade.id}
                  className={`${cardBase} scroll-mt-28 p-6 sm:p-8`}
                >
                  <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                    <div className="flex items-start gap-5">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#176B39] text-lg font-extrabold text-white">
                        {grade.grade.replace('Grade ', '')}
                      </div>
                      <div>
                        <h3 className="text-xl font-extrabold text-gray-900 sm:text-2xl">
                          {grade.grade}
                        </h3>
                        <p className="text-sm font-semibold text-[#176B39]">{grade.subtitle}</p>
                        <p className="mt-3 max-w-2xl leading-7 text-gray-600">
                          {grade.description}
                        </p>
                      </div>
                    </div>
                    <ul className="shrink-0 space-y-2 md:min-w-[15rem]">
                      {grade.focus.map((focus) => (
                        <li key={focus} className="flex items-start gap-2 text-sm text-gray-600">
                          <CheckCircle2
                            size={17}
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-[#176B39]"
                          />
                          {focus}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-8">
              <DemoNotice title="Grade and subject details">
                Class sections, subject offerings and timetables are subject to confirmation by
                the school administration for the current academic year.
              </DemoNotice>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SUBJECTS */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Areas of Learning"
              title="Subject Areas"
              description="A broad secondary curriculum supports language, numeracy, science, social understanding, technology and creativity."
            />
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {subjectAreas.map((subject, index) => {
              const Icon = subjectIcons[subject.icon] || BookOpen

              return (
                <Reveal key={subject.title} delay={index * 0.06} className="h-full">
                  <div className={`${cardBase} ${cardHover} h-full p-6 sm:p-7`}>
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-[#176B39]">
                      <Icon size={29} aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{subject.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-gray-600">{subject.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* TEACHING APPROACH */}
      <section className="bg-[#123D28] py-16 text-white sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Teaching and Learning"
              title="How Students Learn Here"
              description="A practical, supportive approach that keeps students actively involved in their education."
              light
            />
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {learningApproach.map((item, index) => {
              const Icon = approachIcons[item.icon] || Target

              return (
                <Reveal key={item.title} delay={index * 0.07} className="h-full">
                  <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/10">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#D8A62A] text-[#123D28]">
                      <Icon size={25} aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-green-100">{item.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ASSESSMENT */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Assessment"
              title="Understanding Student Progress"
              description="Assessment combines everyday classroom evidence with scheduled examinations."
            />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {assessmentGroups.map((group, index) => (
              <Reveal key={group.title} delay={index * 0.1} className="h-full">
                <div className={`${cardBase} h-full p-6 sm:p-8`}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-[#176B39]">
                    {index === 0 ? (
                      <Users size={25} aria-hidden="true" />
                    ) : (
                      <Target size={25} aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-gray-900">{group.title}</h3>
                  <p className="mt-3 leading-7 text-gray-600">{group.description}</p>
                  <ul className="mt-5 space-y-3">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-6 text-gray-600">
                        <CheckCircle2
                          size={17}
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-[#176B39]"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-8 space-y-2 rounded-2xl bg-gray-50 p-5">
              {academicNotes.map((note) => (
                <p key={note} className="text-sm leading-7 text-gray-600">
                  • {note}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ACADEMIC CALENDAR PREVIEW */}
      <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Academic Calendar"
              title="Upcoming Demo Events"
              description="The school calendar is not yet published. These sample events show how the academic calendar will appear."
            />
          </Reveal>

          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {upcomingEvents.map((event, index) => (
              <Reveal key={event.id} delay={index * 0.05} className="h-full">
                <EventCard event={event} compact />
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-6 sm:flex-row">
              <p className="text-sm leading-7 text-gray-600">
                View the full month-by-month calendar with sample events.
              </p>
              <Link to="/calendar" className={outlineButton}>
                Open Calendar
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* LEARNING RESOURCES */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <div className="grid gap-8 rounded-3xl bg-[#176B39] p-8 text-white sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-[#F2C75C]">
                  <Library size={30} aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">
                  Learning Resources
                </h2>
                <p className="mt-3 max-w-xl leading-8 text-green-50">
                  Study guides, reading lists and academic materials will be
                  published in the Resources area once they are approved by the
                  school.
                </p>
              </div>
              <div className="lg:text-right">
                <Link to="/resources" className={goldButton}>
                  Browse Resources
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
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
              eyebrow="Academic Questions"
              title="Frequently Asked Questions"
              description="General answers about subjects, assessment and academic life."
            />
          </Reveal>
          <Reveal>
            <FAQAccordion items={academicFaqs} />
          </Reveal>
          <Reveal>
            <p className="mt-6 text-center text-sm text-gray-500">
              More questions?{' '}
              <Link to="/faq" className="font-bold text-[#176B39] hover:underline">
                Visit the full FAQ
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <PageCTA
        title="Ready to Join Our School?"
        description="Review the admission process and contact the school office for current requirements and official information."
        primary={{ to: '/admissions', label: 'View Admissions' }}
        secondary={{ to: '/contact', label: 'Contact the School' }}
      />
    </main>
  )
}

export default Academics
