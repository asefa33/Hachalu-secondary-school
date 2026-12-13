
import { Bell, Search, UserCircle, ChevronDown } from 'lucide-react'

function AdminNavbar() {
  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-gray-200 bg-white px-4 pl-16 sm:px-6 sm:pl-16 lg:px-8">
      <div>
        <p className="text-xs font-medium text-gray-400">
          Hachalu Secondary School
        </p>
        <h1 className="text-base font-bold text-[#123D28] sm:text-lg">
          Administration Panel
        </h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <button
          type="button"
          aria-label="Search"
          className="hidden h-10 w-10 items-center justify-center rounded-xl text-gray-500 transition hover:bg-gray-100 sm:flex"
        >
          <Search size={19} />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl text-gray-500 transition hover:bg-gray-100"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#D8A62A]" />
        </button>

        <div className="hidden h-8 w-px bg-gray-200 sm:block" />

        <button
          type="button"
          className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-gray-50"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-[#176B39]">
            <UserCircle size={24} />
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-sm font-bold text-gray-800">Administrator</p>
            <p className="text-[11px] text-gray-500">School Admin</p>
          </div>

          <ChevronDown size={15} className="hidden text-gray-400 sm:block" />
        </button>
      </div>
    </header>
  )
}

export default AdminNavbar
