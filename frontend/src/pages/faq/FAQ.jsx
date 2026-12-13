import { useMemo, useState } from 'react'
import { ArrowRight, ChevronDown, HelpCircle, Search, X } from 'lucide-react'
import { Link } from 'react-router-dom'

import PageHero from '../../components/common/PageHero'
import PageCTA from '../../components/common/PageCTA'
import SectionHeading from '../../components/common/SectionHeading'
import Reveal from '../../components/common/Reveal'
import EmptyState from '../../components/common/EmptyState'
import FilterChips from '../../components/common/FilterChips'
import FAQAccordion from '../../components/common/FAQAccordion'
import { faqCategories } from '../../data/faqs'
import { outlineButton } from '../../components/common/buttonStyles'

function FAQ() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [query, setQuery] = useState('')

  const filterOptions = [
    { value: 'all', label: 'All questions' },
    ...faqCategories.map((category) => ({ value: category.id, label: category.title })),
  ]

  const visibleCategories = useMemo(() => {
    const search = query.trim().toLowerCase()

    return faqCategories
      .filter((category) => activeCategory === 'all' || category.id === activeCategory)
      .map((category) => ({
        ...category,
        faqs: category.faqs.filter(
          (faq) =>
            !search ||
            faq.question.toLowerCase().includes(search) ||
            faq.answer.toLowerCase().includes(search)
        ),
      }))
      .filter((category) => category.faqs.length > 0)
  }, [activeCategory, query])

  const totalVisible = visibleCategories.reduce((total, category) => total + category.faqs.length, 0)

  return (
    <main className="overflow-hidden bg-white">
      <PageHero
        eyebrow="Frequently Asked Questions"
        title="Find Answers"
        accent="About Our School"
        description="General answers about academics, admissions, school life and how this website works."
        icon={HelpCircle}
        breadcrumb="FAQ"
      >
        <Link to="/contact" className={outlineButton}>
          Contact the School
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link
          to="/admissions"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:border-white hover:bg-white hover:text-[#123D28]"
        >
          Admissions Guidance
        </Link>
      </PageHero>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-5xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Browse Questions"
              title="Questions and Answers"
              description="Choose a category or search for a topic. Select a question to reveal its answer."
            />
          </Reveal>

          <Reveal>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="relative">
                <label htmlFor="faq-search" className="sr-only">
                  Search questions
                </label>
                <Search
                  size={18}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  id="faq-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search questions or answers..."
                  className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-10 text-sm text-gray-900 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-[#176B39] focus:ring-4 focus:ring-[#176B39]/10"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 transition hover:text-[#176B39]"
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="mt-4">
                <FilterChips
                  options={filterOptions}
                  value={activeCategory}
                  onChange={setActiveCategory}
                />
              </div>
            </div>
          </Reveal>

          <p className="mt-5 text-sm text-gray-500" aria-live="polite">
            {totalVisible} question{totalVisible === 1 ? '' : 's'} shown.
          </p>

          <div className="mt-8 space-y-10">
            {visibleCategories.map((category) => (
              <Reveal key={category.id}>
                <section aria-labelledby={`faq-${category.id}`}>
                  <div className="mb-4">
                    <h2
                      id={`faq-${category.id}`}
                      className="text-xl font-extrabold tracking-tight text-gray-900"
                    >
                      {category.title}
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">{category.description}</p>
                  </div>
                  <FAQAccordion items={category.faqs} />
                </section>
              </Reveal>
            ))}

            {visibleCategories.length === 0 && (
              <EmptyState
                icon={Search}
                title="No matching questions"
                description="Try a different search term or choose another category."
                action={
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('')
                      setActiveCategory('all')
                    }}
                    className={outlineButton}
                  >
                    Reset search
                  </button>
                }
              />
            )}
          </div>

          <Reveal>
            <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl bg-gray-50 p-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <ChevronDown
                  size={22}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 rotate-[-90deg] text-[#176B39]"
                />
                <div>
                  <p className="font-bold text-gray-900">Still have a question?</p>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Ask the school office for official information about admissions,
                    academics or school life.
                  </p>
                </div>
              </div>
              <Link to="/contact" className={outlineButton}>
                Contact Us
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <PageCTA
        title="Explore Our School"
        description="Learn about our academic programme, admission guidance and student life."
        primary={{ to: '/academics', label: 'Academics' }}
        secondary={{ to: '/student-life', label: 'Student Life' }}
      />
    </main>
  )
}

export default FAQ
