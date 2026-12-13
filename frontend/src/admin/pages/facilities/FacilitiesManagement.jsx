
import { useEffect, useMemo, useState } from 'react'
import {
  Plus,
  Search,
  Building2,
  School,
  Library,
  FlaskConical,
  Monitor,
  Dumbbell,
  Bus,
  Utensils,
  Droplets,
  HeartPulse,
  Pencil,
  Archive,
  RotateCcw,
  Trash2,
  X,
  Upload,
  Image as ImageIcon,
  Save,
} from 'lucide-react'

import {
  ADMIN_STORAGE_KEYS,
  readAdminData,
  saveAdminData,
  addAdminActivity,
  subscribeToAdminUpdates,
} from '../../services/adminStorage'

const facilityCategories = [
  'Classroom',
  'Library',
  'Laboratory',
  'ICT',
  'Sports',
  'Transportation',
  'Dining',
  'Water and Sanitation',
  'Health',
  'Other',
]

const categoryIcons = {
  Classroom: School,
  Library,
  Laboratory: FlaskConical,
  ICT: Monitor,
  Sports: Dumbbell,
  Transportation: Bus,
  Dining: Utensils,
  'Water and Sanitation': Droplets,
  Health: HeartPulse,
  Other: Building2,
}

const emptyForm = {
  title: '',
  category: 'Classroom',
  description: '',
  image: '',
}

function FacilitiesManagement() {
  const [facilities, setFacilities] = useState(() =>
    readAdminData(ADMIN_STORAGE_KEYS.facilities, []),
  )
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('active')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [imageError, setImageError] = useState('')

  useEffect(() => {
    return subscribeToAdminUpdates(() => {
      setFacilities(
        readAdminData(ADMIN_STORAGE_KEYS.facilities, []),
      )
    })
  }, [])

  const filteredFacilities = useMemo(() => {
    const query = search.trim().toLowerCase()

    return facilities.filter((facility) => {
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && facility.status !== 'archived') ||
        (statusFilter === 'archived' && facility.status === 'archived')

      const matchesSearch =
        !query ||
        facility.title?.toLowerCase().includes(query) ||
        facility.category?.toLowerCase().includes(query) ||
        facility.description?.toLowerCase().includes(query)

      return matchesStatus && matchesSearch
    })
  }, [facilities, search, statusFilter])

  const activeCount = facilities.filter(
    (facility) => facility.status !== 'archived',
  ).length

  const archivedCount = facilities.filter(
    (facility) => facility.status === 'archived',
  ).length

  function updateField(event) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function openAddForm() {
    setEditingId(null)
    setForm(emptyForm)
    setImageError('')
    setShowForm(true)
  }

  function openEditForm(facility) {
    setEditingId(facility.id)
    setForm({
      title: facility.title || '',
      category: facility.category || 'Other',
      description: facility.description || '',
      image: facility.image || '',
    })
    setImageError('')
    setShowForm(true)
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      setImageError('Please select a valid image file.')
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

    const title = form.title.trim()
    const description = form.description.trim()

    if (!title || !description) return

    let updatedFacilities

    if (editingId) {
      updatedFacilities = facilities.map((facility) =>
        facility.id === editingId
          ? {
              ...facility,
              title,
              category: form.category,
              description,
              image: form.image,
              updatedAt: new Date().toISOString(),
            }
          : facility,
      )
    } else {
      const newFacility = {
        id: crypto.randomUUID(),
        title,
        category: form.category,
        description,
        image: form.image,
        status: 'active',
        createdAt: new Date().toISOString(),
      }

      updatedFacilities = [newFacility, ...facilities]
    }

    const saved = saveAdminData(
      ADMIN_STORAGE_KEYS.facilities,
      updatedFacilities,
    )

    if (!saved) {
      window.alert(
        'Could not save facility. Storage may be full. Try using a smaller image.',
      )
      return
    }

    setFacilities(updatedFacilities)

    addAdminActivity({
      action: editingId ? 'Updated facility' : 'Added facility',
      description: `${title} was ${editingId ? 'updated' : 'added'}.`,
    })

    setShowForm(false)
    setEditingId(null)
    setForm(emptyForm)
  }

  function toggleArchive(facility) {
    const isArchived = facility.status === 'archived'

    const updatedFacilities = facilities.map((item) =>
      item.id === facility.id
        ? {
            ...item,
            status: isArchived ? 'active' : 'archived',
          }
        : item,
    )

    const saved = saveAdminData(
      ADMIN_STORAGE_KEYS.facilities,
      updatedFacilities,
    )

    if (!saved) {
      window.alert('Could not update facility status.')
      return
    }

    setFacilities(updatedFacilities)

    addAdminActivity({
      action: isArchived ? 'Restored facility' : 'Archived facility',
      description: `${facility.title} was ${isArchived ? 'restored' : 'archived'}.`,
    })
  }

  function deleteFacility(facility) {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${facility.title}"? This action cannot be undone.`,
    )

    if (!confirmed) return

    const updatedFacilities = facilities.filter(
      (item) => item.id !== facility.id,
    )

    const saved = saveAdminData(
      ADMIN_STORAGE_KEYS.facilities,
      updatedFacilities,
    )

    if (!saved) {
      window.alert('Could not delete facility.')
      return
    }

    setFacilities(updatedFacilities)

    addAdminActivity({
      action: 'Deleted facility',
      description: `${facility.title} was permanently deleted.`,
    })
  }

  return (
    <div className="mx-auto max-w-7xl space-y-7">
      {/* Page heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-[#176B39]">
            Content Management
          </p>
          <h1 className="mt-2 text-2xl font-extrabold text-gray-900 sm:text-3xl">
            Facilities Management
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
            Add and manage school facilities and learning resources displayed
            on the public website.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddForm}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#176B39] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#123D28]"
        >
          <Plus size={19} />
          Add Facility
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Active Facilities
              </p>
              <p className="mt-2 text-3xl font-extrabold text-gray-900">
                {activeCount}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-[#176B39]">
              <Building2 size={25} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Archived Facilities
              </p>
              <p className="mt-2 text-3xl font-extrabold text-gray-900">
                {archivedCount}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <Archive size={25} />
            </div>
          </div>
        </div>
      </div>

      {/* Search and filters */}
      <div className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search
            size={19}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search facilities..."
            className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#176B39] focus:ring-2 focus:ring-green-100"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { value: 'active', label: 'Active' },
            { value: 'archived', label: 'Archived' },
            { value: 'all', label: 'All' },
          ].map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => setStatusFilter(filter.value)}
              className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                statusFilter === filter.value
                  ? 'bg-[#176B39] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Facilities list */}
      {filteredFacilities.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredFacilities.map((facility) => {
            const Icon = categoryIcons[facility.category] || Building2
            const isArchived = facility.status === 'archived'

            return (
              <article
                key={facility.id}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-green-50 to-yellow-50">
                  {facility.image ? (
                    <img
                      src={facility.image}
                      alt={facility.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Icon size={58} className="text-[#176B39]" />
                  )}

                  <span
                    className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${
                      isArchived
                        ? 'bg-gray-800 text-white'
                        : 'bg-green-100 text-green-800'
                    }`}
                  >
                    {isArchived ? 'Archived' : 'Active'}
                  </span>
                </div>

                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#176B39]">
                    {facility.category}
                  </p>

                  <h2 className="mt-2 text-lg font-extrabold text-gray-900">
                    {facility.title}
                  </h2>

                  <p className="mt-2 min-h-14 text-sm leading-6 text-gray-600">
                    {facility.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-gray-100 pt-4">
                    <button
                      type="button"
                      onClick={() => openEditForm(facility)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-100"
                    >
                      <Pencil size={14} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleArchive(facility)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-2 text-xs font-bold text-amber-700 transition hover:bg-amber-100"
                    >
                      {isArchived ? (
                        <>
                          <RotateCcw size={14} />
                          Restore
                        </>
                      ) : (
                        <>
                          <Archive size={14} />
                          Archive
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteFacility(facility)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-700 transition hover:bg-red-100"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-[#176B39]">
            <Building2 size={32} />
          </div>
          <h2 className="mt-5 text-lg font-bold text-gray-900">
            {search
              ? 'No matching facilities found'
              : statusFilter === 'archived'
                ? 'No archived facilities'
                : 'No facilities added yet'}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
            {search
              ? 'Try another search term.'
              : 'Add school facilities to start managing the information displayed on your website.'}
          </p>

          {!search && statusFilter === 'active' && (
            <button
              type="button"
              onClick={openAddForm}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#176B39] px-5 py-3 text-sm font-bold text-white hover:bg-[#123D28]"
            >
              <Plus size={18} />
              Add First Facility
            </button>
          )}
        </div>
      )}

      {/* Add / Edit form */}
      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/60 p-4 py-8">
          <div className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
              <div>
                <h2 className="text-xl font-extrabold text-gray-900">
                  {editingId ? 'Edit Facility' : 'Add New Facility'}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Enter the facility information below.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
                aria-label="Close form"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              <div>
                <label
                  htmlFor="facility-title"
                  className="mb-2 block text-sm font-bold text-gray-700"
                >
                  Facility Name *
                </label>
                <input
                  id="facility-title"
                  name="title"
                  type="text"
                  required
                  maxLength={100}
                  value={form.title}
                  onChange={updateField}
                  placeholder="e.g. Science Laboratory"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#176B39] focus:ring-2 focus:ring-green-100"
                />
              </div>

              <div>
                <label
                  htmlFor="facility-category"
                  className="mb-2 block text-sm font-bold text-gray-700"
                >
                  Category *
                </label>
                <select
                  id="facility-category"
                  name="category"
                  value={form.category}
                  onChange={updateField}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#176B39] focus:ring-2 focus:ring-green-100"
                >
                  {facilityCategories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="facility-description"
                  className="mb-2 block text-sm font-bold text-gray-700"
                >
                  Description *
                </label>
                <textarea
                  id="facility-description"
                  name="description"
                  required
                  rows={4}
                  maxLength={600}
                  value={form.description}
                  onChange={updateField}
                  placeholder="Describe this school facility..."
                  className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm leading-6 outline-none transition focus:border-[#176B39] focus:ring-2 focus:ring-green-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-gray-700">
                  Facility Image
                </label>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center transition hover:border-[#176B39] hover:bg-green-50">
                  {form.image ? (
                    <div className="w-full">
                      <img
                        src={form.image}
                        alt="Facility preview"
                        className="mx-auto h-40 max-w-full rounded-lg object-contain"
                      />
                      <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#176B39]">
                        <Upload size={16} />
                        Choose another image
                      </span>
                    </div>
                  ) : (
                    <>
                      <ImageIcon size={34} className="text-gray-400" />
                      <span className="mt-3 text-sm font-semibold text-gray-700">
                        Upload facility image
                      </span>
                      <span className="mt-1 text-xs text-gray-500">
                        PNG, JPG or WEBP · Maximum 1 MB
                      </span>
                    </>
                  )}

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="sr-only"
                  />
                </label>

                {imageError && (
                  <p className="mt-2 text-sm font-medium text-red-600">
                    {imageError}
                  </p>
                )}

                {form.image && (
                  <button
                    type="button"
                    onClick={() => setForm((current) => ({
                      ...current,
                      image: '',
                    }))}
                    className="mt-2 text-xs font-semibold text-red-600 hover:underline"
                  >
                    Remove image
                  </button>
                )}
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-bold text-gray-600 transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#176B39] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#123D28]"
                >
                  <Save size={17} />
                  {editingId ? 'Save Changes' : 'Save Facility'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default FacilitiesManagement
