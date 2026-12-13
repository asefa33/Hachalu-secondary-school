import { Maximize2 } from 'lucide-react'

import { galleryCategories } from '../../data/gallery'

function GalleryCard({ item, onOpen }) {
  const category =
    galleryCategories.find((entry) => entry.id === item.category)?.label ?? item.category

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open image preview: ${item.caption}`}
      className="group relative block w-full overflow-hidden rounded-2xl border border-gray-100 bg-white text-left shadow-[0_1px_2px_rgba(18,61,40,0.05),0_12px_28px_-18px_rgba(18,61,40,0.22)] transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.src}
          alt={item.alt}
          width="1200"
          height="800"
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2418]/80 via-[#0B2418]/10 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B4F0F]">
          Demo artwork
        </span>
        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100">
          <Maximize2 size={15} aria-hidden="true" />
        </span>
        <div className="absolute inset-x-0 bottom-0 p-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#F2C75C]">
            {category}
          </p>
          <p className="mt-1 text-sm font-semibold text-white">{item.caption}</p>
        </div>
      </div>
    </button>
  )
}

export default GalleryCard
