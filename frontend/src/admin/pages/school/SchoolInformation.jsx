
import { useEffect, useState } from 'react'
import {
  School,
  Save,
  History,
  Target,
  Heart,
  MapPin,
  Phone,
  Mail,
  Globe,
} from 'lucide-react'

import {
  ADMIN_STORAGE_KEYS,
  readAdminData,
  saveAdminData,
  addAdminActivity,
  subscribeToAdminUpdates,
} from '../../services/adminStorage'

const defaultInfo = {
  name: 'Hachalu Secondary School',
  shortName: 'Hachalu Secondary',
  location: 'Buusaa, Ethiopia',
  grades: '9–12',
  description: '',
  history: '',
  vision: '',
  mission: '',
  objectives: '',
  coreValues: '',
  address: '',
  phone: '',
  email: '',
  website: '',
}

const sections = [
  { id: 'general', label: 'General Information', icon: School },
  { id: 'history', label: 'School History', icon: History },
  { id: 'vision', label: 'Vision & Mission', icon: Target },
  { id: 'values', label: 'Core Values & Objectives', icon: Heart },
  { id: 'contact', label: 'Contact Information', icon: MapPin },
]

function SchoolInformation() {
  const [info, setInfo] = useState(() => ({
    ...defaultInfo,
    ...readAdminData(ADMIN_STORAGE_KEYS.schoolInfo, {}),
  }))

  const [activeSection, setActiveSection] = useState('general')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const refreshInfo = () => {
      setInfo({
        ...defaultInfo,
        ...readAdminData(ADMIN_STORAGE_KEYS.schoolInfo, {}),
      })
    }

    return subscribeToAdminUpdates(refreshInfo)
  }, [])

  function handleChange(event) {
    const { name, value } = event.target

    setInfo((previous) => ({
      ...previous,
      [name]: value,
    }))

    setSaved(false)
  }

  function handleSave(event) {
    event.preventDefault()

    const success = saveAdminData(
      ADMIN_STORAGE_KEYS.schoolInfo,
      info,
    )

    if (!success) {
      window.alert('Could not save school information.')
      return
    }

    addAdminActivity({
      action: 'School information updated',
      description: 'School profile information was updated.',
    })

    setSaved(true)
  }

  function renderInput(label, name, placeholder, icon = null) {
    const Icon = icon

    return (
      <label className="block space-y-2">
        <span className="text-sm font-bold text-gray-700">{label}</span>

        <div className="relative">
          {Icon && (
            <Icon
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
          )}

          <input
            name={name}
            value={info[name] || ''}
            onChange={handleChange}
            placeholder={placeholder}
            className={`w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#176B39] focus:ring-2 focus:ring-green-100 ${
              Icon ? 'pl-10' : ''
            }`}
          />
        </div>
      </label>
    )
  }

  function renderTextarea(label, name, placeholder, rows = 5) {
    return (
      <label className="block space-y-2">
        <span className="text-sm font-bold text-gray-700">{label}</span>

        <textarea
          name={name}
          value={info[name] || ''}
          onChange={handleChange}
          rows={rows}
          placeholder={placeholder}
          className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#176B39] focus:ring-2 focus:ring-green-100"
        />
      </label>
    )
  }

  return (
    <div className="mx-auto max-w-7xl space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold text-[#176B39]">
            CONTENT MANAGEMENT
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-gray-900">
            School Information
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage the official information displayed on the school website.
          </p>
        </div>

        <button
          type="submit"
          form="school-information-form"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#176B39] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#123D28]"
        >
          <Save size={17} />
          Save Information
        </button>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
        <strong>Important:</strong> Enter only verified official school
        information. Unconfirmed details should remain empty until approved.
      </div>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
          <p className="px-3 py-3 text-xs font-extrabold uppercase tracking-wider text-gray-400">
            Information Sections
          </p>

          <div className="space-y-1">
            {sections.map((section) => {
              const Icon = section.icon
              const active = activeSection === section.id

              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => setActiveSection(section.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${
                    active
                      ? 'bg-green-50 text-[#176B39]'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Icon size={18} />
                  {section.label}
                </button>
              )
            })}
          </div>
        </aside>

        <form
          id="school-information-form"
          onSubmit={handleSave}
          className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7"
        >
          {activeSection === 'general' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-extrabold text-gray-900">
                  General Information
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Basic identity and overview of the school.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {renderInput('Official School Name', 'name', 'School name')}
                {renderInput('Short Name', 'shortName', 'Short school name')}
                {renderInput('Location', 'location', 'Town, zone, region')}
                {renderInput('Grades Offered', 'grades', 'e.g. Grades 9–12')}
              </div>

              {renderTextarea(
                'School Overview',
                'description',
                'Enter the approved school overview...',
                7,
              )}
            </div>
          )}

          {activeSection === 'history' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-extrabold text-gray-900">
                  School History
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Record the verified history and important milestones.
                </p>
              </div>

              {renderTextarea(
                'Official School History',
                'history',
                'Enter the verified history of the school...',
                12,
              )}
            </div>
          )}

          {activeSection === 'vision' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-extrabold text-gray-900">
                  Vision & Mission
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Enter the officially approved vision and mission.
                </p>
              </div>

              {renderTextarea(
                'Vision Statement',
                'vision',
                'Enter the official school vision...',
                5,
              )}

              {renderTextarea(
                'Mission Statement',
                'mission',
                'Enter the official school mission...',
                7,
              )}
            </div>
          )}

          {activeSection === 'values' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-extrabold text-gray-900">
                  Core Values & Objectives
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Describe the school's approved values and objectives.
                </p>
              </div>

              {renderTextarea(
                'Core Values',
                'coreValues',
                'Enter core values, one per line...',
                7,
              )}

              {renderTextarea(
                'School Objectives',
                'objectives',
                'Enter the approved school objectives...',
                7,
              )}
            </div>
          )}

          {activeSection === 'contact' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-extrabold text-gray-900">
                  Contact Information
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Maintain official communication details.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {renderInput('Address', 'address', 'Official address', MapPin)}
                {renderInput('Phone Number', 'phone', 'Official phone', Phone)}
                {renderInput('Email Address', 'email', 'Official email', Mail)}
                {renderInput('Website', 'website', 'Official website URL', Globe)}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center">
            <p className="text-xs text-gray-400">
              Changes are stored in this browser until backend integration.
            </p>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#176B39] px-5 py-3 text-sm font-bold text-white hover:bg-[#123D28]"
            >
              <Save size={17} />
              Save Changes
            </button>
          </div>

          {saved && (
            <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm font-semibold text-green-700">
              School information saved successfully.
            </p>
          )}
        </form>
      </div>
    </div>
  )
}

export default SchoolInformation
