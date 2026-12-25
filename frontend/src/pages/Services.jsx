import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { servicesData, brandData } from '../data/data'
import ServiceCard from '../components/ui/ServiceCard'
import BentoCard, { BentoTag } from '../components/ui/BentoCard'
import Button from '../components/ui/Button'
import Reveal from '../components/animations/Reveal'
import TextReveal from '../components/animations/TextReveal'
import StaggerContainer from '../components/animations/StaggerContainer'
import SectionHeading from '../components/common/SectionHeading'
import PageMeta from '../components/common/PageMeta'

const EASE = [0.22, 1, 0.36, 1]

function Hero() {
  const d = servicesData
  return (
    <section className="relative overflow-hidden pb-16 pt-36">
      <div className="container-custom">
        <Reveal><p className="eyebrow mb-4">{d.eyebrow}</p></Reveal>
        <h1 className="section-heading max-w-3xl"><TextReveal>{d.heading}</TextReveal></h1>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-xl font-sans text-sm sm:text-base leading-relaxed text-mutedgrey">{d.subheading}</p>
        </Reveal>
      </div>
      {/* decorative image */}
      <motion.div
        className="pointer-events-none absolute -right-24 top-24 hidden lg:block"
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, delay: 0.4, ease: EASE }}
      >
        <img
          src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=500&q=80"
          alt=""
          aria-hidden
          className="h-64 w-48 rotate-6 rounded-3xl object-cover shadow-2xl opacity-80"
        />
      </motion.div>
    </section>
  )
}

// Bento spotlight tiles — one representative service per visual category.
const TILE_NAMES = [
  'Bridal Makeup',
  'Party Makeup',
  'Hair Styling',
  'Facial',
  'Manicure',
  'Nail Art',
]
const TILE_SPANS = [
  'sm:col-span-2 lg:col-span-6 lg:row-span-2',
  'lg:col-span-3',
  'lg:col-span-3',
  'lg:col-span-3',
  'lg:col-span-3',
  'lg:col-span-3',
]

function ServicesBento({ onSelect }) {
  const tiles = TILE_NAMES.map((name) => servicesData.services.find((s) => s.name === name)).filter(Boolean)
  return (
    <section className="container-custom pb-14">
      <Reveal>
        <p className="eyebrow mb-3 text-center">Explore by Category</p>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[1fr_1fr] lg:h-[62vh]">
        {tiles.map((s, i) => (
          <BentoCard
            key={s.name}
            onClick={() => onSelect(s.category)}
            className={`${TILE_SPANS[i] || 'lg:col-span-3'} ${i === 0 ? '' : 'cursor-pointer'}`}
          >
            <img
              src={s.image}
              alt={s.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-elegantdark/75 via-elegantdark/10 to-transparent p-5">
              <BentoTag>{s.category}</BentoTag>
              <h3 className={`mt-2 font-display text-white ${i === 0 ? 'text-3xl' : 'text-xl'}`}>{s.name}</h3>
              {i === 0 && (
                <p className="mt-1.5 max-w-[16rem] font-sans text-xs leading-relaxed text-white/75 line-clamp-2">
                  {s.description}
                </p>
              )}
              <span className="mt-3 font-sans text-[10px] font-medium uppercase tracking-widest2 text-rosegold-light">
                View services →
              </span>
            </div>
          </BentoCard>
        ))}
      </div>
    </section>
  )
}

export default function Services() {
  const [active, setActive] = useState('All')

  const selectCategory = (cat) => {
    setActive(cat)
    document.getElementById('services-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const filtered =
    active === 'All' ? servicesData.services : servicesData.services.filter((s) => s.category === active)

  return (
    <>
      <PageMeta title={`Services — ${brandData.name}`} description="Bridal makeup, hair styling, skincare, nail art and more at The Parul Beauty Art." />
      <Hero />
      <ServicesBento onSelect={selectCategory} />

      <section id="services-grid" className="container-custom scroll-mt-24 pb-24 lg:pb-32">
        {/* Category filters */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {servicesData.categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`relative rounded-full px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-widest transition-colors ${
                active === cat ? 'text-white' : 'text-elegantdark dark:text-blush-light border border-elegantdark/15 dark:border-white/15 hover:border-rosegold hover:text-rosegold'
              }`}
            >
              {active === cat && (
                <motion.span
                  layoutId="service-filter"
                  className="absolute inset-0 rounded-full bg-rosegold"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            key={active}
            layout
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((s, i) => (
              <motion.div
                key={s.name}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, delay: i * 0.04, ease: EASE }}
              >
                <ServiceCard service={s} index={i} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <p className="mt-10 text-center font-sans text-xs italic text-mutedgrey">{servicesData.note}</p>

        <Reveal className="mt-14">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-blush dark:bg-[#2a2124] px-8 py-14 text-center">
            <h2 className="section-heading">Not Sure What You Need?</h2>
            <p className="mx-auto mt-4 max-w-md font-sans text-sm text-mutedgrey">
              Tell us about your occasion and we will recommend the perfect service combination.
            </p>
            <Button to="/book-appointment" className="mt-8" magnetic>
              Book a Consultation
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  )
}
