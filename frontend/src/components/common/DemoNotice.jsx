import { Info } from 'lucide-react'

function DemoNotice({ title, children, compact = false }) {
  return (
    <div
      role="note"
      className={`flex items-start gap-3 rounded-2xl border border-[#D8A62A]/35 bg-[#FFF8E7] text-[#6B4F0F] ${
        compact ? 'p-3.5 text-xs leading-6' : 'p-4 text-sm leading-6 sm:p-5'
      }`}
    >
      <Info size={compact ? 16 : 18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#B8860B]" />
      <div>
        {title && <p className="font-bold">{title}</p>}
        <div className={title ? 'mt-1' : ''}>{children}</div>
      </div>
    </div>
  )
}

export default DemoNotice
