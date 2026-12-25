import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { testimonialsData, brandData } from '../data/data'
import Reveal from '../components/animations/Reveal'
import TextReveal from '../components/animations/TextReveal'
import StaggerContainer, { StaggerItem } from '../components/animations/StaggerContainer'
import PageMeta from '../components/common/PageMeta'

const EASE = [0.22, 1, 0.36, 1]

export default function Testimonials() {
  const items = testimonialsData.testimonials
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(0)
  const go = (d) => {
    setDir(d)
    setIndex((i) => (i + d + items.length) % items.length)
  }
  const t = items[index]

  return (
    <>
      <PageMeta title={`Testimonials — ${brandData.name}`} description="What our clients say about The Parul Beauty Art." />

      <section className="relative pb-10 pt-36">
        <div className="container-custom text-center">
          <Reveal><p className="eyebrow mb-4">{testimonialsData.eyebrow}</p></Reveal>
          <h1 className="section-heading mx-auto max-w-3xl"><TextReveal>{testimonialsData.heading}</TextReveal></h1>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl font-sans text-sm sm:text-base leading-relaxed text-mutedgrey">
              {testimonialsData.subheading}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Featured slider */}
      <section className="container-custom pb-20">
        <div className="mx-auto max-w-3xl">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-blush/70 dark:bg-[#2a2124] px-8 py-14 sm:px-14 text-center">
            <Quote size={40} className="mx-auto text-rosegold/50" />
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={index}
                initial={{ opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -dir * 60 }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <div className="mt-6 flex justify-center gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-rosegold text-rosegold" />
                  ))}
                </div>
                <blockquote className="mt-6 font-serif text-xl sm:text-2xl italic leading-relaxed text-elegantdark dark:text-blush-light">
                  {t.text}
                </blockquote>
                <div className="mt-8 flex items-center justify-center gap-4">
                  <img src={t.image} alt={t.name} className="h-14 w-14 rounded-full object-cover ring-2 ring-rosegold/40" loading="lazy" />
                  <div className="text-left">
                    <p className="font-sans text-sm font-medium text-elegantdark dark:text-white">{t.name}</p>
                    <p className="font-sans text-xs text-mutedgrey">{t.role}</p>
                  </div>
                </div>
                {t.isSample && (
                  <p className="mt-4 font-sans text-[10px] uppercase tracking-widest2 text-mutedgrey/70">
                    Sample testimonial — replace with genuine review
                  </p>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center justify-center gap-6">
              <button onClick={() => go(-1)} aria-label="Previous" className="flex h-11 w-11 items-center justify-center rounded-full border border-elegantdark/15 dark:border-white/15 text-elegantdark dark:text-white transition-colors hover:border-rosegold hover:text-rosegold">
                <ChevronLeft size={18} />
              </button>
              <div className="flex gap-2">
                {items.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setDir(i > index ? 1 : -1); setIndex(i) }}
                    aria-label={`Testimonial ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? 'w-8 bg-rosegold' : 'w-3 bg-elegantdark/20 dark:bg-white/20'}`}
                  />
                ))}
              </div>
              <button onClick={() => go(1)} aria-label="Next" className="flex h-11 w-11 items-center justify-center rounded-full border border-elegantdark/15 dark:border-white/15 text-elegantdark dark:text-white transition-colors hover:border-rosegold hover:text-rosegold">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* All testimonials grid */}
      <section className="bg-blush/60 dark:bg-[#1d1618] py-20">
        <div className="container-custom">
          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <StaggerItem key={item.name + i}>
                <div className="flex h-full flex-col rounded-3xl bg-white dark:bg-[#2a2124] p-7 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-rosegold/10">
                  <div className="flex gap-0.5">
                    {Array.from({ length: item.rating }).map((_, s) => (
                      <Star key={s} size={13} className="fill-rosegold text-rosegold" />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 font-serif text-base italic leading-relaxed text-elegantdark/85 dark:text-blush-light/85">
                    {item.text}
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-elegantdark/10 dark:border-white/10 pt-5">
                    <img src={item.image} alt={item.name} className="h-11 w-11 rounded-full object-cover" loading="lazy" />
                    <div>
                      <p className="font-sans text-sm font-medium text-elegantdark dark:text-white">{item.name}</p>
                      <p className="font-sans text-xs text-mutedgrey">{item.role}</p>
                    </div>
                    {item.isSample && (
                      <span className="ml-auto rounded-full bg-blush dark:bg-white/10 px-2.5 py-1 font-sans text-[9px] uppercase tracking-widest text-mutedgrey">
                        Sample
                      </span>
                    )}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  )
}
