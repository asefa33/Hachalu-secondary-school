import { useMemo, useState } from 'react'
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  RotateCcw,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import PageHero from '../../components/common/PageHero'
import PageCTA from '../../components/common/PageCTA'
import SectionHeading from '../../components/common/SectionHeading'
import Reveal from '../../components/common/Reveal'
import DemoNotice from '../../components/common/DemoNotice'
import EmptyState from '../../components/common/EmptyState'
import { calendarEvents, initialCalendarMonth } from '../../data/events'
import { formatDate, formatMonthYear, toDateKey } from '../../utils/date'
import { outlineButton } from '../../components/common/buttonStyles'

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const eventsByDate = calendarEvents.reduce((groups, event) => {
  groups[event.date] = [...(groups[event.date] ?? []), event]
  return groups
}, {})

function CalendarPage() {
  const [viewDate, setViewDate] = useState(initialCalendarMonth)
  const [selectedDate, setSelectedDate] = useState(null)

  const today = new Date()
  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()

  const monthEvents = useMemo(
    () =>
      calendarEvents
        .filter((event) => {
          const date = new Date(`${event.date}T00:00:00`)
          return date.getFullYear() === year && date.getMonth() === month
        })
        .sort((a, b) => a.date.localeCompare(b.date)),
    [year, month]
  )

  const selectedEvents = selectedDate ? eventsByDate[selectedDate] ?? [] : []

  const monthStart = new Date(year, month, 1)
  const firstWeekday = monthStart.getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const cells = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ]
  while (cells.length % 7 !== 0) cells.push(null)

  const changeMonth = (offset) => {
    setViewDate(new Date(year, month + offset, 1))
    setSelectedDate(null)
  }

  const goToToday = () => {
    const now = new Date()
    setViewDate(new Date(now.getFullYear(), now.getMonth(), 1))
    setSelectedDate(toDateKey(now))
  }

  const selectDay = (day) => {
    if (!day) return
    const key = toDateKey(new Date(year, month, day))
    setSelectedDate((current) => (current === key ? null : key))
  }

  const panelTitle = selectedDate
    ? formatDate(selectedDate, { weekday: 'long' })
    : `Events in ${formatMonthYear(viewDate)}`

  const panelEvents = selectedDate ? selectedEvents : monthEvents

  return (
    <main className="overflow-hidden bg-white">
      <PageHero
        eyebrow="School Calendar"
        title="Plan Around"
        accent="School Life"
        description="A month-by-month view of school activities. All events shown are demonstration data and are not official school dates."
        icon={CalendarDays}
        breadcrumb="School Calendar"
      >
        <Link to="/news" className={outlineButton}>
          News & Events
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:border-white hover:bg-white hover:text-[#123D28]"
        >
          Confirm With the Office
        </Link>
      </PageHero>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <DemoNotice title="Demonstration calendar">
              These events are samples for layout preview. Official academic dates,
              holidays and school events have not been published yet.
            </DemoNotice>
          </Reveal>

          <Reveal>
            <div className="mt-10">
              <SectionHeading
                eyebrow="Monthly View"
                title="School Calendar"
                description="Use the arrows to move between months, or select a date to see its events."
              />
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            <Reveal>
              <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-extrabold tracking-tight text-gray-900 sm:text-xl">
                    {formatMonthYear(viewDate)}
                  </h2>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => changeMonth(-1)}
                      aria-label="Previous month"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:border-[#176B39] hover:text-[#176B39]"
                    >
                      <ChevronLeft size={18} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goToToday}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-bold text-gray-700 transition hover:border-[#176B39] hover:text-[#176B39]"
                    >
                      <RotateCcw size={14} aria-hidden="true" />
                      Today
                    </button>
                    <button
                      type="button"
                      onClick={() => changeMonth(1)}
                      aria-label="Next month"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:border-[#176B39] hover:text-[#176B39]"
                    >
                      <ChevronRight size={18} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-7 gap-1 text-center sm:gap-2">
                  {weekDays.map((day) => (
                    <div
                      key={day}
                      className="pb-2 text-[10px] font-bold uppercase tracking-wide text-gray-400 sm:text-xs"
                    >
                      {day}
                    </div>
                  ))}

                  {cells.map((day, index) => {
                    if (!day) {
                      return <div key={`empty-${index}`} aria-hidden="true" />
                    }

                    const date = new Date(year, month, day)
                    const key = toDateKey(date)
                    const dayEvents = eventsByDate[key] ?? []
                    const isToday =
                      date.getFullYear() === today.getFullYear() &&
                      date.getMonth() === today.getMonth() &&
                      date.getDate() === today.getDate()
                    const isSelected = key === selectedDate
                    const isWeekend = date.getDay() === 0 || date.getDay() === 6

                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => selectDay(day)}
                        aria-pressed={isSelected}
                        aria-current={isToday ? 'date' : undefined}
                        aria-label={`${formatDate(date)}${dayEvents.length ? `, ${dayEvents.length} demo events` : ''}`}
                        className={`relative flex min-h-[3.5rem] flex-col items-center rounded-lg border p-1.5 text-sm transition sm:min-h-[4.5rem] sm:p-2 ${
                          isSelected
                            ? 'border-[#176B39] bg-[#176B39] text-white shadow-sm'
                            : isToday
                              ? 'border-[#D8A62A] bg-[#FFF8E7] text-[#6B4F0F]'
                              : 'border-transparent text-gray-700 hover:border-green-200 hover:bg-green-50'
                        }`}
                      >
                        <span
                          className={`font-bold ${!isSelected && isWeekend ? 'text-gray-400' : ''}`}
                        >
                          {day}
                        </span>

                        {dayEvents.length > 0 && (
                          <>
                            <span className="mt-1 flex gap-0.5 sm:hidden">
                              {dayEvents.slice(0, 3).map((event) => (
                                <span
                                  key={event.id}
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    isSelected ? 'bg-[#F2C75C]' : 'bg-[#D8A62A]'
                                  }`}
                                />
                              ))}
                            </span>
                            <span
                              className={`mt-1 hidden w-full truncate rounded px-1 text-[10px] font-semibold leading-4 sm:block ${
                                isSelected
                                  ? 'bg-white/15 text-white'
                                  : 'bg-green-50 text-[#176B39]'
                              }`}
                            >
                              {dayEvents[0].title}
                            </span>
                          </>
                        )}
                      </button>
                    )
                  })}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-gray-100 pt-4 text-xs text-gray-500">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D8A62A]" aria-hidden="true" />
                    Demo event day
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm border border-[#D8A62A] bg-[#FFF8E7]" aria-hidden="true" />
                    Today
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#176B39]" aria-hidden="true" />
                    Selected
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#176B39]">
                      {selectedDate ? 'Selected date' : 'This month'}
                    </p>
                    <h2 className="mt-2 text-lg font-extrabold leading-6 text-gray-900">
                      {panelTitle}
                    </h2>
                  </div>
                  {selectedDate && (
                    <button
                      type="button"
                      onClick={() => setSelectedDate(null)}
                      className="rounded-lg px-2 py-1 text-xs font-bold text-[#176B39] transition hover:bg-green-50"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <div className="mt-5 space-y-3">
                  {panelEvents.length > 0 ? (
                    panelEvents.map((event) => (
                      <div
                        key={event.id}
                        className="rounded-xl border border-gray-100 bg-gray-50/80 p-4"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-[#D8A62A]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#7A5A10]">
                            Demo
                          </span>
                          <span className="text-xs font-semibold text-gray-500">
                            {formatDate(event.date, { year: undefined })}
                          </span>
                        </div>
                        <h3 className="mt-2 text-sm font-bold leading-6 text-gray-900">
                          {event.title}
                        </h3>
                        <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock size={12} aria-hidden="true" className="text-[#176B39]" />
                            {event.time}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin size={12} aria-hidden="true" className="text-[#176B39]" />
                            {event.location}
                          </span>
                        </p>
                      </div>
                    ))
                  ) : (
                    <EmptyState
                      icon={CalendarDays}
                      title={selectedDate ? 'No demo events on this date' : 'No demo events this month'}
                      description="Try another month or date. Official school calendar dates will be added when confirmed."
                      action={
                        <button
                          type="button"
                          onClick={() => changeMonth(1)}
                          className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-bold text-gray-700 shadow-sm transition hover:border-[#176B39] hover:text-[#176B39]"
                        >
                          View next month
                          <ChevronRight size={16} aria-hidden="true" />
                        </button>
                      }
                    />
                  )}
                </div>

                <p className="mt-5 rounded-xl bg-[#FFF8E7] p-3 text-xs leading-6 text-[#6B4F0F]">
                  Calendar events are demonstration data. Confirm all official dates with
                  the school office.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <PageCTA
        title="Want to Stay Informed?"
        description="Read demonstration news updates and explore the school gallery."
        primary={{ to: '/news', label: 'News & Events' }}
        secondary={{ to: '/contact', label: 'Contact the School' }}
      />
    </main>
  )
}

export default CalendarPage
