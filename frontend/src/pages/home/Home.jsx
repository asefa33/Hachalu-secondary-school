
import {
  GraduationCap,
  BookOpen,
  Users,
  Award,
  ArrowRight,
  School,
  Phone,
  CheckCircle2,
  Target,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import Reveal from '../../components/common/Reveal'
import NewsCard from '../../components/common/NewsCard'
import { newsArticles } from '../../data/news'
import { galleryImageNote, galleryItems } from '../../data/gallery'

const highlights = [
  {
    icon: BookOpen,
    title: 'Quality Education',
    description:
      'Supporting students to develop knowledge, practical skills and independent thinking.',
  },
  {
    icon: Users,
    title: 'Student Development',
    description:
      'Encouraging confidence, discipline, teamwork and positive personal development.',
  },
  {
    icon: Award,
    title: 'Academic Growth',
    description:
      'Promoting commitment to learning, achievement and continuous improvement.',
  },
  {
    icon: School,
    title: 'Community Partnership',
    description:
      'Building cooperation among students, teachers, parents and the community.',
  },
]

const grades = [
  { grade: 'Grade 9', description: 'Building strong foundations for secondary education.' },
  { grade: 'Grade 10', description: 'Developing knowledge and preparing for the next academic stage.' },
  { grade: 'Grade 11', description: 'Strengthening subject knowledge and academic skills.' },
  { grade: 'Grade 12', description: 'Preparing for national examinations and future opportunities.' },
]

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#176B39]">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-8 text-gray-600">
        {description}
      </p>
    </div>
  )
}

function Home() {
  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#123D28] py-20 text-white sm:py-24 lg:py-28">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#D8A62A]/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-green-400/10 blur-3xl" />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-10 xl:px-12">
          <Reveal>
            <div>
              <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-[#F2C75C]">
                Welcome to Our School
              </p>

              <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
                Building Knowledge,
                <span className="block text-[#F2C75C]">
                  Inspiring Futures.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-green-100 sm:text-lg">
                Welcome to Hachalu Secondary School. We are committed to
                supporting students through education, personal development,
                discipline and positive values.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <Link
                  to="/about"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#D8A62A] px-6 py-3.5 font-bold text-[#123D28] shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-[#F2C75C] hover:shadow-lg sm:w-auto"
                >
                  Discover Our School
                  <ArrowRight size={19} aria-hidden="true" />
                </Link>

                <Link
                  to="/academics"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition duration-300 hover:border-white hover:bg-white hover:text-[#123D28] sm:w-auto"
                >
                  Explore Academics
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="flex min-h-[300px] items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm sm:min-h-[380px]">
              <div className="text-center">
                <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-3xl bg-[#D8A62A] text-[#123D28] shadow-2xl">
                  <GraduationCap size={76} />
                </div>
                <h2 className="mt-7 text-2xl font-extrabold">
                  Hachalu Secondary School
                </h2>
                <p className="mt-3 text-green-100">
                  Buusaa, Ethiopia
                </p>
                <p className="mt-2 text-sm text-green-200">
                  Grades 9–12
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 xl:px-12">
          <Reveal>
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#176B39]">
                About Hachalu
              </p>
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">
                Education That Creates Opportunities
              </h2>
              <p className="mt-6 leading-8 text-gray-600">
                Hachalu Secondary School is located in Buusaa, Ethiopia.
                The school serves students in Grades 9–12 and supports their
                academic, social and personal development.
              </p>
              <p className="mt-4 leading-8 text-gray-600">
                We believe that education helps young people build the
                knowledge, skills and values needed to contribute positively
                to their communities and society.
              </p>
              <Link
                to="/about"
                className="mt-7 inline-flex items-center gap-2 font-bold text-[#176B39] transition hover:gap-4"
              >
                Read More About Us
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="flex min-h-[300px] items-center justify-center rounded-3xl bg-gradient-to-br from-green-50 to-yellow-50 p-10">
              <div className="text-center">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-[#176B39] text-white">
                  <School size={55} />
                </div>
                <h3 className="mt-6 text-2xl font-bold text-[#123D28]">
                  Learning Together
                </h3>
                <p className="mt-3 text-gray-600">
                  Knowledge, Character and Progress
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Why Education Matters"
              title="Our Educational Commitment"
              description="We aim to create a learning environment that supports academic achievement and personal growth."
            />
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, index) => {
              const Icon = item.icon

              return (
                <Reveal key={item.title} delay={index * 0.07} className="h-full">
                  <div className="h-full rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] transition duration-300 hover:-translate-y-1.5 hover:border-green-100 hover:shadow-xl sm:p-7">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-[#176B39]">
                      <Icon size={29} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ACADEMICS */}
      <section id="academics" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Learning Programs"
              title="Our Academic Levels"
              description="Hachalu Secondary School serves students across four secondary school grade levels."
            />
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {grades.map((item, index) => (
              <Reveal key={item.grade} delay={index * 0.08} className="h-full">
                <div className="h-full rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] transition duration-300 hover:-translate-y-1.5 hover:border-green-100 hover:shadow-xl sm:p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 font-bold text-[#176B39]">
                    <GraduationCap size={26} />
                  </div>
                  <h3 className="mt-5 text-xl font-extrabold text-gray-900">
                    {item.grade}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ADMISSIONS */}
      <section id="admissions" className="scroll-mt-24 bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 xl:px-12">
          <Reveal>
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#176B39]">
                Join Our School
              </p>
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">
                Admissions and Enrollment
              </h2>
              <p className="mt-5 leading-8 text-gray-600">
                We welcome students who are seeking secondary education.
                Families are encouraged to contact the school office for
                current admission requirements, registration dates and
                enrollment guidance.
              </p>
              <Link
                to="/contact"
                className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#176B39] px-6 py-3.5 font-bold text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-[#123D28] hover:shadow-lg"
              >
                Contact the School
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="rounded-3xl bg-white p-7 shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] sm:p-10">
              <h3 className="text-xl font-bold text-gray-900">
                Admission Information
              </h3>
              <div className="mt-6 space-y-4">
                {[
                  'Contact the school office.',
                  'Ask about the current admission requirements.',
                  'Prepare the required student documents.',
                  'Complete the official registration process.',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 shrink-0 text-[#176B39]" size={20} />
                    <p className="leading-7 text-gray-600">{item}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 rounded-xl bg-yellow-50 p-4 text-sm leading-7 text-gray-600">
                Exact admission dates and requirements should be confirmed
                by the school administration.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* NEWS */}
      <section id="news" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Stay Informed"
              title="News and Events"
              description="A preview of demonstration updates from the school newsroom. Official announcements will replace this sample content."
            />
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {newsArticles.slice(0, 3).map((article, index) => (
              <Reveal key={article.id} delay={index * 0.06} className="h-full">
                <NewsCard article={article} />
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-10 text-center">
              <Link
                to="/news"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3.5 text-sm font-bold text-gray-700 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#176B39] hover:text-[#176B39] hover:shadow-md"
              >
                View All News & Events
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="scroll-mt-24 bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="School Life"
              title="Photo Gallery"
              description="A place to share school activities, learning experiences and memorable moments."
            />
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-3">
            {galleryItems.slice(0, 3).map((item, index) => (
              <Reveal key={item.id} delay={index * 0.06} className="h-full">
                <Link
                  to="/gallery"
                  className="group block overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.alt}
                      width="1200"
                      height="800"
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B2418]/80 via-transparent to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B4F0F]">
                      Demo artwork
                    </span>
                    <p className="absolute inset-x-0 bottom-0 p-4 text-sm font-semibold text-white">
                      {item.caption}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="mt-5 text-center text-xs text-gray-500">{galleryImageNote}</p>
            <div className="mt-5 text-center">
              <Link
                to="/gallery"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3.5 text-sm font-bold text-gray-700 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#176B39] hover:text-[#176B39] hover:shadow-md"
              >
                View Full Gallery
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SCHOOL COMMUNITY */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <div className="rounded-3xl bg-[#176B39] px-6 py-12 text-center text-white sm:px-14 sm:py-16">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-[#F2C75C]">
                <Target size={34} />
              </div>
              <h2 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Together, We Create Opportunities
              </h2>
              <p className="mx-auto mt-5 max-w-2xl leading-8 text-green-50">
                Students, teachers, parents and the community all contribute
                to a supportive educational environment. Together, we can
                help students prepare for a brighter future.
              </p>
              <Link
                to="/about"
                className="mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-[#D8A62A] px-6 py-3.5 font-bold text-[#123D28] shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-[#F2C75C] hover:shadow-lg"
              >
                Learn About Our School
                <ArrowRight size={19} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-24 bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Get in Touch"
              title="Contact Hachalu Secondary School"
              description="For school information, admission questions and other inquiries, please contact the school office."
            />
          </Reveal>

          <Reveal>
            <div className="grid gap-6 rounded-3xl bg-white p-7 shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] sm:grid-cols-2 sm:p-10">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-100 text-[#176B39]">
                  <School size={25} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">School Location</h3>
                  <p className="mt-2 text-gray-600">Buusaa, Ethiopia</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-100 text-[#176B39]">
                  <Phone size={25} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Phone Number</h3>
                  <p className="mt-2 text-gray-600">To be added</p>
                </div>
              </div>
            </div>
            <div className="mt-6 text-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 text-sm font-bold text-[#176B39] transition hover:gap-3"
              >
                Visit the Contact Page for More Information
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}

export default Home
