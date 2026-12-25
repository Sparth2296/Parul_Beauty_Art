import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Award, Users, Sparkles, ZoomIn } from 'lucide-react'
import { certificatesData, brandData } from '../data/data'
import Reveal from '../components/animations/Reveal'
import TextReveal from '../components/animations/TextReveal'
import SectionHeading from '../components/common/SectionHeading'
import Modal from '../components/ui/Modal'
import ImageCard from '../components/ui/ImageCard'
import PageMeta from '../components/common/PageMeta'

const iconMap = { Award, Users, Sparkles }

export default function Certificates() {
  const [lightbox, setLightbox] = useState(null) // index
  const certs = certificatesData.certificates

  const close = useCallback(() => setLightbox(null), [])
  const prev = useCallback(
    () => setLightbox((i) => (i === null ? i : (i - 1 + certs.length) % certs.length)),
    [certs.length]
  )
  const next = useCallback(
    () => setLightbox((i) => (i === null ? i : (i + 1) % certs.length)),
    [certs.length]
  )

  const current = lightbox !== null ? certs[lightbox] : null

  return (
    <>
      <PageMeta title={`Certificates — ${brandData.name}`} description="Professional certificates, training credentials and achievements of The Parul Beauty Art." />

      {/* Hero */}
      <section className="relative pb-14 pt-36">
        <div className="container-custom">
          <Reveal><p className="eyebrow mb-4">{certificatesData.eyebrow}</p></Reveal>
          <h1 className="section-heading max-w-3xl"><TextReveal>{certificatesData.heading}</TextReveal></h1>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl font-sans text-sm sm:text-base leading-relaxed text-mutedgrey">
              {certificatesData.subheading}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Certificate gallery */}
      <section className="container-custom pb-20">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
          {certs.map((c, i) => {
            const span = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'][i] || 'lg:col-span-6'
            const aspect = i % 2 === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'
            return (
            <Reveal key={c.title} delay={i * 0.08} className={span}>
              <button
                onClick={() => setLightbox(i)}
                className="group block w-full h-full text-left overflow-hidden rounded-3xl bg-white dark:bg-[#2a2124] shadow-sm transition-all duration-500 hover:shadow-2xl hover:shadow-rosegold/15 hover:-translate-y-1.5"
              >
                <div className={`img-hover-zoom relative ${aspect} lg:h-full lg:aspect-auto overflow-hidden`}>
                  <ImageCard src={c.image} alt={c.title} ratio="" className="h-full w-full aspect-auto" />
                  <div className="absolute inset-0 bg-elegantdark/0 transition-colors duration-500 group-hover:bg-elegantdark/25" />
                  <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 dark:bg-white/10 backdrop-blur text-elegantdark dark:text-white opacity-0 scale-75 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100">
                    <ZoomIn size={17} />
                  </span>
                </div>
                <div className="p-6">
                  <span className="font-sans text-[10px] font-medium uppercase tracking-widest2 text-rosegold">
                    {c.type} · {c.year}
                  </span>
                  <h3 className="mt-2 font-display text-xl text-elegantdark dark:text-white">{c.title}</h3>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-mutedgrey">{c.description}</p>
                </div>
              </button>
            </Reveal>
            )
          })}
        </div>
      </section>

      {/* Achievements */}
      <section className="bg-blush/60 dark:bg-[#1d1618] py-20">
        <div className="container-custom">
          <SectionHeading eyebrow="Milestones" title="Achievements & Recognitions" />
          <div className="grid gap-6 md:grid-cols-3">
            {certificatesData.achievements.map((a, i) => {
              const Icon = iconMap[a.icon] || Sparkles
              return (
                <Reveal key={a.title} delay={i * 0.1}>
                  <div className="h-full rounded-3xl border border-elegantdark/8 dark:border-white/8 bg-white/60 dark:bg-[#2a2124]/60 p-7 backdrop-blur text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-rosegold/10">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rosegold/10 dark:bg-rosegold/15 text-rosegold">
                      <Icon size={22} />
                    </span>
                    <h3 className="mt-4 font-display text-xl text-elegantdark dark:text-white">{a.title}</h3>
                    <p className="mt-2 font-sans text-sm text-mutedgrey">{a.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
          <Reveal delay={0.2}>
            <p className="mt-10 text-center font-sans text-xs italic text-mutedgrey">{certificatesData.note}</p>
          </Reveal>
        </div>
      </section>

      {/* Lightbox */}
      <Modal
        open={lightbox !== null}
        onClose={close}
        showNav
        onPrev={prev}
        onNext={next}
        counter={current ? `${lightbox + 1} / ${certs.length}` : undefined}
      >
        {current && (
          <div>
            <img
              src={current.image}
              alt={current.title}
              className="max-h-[75vh] w-full rounded-2xl object-contain bg-elegantdark"
            />
            <div className="mt-4 text-center">
              <p className="font-display text-lg text-white">{current.title}</p>
              <p className="mt-1 font-sans text-xs text-white/60">{current.type} · {current.year}</p>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
