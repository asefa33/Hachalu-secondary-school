
import { useEffect, useState } from 'react'
import {
  Users,
  Newspaper,
  Image as ImageIcon,
  CalendarDays,
  Clock3,
  FileText,
  CheckCircle2,
  School,
  Megaphone,
  Building2,
  Trophy,
  BookOpen,
  RefreshCw,
} from 'lucide-react'

import Reveal from '../../components/common/Reveal'

import {
  getAdminDashboardData,
  subscribeToAdminUpdates,
} from '../services/adminStorage'

const iconMap = {
  staff: Users,
  news: Newspaper,
  gallery: ImageIcon,
  events: CalendarDays,
}

function formatActivityDate(dateValue) {
  const date = new Date(dateValue)

  if (Number.isNaN(date.getTime())) return 'Date unavailable'

  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(() =>
    getAdminDashboardData(),
  )

  const [lastUpdated, setLastUpdated] = useState(new Date())

  useEffect(() => {
    const refreshDashboard = () => {
      setDashboardData(getAdminDashboardData())
      setLastUpdated(new Date())
    }

    const unsubscribe = subscribeToAdminUpdates(refreshDashboard)

    return unsubscribe
  }, [])

  const today = new Intl.DateTimeFormat('en', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())

  const totalContent = dashboardData.contentSummary.reduce(
    (total, item) => total + item.value,
    0,
  )

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Welcome */}
      <Reveal>
        <section className="relative overflow-hidden rounded-3xl bg-[#123D28] p-6 text-white shadow-lg sm:p-8 lg:p-10">
          <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-[#D8A62A]/15 blur-3xl" />
          <div className="absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-green-400/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-[#F2C75C]">
                SCHOOL ADMINISTRATION
              </p>

              <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
                Welcome to Admin Dashboard
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-green-100 sm:text-base">
                Manage Hachalu Secondary School content, staff information,
                announcements and school activities from one place.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-green-100/80">
                <CalendarDays size={15} />
                {today}
              </div>
            </div>

            <div className="hidden h-28 w-28 shrink-0 items-center justify-center rounded-3xl border border-white/15 bg-white/10 sm:flex">
              <School size={62} className="text-[#F2C75C]" />
            </div>
          </div>
        </section>
      </Reveal>

      {/* Statistics */}
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-gray-900">
              Dashboard Overview
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Live summary of saved school website content
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <RefreshCw size={14} />
            <span>
              Updated {lastUpdated.toLocaleTimeString()}
            </span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {dashboardData.statistics.map((stat, index) => {
            const Icon = iconMap[stat.icon] || FileText

            return (
              <Reveal key={stat.title} delay={index * 0.07}>
                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex items-start justify-between">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}>
                      <Icon size={23} />
                    </div>

                    <span className="rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-bold text-green-700">
                      LIVE DATA
                    </span>
                  </div>

                  <p className="mt-5 text-sm font-medium text-gray-500">
                    {stat.title}
                  </p>

                  <h3 className="mt-1 text-3xl font-extrabold text-gray-900">
                    {stat.value}
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">
                    {stat.note}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Content summary */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-extrabold text-gray-900">
            Content Summary
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Current records saved in the admin system
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {dashboardData.contentSummary.map((item, index) => {
            const summaryIcons = [
              Megaphone,
              Building2,
              Trophy,
              BookOpen,
            ]
            const Icon = summaryIcons[index]

            return (
              <Reveal key={item.label} delay={index * 0.06}>
                <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-[#176B39]">
                    <Icon size={21} />
                  </div>

                  <div>
                    <p className="text-xs font-medium text-gray-500">
                      {item.label}
                    </p>
                    <p className="mt-1 text-2xl font-extrabold text-gray-900">
                      {item.value}
                    </p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        <p className="mt-3 text-xs text-gray-400">
          Total records in these four content sections: {totalContent}
        </p>
      </section>

      {/* Bottom panels */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <section className="h-full rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-[#176B39]">
                <Clock3 size={21} />
              </div>

              <div>
                <h2 className="font-bold text-gray-900">
                  Recent Activities
                </h2>
                <p className="text-xs text-gray-500">
                  Latest administrative activities
                </p>
              </div>
            </div>

            {dashboardData.activities.length > 0 ? (
              <div className="mt-6 space-y-4">
                {dashboardData.activities.slice(0, 6).map((activity) => (
                  <div
                    key={activity.id}
                    className="flex gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-50 text-[#176B39]">
                      <FileText size={17} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-gray-800">
                        {activity.action}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-gray-500">
                        {activity.description}
                      </p>
                      <p className="mt-1 text-[11px] text-gray-400">
                        {formatActivityDate(activity.date)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-dashed border-gray-200 px-4 py-8 text-center">
                <FileText className="mx-auto text-gray-300" size={30} />
                <p className="mt-3 text-sm font-semibold text-gray-600">
                  No activities yet
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Activities will appear here when you add, update or remove content.
                </p>
              </div>
            )}
          </section>
        </Reveal>

        <Reveal delay={0.1}>
          <section className="h-full rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                <CheckCircle2 size={21} />
              </div>

              <div>
                <h2 className="font-bold text-gray-900">
                  Website Status
                </h2>
                <p className="text-xs text-gray-500">
                  Current development status
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-gray-600">
                  Public website
                </span>
                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
                  Available
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-gray-600">
                  Admin dashboard
                </span>
                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
                  Active
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-gray-600">
                  Data storage
                </span>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                  Browser storage
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-gray-600">
                  Backend connection
                </span>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                  Not connected
                </span>
              </div>
            </div>

            <p className="mt-6 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800">
              Current records are stored in this browser. They are not yet
              synchronized with a server or other devices.
            </p>
          </section>
        </Reveal>
      </div>
    </div>
  )
}

export default Dashboard
