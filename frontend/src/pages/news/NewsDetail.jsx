
import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock,
  UserRound,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import PageHero from '../../components/common/PageHero'
import PageCTA from '../../components/common/PageCTA'
import SectionHeading from '../../components/common/SectionHeading'
import Reveal from '../../components/common/Reveal'
import DemoNotice from '../../components/common/DemoNotice'
import NewsCard from '../../components/common/NewsCard'
import { newsArticles } from '../../data/news'
import { formatDate } from '../../utils/date'
import {
  cardBase,
  goldButton,
  lightOutlineButton,
  outlineButton,
} from '../../components/common/buttonStyles'

const categoryLabels = {
  'school-news': 'School News',
  announcements: 'Announcements',
  events: 'Events',
  'academic-life': 'Academic Life',
  'School News': 'School News',
  Announcements: 'Announcements',
  Events: 'Events',
  'Academic Life': 'Academic Life',
}

function NewsDetail() {
  const { id } = useParams()
  const [adminNews, setAdminNews] = useState([])

  // Load published admin news and listen for dashboard updates.
  useEffect(() => {
    const loadAdminNews = () => {
      try {
        const savedNews = localStorage.getItem('hachalu_admin_news')
        const parsedNews = savedNews ? JSON.parse(savedNews) : []

        setAdminNews(Array.isArray(parsedNews) ? parsedNews : [])
      } catch (error) {
        console.error('Unable to load admin news:', error)
        setAdminNews([])
      }
    }

    loadAdminNews()

    window.addEventListener('storage', loadAdminNews)
    window.addEventListener('hachalu-admin-data-updated', loadAdminNews)

    return () => {
      window.removeEventListener('storage', loadAdminNews)
      window.removeEventListener('hachalu-admin-data-updated', loadAdminNews)
    }
  }, [])

  // Only published admin news can appear on the public website.
  const publishedAdminNews = useMemo(() => {
    return adminNews
      .filter(
        (item) =>
          item.status === 'published' &&
          item.isArchived !== true &&
          item.archived !== true,
      )
      .map((item) => ({
        ...item,
        isDemo: false,
        content: Array.isArray(item.content)
          ? item.content
          : typeof item.content === 'string'
            ? item.content.split(/\n+/).filter(Boolean)
            : [],
      }))
  }, [adminNews])

  // Static articles remain available as demonstration content.
  const demoArticles = useMemo(
    () => newsArticles.map((item) => ({ ...item, isDemo: true })),
    [],
  )

  const allArticles = useMemo(
    () => [...publishedAdminNews, ...demoArticles],
    [publishedAdminNews, demoArticles],
  )

  const article = allArticles.find((item) => item.id === id)

  const categoryLabel = article
    ? categoryLabels[article.category] || article.category || 'School News'
    : ''

  const related = useMemo(() => {
    if (!article) return []

    const sameCategory = allArticles
      .filter(
        (item) =>
          item.id !== article.id &&
          item.category === article.category,
      )
      .slice(0, 3)

    if (sameCategory.length > 0) return sameCategory

    return allArticles
      .filter((item) => item.id !== article.id)
      .slice(0, 3)
  }, [article, allArticles])

  const articleContent = article?.content || []

  const readingTime = Math.max(
    1,
    Math.ceil(
      articleContent.join(' ').trim().split(/\s+/).filter(Boolean).length / 200,
    ),
  )

  if (!article) {
    return (
      <main className="overflow-hidden bg-white">
        <PageHero
          eyebrow="News & Events"
          title="Article Not Found"
          accent=""
          description="The news article you are looking for is not available. It may have been moved or replaced."
          icon={CalendarDays}
          breadcrumb="Article Not Found"
        >
          <Link to="/news" className={goldButton}>
            <ArrowLeft size={18} aria-hidden="true" />
            Back to News
          </Link>
          <Link to="/" className={lightOutlineButton}>
            Return Home
          </Link>
        </PageHero>
      </main>
    )
  }

  return (
    <main className="overflow-hidden bg-white">
      <PageHero
        eyebrow={categoryLabel}
        title={article.title}
        accent=""
        description={article.excerpt}
        icon={CalendarDays}
        breadcrumb={`News / ${categoryLabel}`}
      >
        <Link to="/news" className={lightOutlineButton}>
          <ArrowLeft size={18} aria-hidden="true" />
          Back to News
        </Link>
      </PageHero>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 sm:px-8 lg:grid-cols-[1.5fr_1fr] lg:px-10 xl:px-12">
          <Reveal>
            <article>
              {article.isDemo && (
                <div className="mb-6">
                  <DemoNotice title="Demonstration article" compact>
                    This reading view shows sample content. It is not an official
                    school announcement.
                  </DemoNotice>
                </div>
              )}

              {article.image && (
                <div className="mb-7 overflow-hidden rounded-2xl">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="max-h-[480px] w-full object-cover"
                    onError={(event) => {
                      event.currentTarget.style.display = 'none'
                    }}
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-500">
                {article.date && (
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays
                      size={15}
                      aria-hidden="true"
                      className="text-[#176B39]"
                    />
                    {formatDate(article.date)}
                  </span>
                )}

                <span className="inline-flex items-center gap-1.5">
                  <UserRound
                    size={15}
                    aria-hidden="true"
                    className="text-[#176B39]"
                  />
                  School Office
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Clock
                    size={15}
                    aria-hidden="true"
                    className="text-[#176B39]"
                  />
                  {readingTime} min read
                </span>
              </div>

              <div className="mt-7 space-y-5">
                {articleContent.length > 0 ? (
                  articleContent.map((paragraph, index) => (
                    <p
                      key={`${article.id}-paragraph-${index}`}
                      className={
                        index === 0
                          ? 'text-lg font-medium leading-8 text-gray-700'
                          : 'leading-8 text-gray-600'
                      }
                    >
                      {paragraph}
                    </p>
                  ))
                ) : (
                  <p className="leading-8 text-gray-600">
                    {article.excerpt || 'No additional article content is available.'}
                  </p>
                )}
              </div>

              <div className="mt-9 rounded-2xl bg-gray-50 p-5">
                <p className="text-sm leading-7 text-gray-600">
                  <strong className="text-gray-900">
                    A note on official information:
                  </strong>{' '}
                  Always confirm school announcements, dates and requirements
                  through the school office or official school channels.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/news" className={outlineButton}>
                  <ArrowLeft size={18} aria-hidden="true" />
                  All Articles
                </Link>
                <Link to="/contact" className={outlineButton}>
                  Contact the School
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.12}>
            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              <div className={`${cardBase} p-6`}>
                <h2 className="text-lg font-bold text-gray-900">
                  Article details
                </h2>

                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-gray-100 pb-3">
                    <dt className="text-gray-500">Category</dt>
                    <dd className="font-semibold text-gray-900">
                      {categoryLabel}
                    </dd>
                  </div>

                  <div className="flex justify-between gap-4 border-b border-gray-100 pb-3">
                    <dt className="text-gray-500">Published</dt>
                    <dd className="font-semibold text-gray-900">
                      {article.date ? formatDate(article.date) : 'Not specified'}
                    </dd>
                  </div>

                  <div className="flex justify-between gap-4">
                    <dt className="text-gray-500">Content type</dt>
                    <dd className="font-semibold text-[#7A5A10]">
                      {article.isDemo ? 'Demonstration' : 'School News'}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl bg-[#176B39] p-6 text-white">
                <h2 className="text-lg font-bold">More from the newsroom</h2>
                <p className="mt-2 text-sm leading-6 text-green-50">
                  Browse more articles from the school newsroom or read the
                  school FAQ.
                </p>

                <Link to="/news" className={`${goldButton} mt-5 w-full`}>
                  Back to News
                </Link>

                <Link
                  to="/faq"
                  className="mt-3 block rounded-xl border border-white/30 px-5 py-3 text-center text-sm font-semibold transition hover:bg-white/10"
                >
                  Read the FAQ
                </Link>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
          <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
            <Reveal>
              <SectionHeading
                eyebrow="Keep Reading"
                title="Related Articles"
                description="Explore more articles from the school newsroom."
              />
            </Reveal>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <Reveal
                  key={item.id}
                  delay={index * 0.06}
                  className="h-full"
                >
                  <NewsCard article={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <PageCTA
        title="Explore More of Our School"
        description="Discover our academic programme, admissions guidance and photo gallery."
        primary={{ to: '/academics', label: 'Explore Academics' }}
        secondary={{ to: '/gallery', label: 'View Gallery' }}
      />
    </main>
  )
}

export default NewsDetail
