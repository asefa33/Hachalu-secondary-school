export const newsCategories = [
  'all',
  'school-news',
  'announcements',
  'events',
  'academic-life',
]

export const newsArticles = [
  {
    id: 'academic-year-preparation',
    category: 'announcements',
    date: '2026-11-28',
    featured: true,
    tone: 'green',
  },
  {
    id: 'grade-12-study-skills',
    category: 'academic-life',
    date: '2026-11-20',
    tone: 'gold',
  },
  {
    id: 'science-innovation-exhibition',
    category: 'events',
    date: '2026-11-12',
    tone: 'teal',
  },
  {
    id: 'library-reading-week',
    category: 'school-news',
    date: '2026-11-04',
    tone: 'cream',
  },
  {
    id: 'parent-teacher-consultation',
    category: 'announcements',
    date: '2026-10-27',
    tone: 'sage',
  },
  {
    id: 'sports-day-highlights',
    category: 'events',
    date: '2026-10-15',
    tone: 'green',
  },
]

export const featuredArticle = newsArticles.find((article) => article.featured)

export const announcements = newsArticles.filter(
  (article) => article.category === 'announcements'
)
