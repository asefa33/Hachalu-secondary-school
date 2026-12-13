
import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, CalendarDays, Search, X } from 'lucide-react'
import { Link } from 'react-router-dom'

import PageHero from '../../components/common/PageHero'
import PageCTA from '../../components/common/PageCTA'
import SectionHeading from '../../components/common/SectionHeading'
import Reveal from '../../components/common/Reveal'
import DemoNotice from '../../components/common/DemoNotice'
import EmptyState from '../../components/common/EmptyState'
import FilterChips from '../../components/common/FilterChips'
import NewsCard from '../../components/common/NewsCard'
import EventCard from '../../components/common/EventCard'

import {
  featuredArticle,
  newsArticles,
  newsCategories,
} from '../../data/news'

import { upcomingEvents } from '../../data/events'

import {
  ADMIN_STORAGE_KEYS,
  readAdminData,
  subscribeToAdminUpdates,
} from '../../admin/services/adminStorage'

import { formatDate } from '../../utils/date'
import { outlineButton } from '../../components/common/buttonStyles'

function News() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')

  const [adminNews, setAdminNews] = useState(() =>
    readAdminData(ADMIN_STORAGE_KEYS.news, [])
  )

  const [adminEvents, setAdminEvents] = useState(() =>
    readAdminData(ADMIN_STORAGE_KEYS.events, [])
  )

  // Refresh public content when admin data changes.
  useEffect(() => {
    function refreshContent() {
      setAdminNews(readAdminData(ADMIN_STORAGE_KEYS.news, []))
      setAdminEvents(readAdminData(ADMIN_STORAGE_KEYS.events, []))
    }

    return subscribeToAdminUpdates(refreshContent)
  }, [])

  // Only published admin news is visible publicly.
 
const publishedAdminNews = useMemo(
  () =>
    adminNews
      .filter(
        (article) =>
          (article.status === 'published' ||
            article.isPublished === true) &&
          article.isArchived !== true &&
          article.archived !== true
      )
      .map((article) => ({
        ...article,
        isDemo: false,
      })),
  [adminNews]
)


  // Keep the original static demonstration articles.
  const demoArticles = useMemo(
    () =>
      newsArticles.map((article) => ({
        ...article,
        isDemo: true,
      })),
    []
  )

  // Combine admin news and demonstration news.
  const allArticles = useMemo(
    () =>
      [...publishedAdminNews, ...demoArticles].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      ),
    [publishedAdminNews, demoArticles]
  )

  // Only published admin events are visible publicly.
  const publishedAdminEvents = useMemo(
    () =>
      adminEvents
        .filter((event) => event.status === 'published')
        .map((event) => ({
          ...event,
          isDemo: false,
        })),
    [adminEvents]
  )

  // Keep the original static demonstration events.
  const demoEvents = useMemo(
    () =>
      upcomingEvents.map((event) => ({
        ...event,
        isDemo: true,
      })),
    []
  )

  // Combine admin events and demonstration events.
  const allEvents = useMemo(
    () =>
      [...publishedAdminEvents, ...demoEvents]
        .filter((event) => event.date)
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 4),
    [publishedAdminEvents, demoEvents]
  )

  // Search and category filtering.
  const filteredArticles = useMemo(() => {
    const search = query.trim().toLowerCase()

    return allArticles.filter((article) => {
      const matchesCategory =
        category === 'all' || article.category === category

      const matchesSearch =
        !search ||
        (article.title || '').toLowerCase().includes(search) ||
        (article.excerpt || '').toLowerCase().includes(search) ||
        (article.category || '').toLowerCase().includes(search)

      return matchesCategory && matchesSearch
    })
  }, [allArticles, query, category])

  const isDefaultView = category === 'all' && !query.trim()

  // Prefer an admin-selected featured article.
  const selectedFeatured =
    publishedAdminNews.find((article) => article.featured) ||
    featuredArticle

  const showFeatured = isDefaultView && selectedFeatured

  // Category labels for public filters.
  const categoryLabels = {
    all: 'All',
    'school-news': 'School News',
    announcements: 'Announcements',
    events: 'Events',
    'academic-life': 'Academic Life',
  }

  const filterOptions = newsCategories.map((name) => ({
    value: name,
    label: categoryLabels[name] || name,
    count:
      name === 'all'
        ? allArticles.length
        : allArticles.filter((article) => article.category === name).length,
  }))

  // Recent announcements include both admin and demo articles.
  const announcements = allArticles
    .filter((article) => article.category === 'announcements')
    .slice(0, 5)

  return (
    <main className="overflow-hidden bg-white">
      <PageHero
        eyebrow="News & Events"
        title="Stories From"
        accent="Our School Community"
        description="Announcements, school activities and updates from Hachalu Secondary School."
        icon={CalendarDays}
        breadcrumb="News & Events"
      >
        <Link to="/calendar" className={outlineButton}>
          School Calendar
          <ArrowRight size={18} aria-hidden="true" />
        </Link>

        <Link
          to="/gallery"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:border-white hover:bg-white hover:text-[#123D28]"
        >
          View Gallery
        </Link>
      </PageHero>

      {/* NEWSROOM */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <DemoNotice title="School newsroom">
              Sample articles are provided for demonstration. Official updates
              published by the school administration will also appear here.
            </DemoNotice>
          </Reveal>

          {/* FEATURED ARTICLE */}
          {showFeatured && (
            <Reveal>
              <div className="mt-10">
                <SectionHeading
                  eyebrow="Featured Story"
                  title="Latest Update"
                  align="left"
                />

                <NewsCard
                  article={selectedFeatured}
                  featured
                />
              </div>
            </Reveal>
          )}

          {/* NEWS LIST */}
          <div className="mt-12">
            <Reveal>
              <SectionHeading
                eyebrow="Newsroom"
                title="News and Updates"
                description="Search school news or filter articles by category."
                align="left"
              />
            </Reveal>

            {/* SEARCH AND FILTERS */}
            <Reveal>
              <div className="flex flex-col gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
                <div className="relative w-full lg:max-w-sm">
                  <label htmlFor="news-search" className="sr-only">
                    Search news
                  </label>

                  <Search
                    size={18}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    id="news-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search articles..."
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

                <FilterChips
                  options={filterOptions}
                  value={category}
                  onChange={setCategory}
                />
              </div>
            </Reveal>

            {/* ARTICLE COUNT */}
            <p className="mt-5 text-sm text-gray-500" aria-live="polite">
              Showing {filteredArticles.length} of {allArticles.length} articles.
            </p>

            {/* ARTICLE CARDS */}
            {filteredArticles.length > 0 ? (
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredArticles.map((article, index) => (
                  <Reveal
                    key={article.id}
                    delay={index * 0.05}
                    className="h-full"
                  >
                    <NewsCard article={article} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="mt-6">
                <EmptyState
                  icon={Search}
                  title="No articles match your search"
                  description="Try a different keyword or choose another category."
                  action={
                    <button
                      type="button"
                      onClick={() => {
                        setQuery('')
                        setCategory('all')
                      }}
                      className={outlineButton}
                    >
                      Reset filters
                    </button>
                  }
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Upcoming"
              title="School Events"
              description="Discover upcoming school activities and events."
            />
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {allEvents.length > 0 ? (
              allEvents.map((event, index) => (
                <Reveal
                  key={event.id}
                  delay={index * 0.06}
                  className="h-full"
                >
                  <EventCard event={event} compact />
                </Reveal>
              ))
            ) : (
              <p className="col-span-full py-8 text-center text-sm text-gray-500">
                No upcoming events have been published yet.
              </p>
            )}
          </div>

          <Reveal>
            <div className="mt-8 text-center">
              <Link to="/calendar" className={outlineButton}>
                <CalendarDays size={18} aria-hidden="true" />
                Open Full Calendar
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* RECENT ANNOUNCEMENTS */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:px-10 xl:px-12">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="Announcements"
                title="Recent Announcements"
                description="The latest announcements and updates from the school."
                align="left"
              />

              <Link to="/contact" className={`${outlineButton} mt-2`}>
                Contact the School Office
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="divide-y divide-gray-100 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)]">
              {announcements.length > 0 ? (
                announcements.map((article) => (
                  <li key={article.id}>
                    <Link
                      to={`/news/${article.id}`}
                      className="flex items-start justify-between gap-5 px-5 py-5 transition hover:bg-green-50/60 sm:px-6"
                    >
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gray-400">
                          {formatDate(article.date)}
                        </p>

                        <p className="mt-2 font-bold leading-6 text-gray-900">
                          {article.title}
                        </p>

                        <p className="mt-1 text-sm leading-6 text-gray-500">
                          {article.excerpt}
                        </p>
                      </div>

                      <ArrowRight
                        size={18}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-[#176B39]"
                      />
                    </Link>
                  </li>
                ))
              ) : (
                <li className="p-6 text-sm text-gray-500">
                  No announcements are available yet.
                </li>
              )}
            </ul>
          </Reveal>
        </div>
      </section>

      <PageCTA
        title="Stay Connected With Our School"
        description="Browse the school gallery and calendar to see more of school life, or contact the office for official information."
        primary={{ to: '/gallery', label: 'Visit the Gallery' }}
        secondary={{ to: '/contact', label: 'Contact Us' }}
      />
    </main>
  )
}

export default News
