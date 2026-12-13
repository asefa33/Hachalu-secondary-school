
export const ADMIN_STORAGE_KEYS = {
  staff: 'hachalu_admin_staff',
  schoolInfo: 'hachalu_admin_school_info',
  facilities: 'hachalu_admin_facilities',
  news: 'hachalu_admin_news',
  gallery: 'hachalu_admin_gallery',
  events: 'hachalu_admin_events',
  achievements: 'hachalu_admin_achievements',
  announcements: 'hachalu_admin_announcements',
  resources: 'hachalu_admin_resources',
  activities: 'hachalu_admin_activities',
}

const UPDATE_EVENT = 'hachalu-admin-data-updated'

export function readAdminData(key, fallback = []) {
  try {
    const savedData = localStorage.getItem(key)

    if (!savedData) return fallback

    return JSON.parse(savedData)
  } catch (error) {
    console.error(`Could not read admin data: ${key}`, error)
    return fallback
  }
}

export function saveAdminData(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
    window.dispatchEvent(new Event(UPDATE_EVENT))
    return true
  } catch (error) {
    console.error(`Could not save admin data: ${key}`, error)
    return false
  }
}

export function addAdminActivity(activity) {
  const activities = readAdminData(
    ADMIN_STORAGE_KEYS.activities,
    [],
  )

  const newActivity = {
    id: crypto.randomUUID(),
    action: activity.action,
    description: activity.description,
    date: new Date().toISOString(),
  }

  const updatedActivities = [
    newActivity,
    ...activities,
  ].slice(0, 20)

  return saveAdminData(
    ADMIN_STORAGE_KEYS.activities,
    updatedActivities,
  )
}

export function subscribeToAdminUpdates(callback) {
  window.addEventListener(UPDATE_EVENT, callback)
  window.addEventListener('storage', callback)

  return () => {
    window.removeEventListener(UPDATE_EVENT, callback)
    window.removeEventListener('storage', callback)
  }
}

export function getAdminDashboardData() {
  const staff = readAdminData(ADMIN_STORAGE_KEYS.staff)
  const news = readAdminData(ADMIN_STORAGE_KEYS.news)
  const gallery = readAdminData(ADMIN_STORAGE_KEYS.gallery)
  const events = readAdminData(ADMIN_STORAGE_KEYS.events)
  const announcements = readAdminData(
    ADMIN_STORAGE_KEYS.announcements,
  )
  const facilities = readAdminData(
    ADMIN_STORAGE_KEYS.facilities,
  )
  const achievements = readAdminData(
    ADMIN_STORAGE_KEYS.achievements,
  )
  const resources = readAdminData(
    ADMIN_STORAGE_KEYS.resources,
  )

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const activeStaff = staff.filter(
    (person) => person.status !== 'archived',
  )

  const publishedNews = news.filter(
    (item) =>
      item.status === 'published' ||
      item.isPublished === true,
  )

  const upcomingEvents = events.filter((event) => {
    const eventDate = new Date(
      event.date || event.eventDate || event.startDate,
    )

    return (
      !Number.isNaN(eventDate.getTime()) &&
      eventDate >= today &&
      event.status !== 'archived'
    )
  })

  const activities = readAdminData(
    ADMIN_STORAGE_KEYS.activities,
  )

  return {
    statistics: [
      {
        title: 'Total Staff',
        value: activeStaff.length,
        note: 'Active staff records',
        icon: 'staff',
        color: 'bg-blue-50 text-blue-700',
      },
      {
        title: 'Published News',
        value: publishedNews.length,
        note: 'Published news articles',
        icon: 'news',
        color: 'bg-green-50 text-[#176B39]',
      },
      {
        title: 'Gallery Photos',
        value: gallery.length,
        note: 'Saved gallery records',
        icon: 'gallery',
        color: 'bg-purple-50 text-purple-700',
      },
      {
        title: 'Upcoming Events',
        value: upcomingEvents.length,
        note: 'Future school events',
        icon: 'events',
        color: 'bg-amber-50 text-amber-700',
      },
    ],
    contentSummary: [
      { label: 'Announcements', value: announcements.length },
      { label: 'Facilities', value: facilities.length },
      { label: 'Achievements', value: achievements.length },
      { label: 'Resources', value: resources.length },
    ],
    activities,
  }
}
