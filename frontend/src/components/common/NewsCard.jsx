
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  GraduationCap,
  Megaphone,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import { formatDate } from '../../utils/date'

const toneStyles = {
  green: 'from-[#123D28] via-[#155331] to-[#176B39] text-white',
  gold: 'from-[#6B4F0F] via-[#A87615] to-[#D8A62A] text-white',
  teal: 'from-[#0B3B36] via-[#115046] to-[#1D6B5C] text-white',
  cream: 'from-[#EADFC8] via-[#DECDAE] to-[#CDB88D] text-[#123D28]',
  sage: 'from-[#E1EEE1] via-[#CCE1CC] to-[#B7D3B7] text-[#123D28]',
}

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

const categoryIcons = {
  'school-news': BookOpen,
  announcements: Megaphone,
  events: CalendarDays,
  'academic-life': GraduationCap,
  'School News': BookOpen,
  Announcements: Megaphone,
  Events: CalendarDays,
  'Academic Life': GraduationCap,
}

function NewsCard({ article, featured = false }) {
  const Icon = categoryIcons[article.category] || BookOpen
  const tone = toneStyles[article.tone] || toneStyles.green
  const categoryLabel =
    categoryLabels[article.category] || article.category || 'School News'

  const image = article.image || article.imageUrl || ''

  return (
    <Link
      to={`/news/${article.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] transition duration-300 hover:-translate-y-1 hover:border-green-100 hover:shadow-xl"
    >
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${tone} ${
          featured ? 'h-52 sm:h-64' : 'h-40'
        }`}
      >
        {image ? (
          <img
            src={image}
            alt={article.title || 'School news'}
            className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.display = 'none'
            }}
          />
        ) : (
          <>
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-10 h-36 w-36 rounded-full border border-current opacity-10"
            />
            <Icon
              aria-hidden="true"
              className={`absolute bottom-4 right-5 opacity-25 ${
                featured ? 'h-20 w-20' : 'h-16 w-16'
              }`}
            />
          </>
        )}

        {article.isDemo && (
          <span className="absolute left-5 top-5 inline-flex items-center rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#6B4F0F]">
            Demo article
          </span>
        )}

        <p className="absolute bottom-5 left-5 rounded-md bg-black/35 px-2 py-1 text-xs font-bold uppercase tracking-[0.18em] text-white">
          {categoryLabel}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-400">
          {article.date ? formatDate(article.date) : ''}
        </p>

        <h3
          className={`mt-3 font-extrabold leading-snug text-gray-900 ${
            featured ? 'text-2xl sm:text-3xl' : 'text-lg'
          }`}
        >
          {article.title}
        </h3>

        <p
          className={`mt-3 text-sm leading-7 text-gray-600 ${
            featured ? 'sm:text-base' : 'line-clamp-3'
          }`}
        >
          {article.excerpt}
        </p>

        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#176B39] transition-all duration-300 group-hover:gap-3">
          Read article
          <ArrowRight size={16} aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}

export default NewsCard
