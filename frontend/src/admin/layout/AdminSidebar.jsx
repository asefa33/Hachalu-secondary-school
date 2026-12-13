
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  School,
  Building2,
  Newspaper,
  Image,
  Trophy,
  Megaphone,
  BookOpen,
  Settings,
  Menu,
  X,
  GraduationCap,
  ChevronRight,
} from 'lucide-react'

const navigation = [
  {
    title: 'MAIN MENU',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
    ],
  },
  {
    title: 'CONTENT MANAGEMENT',
    items: [
      { label: 'Staff & Leadership', icon: Users, path: '/admin/staff' },
      { label: 'School Information', icon: School, path: '/admin/school' },
      { label: 'Facilities', icon: Building2, path: '/admin/facilities' },
      { label: 'News & Events', icon: Newspaper, path: '/admin/news' },
      { label: 'Gallery', icon: Image },
      { label: 'Achievements', icon: Trophy },
      { label: 'Announcements', icon: Megaphone },
      { label: 'Resources', icon: BookOpen },
    ],
  },
  {
    title: 'SYSTEM',
    items: [
      { label: 'Settings', icon: Settings },
    ],
  },
]

function AdminSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const sidebarContent = (
    <>
      {/* Brand */}
      <div className="flex h-[76px] shrink-0 items-center gap-3 border-b border-white/15 px-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D8A62A] text-[#123D28] shadow-md">
          <GraduationCap size={26} strokeWidth={2.4} />
        </div>

        <div className="min-w-0">
          <h2 className="text-sm font-extrabold tracking-wide text-white">
            HACHALU SCHOOL
          </h2>
          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#B9D9C5]">
            Administration
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6">
        {navigation.map((group) => (
          <div key={group.title} className="mb-8">
            <p className="mb-3 px-3 text-[10px] font-extrabold tracking-[0.17em] text-[#A9C9B6]">
              {group.title}
            </p>

            <div className="space-y-1.5">
              {group.items.map((item) => {
                const Icon = item.icon

                if (item.path) {
                  return (
                    <NavLink
                      key={item.label}
                      to={item.path}
                      end
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `group flex min-h-[46px] items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200 ${
                          isActive
                            ? 'bg-[#D8A62A] text-[#123D28] shadow-md'
                            : 'text-[#E5F0E9] hover:bg-white/10 hover:text-white'
                        }`
                      }
                    >
                      <Icon size={19} strokeWidth={2.1} />
                      <span className="flex-1">{item.label}</span>
                      <ChevronRight
                        size={16}
                        className="opacity-70 transition-transform group-hover:translate-x-1"
                      />
                    </NavLink>
                  )
                }

                return (
                  <div
                    key={item.label}
                    title="This section will be implemented next"
                    className="flex min-h-[46px] cursor-not-allowed items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#DCE9E1]"
                  >
                    <Icon
                      size={19}
                      strokeWidth={1.9}
                      className="shrink-0 text-[#BBD4C4]"
                    />

                    <span className="flex-1">{item.label}</span>

                    <span className="rounded-md border border-white/15 bg-white/10 px-1.5 py-1 text-[9px] font-bold tracking-wide text-[#DCE9E1]">
                      SOON
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Sidebar footer */}
      <div className="mt-auto shrink-0 border-t border-white/15 p-4">
        <div className="rounded-xl border border-white/10 bg-white/[0.07] p-4">
          <p className="text-xs font-bold text-white">
            Hachalu Secondary
          </p>
          <p className="mt-1 text-[11px] leading-5 text-[#C7DCCF]">
            School content management system
          </p>
        </div>
      </div>
    </>
  )

  return (
    <>
      {/* Mobile menu button */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-40 flex h-10 w-10 items-center justify-center rounded-lg bg-[#123D28] text-white shadow-lg hover:bg-[#176B39] lg:hidden"
        aria-label="Open admin menu"
      >
        <Menu size={21} />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close menu overlay"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col overflow-y-auto bg-[#123D28] shadow-xl transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:shadow-none ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Mobile close button */}
        <div className="absolute right-3 top-5 z-10 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-2 text-white transition hover:bg-white/15"
            aria-label="Close admin menu"
          >
            <X size={20} />
          </button>
        </div>

        {sidebarContent}
      </aside>
    </>
  )
}

export default AdminSidebar
