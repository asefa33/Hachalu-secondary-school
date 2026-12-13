function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
}) {
  const isLeft = align === 'left'

  return (
    <div className={`${isLeft ? 'max-w-3xl' : 'mx-auto max-w-2xl text-center'} mb-10 sm:mb-14`}>
      {eyebrow && (
        <p
          className={`mb-3 text-sm font-bold uppercase tracking-[0.18em] ${
            light ? 'text-[#F2C75C]' : 'text-[#176B39]'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl ${
          light ? 'text-white' : 'text-gray-900'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-8 ${light ? 'text-green-100' : 'text-gray-600'}`}>
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
