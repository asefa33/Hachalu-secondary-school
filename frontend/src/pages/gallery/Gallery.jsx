import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Image,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import PageHero from '../../components/common/PageHero'
import PageCTA from '../../components/common/PageCTA'
import SectionHeading from '../../components/common/SectionHeading'
import Reveal from '../../components/common/Reveal'
import DemoNotice from '../../components/common/DemoNotice'
import EmptyState from '../../components/common/EmptyState'
import FilterChips from '../../components/common/FilterChips'
import GalleryCard from '../../components/common/GalleryCard'
import {
  galleryCategories,
  galleryImageNote,
  galleryItems,
} from '../../data/gallery'
import { lightOutlineButton, outlineButton } from '../../components/common/buttonStyles'

function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const closeButtonRef = useRef(null)

  const filteredItems = useMemo(
    () =>
      activeCategory === 'all'
        ? galleryItems
        : galleryItems.filter((item) => item.category === activeCategory),
    [activeCategory]
  )

  const activeItem = lightboxIndex === null ? null : filteredItems[lightboxIndex]
  const isLightboxOpen = Boolean(activeItem)

  const closeLightbox = () => setLightboxIndex(null)

  const showPrevious = () => {
    setLightboxIndex((current) => {
      if (current === null) return current
      return (current - 1 + filteredItems.length) % filteredItems.length
    })
  }

  const showNext = () => {
    setLightboxIndex((current) => {
      if (current === null) return current
      return (current + 1) % filteredItems.length
    })
  }

  useEffect(() => {
    if (!isLightboxOpen) return undefined

    const onKeyDown = (event) => {
      const total = filteredItems.length

      if (event.key === 'Escape') setLightboxIndex(null)
      if (event.key === 'ArrowLeft') {
        setLightboxIndex((current) =>
          current === null ? current : (current - 1 + total) % total
        )
      }
      if (event.key === 'ArrowRight') {
        setLightboxIndex((current) => (current === null ? current : (current + 1) % total))
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isLightboxOpen, filteredItems.length])

  const filterOptions = galleryCategories.map((category) => ({
    value: category.id,
    label: category.label,
    count:
      category.id === 'all'
        ? galleryItems.length
        : galleryItems.filter((item) => item.category === category.id).length,
  }))

  const activeCategoryLabel =
    galleryCategories.find((category) => category.id === activeCategory)?.label ??
    'School Activities'

  return (
    <main className="overflow-hidden bg-white">
      <PageHero
        eyebrow="School Gallery"
        title="Moments of"
        accent="School Life"
        description="A visual preview of school activities, classroom learning, sports, culture, events and the school environment. All images are temporary demonstration artwork."
        icon={Image}
        breadcrumb="Gallery"
      >
        <Link to="/student-life" className={lightOutlineButton}>
          Explore Student Life
        </Link>
        <Link to="/news" className={outlineButton}>
          News & Events
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </PageHero>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 xl:px-12">
          <Reveal>
            <DemoNotice title="Temporary demonstration artwork">
              {galleryImageNote} No official school photographs are available yet.
            </DemoNotice>
          </Reveal>

          <Reveal>
            <div className="mt-10">
              <SectionHeading
                eyebrow="Photo Collection"
                title="Browse the Gallery"
                description="Filter the collection by category, then select an image to open the preview."
              />
            </div>
          </Reveal>

          <Reveal>
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <FilterChips
                options={filterOptions}
                value={activeCategory}
                onChange={(value) => {
                  setActiveCategory(value)
                  closeLightbox()
                }}
              />
              <p className="text-sm text-gray-500" aria-live="polite">
                {filteredItems.length} image{filteredItems.length === 1 ? '' : 's'} in{' '}
                {activeCategoryLabel}
              </p>
            </div>
          </Reveal>

          {filteredItems.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item, index) => (
                <Reveal key={item.id} delay={Math.min(index, 6) * 0.05} className="h-full">
                  <GalleryCard item={item} onOpen={() => setLightboxIndex(index)} />
                </Reveal>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Image}
              title="No images in this category"
              description="Choose another category to continue browsing the demonstration gallery."
              action={
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className={outlineButton}
                >
                  Show all images
                </button>
              }
            />
          )}
        </div>
      </section>

      <PageCTA
        title="Discover Life Beyond the Classroom"
        description="Learn about student activities, sports, clubs and cultural life at Hachalu Secondary School."
        primary={{ to: '/student-life', label: 'Student Life' }}
        secondary={{ to: '/contact', label: 'Contact the School' }}
      />

      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#08170F]/95 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`Image preview: ${activeItem.caption}`}
            onClick={closeLightbox}
          >
            <div
              className="relative flex max-h-full w-full max-w-5xl flex-col"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between gap-4 text-white">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F2C75C]">
                    {galleryCategories.find((category) => category.id === activeItem.category)
                      ?.label ?? activeItem.category}
                  </p>
                  <p className="mt-1 text-sm text-white/80">
                    Image {lightboxIndex + 1} of {filteredItems.length}
                  </p>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close image preview"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                >
                  <X size={21} aria-hidden="true" />
                </button>
              </div>

              <div className="relative overflow-hidden rounded-2xl bg-black">
                <motion.img
                  key={activeItem.id}
                  initial={{ opacity: 0.4, scale: 0.995 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  src={activeItem.src}
                  alt={activeItem.alt}
                  className="max-h-[68vh] w-full object-contain"
                />

                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-[#176B39] sm:left-4 sm:h-11 sm:w-11"
                >
                  <ChevronLeft size={24} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-[#176B39] sm:right-4 sm:h-11 sm:w-11"
                >
                  <ChevronRight size={24} aria-hidden="true" />
                </button>
              </div>

              <div className="mt-3 rounded-xl bg-white/10 px-4 py-3 text-sm text-white">
                <p className="font-semibold">{activeItem.caption}</p>
                <p className="mt-1 text-xs text-white/65">
                  Demonstration artwork — replace with an official school photograph.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

export default Gallery
