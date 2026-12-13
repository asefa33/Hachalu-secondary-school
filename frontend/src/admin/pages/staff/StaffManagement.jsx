
import { useEffect, useMemo, useState } from 'react'
import {
  Plus,
  Search,
  Users,
  Pencil,
  Archive,
  RotateCcw,
  X,
  Upload,
  UserRound,
  Mail,
  Phone,
} from 'lucide-react'

import {
  ADMIN_STORAGE_KEYS,
  readAdminData,
  saveAdminData,
  addAdminActivity,
} from '../../services/adminStorage'

const emptyForm = {
  name: '',
  role: '',
  department: '',
  email: '',
  phone: '',
  bio: '',
  image: '',
}

function StaffManagement() {
  const [staff, setStaff] = useState(() =>
    readAdminData(ADMIN_STORAGE_KEYS.staff, []),
  )
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [imageError, setImageError] = useState('')

  useEffect(() => {
    const handleStorage = () => {
      setStaff(readAdminData(ADMIN_STORAGE_KEYS.staff, []))
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const activeCount = staff.filter(
    (person) => person.status !== 'archived',
  ).length

  const archivedCount = staff.length - activeCount

  const filteredStaff = useMemo(() => {
    return staff.filter((person) => {
      const matchesSearch = [
        person.name,
        person.role,
        person.department,
      ]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase())

      const matchesFilter =
        filter === 'all' ||
        (filter === 'active' && person.status !== 'archived') ||
        (filter === 'archived' && person.status === 'archived')

      return matchesSearch && matchesFilter
    })
  }, [staff, search, filter])

  function persistStaff(updatedStaff) {
    const success = saveAdminData(
      ADMIN_STORAGE_KEYS.staff,
      updatedStaff,
    )

    if (!success) {
      window.alert(
        'Could not save staff records. Browser storage may be full.',
      )
      return false
    }

    setStaff(updatedStaff)
    return true
  }

  function openAddModal() {
    setEditingId(null)
    setForm(emptyForm)
    setImageError('')
    setModalOpen(true)
  }

  function openEditModal(person) {
    setEditingId(person.id)
    setForm({
      name: person.name || '',
      role: person.role || '',
      department: person.department || '',
      email: person.email || '',
      phone: person.phone || '',
      bio: person.bio || '',
      image: person.image || '',
    })
    setImageError('')
    setModalOpen(true)
  }

  function handleChange(event) {
    const { name, value } = event.target
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setImageError('Please select an image file.')
      return
    }

   if (file.size > 10 * 1024 * 1024) {
  setImageError('Image must not exceed 10 MB.')
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      setForm((previous) => ({
        ...previous,
        image: reader.result,
      }))
      setImageError('')
    }

    reader.onerror = () => {
      setImageError('Could not read this image.')
    }

    reader.readAsDataURL(file)
  }

  function handleSubmit(event) {
    event.preventDefault()

    const cleanName = form.name.trim()
    const cleanRole = form.role.trim()

    if (!cleanName || !cleanRole) {
      window.alert('Please enter the staff name and position.')
      return
    }

    if (editingId) {
      const updatedStaff = staff.map((person) =>
        person.id === editingId
          ? {
              ...person,
              ...form,
              name: cleanName,
              role: cleanRole,
              updatedAt: new Date().toISOString(),
            }
          : person,
      )

      if (!persistStaff(updatedStaff)) return

      addAdminActivity({
        action: 'Staff profile updated',
        description: `${cleanName} profile was updated.`,
      })
    } else {
      const newPerson = {
        id: crypto.randomUUID(),
        ...form,
        name: cleanName,
        role: cleanRole,
        status: 'active',
        createdAt: new Date().toISOString(),
      }

      if (!persistStaff([newPerson, ...staff])) return

      addAdminActivity({
        action: 'Staff member added',
        description: `${cleanName} was added to staff records.`,
      })
    }

    setModalOpen(false)
    setForm(emptyForm)
    setEditingId(null)
  }

  function toggleArchive(person) {
    const isArchived = person.status === 'archived'
    const updatedStaff = staff.map((item) =>
      item.id === person.id
        ? {
            ...item,
            status: isArchived ? 'active' : 'archived',
          }
        : item,
    )

    if (!persistStaff(updatedStaff)) return

    addAdminActivity({
      action: isArchived ? 'Staff restored' : 'Staff archived',
      description: `${person.name} was ${isArchived ? 'restored' : 'archived'}.`,
    })
  }

  return (
    <div className="mx-auto max-w-7xl space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-[#176B39]">
            CONTENT MANAGEMENT
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-gray-900">
            Staff & Leadership
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage school leaders, teachers and other staff profiles.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#176B39] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#123D28]"
        >
          <Plus size={18} />
          Add Staff Member
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-[#176B39]">
              <Users size={22} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Staff</p>
              <p className="text-2xl font-extrabold text-gray-900">
                {staff.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <UserRound size={22} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Active Staff</p>
              <p className="text-2xl font-extrabold text-gray-900">
                {activeCount}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <Archive size={22} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Archived Staff</p>
              <p className="text-2xl font-extrabold text-gray-900">
                {archivedCount}
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="mb-5 flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, position or department..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#176B39] focus:ring-2 focus:ring-green-100"
            />
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#176B39]"
          >
            <option value="all">All staff</option>
            <option value="active">Active staff</option>
            <option value="archived">Archived staff</option>
          </select>
        </div>

        {filteredStaff.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <thead>
                <tr className="border-b border-gray-100 text-xs uppercase tracking-wide text-gray-500">
                  <th className="px-3 py-4">Staff member</th>
                  <th className="px-3 py-4">Position</th>
                  <th className="px-3 py-4">Department</th>
                  <th className="px-3 py-4">Status</th>
                  <th className="px-3 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredStaff.map((person) => (
                  <tr key={person.id} className="transition hover:bg-gray-50">
                    <td className="px-3 py-4">
                      <div className="flex items-center gap-3">
                        {person.image ? (
                          <img
                            src={person.image}
                            alt={person.name}
                            className="h-11 w-11 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-50 text-[#176B39]">
                            <UserRound size={20} />
                          </div>
                        )}

                        <div>
                          <p className="text-sm font-bold text-gray-900">
                            {person.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {person.email || 'No email provided'}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-3 py-4 text-sm text-gray-600">
                      {person.role}
                    </td>

                    <td className="px-3 py-4 text-sm text-gray-600">
                      {person.department || '—'}
                    </td>

                    <td className="px-3 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          person.status === 'archived'
                            ? 'bg-gray-100 text-gray-600'
                            : 'bg-green-50 text-green-700'
                        }`}
                      >
                        {person.status === 'archived' ? 'Archived' : 'Active'}
                      </span>
                    </td>

                    <td className="px-3 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(person)}
                          title="Edit staff"
                          className="rounded-lg p-2 text-blue-700 transition hover:bg-blue-50"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleArchive(person)}
                          title={person.status === 'archived' ? 'Restore staff' : 'Archive staff'}
                          className="rounded-lg p-2 text-amber-700 transition hover:bg-amber-50"
                        >
                          {person.status === 'archived' ? (
                            <RotateCcw size={17} />
                          ) : (
                            <Archive size={17} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-gray-200 px-4 py-14 text-center">
            <Users className="mx-auto text-gray-300" size={38} />
            <h3 className="mt-3 font-bold text-gray-800">
              {search ? 'No matching staff found' : 'No staff records yet'}
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Add a staff member to begin managing school profiles.
            </p>
            {!search && (
              <button
                type="button"
                onClick={openAddModal}
                className="mt-4 rounded-lg bg-[#176B39] px-4 py-2 text-sm font-bold text-white hover:bg-[#123D28]"
              >
                Add First Staff Member
              </button>
            )}
          </div>
        )}
      </section>

      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-extrabold text-gray-900">
                  {editingId ? 'Edit Staff Member' : 'Add Staff Member'}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Enter the official staff information.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close form"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              <div className="flex flex-col items-center gap-3">
                {form.image ? (
                  <img
                    src={form.image}
                    alt="Staff preview"
                    className="h-24 w-24 rounded-full border-4 border-green-50 object-cover"
                  />
                ) : (
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-green-50 text-[#176B39]">
                    <UserRound size={38} />
                  </div>
                )}

                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50">
                  <Upload size={15} />
                  Upload Photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>

                {imageError && (
                  <p className="text-xs text-red-600">{imageError}</p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1.5">
                  <span className="text-xs font-bold text-gray-700">
                    Full Name *
                  </span>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#176B39]"
                  />
                </label>

                <label className="space-y-1.5">
                  <span className="text-xs font-bold text-gray-700">
                    Position / Role *
                  </span>
                  <input
                    required
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    placeholder="e.g. Principal"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#176B39]"
                  />
                </label>

                <label className="space-y-1.5">
                  <span className="text-xs font-bold text-gray-700">
                    Department
                  </span>
                  <input
                    name="department"
                    value={form.department}
                    onChange={handleChange}
                    placeholder="e.g. Administration"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#176B39]"
                  />
                </label>

                <label className="space-y-1.5">
                  <span className="text-xs font-bold text-gray-700">
                    Email
                  </span>
                  <span className="relative block">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      className="w-full rounded-xl border border-gray-200 py-3 pl-9 pr-3 text-sm outline-none focus:border-[#176B39]"
                    />
                  </span>
                </label>

                <label className="space-y-1.5 sm:col-span-2">
                  <span className="text-xs font-bold text-gray-700">
                    Phone
                  </span>
                  <span className="relative block">
                    <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Phone number"
                      className="w-full rounded-xl border border-gray-200 py-3 pl-9 pr-3 text-sm outline-none focus:border-[#176B39]"
                    />
                  </span>
                </label>

                <label className="space-y-1.5 sm:col-span-2">
                  <span className="text-xs font-bold text-gray-700">
                    Biography
                  </span>
                  <textarea
                    name="bio"
                    rows={4}
                    value={form.bio}
                    onChange={handleChange}
                    placeholder="Write a short professional biography..."
                    className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#176B39]"
                  />
                </label>
              </div>

              <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-bold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-[#176B39] px-6 py-3 text-sm font-bold text-white hover:bg-[#123D28]"
                >
                  {editingId ? 'Save Changes' : 'Add Staff Member'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default StaffManagement
