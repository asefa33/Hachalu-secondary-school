
import { Outlet } from 'react-router-dom'
import AdminSidebar from './AdminSidebar'
import AdminNavbar from './AdminNavbar'

function AdminLayout() {
  return (
    <div className="min-h-screen bg-[#F5F7F6] lg:flex">
      <AdminSidebar />

      <div className="min-w-0 flex-1">
        <AdminNavbar />

        <main className="min-h-[calc(100vh-72px)] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>

        <footer className="border-t border-gray-200 bg-white px-6 py-4 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Hachalu Secondary School. Admin Panel.
        </footer>
      </div>
    </div>
  )
}

export default AdminLayout
