import { Search } from 'lucide-react'

function EmptyState({ icon: Icon = Search, title, description, action }) {
  return (
    <div className="rounded-3xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center sm:px-10">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-[#176B39]">
        <Icon size={28} aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-xl font-bold text-gray-900">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-gray-600">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

export default EmptyState
