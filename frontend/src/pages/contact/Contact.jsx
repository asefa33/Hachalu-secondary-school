import {
  ArrowRight,
  Camera,
  Clock,
  Mail,
  MapPin,
  Phone,
  Play,
  Share2,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import PageHero from '../../components/common/PageHero'
import PageCTA from '../../components/common/PageCTA'
import SectionHeading from '../../components/common/SectionHeading'
import Reveal from '../../components/common/Reveal'
import DemoNotice from '../../components/common/DemoNotice'
import ContactForm from '../../components/common/ContactForm'
import { site } from '../../data/site'
import { outlineButton } from '../../components/common/buttonStyles'

const socialIcons = {
  Facebook: Share2,
  Instagram: Camera,
  YouTube: Play,
}

const contactDetails = [
  {
    icon: MapPin,
    title: 'School Location',
    value: site.location,
    note: 'The school is located in Buusaa, Ethiopia.',
  },
  {
    icon: Phone,
    title: 'Phone Number',
    value: site.phone,
    note: 'An official school phone number will be added here.',
  },
  {
    icon: Mail,
    title: 'Email Address',
    value: site.email,
    note: 'An official school email address will be added here.',
  },
  {
    icon: Clock,
    title: 'Office Hours',
    value: site.officeHours,
    note: 'Opening times for the school office are not yet confirmed.',
  },
]

function Contact() {
  return (
    <main className="overflow-hidden bg-white">
      <PageHero
        eyebrow="Contact Us"
        title="Get in Touch With"
        accent="Our School"
        description="For school information, admission questions and other inquiries, please contact the school office."
        icon={Phone}
        breadcrumb="Contact"
      >
        <Link to="/admissions" className={outlineButton}>
          Admissions Information
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link
          to="/faq"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:border-white hover:bg-white hover:text-[#123D28]"
        >
          Read the FAQ
        </Link>
      </PageHero>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="School Office"
              title="Contact Information"
              description="Official phone, email, office hours and social media links will be published as soon as they are confirmed."
              align="left"
            />
          </Reveal>

          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
            <div>
              <Reveal>
                <DemoNotice title="Official details pending">
                  The phone number, email address and office hours shown below are
                  placeholders. They are not yet official school contact details.
                </DemoNotice>
              </Reveal>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {contactDetails.map((detail, index) => {
                  const Icon = detail.icon

                  return (
                    <Reveal key={detail.title} delay={index * 0.06} className="h-full">
                      <div className="h-full rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-[#176B39]">
                          <Icon size={22} aria-hidden="true" />
                        </div>
                        <h3 className="mt-4 font-bold text-gray-900">{detail.title}</h3>
                        <p className="mt-1 text-sm font-semibold text-[#176B39]">{detail.value}</p>
                        <p className="mt-2 text-xs leading-6 text-gray-500">{detail.note}</p>
                      </div>
                    </Reveal>
                  )
                })}
              </div>

              <Reveal>
                <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                  <h3 className="font-bold text-gray-900">School location</h3>
                  <div className="mt-3 flex items-center gap-4 rounded-xl bg-gray-50 p-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#176B39] text-white">
                      <MapPin size={24} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{site.location}</p>
                      <p className="mt-1 text-xs leading-5 text-gray-500">
                        A verified map will be added when official location details are
                        available. No map is embedded yet.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                  <h3 className="font-bold text-gray-900">Social media</h3>
                  <p className="mt-1 text-xs leading-6 text-gray-500">
                    Official accounts have not been confirmed. These are placeholders only.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {site.socialLinks.map((social) => {
                      const Icon = socialIcons[social.name] || Share2

                      return (
                        <span
                          key={social.name}
                          title={social.status}
                          className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-dashed border-gray-300 bg-gray-50 px-4 py-2.5 text-sm font-semibold text-gray-500"
                        >
                          <Icon size={17} aria-hidden="true" />
                          {social.name}
                          <span className="text-[10px] font-bold uppercase tracking-wide text-amber-700">
                            Pending
                          </span>
                        </span>
                      )
                    })}
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <div className="grid gap-8 rounded-3xl bg-white p-8 shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                  Looking for a specific answer?
                </h2>
                <p className="mt-3 max-w-xl leading-8 text-gray-600">
                  The FAQ page covers common questions about academics, admissions,
                  school life, and what this website can currently do.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <Link to="/faq" className={outlineButton}>
                  Visit FAQ
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link to="/resources" className={outlineButton}>
                  Resources
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <PageCTA
        title="We Are Here to Help"
        description="Explore admissions guidance and learning resources, or return to the homepage to learn more about the school."
        primary={{ to: '/admissions', label: 'Admissions Guidance' }}
        secondary={{ to: '/', label: 'Back to Home' }}
      />
    </main>
  )
}

export default Contact
