
import { Clock, MapPin } from 'lucide-react'

import { formatDate } from '../../utils/date'

function EventCard({ event, compact = false }) {
  const date = event.date ? new Date(`${event.date}T00:00:00`) : null

  const validDate =
    date && !Number.isNaN(date.getTime())

  const month = validDate
    ? date.toLocaleDateString('en-US', { month: 'short' })
    : 'TBA'

  const day = validDate ? date.getDate() : '--'

  return (
    <article
      className={`rounded-2xl border border-gray-100 bg-white shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div className="flex items-start gap-4">
        <div className="flex h-16 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-[#176B39] text-white">
          <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-green-100">
            {month}
          </span>

          <span className="text-xl font-extrabold leading-tight">
            {day}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {event.isDemo && (
              <span className="rounded-full bg-[#D8A62A]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#7A5A10]">
                Demo event
              </span>
            )}

            {validDate && (
              <span className="text-xs font-semibold text-gray-400">
                {formatDate(date, { year: undefined })}
              </span>
            )}
          </div>

          <h3
            className={`mt-2 font-bold text-gray-900 ${
              compact ? 'text-base' : 'text-lg'
            }`}
          >
            {event.title}
          </h3>

          {(event.time || event.location) && (
            <div className="mt-2 flex flex-col gap-1.5 text-xs text-gray-500 sm:flex-row sm:flex-wrap sm:gap-x-4">
              {event.time && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock
                    size={13}
                    aria-hidden="true"
                    className="text-[#176B39]"
                  />
                  {event.time}
                </span>
              )}

              {event.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin
                    size={13}
                    aria-hidden="true"
                    className="text-[#176B39]"
                  />
                  {event.location}
                </span>
              )}
            </div>
          )}

          {!compact && event.description && (
            <p className="mt-3 text-sm leading-6 text-gray-600">
              {event.description}
            </p>
          )}
        </div>
      </div>
    </article>
  )
}

export default EventCard
