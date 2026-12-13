
import { useEffect, useMemo, useState } from 'react'
import {
  Plus,
  Search,
  Newspaper,
  CalendarDays,
  Pencil,
  Archive,
  RotateCcw,
  Trash2,
  X,
  Upload,
  Image as ImageIcon,
  Save,
  Eye,
  Send,
  Clock,
  MapPin,
  FileText,
} from 'lucide-react'

import {
  ADMIN_STORAGE_KEYS,
  readAdminData,
  saveAdminData,
  addAdminActivity,
  subscribeToAdminUpdates,
} from '../../services/adminStorage'

const categories = [
  { value: 'school-news', label: 'School News' },
  { value: 'announcements', label: 'Announcements' },
  { value: 'events', label: 'Events' },
  { value: 'academic-life', label: 'Academic Life' },
]

const emptyNewsForm = {
  title: '',
  category: 'school-news',
  excerpt: '',
  content: '',
  date: new Date().toISOString().slice(0, 10),
  image: '',
  status: 'draft',
  featured: false,
}

const emptyEventForm = {
  title: '',
  description: '',
  date: '',
  time: '',
  location: '',
  image: '',
  status: 'published',
}

const inputClass =
  'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#176B39] focus:ring-2 focus:ring-green-100'

const labelClass = 'mb-2 block text-sm font-semibold text-gray-700'

function NewsEventsManagement() {
  const [activeTab, setActiveTab] = useState('news')

  const [news, setNews] = useState(() =>
    readAdminData(ADMIN_STORAGE_KEYS.news, []),
  )

  const [events, setEvents] = useState(() =>
    readAdminData(ADMIN_STORAGE_KEYS.events, []),
  )

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('active')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyNewsForm)
  const [imageError, setImageError] = useState('')
  const [saveError, setSaveError] = useState('')

  useEffect(() => {
    return subscribeToAdminUpdates(() => {
      setNews(readAdminData(ADMIN_STORAGE_KEYS.news, []))
      setEvents(readAdminData(ADMIN_STORAGE_KEYS.events, []))
    })
  }, [])

  const currentItems = activeTab === 'news' ? news : events

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase()

    return currentItems.filter((item) => {
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && item.status !== 'archived') ||
        (statusFilter === 'archived' && item.status === 'archived') ||
        (statusFilter === 'draft' && item.status === 'draft') ||
        (statusFilter === 'published' && item.status === 'published')

      const matchesSearch =
        !query ||
        item.title?.toLowerCase().includes(query) ||
        item.category?.toLowerCase().includes(query) ||
        item.excerpt?.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query) ||
        item.location?.toLowerCase().includes(query)

      return matchesStatus && matchesSearch
    })
  }, [currentItems, search, statusFilter])

  const publishedNewsCount = news.filter(
    (item) => item.status === 'published',
  ).length

  const draftNewsCount = news.filter(
    (item) => item.status === 'draft',
  ).length

  const upcomingEventsCount = events.filter((event) => {
    return (
      event.status !== 'archived' &&
      event.date &&
      new Date(`${event.date}T23:59:59`) >= new Date()
    )
  }).length

  function openAddForm() {
    setEditingId(null)
    setForm(
      activeTab === 'news'
        ? { ...emptyNewsForm }
        : { ...emptyEventForm },
    )
    setImageError('')
    setSaveError('')
    setShowForm(true)
  }

  function openEditForm(item) {
    setEditingId(item.id)

    if (activeTab === 'news') {
      setForm({
        title: item.title || '',
        category: item.category || 'school-news',
        excerpt: item.excerpt || '',
        content: Array.isArray(item.content)
          ? item.content.join('\n\n')
          : item.content || '',
        date: item.date || '',
        image: item.image || '',
        status: item.status || 'draft',
        featured: Boolean(item.featured),
      })
    } else {
      setForm({
        title: item.title || '',
        description: item.description || '',
        date: item.date || '',
        time: item.time || '',
        location: item.location || '',
        image: item.image || '',
        status: item.status || 'published',
      })
    }

    setImageError('')
    setSaveError('')
    setShowForm(true)
  }

  function updateField(event) {
    const { name, value, type, checked } = event.target

    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      setImageError('Please select a valid image file.')
      event.target.value = ''
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      setImageError('Image size must not exceed 10 MB.')
      event.target.value = ''
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      setForm((current) => ({
        ...current,
        image: reader.result,
      }))
      setImageError('')
    }

    reader.onerror = () => {
      setImageError('Could not read this image. Please try again.')
    }

    reader.readAsDataURL(file)
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSaveError('')

    const title = form.title.trim()

    if (!title) {
      setSaveError('Please enter a title.')
      return
    }

    let updatedItems
    let activityDescription

    if (activeTab === 'news') {
      if (!form.excerpt.trim() || !form.content.trim() || !form.date) {
        setSaveError('Please complete the excerpt, content and date.')
        return
      }

      const article = {
        ...form,
        id: editingId || crypto.randomUUID(),
        title,
        excerpt: form.excerpt.trim(),
        content: form.content
          .split(/\n\s*\n/)
          .map((paragraph) => paragraph.trim())
          .filter(Boolean),
        date: form.date,
        updatedAt: new Date().toISOString(),
        createdAt:
          news.find((item) => item.id === editingId)?.createdAt ||
          new Date().toISOString(),
      }

      updatedItems = editingId
        ? news.map((item) =>
            item.id === editingId ? article : item,
          )
        : [article, ...news]

      activityDescription = `${editingId ? 'Updated' : 'Created'} news: ${title}`

      if (!saveAdminData(ADMIN_STORAGE_KEYS.news, updatedItems)) {
        setSaveError(
          'Could not save news. Browser storage may be full. Try a smaller image.',
        )
        return
      }

      setNews(updatedItems)
    } else {
      if (
        !form.description.trim() ||
        !form.date ||
        !form.time ||
        !form.location.trim()
      ) {
        setSaveError(
          'Please complete the description, date, time and location.',
        )
        return
      }

      const schoolEvent = {
        ...form,
        id: editingId || crypto.randomUUID(),
        title,
        description: form.description.trim(),
        location: form.location.trim(),
        updatedAt: new Date().toISOString(),
        createdAt:
          events.find((item) => item.id === editingId)?.createdAt ||
          new Date().toISOString(),
      }

      updatedItems = editingId
        ? events.map((item) =>
            item.id === editingId ? schoolEvent : item,
          )
        : [schoolEvent, ...events]

      activityDescription = `${editingId ? 'Updated' : 'Created'} event: ${title}`

      if (!saveAdminData(ADMIN_STORAGE_KEYS.events, updatedItems)) {
        setSaveError(
          'Could not save event. Browser storage may be full. Try a smaller image.',
        )
        return
      }

      setEvents(updatedItems)
    }

    addAdminActivity({
      action: editingId ? 'Content updated' : 'Content created',
      description: activityDescription,
    })

    setShowForm(false)
    setEditingId(null)
    setImageError('')
  }

  function updateItemStatus(item, status) {
    const isNews = activeTab === 'news'
    const source = isNews ? news : events

    const updatedItems = source.map((entry) =>
      entry.id === item.id
        ? { ...entry, status, updatedAt: new Date().toISOString() }
        : entry,
    )

    const storageKey = isNews
      ? ADMIN_STORAGE_KEYS.news
      : ADMIN_STORAGE_KEYS.events

    if (!saveAdminData(storageKey, updatedItems)) {
      window.alert('Could not update this item. Browser storage may be full.')
      return
    }

    if (isNews) {
      setNews(updatedItems)
    } else {
      setEvents(updatedItems)
    }

    addAdminActivity({
      action: 'Content status changed',
      description: `${item.title}: ${status}`,
    })
  }

  function deleteItem(item) {
    const confirmed = window.confirm(
      `Permanently delete "${item.title}"? This action cannot be undone.`,
    )

    if (!confirmed) return

    const isNews = activeTab === 'news'
    const source = isNews ? news : events
    const updatedItems = source.filter(
      (entry) => entry.id !== item.id,
    )

    const storageKey = isNews
      ? ADMIN_STORAGE_KEYS.news
      : ADMIN_STORAGE_KEYS.events

    if (!saveAdminData(storageKey, updatedItems)) {
      window.alert('Could not delete this item.')
      return
    }

    if (isNews) {
      setNews(updatedItems)
    } else {
      setEvents(updatedItems)
    }

    addAdminActivity({
      action: 'Content deleted',
      description: `Deleted ${isNews ? 'news' : 'event'}: ${item.title}`,
    })
  }

  function switchTab(tab) {
    setActiveTab(tab)
    setSearch('')
    setStatusFilter('active')
    setShowForm(false)
    setEditingId(null)
    setSaveError('')
  }

  const pageTitle =
    activeTab === 'news' ? 'News Articles' : 'School Events'

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-[#176B39]">
            CONTENT MANAGEMENT
          </p>

          <h1 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">
            News & Events
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Create and manage school news articles and calendar events.
          </p>
        </div>

        {!showForm && (
          <button
            type="button"
            onClick={openAddForm}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#176B39] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#123D28]"
          >
            <Plus size={18} />
            Add {activeTab === 'news' ? 'News Article' : 'Event'}
          </button>
        )}
      </div>

      {/* STATISTICS */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">News Articles</p>
            <Newspaper className="text-[#176B39]" size={21} />
          </div>

          <p className="mt-2 text-3xl font-extrabold text-gray-900">
            {news.length}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            All saved articles
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Published News</p>
            <Send className="text-green-600" size={21} />
          </div>

          <p className="mt-2 text-3xl font-extrabold text-gray-900">
            {publishedNewsCount}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            {draftNewsCount} drafts waiting
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Upcoming Events</p>
            <CalendarDays className="text-[#B38318]" size={21} />
          </div>

          <p className="mt-2 text-3xl font-extrabold text-gray-900">
            {upcomingEventsCount}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            Future school events
          </p>
        </div>
      </div>

      {/* TABS */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-gray-100 bg-white p-2 shadow-sm">
        <button
          type="button"
          onClick={() => switchTab('news')}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
            activeTab === 'news'
              ? 'bg-[#176B39] text-white shadow-sm'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Newspaper size={17} />
          News Articles
        </button>

        <button
          type="button"
          onClick={() => switchTab('events')}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
            activeTab === 'events'
              ? 'bg-[#176B39] text-white shadow-sm'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <CalendarDays size={17} />
          Events
        </button>
      </div>

      {/* ADD / EDIT FORM */}
      {showForm ? (
        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-7">
            <div>
              <h2 className="text-lg font-extrabold text-gray-900">
                {editingId ? 'Edit' : 'Create'}{' '}
                {activeTab === 'news' ? 'News Article' : 'Event'}
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Complete the information below.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100"
              aria-label="Close form"
            >
              <X size={20} />
            </button>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
            <div className="sm:col-span-2">
              <label className={labelClass}>Title *</label>
              <input
                name="title"
                value={form.title}
                onChange={updateField}
                className={inputClass}
                placeholder={
                  activeTab === 'news'
                    ? 'Enter article title'
                    : 'Enter event title'
                }
                required
              />
            </div>

            {activeTab === 'news' ? (
              <>
                <div>
                  <label className={labelClass}>Category *</label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={updateField}
                    className={inputClass}
                  >
                    {categories.map((category) => (
                      <option
                        key={category.value}
                        value={category.value}
                      >
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Publish Date *</label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={updateField}
                    className={inputClass}
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    Short Summary / Excerpt *
                  </label>
                  <textarea
                    name="excerpt"
                    value={form.excerpt}
                    onChange={updateField}
                    rows={3}
                    className={inputClass}
                    placeholder="Write a short summary for the news card..."
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    Full Article Content *
                  </label>
                  <textarea
                    name="content"
                    value={form.content}
                    onChange={updateField}
                    rows={9}
                    className={inputClass}
                    placeholder="Write the full article. Leave a blank line between paragraphs."
                    required
                  />
                  <p className="mt-1 text-xs text-gray-400">
                    Separate paragraphs with a blank line.
                  </p>
                </div>

                <label className="flex items-center gap-3 sm:col-span-2">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={Boolean(form.featured)}
                    onChange={updateField}
                    className="h-4 w-4 accent-[#176B39]"
                  />

                  <span className="text-sm font-semibold text-gray-700">
                    Mark as featured article
                  </span>
                </label>
              </>
            ) : (
              <>
                <div>
                  <label className={labelClass}>Event Date *</label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={updateField}
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>Event Time *</label>
                  <input
                    type="text"
                    name="time"
                    value={form.time}
                    onChange={updateField}
                    className={inputClass}
                    placeholder="e.g. 9:00 AM"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Location *</label>
                  <input
                    name="location"
                    value={form.location}
                    onChange={updateField}
                    className={inputClass}
                    placeholder="e.g. Assembly Hall"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    Event Description *
                  </label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={updateField}
                    rows={5}
                    className={inputClass}
                    placeholder="Describe the event..."
                    required
                  />
                </div>
              </>
            )}

            {/* IMAGE UPLOAD */}
            <div className="sm:col-span-2">
              <label className={labelClass}>Featured Image</label>

              <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 px-5 py-7 text-center transition hover:border-[#176B39] hover:bg-green-50/40">
                {form.image ? (
                  <img
                    src={form.image}
                    alt="Selected preview"
                    className="mb-3 max-h-48 max-w-full rounded-lg object-cover"
                  />
                ) : (
                  <ImageIcon
                    size={30}
                    className="mb-2 text-gray-400"
                  />
                )}

                <span className="text-sm font-bold text-gray-700">
                  <Upload size={15} className="mr-1 inline" />
                  Choose an image
                </span>

                <span className="mt-1 text-xs text-gray-400">
                  PNG, JPG or WEBP · Maximum 10 MB
                </span>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              {imageError && (
                <p className="mt-2 text-sm text-red-600">
                  {imageError}
                </p>
              )}

              {form.image && (
                <button
                  type="button"
                  onClick={() =>
                    setForm((current) => ({
                      ...current,
                      image: '',
                    }))
                  }
                  className="mt-2 text-xs font-semibold text-red-600 hover:underline"
                >
                  Remove image
                </button>
              )}
            </div>

            {/* PUBLICATION STATUS */}
            <div className="sm:col-span-2">
              <label className={labelClass}>
                Publication Status
              </label>

              <select
                name="status"
                value={form.status}
                onChange={updateField}
                className={inputClass}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>

            {saveError && (
              <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700 sm:col-span-2">
                {saveError}
              </p>
            )}
          </div>

          <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 bg-gray-50 px-5 py-4 sm:flex-row sm:px-7">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-bold text-gray-600 transition hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#176B39] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#123D28]"
            >
              <Save size={17} />
              {editingId ? 'Update' : 'Save'}{' '}
              {activeTab === 'news' ? 'Article' : 'Event'}
            </button>
          </div>
        </form>
      ) : (
        /* CONTENT LIST */
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {/* SEARCH AND FILTER */}
          <div className="flex flex-col gap-3 border-b border-gray-100 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-gray-900">
                {pageTitle}
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {filteredItems.length} item(s) found
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search..."
                  className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#176B39] sm:w-56"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-[#176B39]"
              >
                <option value="active">All Active</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
                <option value="all">All Records</option>
              </select>
            </div>
          </div>

          {/* ITEMS */}
          <div className="divide-y divide-gray-100">
            {filteredItems.length === 0 ? (
              <div className="px-5 py-16 text-center">
                {activeTab === 'news' ? (
                  <Newspaper
                    size={38}
                    className="mx-auto text-gray-300"
                  />
                ) : (
                  <CalendarDays
                    size={38}
                    className="mx-auto text-gray-300"
                  />
                )}

                <h3 className="mt-4 font-bold text-gray-800">
                  No records found
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Add your first{' '}
                  {activeTab === 'news' ? 'news article' : 'event'} or
                  change the filters.
                </p>

                <button
                  type="button"
                  onClick={openAddForm}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#176B39] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#123D28]"
                >
                  <Plus size={16} />
                  Add {activeTab === 'news' ? 'News' : 'Event'}
                </button>
              </div>
            ) : (
              filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-4 p-5 transition hover:bg-gray-50/70 sm:grid-cols-[96px_minmax(0,1fr)]"
                >
                  {/* IMAGE */}
                  <div className="flex h-20 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-green-50">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : activeTab === 'news' ? (
                      <FileText
                        size={27}
                        className="text-[#176B39]"
                      />
                    ) : (
                      <CalendarDays
                        size={27}
                        className="text-[#176B39]"
                      />
                    )}
                  </div>

                  {/* ITEM INFORMATION */}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
                          item.status === 'published'
                            ? 'bg-green-100 text-green-700'
                            : item.status === 'archived'
                              ? 'bg-gray-100 text-gray-600'
                              : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {item.status || 'draft'}
                      </span>

                      {activeTab === 'news' && (
                        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-blue-700">
                          {categories.find(
                            (category) =>
                              category.value === item.category,
                          )?.label || item.category}
                        </span>
                      )}

                      {item.featured && (
                        <span className="rounded-full bg-[#D8A62A]/15 px-2.5 py-1 text-[10px] font-bold text-[#7A5A10]">
                          Featured
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 break-words font-bold text-gray-900">
                      {item.title}
                    </h3>

                    <p className="mt-1 line-clamp-2 text-sm text-gray-500">
                      {activeTab === 'news'
                        ? item.excerpt
                        : item.description}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-400">
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays size={13} />
                        {item.date || 'No date'}
                      </span>

                      {activeTab === 'events' && (
                        <>
                          <span className="inline-flex items-center gap-1">
                            <Clock size={13} />
                            {item.time}
                          </span>

                          <span className="inline-flex items-center gap-1">
                            <MapPin size={13} />
                            {item.location}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* ACTION BUTTONS - FULL WIDTH BELOW THE ITEM */}
                  <div className="flex w-full flex-wrap items-center gap-2 border-t border-gray-100 pt-3 sm:col-span-2 sm:justify-start">
                    {/* EDIT */}
                    <button
                      type="button"
                      onClick={() => openEditForm(item)}
                      title="Edit"
                      className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 transition hover:border-[#176B39] hover:text-[#176B39]"
                    >
                      <Pencil size={16} />
                      Edit
                    </button>

                    {/* RESTORE OR PUBLISH / UNPUBLISH */}
                    {item.status === 'archived' ? (
                      <button
                        type="button"
                        onClick={() =>
                          updateItemStatus(item, 'draft')
                        }
                        title="Restore as draft"
                        className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-green-700 transition hover:bg-green-50"
                      >
                        <RotateCcw size={16} />
                        Restore
                      </button>
                    ) : (
                      <>
                        {item.status === 'published' ? (
                          <button
                            type="button"
                            onClick={() =>
                              updateItemStatus(item, 'draft')
                            }
                            title="Unpublish"
                            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-amber-700 transition hover:bg-amber-50"
                          >
                            <Eye size={16} />
                            Unpublish
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              updateItemStatus(item, 'published')
                            }
                            title="Publish"
                            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-green-700 transition hover:bg-green-50"
                          >
                            <Send size={16} />
                            Publish
                          </button>
                        )}

                        {/* ARCHIVE */}
                        <button
                          type="button"
                          onClick={() =>
                            updateItemStatus(item, 'archived')
                          }
                          title="Archive"
                          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
                        >
                          <Archive size={16} />
                          Archive
                        </button>
                      </>
                    )}

                    {/* DELETE */}
                    <button
                      type="button"
                      onClick={() => deleteItem(item)}
                      title="Delete permanently"
                      className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default NewsEventsManagement
