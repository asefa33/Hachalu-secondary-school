
import { lazy, Suspense } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
} from 'react-router-dom'

import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import ScrollToTop from './components/common/ScrollToTop'
import BackToTop from './components/common/BackToTop'

import AdminLayout from './admin/layout/AdminLayout'
import AdminDashboard from './admin/pages/Dashboard'

// Public website pages
const Home = lazy(() => import('./pages/home/Home'))
const About = lazy(() => import('./pages/about/About'))
const Academics = lazy(() => import('./pages/academics/Academics'))
const Admissions = lazy(() => import('./pages/admissions/Admissions'))
const News = lazy(() => import('./pages/news/News'))
const NewsDetail = lazy(() => import('./pages/news/NewsDetail'))
const Gallery = lazy(() => import('./pages/gallery/Gallery'))
const Contact = lazy(() => import('./pages/contact/Contact'))
const FAQ = lazy(() => import('./pages/faq/FAQ'))
const Resources = lazy(() => import('./pages/resources/Resources'))
const CalendarPage = lazy(() => import('./pages/calendar/Calendar'))
const StudentLife = lazy(() => import('./pages/student-life/StudentLife'))
const Privacy = lazy(() => import('./pages/privacy/Privacy'))
const Login = lazy(() => import('./pages/auth/Login'))
const NotFound = lazy(() => import('./pages/not-found/NotFound'))
const StaffManagement = lazy(
  () => import('./admin/pages/staff/StaffManagement'),
)
const SchoolInformation = lazy(
  () => import('./admin/pages/school/SchoolInformation'),
)
const FacilitiesManagement = lazy(
  () => import('./admin/pages/facilities/FacilitiesManagement'),
)
const NewsEventsManagement = lazy(
  () => import('./admin/pages/news/NewsEventsManagement'),
)
function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#176B39]" />
        <p className="text-sm font-medium text-gray-600">
          Loading page...
        </p>
      </div>
    </div>
  )
}

function PublicLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
      <BackToTop />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public website */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:id" element={<NewsDetail />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/student-life" element={<StudentLife />} />
            <Route path="/privacy-policy" element={<Privacy />} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Admin dashboard */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="staff" element={<StaffManagement />} />
            <Route path="school" element={<SchoolInformation />} />
            <Route path="facilities" element={<FacilitiesManagement />} />
            <Route path="news" element={<NewsEventsManagement />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
