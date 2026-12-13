import {
  ArrowRight,
  BookOpen,
  ClipboardList,
  Download,
  FileText,
  FolderOpen,
  Info,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import PageHero from '../../components/common/PageHero'
import PageCTA from '../../components/common/PageCTA'
import SectionHeading from '../../components/common/SectionHeading'
import Reveal from '../../components/common/Reveal'
import DemoNotice from '../../components/common/DemoNotice'
import { resourceSections } from '../../data/resources'
import { outlineButton, primaryButton } from '../../components/common/buttonStyles'

const sectionIcons = {
  clipboard: ClipboardList,
  book: BookOpen,
  file: FileText,
}

function Resources() {
  return (
    <main className="overflow-hidden bg-white">
      <PageHero
        eyebrow="Downloads & Resources"
        title="Documents and"
        accent="Learning Materials"
        description="A central place for admission documents, student resources, academic materials and school forms when they become available."
        icon={FolderOpen}
        breadcrumb="Downloads & Resources"
      >
        <Link to="/contact" className={outlineButton}>
          Request a Document
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link
          to="/admissions"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:border-white hover:bg-white hover:text-[#123D28]"
        >
          Admissions Guide
        </Link>
      </PageHero>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <DemoNotice title="No files are available yet">
              Official documents and academic materials have not been supplied for this
              website. Download buttons are shown as unavailable placeholders and do not
              link to any file.
            </DemoNotice>
          </Reveal>

          <Reveal>
            <div className="mt-10">
              <SectionHeading
                eyebrow="Resource Library"
                title="Browse Available Sections"
                description="Resources are organised into four areas for families, students and staff."
              />
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {resourceSections.map((section, index) => {
              const Icon = sectionIcons[section.icon] || FileText

              return (
                <Reveal key={section.id} delay={index * 0.06} className="h-full">
                  <section className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] sm:p-7">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-100 text-[#176B39]">
                        <Icon size={24} aria-hidden="true" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
                        <p className="mt-2 text-sm leading-7 text-gray-600">
                          {section.description}
                        </p>
                      </div>
                    </div>

                    <ul className="mt-6 flex-1 space-y-3">
                      {section.items.map((item) => (
                        <li
                          key={item.name}
                          className="flex flex-col gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="flex items-start gap-3">
                            <FileText
                              size={18}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-[#176B39]"
                            />
                            <div>
                              <p className="text-sm font-semibold text-gray-900">{item.name}</p>
                              <p className="mt-0.5 text-xs text-gray-500">{item.note}</p>
                            </div>
                          </div>

                          <span
                            aria-disabled="true"
                            className="inline-flex shrink-0 cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-bold text-gray-400"
                            title="This file has not been published yet"
                          >
                            <Download size={14} aria-hidden="true" />
                            Not available
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <div className="grid gap-8 rounded-3xl bg-white p-8 shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-[#176B39]">
                  <Info size={25} aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                  Need a document now?
                </h2>
                <p className="mt-3 max-w-xl leading-8 text-gray-600">
                  Contact the school office to ask how to obtain current forms, checklists
                  or academic materials. Official documents should always come directly
                  from the school.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <Link to="/contact" className={primaryButton}>
                  Contact the Office
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link to="/admissions" className={outlineButton}>
                  Admissions
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <PageCTA
        title="Prepare With Confidence"
        description="Read the admission guidance and academic overview while official documents are being prepared."
        primary={{ to: '/academics', label: 'Explore Academics' }}
        secondary={{ to: '/contact', label: 'Contact the School' }}
      />
    </main>
  )
}

export default Resources
