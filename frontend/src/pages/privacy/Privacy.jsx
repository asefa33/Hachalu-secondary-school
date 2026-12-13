import { ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

import PageHero from '../../components/common/PageHero'
import SectionHeading from '../../components/common/SectionHeading'
import Reveal from '../../components/common/Reveal'
import DemoNotice from '../../components/common/DemoNotice'
import { outlineButton } from '../../components/common/buttonStyles'

const sections = [
  {
    id: 'overview',
    title: '1. Overview',
    body: [
      'This Privacy Policy is a draft template for the Hachalu Secondary School website. It explains how this website currently handles information and what may change when additional features are added.',
      'The policy has not yet been reviewed or approved by the school administration. The final policy should reflect the school’s official practices and any applicable requirements.',
    ],
  },
  {
    id: 'current-information',
    title: '2. Information handled by this website',
    body: [
      'The current website is a frontend demonstration. It does not provide user accounts, online registration, message delivery, or a connected database.',
      'The language switcher stores the selected language locally in your browser so that your preference can be remembered. This preference is not sent to the school.',
      'The website does not intentionally set its own advertising or analytics cookies. The hosting environment may process standard technical request information as part of serving the site.',
      'The contact form validates entries in the browser but does not transmit or store the information you type. Do not use it to send sensitive information.',
    ],
  },
  {
    id: 'use',
    title: '3. How information may be used',
    body: [
      'If online forms, accounts, or communication features are added in the future, information may be used to respond to inquiries, support school administration, or provide requested services.',
      'Any future use of personal information should be limited to legitimate school purposes, explained clearly to users, and handled according to the school’s approved policy.',
    ],
  },
  {
    id: 'storage',
    title: '4. Storage and security',
    body: [
      'This draft does not describe a specific storage location, retention period, or security programme because those arrangements have not been confirmed.',
      'Before any personal information is collected online, the school should confirm how it will be stored, who can access it, how long it will be kept, and what safeguards are in place.',
    ],
  },
  {
    id: 'contact-form',
    title: '5. Contact form',
    body: [
      'The contact form is a demonstration only. It does not send messages to the school and does not save submissions. A success message on the form only confirms that the browser-side validation passed.',
      'Official contact details and a secure method for sending messages should be published by the school before the form is connected to a backend service.',
    ],
  },
  {
    id: 'third-party',
    title: '6. Third-party links and services',
    body: [
      'Social media links are placeholders and are not active. If official social media or third-party services are added later, those services will have their own privacy policies.',
      'This website does not currently embed maps, analytics providers, or external media services. Any future embedding should be reviewed before publication.',
    ],
  },
  {
    id: 'children',
    title: '7. Students and families',
    body: [
      'This website is intended to share general school information with students, families, and the community.',
      'A future version that collects student information should include appropriate consent, access, and protection measures in line with the school’s official policy.',
    ],
  },
  {
    id: 'changes',
    title: '8. Changes to this policy',
    body: [
      'This template will be updated when the website gains new features or when the school approves an official privacy policy.',
      'The school should review this page periodically and publish the date of the latest approved version once available.',
    ],
  },
  {
    id: 'contact',
    title: '9. Contact',
    body: [
      'Questions about this draft policy should be directed to the school office once official contact details are published.',
      'The phone number, email address and office hours shown elsewhere on this website are placeholders and should be confirmed with the school.',
    ],
  },
]

function Privacy() {
  return (
    <main className="overflow-hidden bg-white">
      <PageHero
        eyebrow="Privacy Policy"
        title="Your Privacy"
        accent="and This Website"
        description="A draft privacy policy template explaining how the current demonstration website handles information."
        icon={ShieldCheck}
        breadcrumb="Privacy Policy"
      >
        <Link to="/contact" className={outlineButton}>
          Contact the School
        </Link>
      </PageHero>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-4xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <DemoNotice title="Draft policy — requires review">
              This is a general template, not an approved legal policy. The school
              administration should review and replace it with official language before
              relying on it.
            </DemoNotice>
          </Reveal>

          <Reveal>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-gray-100 bg-white p-5 text-sm shadow-sm">
              <p className="text-gray-500">
                Policy status: <span className="font-semibold text-[#7A5A10]">Draft template</span>
              </p>
              <p className="text-gray-500">
                Last reviewed: <span className="font-semibold text-gray-700">To be confirmed</span>
              </p>
            </div>
          </Reveal>

          <div className="mt-10 space-y-9">
            {sections.map((section, index) => (
              <Reveal key={section.id} delay={Math.min(index, 4) * 0.03}>
                <section id={section.id} className="scroll-mt-28">
                  <h2 className="text-xl font-extrabold tracking-tight text-gray-900 sm:text-2xl">
                    {section.title}
                  </h2>
                  <div className="mt-3 space-y-3">
                    {section.body.map((paragraph) => (
                      <p key={paragraph} className="leading-8 text-gray-600">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-12 rounded-2xl bg-gray-50 p-6">
              <SectionHeading
                eyebrow="Policy Notes"
                title="Before This Policy Is Published"
                description="The school should confirm the points below and replace this draft with approved text."
                align="left"
              />
              <ul className="space-y-2.5 text-sm leading-7 text-gray-600">
                <li>• Confirm whether online forms or user accounts will be introduced.</li>
                <li>• Describe approved storage, retention and access arrangements.</li>
                <li>• Publish official contact details for privacy questions.</li>
                <li>• Review any applicable legal or education-sector requirements.</li>
              </ul>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/" className={outlineButton}>
                Back to Home
              </Link>
              <Link to="/contact" className={outlineButton}>
                Contact the School
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}

export default Privacy
