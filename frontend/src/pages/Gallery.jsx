import { useState, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { galleryData, brandData } from '../data/data'
import Reveal from '../components/animations/Reveal'
import TextReveal from '../components/animations/TextReveal'
import Modal from '../components/ui/Modal'
import PageMeta from '../components/common/PageMeta'

const EASE = [0.22, 1, 0.36, 1]

export default function Gallery() {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const filtered = useMemo(
    () => (active === 'All' ? galleryData.items : galleryData.items.filter((g) => g.category === active)),
    [active]
  )

  const close = useCallback(() => setLightbox(null), [])
  const prev = useCallback(
    () => setLightbox((i) => (i === null ? i : (i - 1 + filtered.length) % filtered.length)),
    [filtered.length]
  )
  const next = useCallback(
    () => setLightbox((i) => (i === null ? i : (i + 1) % filtered.length)),
    [filtered.length]
  )
  const current = lightbox !== null ? filtered[lightbox] : null

  return (
    <>
      <PageMeta title={`Gallery — ${brandData.name}`} description="Our portfolio of bridal makeup, hair styling, beauty treatments and nail art." />

      <section className="relative pb-10 pt-36">
        <div className="container-custom">
          <Reveal><p className="eyebrow mb-4">{galleryData.eyebrow}</p></Reveal>
          <h1 className="section-heading max-w-3xl"><TextReveal>{galleryData.heading}</TextReveal></h1>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl font-sans text-sm sm:text-base leading-relaxed text-mutedgrey">
              {galleryData.subheading}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-custom pb-24">
        {/* Filters */}
        <div className="mb-10 flex flex-wrap justify-center gap-2.5">
          {galleryData.categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setActive(cat); setLightbox(null) }}
              className={`relative rounded-full px-4 py-2 font-sans text-[11px] font-medium uppercase tracking-widest transition-colors ${
                active === cat
                  ? 'text-white'
                  : 'text-elegantdark dark:text-blush-light border border-elegantdark/15 dark:border-white/15 hover:border-rosegold hover:text-rosegold'
              }`}
            >
              {active === cat && (
                <motion.span
                  layoutId="gallery-filter"
                  className="absolute inset-0 rounded-full bg-rosegold"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <motion.div layout className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.button
                key={item.image + item.category}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.5, delay: (i % 8) * 0.04, ease: EASE }}
                onClick={() => setLightbox(i)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110 ${
                    i % 3 === 0 ? 'aspect-[3/4]' : i % 3 === 1 ? 'aspect-square' : 'aspect-[4/5]'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-elegantdark/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="font-sans text-[10px] font-medium uppercase tracking-widest2 text-rosegold-light">{item.category}</p>
                  <p className="mt-1 font-display text-sm text-white">{item.alt}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="py-16 text-center font-sans text-sm text-mutedgrey">No items in this category yet.</p>
        )}
      </section>

      {/* Lightbox */}
      <Modal
        open={lightbox !== null}
        onClose={close}
        showNav
        onPrev={prev}
        onNext={next}
        counter={current ? `${lightbox + 1} / ${filtered.length}` : undefined}
      >
        {current && (
          <div>
            <img
              src={current.image}
              alt={current.alt}
              className="max-h-[75vh] w-full rounded-2xl object-contain"
            />
            <div className="mt-4 flex items-center justify-between px-2">
              <p className="font-sans text-xs uppercase tracking-widest2 text-rosegold-light">{current.category}</p>
              <p className="font-display text-sm text-white/80">{current.alt}</p>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
