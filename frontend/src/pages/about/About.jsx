import { useEffect, useState } from 'react'
import {
  GraduationCap,
  BookOpen,
  Target,
  Eye,
  Heart,
  Users,
  Award,
  ShieldCheck,
  Library,
  FlaskConical,
  Monitor,
  Trophy,
  School,
  CheckCircle2,
  ArrowRight,
  CalendarDays,
  Building2,
  UserRound,
  BookMarked,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import Reveal from '../../components/common/Reveal'
import {
  ADMIN_STORAGE_KEYS,
  readAdminData,
  subscribeToAdminUpdates,
} from '../../admin/services/adminStorage'

const objectives = [
  'Provide quality education for students in Grades 9–12.',
  'Develop students’ knowledge, skills, creativity and critical thinking.',
  'Promote discipline, responsibility and respect among students.',
  'Encourage science, technology, innovation and practical learning.',
  'Prepare students for higher education and future careers.',
  'Build strong cooperation between teachers, students, parents and the community.',
]

const values = [
  {
    icon: ShieldCheck,
    title: 'Integrity',
    description:
      'Promoting honesty, transparency, responsibility and good character in the school community.',
  },
  {
    icon: BookOpen,
    title: 'Excellence',
    description:
      'Encouraging students and teachers to work towards high academic and personal standards.',
  },
  {
    icon: Users,
    title: 'Respect',
    description:
      'Respecting diversity, individual differences, teachers, students and the wider community.',
  },
  {
    icon: Heart,
    title: 'Teamwork',
    description:
      'Working together to create a supportive and successful learning environment.',
  },
  {
    icon: Target,
    title: 'Responsibility',
    description:
      'Taking responsibility for learning, school activities and personal decisions.',
  },
  {
    icon: Award,
    title: 'Innovation',
    description:
      'Supporting creativity, problem-solving and new ideas in education.',
  },
]

const facilities = [
  {
    icon: School,
    title: 'Classrooms',
    description:
      'Learning spaces designed to support classroom teaching and student participation.',
  },
  {
    icon: Library,
    title: 'Library',
    description:
      'A learning resource area that can support reading, research and independent study.',
  },
  {
    icon: FlaskConical,
    title: 'Science Laboratories',
    description:
      'Practical learning facilities for science subjects and experiments.',
  },
  {
    icon: Monitor,
    title: 'ICT Facilities',
    description:
      'Technology resources that support digital literacy and computer education.',
  },
  {
    icon: Building2,
    title: 'School Compound',
    description:
      'The school environment and outdoor spaces used for learning and school activities.',
  },
  {
    icon: BookMarked,
    title: 'Learning Resources',
    description:
      'Educational materials and resources that support teaching and student learning.',
  },
]

const rules = [
  'Students should arrive at school on time and attend classes regularly.',
  'Students should respect teachers, school staff and fellow students.',
  'Students should follow the school dress code and uniform policy.',
  'Students should keep classrooms and the school compound clean.',
  'Students should complete assignments and participate in learning activities.',
  'Bullying, harassment, violence and discrimination are not acceptable.',
  'School property and learning materials should be handled responsibly.',
  'Students should follow examination rules and academic integrity standards.',
]

const achievements = [
  {
    title: 'Academic Achievement',
    description:
      'Recognizing students who demonstrate strong academic performance and commitment to learning.',
    icon: GraduationCap,
  },
  {
    title: 'Student Development',
    description:
      'Encouraging participation, leadership, discipline and personal development.',
    icon: Users,
  },
  {
    title: 'Sports and Activities',
    description:
      'Promoting teamwork, participation and healthy competition through extracurricular activities.',
    icon: Trophy,
  },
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

function About() {
      const [schoolInfo, setSchoolInfo] = useState(() => ({
    ...readAdminData(ADMIN_STORAGE_KEYS.schoolInfo, {}),
  }))

  const [staff, setStaff] = useState(() =>
    readAdminData(ADMIN_STORAGE_KEYS.staff, [])
      .filter((person) => person.status !== 'archived'),
  )
   const [managedFacilities, setManagedFacilities] = useState(() =>
  readAdminData(ADMIN_STORAGE_KEYS.facilities, [])
    .filter((facility) => facility.status !== 'archived'),
 )
  useEffect(() => {
    const refreshData = () => {
      setSchoolInfo(
        readAdminData(ADMIN_STORAGE_KEYS.schoolInfo, {}),
      )

      setStaff(
        readAdminData(ADMIN_STORAGE_KEYS.staff, [])
          .filter((person) => person.status !== 'archived'),
      )
      setManagedFacilities(
  readAdminData(ADMIN_STORAGE_KEYS.facilities, [])
    .filter((facility) => facility.status !== 'archived'),
    )
    }

    return subscribeToAdminUpdates(refreshData)
  }, [])

  const dynamicObjectives = schoolInfo.objectives
    ? schoolInfo.objectives.split('\n').filter((item) => item.trim())
    : objectives

  const dynamicValues = schoolInfo.coreValues
    ? schoolInfo.coreValues.split('\n').filter((item) => item.trim())
    : values.map((value) => value.title)
  return (
    <main className="overflow-hidden bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#123D28] py-20 text-white sm:py-24 lg:py-28">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#D8A62A]/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-green-400/10 blur-3xl" />

        <div className="relative mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#F2C75C]">
              Discover Our School
            </p>
            <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              About Hachalu Secondary School
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-green-100 sm:text-lg">
              Learn about our school, educational purpose, values and
              commitment to creating opportunities for students.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-green-100">
              <a href="/" className="transition-colors hover:text-[#F2C75C]">
                Home
              </a>
              <span>/</span>
              <span className="font-semibold text-[#F2C75C]">About Us</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SCHOOL OVERVIEW */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 xl:px-12">
          <Reveal>
            <div className="flex min-h-[320px] items-center justify-center rounded-3xl bg-gradient-to-br from-green-50 to-yellow-50 p-8 sm:p-10">
              <div className="text-center">
                <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-3xl bg-[#176B39] text-white shadow-xl">
                  <GraduationCap size={64} />
                </div>
                <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-[#123D28]">
                 {schoolInfo.name || 'Hachalu Secondary School'}
                </h3>
                <p className="mt-2 text-sm font-medium text-gray-500">
                {schoolInfo.location || 'Buusaa, Ethiopia'}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#176B39]">
                Who We Are
              </p>
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">
                Building Knowledge, Inspiring Futures
              </h2>
              <p className="mt-6 leading-8 text-gray-600">
                {schoolInfo.description ||
             'Hachalu Secondary School is an educational institution located in Buusaa, Ethiopia. The school serves secondary school students and supports their academic, social and personal development.'}
             </p>
              <p className="mt-4 leading-8 text-gray-600">
                Our educational focus is to provide a supportive learning
                environment where students can develop knowledge, practical
                skills, confidence and positive values. We believe education
                plays an important role in preparing young people to
                contribute positively to their communities and society.
              </p>
              <div className="mt-7 flex items-center gap-3 rounded-xl bg-green-50 p-4">
                <School className="shrink-0 text-[#176B39]" size={28} />
                <div>
                  <p className="font-bold text-gray-900">Grades {schoolInfo.grades || '9–12'}</p>
                  <p className="text-sm text-gray-600">
                    Secondary School Education
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SCHOOL HISTORY */}
      <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Our Background"
              title="School History"
              description="Understanding the school's background and its contribution to education."
            />
          </Reveal>

          <Reveal>
            <div className="rounded-3xl border border-gray-100 bg-white p-7 shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] sm:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-[#176B39]">
                <CalendarDays size={30} />
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-gray-900">
                The Journey of Our School
              </h3>
             <p className="mt-5 leading-8 text-gray-600 whitespace-pre-line">
             {schoolInfo.history ||
              'School history information will be published after official details are provided by the school.'}
              </p>
              <div className="mt-8 rounded-xl border border-dashed border-[#D8A62A] bg-yellow-50 p-5">
                <p className="font-bold text-gray-900">
                  School history information to be completed
                </p>
                <p className="mt-2 text-sm leading-7 text-gray-600">
                  Add the official establishment year, founding story,
                  important historical events, former school names and
                  major developments here after confirmation from the school.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Our Direction"
              title="Vision and Mission"
              description="The principles that guide our educational work and future direction."
            />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 md:gap-7">
            <Reveal className="h-full">
              <div className="h-full rounded-3xl bg-[#176B39] p-8 text-white shadow-lg transition duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:p-9">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                  <Eye size={30} />
                </div>
                <h3 className="text-2xl font-bold">Our Vision</h3>
              <p className="mt-5 leading-8 text-green-50">
             {schoolInfo.vision || 'Official school vision will be added here.'}
            </p>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="h-full">
              <div className="h-full rounded-3xl bg-[#123D28] p-8 text-white shadow-lg transition duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:p-9">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                  <Target size={30} />
                </div>
                <h3 className="text-2xl font-bold">Our Mission</h3>
                <p className="mt-5 leading-8 text-green-50">
                {schoolInfo.mission || 'Official school mission will be added here.'}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OBJECTIVES */}
      <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Our Purpose"
              title="School Objectives"
              description="Our proposed objectives focus on academic development, personal growth and community participation."
            />
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2">
            {dynamicObjectives.map((objective, index) => (
              <Reveal key={objective} delay={index * 0.06} className="h-full">
                <div className="flex h-full gap-4 rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-100 font-bold text-[#176B39]">
                    {index + 1}
                  </div>
                  <p className="leading-7 text-gray-700">{objective}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      
      {/* CORE VALUES */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="What We Believe"
              title="Our Core Values"
              description="The values that help create a positive, respectful and productive school community."
            />
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {schoolInfo.coreValues
              ? dynamicValues.map((value, index) => (
                  <Reveal key={value} delay={index * 0.07} className="h-full">
                    <div className="h-full rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] transition duration-300 hover:-translate-y-1.5 hover:border-green-100 hover:shadow-xl sm:p-7">
                      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-[#176B39]">
                        <Heart size={29} />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {value}
                      </h3>
                    </div>
                  </Reveal>
                ))
              : values.map((value, index) => {
                  const Icon = value.icon

                  return (
                    <Reveal key={value.title} delay={index * 0.07} className="h-full">
                      <div className="h-full rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] transition duration-300 hover:-translate-y-1.5 hover:border-green-100 hover:shadow-xl sm:p-7">
                        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-[#176B39]">
                          <Icon size={29} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">
                          {value.title}
                        </h3>
                        <p className="mt-3 leading-7 text-gray-600">
                          {value.description}
                        </p>
                      </div>
                    </Reveal>
                  )
                })}
          </div>
        </div>
      </section>


      {/* SCHOOL LEADERSHIP */}
      
      {/* SCHOOL LEADERSHIP */}
      <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Our People"
              title="School Leadership and Administration"
              description="School leadership and staff work together to support teaching, learning and effective school administration."
            />
          </Reveal>

          {staff.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {staff.map((person, index) => (
                <Reveal
                  key={person.id}
                  delay={index * 0.06}
                  className="h-full"
                >
                  <div className="h-full rounded-2xl bg-white p-6 text-center shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-lg sm:p-7">
                    <div className="mx-auto flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-green-100 text-[#176B39]">
                      {person.image ? (
                        <img
                          src={person.image}
                          alt={person.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <UserRound size={40} />
                      )}
                    </div>

                    <h3 className="mt-5 font-bold text-gray-900">
                      {person.name}
                    </h3>

                    <p className="mt-2 text-sm font-semibold text-[#176B39]">
                      {person.role}
                    </p>

                    {person.department && (
                      <p className="mt-1 text-sm text-gray-500">
                        {person.department}
                      </p>
                    )}

                    {person.bio && (
                      <p className="mt-3 text-sm leading-6 text-gray-600">
                        {person.bio}
                      </p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-white p-8 text-center text-gray-500">
              School staff profiles will appear here after they are added by the administrator.
            </div>
          )}
        </div>
      </section>


      {/* RULES AND REGULATIONS */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="School Community"
              title="Rules and Regulations"
              description="These are suggested general school expectations. The official school regulations should replace or confirm them."
            />
          </Reveal>

          <Reveal>
            <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] sm:p-10">
              <div className="mb-7 flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-[#176B39]">
                  <ShieldCheck size={30} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Student Responsibilities
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Expected behavior and responsibilities
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {rules.map((rule) => (
                  <div key={rule} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 shrink-0 text-[#176B39]" size={20} />
                    <p className="leading-7 text-gray-700">{rule}</p>
                  </div>
                ))}
              </div>

              <p className="mt-8 rounded-xl bg-yellow-50 p-4 text-sm leading-7 text-gray-600">
                Note: These rules are a draft. The school should review them
                and publish its approved student handbook and disciplinary
                policies.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Learning Environment"
              title="School Facilities"
              description="Facilities and learning resources that support students' educational experience. Confirm which facilities are available at the school."
            />
          </Reveal>

          {(managedFacilities.length > 0 ? managedFacilities : facilities).map(
  (facility, index) => {
    const iconByCategory = {
      Classroom: School,
      Library,
      Laboratory: FlaskConical,
      ICT: Monitor,
      Sports: Trophy,
      Transportation: Building2,
      Dining: Building2,
      'Water and Sanitation': Building2,
      Health: Heart,
      Other: Building2,
    }

    const Icon =
      facility.icon ||
      iconByCategory[facility.category] ||
      Building2

    const isManagedFacility = Boolean(facility.id)

    return (
      <Reveal
        key={facility.id || facility.title}
        delay={index * 0.06}
        className="h-full"
      >
        <div className="h-full rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] transition duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:p-7">
          {facility.image ? (
            <img
              src={facility.image}
              alt={facility.title}
              className="mb-5 h-44 w-full rounded-xl object-cover"
            />
          ) : (
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-[#176B39]">
              <Icon size={29} />
            </div>
          )}

          {isManagedFacility && (
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#176B39]">
              {facility.category}
            </p>
          )}

          <h3 className="text-xl font-bold text-gray-900">
            {facility.title}
          </h3>

          <p className="mt-3 leading-7 text-gray-600">
            {facility.description}
          </p>

          {!isManagedFacility && (
            <p className="mt-4 text-xs font-semibold text-amber-700">
              Details to be confirmed
            </p>
          )}
        </div>
      </Reveal>
    )
  },
)}
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Celebrating Progress"
              title="Achievements and Activities"
              description="Recognizing student effort, school participation and progress in different areas of education."
            />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon

              return (
                <Reveal key={achievement.title} delay={index * 0.1} className="h-full">
                  <div className="h-full rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] transition duration-300 hover:-translate-y-1.5 hover:border-green-100 hover:shadow-xl sm:p-7">
                    <Icon className="text-[#176B39]" size={36} />
                    <h3 className="mt-5 text-xl font-bold text-gray-900">
                      {achievement.title}
                    </h3>
                    <p className="mt-3 leading-7 text-gray-600">
                      {achievement.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <Reveal>
            <div className="mt-8 rounded-2xl border border-dashed border-[#D8A62A] bg-yellow-50 p-6">
              <p className="font-bold text-gray-900">
                Official achievements to be added
              </p>
              <p className="mt-2 text-sm leading-7 text-gray-600">
                Add verified examination results, awards, competition
                achievements, student projects and school milestones here.
                Do not publish unverified results or awards.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* COMMUNITY CALL TO ACTION */}
      <section className="bg-[#123D28] py-16 text-white sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-3xl px-6 text-center sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-[#F2C75C]">
              <Heart size={34} />
            </div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Together, We Build a Better Future
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-green-100">
              Students, teachers, parents and the community all have an
              important role in creating a strong educational environment.
              Let us work together to support learning and student success.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#D8A62A] px-7 py-4 font-bold text-[#123D28] transition duration-300 hover:-translate-y-1 hover:bg-[#F2C75C]"
            >
              Contact Our School
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  )
}

export default About
