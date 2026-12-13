import {
  ArrowRight,
  Heart,
  Image,
  Music,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import PageHero from '../../components/common/PageHero'
import PageCTA from '../../components/common/PageCTA'
import SectionHeading from '../../components/common/SectionHeading'
import Reveal from '../../components/common/Reveal'
import DemoNotice from '../../components/common/DemoNotice'
import { studentLifeSections } from '../../data/studentLife'
import { goldButton, lightOutlineButton, outlineButton } from '../../components/common/buttonStyles'

import sportsImage from '../../assets/gallery/sports/sports-2.svg'
import culturalImage from '../../assets/gallery/cultural/cultural-2.svg'
import environmentImage from '../../assets/gallery/environment/environment-1.svg'

const sectionIcons = {
  sparkles: Sparkles,
  trophy: Trophy,
  users: Users,
  music: Music,
  heart: Heart,
}

const moments = [
  {
    src: sportsImage,
    alt: 'Demonstration illustration of students taking part in a school sport.',
    label: 'Sports and recreation',
  },
  {
    src: culturalImage,
    alt: 'Demonstration illustration of a cultural performance at school.',
    label: 'Culture and performance',
  },
  {
    src: environmentImage,
    alt: 'Demonstration illustration of the school environment.',
    label: 'A shared school environment',
  },
]

function StudentLife() {
  return (
    <main className="overflow-hidden bg-white">
      <PageHero
        eyebrow="Student Life"
        title="More Than"
        accent="the Classroom"
        description="School life includes activities, sports, clubs, culture and a supportive community that help students grow beyond lessons."
        icon={Sparkles}
        breadcrumb="Student Life"
      >
        <Link to="/gallery" className={goldButton}>
          View Gallery
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link to="/contact" className={lightOutlineButton}>
          Contact the School
        </Link>
      </PageHero>

      {/* INTRO */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 xl:px-12">
          <Reveal>
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#176B39]">
                Beyond Lessons
              </p>
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">
                A community where students belong
              </h2>
              <p className="mt-6 leading-8 text-gray-600">
                Student life at Hachalu Secondary School is shaped by the
                participation of students, teachers, families and the wider
                community. Activities beyond the classroom can help students
                build confidence, discover interests and form lasting
                friendships.
              </p>
              <p className="mt-4 leading-8 text-gray-600">
                The sections below describe the kinds of opportunities a school
                community can offer. Specific clubs, schedules and facilities
                will be published once confirmed by the school.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link to="/gallery" className={outlineButton}>
                  <Image size={18} aria-hidden="true" />
                  Browse Gallery
                </Link>
                <Link to="/calendar" className={outlineButton}>
                  See School Calendar
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="grid grid-cols-2 gap-4">
              {moments.slice(0, 2).map((moment) => (
                <figure key={moment.label} className="overflow-hidden rounded-2xl bg-gray-100">
                  <img
                    src={moment.src}
                    alt={moment.alt}
                    width="1200"
                    height="800"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="bg-white px-3 py-2 text-xs font-semibold text-gray-600">
                    {moment.label}
                  </figcaption>
                </figure>
              ))}
              <figure className="col-span-2 overflow-hidden rounded-2xl bg-gray-100">
                <img
                  src={moments[2].src}
                  alt={moments[2].alt}
                  width="1200"
                  height="800"
                  loading="lazy"
                  className="aspect-[21/9] w-full object-cover"
                />
                <figcaption className="bg-white px-3 py-2 text-xs font-semibold text-gray-600">
                  {moments[2].label}
                </figcaption>
              </figure>
              <p className="col-span-2 text-xs text-amber-700">
                Demonstration artwork — official school photographs will replace these images.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTIONS */}
      <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="School Community"
              title="Areas of Student Life"
              description="Opportunities for participation, creativity, well-being and community."
            />
          </Reveal>

          <Reveal>
            <div className="mb-8">
              <DemoNotice title="Draft content">
                These descriptions are general and clearly marked as draft. Confirm the
                current clubs, sports and activities with the school office.
              </DemoNotice>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {studentLifeSections.map((section, index) => {
              const Icon = sectionIcons[section.icon] || Sparkles
              const isWide = index === studentLifeSections.length - 1

              return (
                <Reveal
                  key={section.id}
                  delay={index * 0.06}
                  className={`h-full ${isWide ? 'md:col-span-2' : ''}`}
                >
                  <article
                    id={section.id}
                    className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] sm:p-7"
                  >
                    <div className={`flex flex-1 flex-col ${isWide ? 'md:flex-row md:gap-10' : ''}`}>
                      <div className={isWide ? 'md:flex-1' : ''}>
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-100 text-[#176B39]">
                          <Icon size={25} aria-hidden="true" />
                        </div>
                        <h3 className="mt-5 text-xl font-extrabold text-gray-900">
                          {section.title}
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-gray-600">{section.description}</p>
                      </div>

                      <ul className={`mt-5 space-y-2.5 ${isWide ? 'md:mt-0 md:w-1/2 md:self-center' : ''}`}>
                        {section.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 rounded-xl bg-green-50/70 px-3 py-2.5 text-sm leading-6 text-gray-700"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#176B39]"
                            />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* GALLERY LINK */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <div className="grid gap-8 rounded-3xl bg-[#123D28] p-8 text-white sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#F2C75C]">
                  <Image size={30} aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">
                  See School Life in Pictures
                </h2>
                <p className="mt-3 max-w-xl leading-8 text-green-100">
                  The gallery collects demonstration images of activities,
                  classrooms, sports, culture and the school environment.
                </p>
              </div>
              <div className="lg:text-right">
                <Link to="/gallery" className={goldButton}>
                  Open the Gallery
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <PageCTA
        title="Be Part of Our School Community"
        description="Explore admissions guidance, academics and the school calendar."
        primary={{ to: '/admissions', label: 'Admissions' }}
        secondary={{ to: '/academics', label: 'Academics' }}
      />
    </main>
  )
}

export default StudentLife
