export const calendarEvents = [
  { id: 'study-skills-demo', date: '2026-12-15' },
  { id: 'parent-consultation-demo', date: '2026-12-18' },
  { id: 'community-meeting-demo', date: '2026-12-22' },
  { id: 'science-exhibition-demo', date: '2027-01-08' },
  { id: 'assessment-planning-demo', date: '2027-01-12' },
  { id: 'sports-day-demo', date: '2027-01-22' },
  { id: 'clubs-showcase-demo', date: '2027-01-26' },
  { id: 'culture-day-demo', date: '2027-02-05' },
  { id: 'career-guidance-demo', date: '2027-02-10' },
  { id: 'reading-week-demo', date: '2027-02-19' },
  { id: 'parent-evening-demo', date: '2027-02-24' },
]

export const upcomingEvents = [...calendarEvents]
  .sort((a, b) => a.date.localeCompare(b.date))
  .slice(0, 4)

export const initialCalendarMonth = new Date(2026, 11, 1)
