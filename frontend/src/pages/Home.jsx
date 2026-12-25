import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Sparkles, Scissors, Palette, Flower2, Award, Heart, ShieldCheck, Clock, Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { homeData, brandData, testimonialsData, imageAssets, socialLinksData } from '../data/data'
import CinematicHero from '../components/home/CinematicHero'
import Button from '../components/ui/Button'
import Reveal from '../components/animations/Reveal'
import TextReveal from '../components/animations/TextReveal'
import ImageReveal from '../components/animations/ImageReveal'
import ParallaxImage from '../components/animations/ParallaxImage'
import StaggerContainer, { StaggerItem } from '../components/animations/StaggerContainer'
import SectionHeading from '../components/common/SectionHeading'
import PageMeta from '../components/common/PageMeta'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

gsap.registerPlugin(ScrollTrigger)

const iconMap = { Sparkles, Scissors, Palette, Flower2, Award, Heart, ShieldCheck, Clock }
const EASE = [0.22, 1, 0.36, 1]

function Counter({ value, suffix = '' }) {
  const { ref, inView } = useScrollAnimation(0.4)
  const reduce = useReducedMotion()
  return (
    <span ref={ref} className="font-display text-5xl sm:text-6xl text-rosegold">
      {inView ? (
        <CountUp target={value} suffix={suffix} reduce={reduce} />
      ) : (
        `0${suffix}`
      )}
    </span>
  )
}

function CountUp({ target, suffix, reduce }) {
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    if (reduce) {
      setDisplay(target)
      return
    }
    const duration = 1800
    const start = performance.now()
    let raf
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(Math.round(eased * target))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, reduce])
  return <>{display}{suffix}</>
}

// ---------- About intro ----------
function AboutIntro() {
  const statsRef = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(statsRef.current?.querySelectorAll('.stat-line'), {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: statsRef.current, start: 'top 85%' },
      })
    })
    return () => ctx.revert()
  }, [])

  const d = homeData.aboutIntro
  return (
    <section className="container-custom py-24 lg:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Image collage */}
        <div className="relative">
          <ImageReveal
            src={d.image}
            alt={d.imageAlt}
            className="rounded-[2rem] aspect-[4/5] w-full"
          />
          <ImageReveal
            src={imageAssets.aboutDetail}
            alt="Makeup artistry detail"
            className="absolute -bottom-10 -right-4 sm:-right-10 w-40 sm:w-56 rounded-3xl aspect-[3/4] border-4 border-warmwhite dark:border-elegantdark shadow-2xl"
            delay={0.3}
          />
          <motion.div
            className="absolute -top-6 -left-4 sm:-left-8 rounded-full bg-rosegold px-6 py-3 font-sans text-xs font-medium uppercase tracking-widest2 text-white shadow-xl"
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, type: 'spring' }}
          >
            Est. {brandData.founded}
          </motion.div>
        </div>

        {/* Text */}
        <div>
          <Reveal>
            <p className="eyebrow mb-4">{d.eyebrow}</p>
          </Reveal>
          <h2 className="section-heading">
            <TextReveal>{d.heading}</TextReveal>
          </h2>
          <Reveal delay={0.2}>
            {d.paragraphs.map((p, i) => (
              <p key={i} className="mt-5 font-sans text-sm sm:text-base leading-relaxed text-mutedgrey">
                {p}
              </p>
            ))}
          </Reveal>

          {/* Stats */}
          <div ref={statsRef} className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {d.stats.map((s, i) => (
              <div key={s.label} className="stat-line border-l border-rosegold/40 pl-4">
                <Counter value={s.value} suffix={s.suffix} />
                <p className="mt-1 font-sans text-[11px] uppercase tracking-wider text-mutedgrey">{s.label}</p>
              </div>
            ))}
          </div>

          <Reveal delay={0.3}>
            <Button to={d.cta.path} className="mt-10" magnetic>
              {d.cta.label}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ---------- Featured services ----------
function FeaturedServices() {
  const d = homeData.featuredServices
  return (
    <section className="bg-blush/60 dark:bg-[#1d1618] py-24 lg:py-32">
      <div className="container-custom">
        <SectionHeading eyebrow={d.eyebrow} title={d.heading} subheading={d.subheading} />
        <StaggerContainer className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {d.items.map((item, i) => {
            const Icon = iconMap[item.icon] || Sparkles
            return (
              <StaggerItem key={item.title}>
                <Link
                  to={item.path}
                  className="group relative block overflow-hidden rounded-3xl aspect-[3/4]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-elegantdark via-elegantdark/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 backdrop-blur text-white transition-all duration-500 group-hover:bg-rosegold">
                      <Icon size={18} />
                    </span>
                    <h3 className="font-display text-2xl text-white">{item.title}</h3>
                    <p className="mt-2 max-h-0 overflow-hidden font-sans text-xs leading-relaxed text-white/70 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                      {item.description}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
        <Reveal className="mt-12 text-center">
          <Button to={d.viewAll.path} variant="outline" magnetic>
            {d.viewAll.label}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}

// ---------- Why choose us ----------
function WhyChooseUs() {
  const d = homeData.whyChooseUs
  return (
    <section className="container-custom py-24 lg:py-32">
      <SectionHeading eyebrow={d.eyebrow} title={d.heading} />
      <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {d.items.map((item) => {
          const Icon = iconMap[item.icon] || Heart
          return (
            <StaggerItem key={item.title}>
              <div className="group h-full rounded-3xl border border-elegantdark/8 dark:border-white/8 bg-white/60 dark:bg-[#2a2124]/60 p-7 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-rosegold/10">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blush dark:bg-rosegold/15 text-rosegold transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <Icon size={20} />
                </span>
                <h3 className="mt-5 font-display text-xl text-elegantdark dark:text-white">{item.title}</h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-mutedgrey">{item.description}</p>
              </div>
            </StaggerItem>
          )
        })}
      </StaggerContainer>
    </section>
  )
}

// ---------- Transformations marquee-ish grid ----------
function Transformations() {
  const d = homeData.transformations
  return (
    <section className="bg-elegantdark py-24 lg:py-32 overflow-hidden">
      <div className="container-custom">
        <SectionHeading eyebrow={d.eyebrow} title={d.heading} subheading={d.subheading} dark />
      </div>
      <div className="container-custom">
        <div className="columns-2 gap-5 sm:columns-3 lg:columns-6 [&>*]:mb-5">
          {d.items.map((item, i) => (
            <motion.div
              key={item.alt}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.8, delay: (i % 6) * 0.08, ease: EASE }}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl"
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110 ${i % 3 === 0 ? 'aspect-[3/4]' : 'aspect-square'}`}
              />
              <div className="absolute inset-0 bg-elegantdark/0 transition-colors duration-500 group-hover:bg-elegantdark/30" />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/15 backdrop-blur px-3 py-1 font-sans text-[10px] uppercase tracking-widest2 text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
        <Reveal className="mt-12 text-center">
          <Button to={d.viewAll.path} variant="outline-light" magnetic>
            {d.viewAll.label}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}

// ---------- Artist intro ----------
function ArtistIntro() {
  const d = homeData.artist
  return (
    <section className="container-custom py-24 lg:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative order-2 lg:order-1">
          <ParallaxImage
            src={d.image}
            alt={d.imageAlt}
            className="rounded-[2rem] aspect-[4/5] w-full"
            strength={0.12}
          />
          <Reveal className="absolute -bottom-8 left-8 right-8 sm:right-auto sm:w-72">
            <div className="glass-card rounded-2xl p-5">
              <Quote size={20} className="text-rosegold" />
              <p className="mt-2 font-serif text-sm italic leading-relaxed text-elegantdark dark:text-blush-light">
                {d.quote}
              </p>
            </div>
          </Reveal>
        </div>
        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="eyebrow mb-4">{d.eyebrow}</p>
          </Reveal>
          <h2 className="section-heading">
            <TextReveal>{d.heading}</TextReveal>
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-6 font-sans text-sm sm:text-base leading-relaxed text-mutedgrey">
              {d.description}
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="mt-4 font-display text-2xl text-rosegold">{d.name}</p>
          </Reveal>
          <Reveal delay={0.3}>
            <Button to={d.cta.path} className="mt-8" magnetic>
              {d.cta.label}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ---------- Testimonials slider ----------
function Testimonials() {
  const items = testimonialsData.testimonials.slice(0, 4)
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(0)
  const go = (d) => {
    setDir(d)
    setIndex((i) => (i + d + items.length) % items.length)
  }
  const t = items[index]

  return (
    <section className="bg-blush/60 dark:bg-[#1d1618] py-24 lg:py-32 overflow-hidden">
      <div className="container-custom">
        <SectionHeading eyebrow={homeData.testimonials.eyebrow} title={homeData.testimonials.heading} />
        <div className="mx-auto max-w-3xl text-center">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -dir * 60 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <Quote size={36} className="mx-auto text-rosegold/50" />
              <blockquote className="mt-6 font-serif text-xl sm:text-2xl italic leading-relaxed text-elegantdark dark:text-blush-light">
                {t.text}
              </blockquote>
              <div className="mt-6 flex items-center justify-center gap-4">
                <img src={t.image} alt={t.name} className="h-12 w-12 rounded-full object-cover" loading="lazy" />
                <div className="text-left">
                  <p className="font-sans text-sm font-medium text-elegantdark dark:text-white">{t.name}</p>
                  <p className="font-sans text-xs text-mutedgrey">{t.role}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={13} className="fill-rosegold text-rosegold" />
                  ))}
                </div>
              </div>
              {t.isSample && (
                <p className="mt-3 font-sans text-[10px] uppercase tracking-widest text-mutedgrey/70">
                  Sample testimonial
                </p>
              )}
            </motion.figure>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-center gap-6">
            <button onClick={() => go(-1)} aria-label="Previous testimonial" className="flex h-11 w-11 items-center justify-center rounded-full border border-elegantdark/15 dark:border-white/15 text-elegantdark dark:text-white transition-colors hover:border-rosegold hover:text-rosegold">
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDir(i > index ? 1 : -1); setIndex(i) }}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? 'w-8 bg-rosegold' : 'w-3 bg-elegantdark/20 dark:bg-white/20'}`}
                />
              ))}
            </div>
            <button onClick={() => go(1)} aria-label="Next testimonial" className="flex h-11 w-11 items-center justify-center rounded-full border border-elegantdark/15 dark:border-white/15 text-elegantdark dark:text-white transition-colors hover:border-rosegold hover:text-rosegold">
              <ChevronRight size={18} />
            </button>
          </div>

          <Reveal className="mt-8">
            <Link to="/testimonials" className="link-underline font-sans text-xs font-medium uppercase tracking-widest2 text-rosegold">
              {homeData.testimonials.viewAll.label}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ---------- Instagram strip ----------
function InstagramStrip() {
  const d = homeData.gallery
  const imgs = [
    imageAssets.portrait1, imageAssets.portrait2, imageAssets.portrait3,
    imageAssets.portrait4, imageAssets.portrait5, imageAssets.portrait6,
  ]
  return (
    <section className="container-custom py-20">
      <div className="text-center">
        <Reveal>
          <p className="eyebrow mb-3">{d.eyebrow}</p>
          <h2 className="section-heading">{d.heading}</h2>
          <a
            href={socialLinksData.instagram}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block font-sans text-sm text-rosegold link-underline"
          >
            {d.handle}
          </a>
        </Reveal>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {imgs.map((src, i) => (
          <motion.a
            key={src}
            href={socialLinksData.instagram}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
            className="group relative aspect-square overflow-hidden rounded-2xl"
          >
            <img src={src} alt="Instagram highlight" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
            <div className="absolute inset-0 bg-rosegold/0 transition-colors duration-500 group-hover:bg-rosegold/20" />
          </motion.a>
        ))}
      </div>
    </section>
  )
}

// ---------- CTA ----------
function CTA() {
  const d = homeData.cta
  return (
    <section className="relative overflow-hidden py-28 lg:py-36">
      <img src={d.background} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-elegantdark/75" />
      <div className="container-custom relative text-center">
        <Reveal>
          <h2 className="section-heading text-white">{d.heading}</h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-5 max-w-xl font-sans text-sm sm:text-base text-white/70">{d.subheading}</p>
        </Reveal>
        <Reveal delay={0.25}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button to={d.primaryCta.path} variant="primary" magnetic>{d.primaryCta.label}</Button>
            <Button to={d.secondaryCta.path} variant="outline-light" magnetic>{d.secondaryCta.label}</Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ---------- Page ----------
export default function Home() {
  return (
    <>
      <PageMeta title="The Parul Beauty Art — Where Beauty Meets Artistry" description={brandData.description} />
      <CinematicHero />
      <AboutIntro />
      <FeaturedServices />
      <WhyChooseUs />
      <Transformations />
      <ArtistIntro />
      <Testimonials />
      <InstagramStrip />
      <CTA />
    </>
  )
}
