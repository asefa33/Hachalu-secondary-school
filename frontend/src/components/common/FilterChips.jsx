function FilterChips({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
      {options.map((option) => {
        const isActive = option.value === value

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition duration-200 ${
              isActive
                ? 'border-[#176B39] bg-[#176B39] text-white shadow-sm'
                : 'border-gray-200 bg-white text-gray-600 hover:border-[#176B39] hover:text-[#176B39]'
            }`}
          >
            {option.label}
            {option.count !== undefined && (
              <span className={`ml-2 text-xs ${isActive ? 'text-green-100' : 'text-gray-400'}`}>
                {option.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

export default FilterChips
