import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GraduationCap, Palette, Heart, Sparkles, Eye, Leaf, Gem, MessageCircle, Droplets, Brush, CheckCircle2 } from 'lucide-react'
import { aboutData, brandData } from '../data/data'
import Button from '../components/ui/Button'
import Reveal from '../components/animations/Reveal'
import TextReveal from '../components/animations/TextReveal'
import ImageReveal from '../components/animations/ImageReveal'
import ParallaxImage from '../components/animations/ParallaxImage'
import StaggerContainer, { StaggerItem } from '../components/animations/StaggerContainer'
import SectionHeading from '../components/common/SectionHeading'
import ImageCard from '../components/ui/ImageCard'
import PageMeta from '../components/common/PageMeta'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

gsap.registerPlugin(ScrollTrigger)

const iconMap = {
  GraduationCap, Palette, Heart, Sparkles, Eye, Leaf, Gem,
  MessageCircle, Droplets, Brush, CheckCircle2,
}

function CountUp({ target, suffix }) {
  const { ref, inView } = useScrollAnimation(0.4)
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    if (!inView) return
    const duration = 1800
    const start = performance.now()
    let raf
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      setDisplay(Math.round((1 - Math.pow(1 - p, 3)) * target))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, target])
  return (
    <span ref={ref} className="font-display text-5xl sm:text-6xl text-rosegold">
      {display}{suffix}
    </span>
  )
}

function PageHero() {
  const d = aboutData.hero
  return (
    <section className="relative flex min-h-[70vh] items-end overflow-hidden pb-20 pt-36">
      <div className="absolute inset-0 bg-blush dark:bg-[#1d1618]" />
      <div className="container-custom relative">
        <Reveal>
          <p className="eyebrow mb-4">{d.eyebrow}</p>
        </Reveal>
        <h1 className="section-heading max-w-3xl">
          <TextReveal>{d.heading}</TextReveal>
        </h1>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-xl font-sans text-sm sm:text-base leading-relaxed text-mutedgrey">
            {d.subheading}
          </p>
        </Reveal>
      </div>
      {/* decorative lotus arc */}
      <img
        src="/logo/logo.svg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute -right-16 top-24 h-72 w-72 opacity-[0.07] dark:opacity-[0.12]"
      />
    </section>
  )
}

function Story() {
  const d = aboutData.story
  return (
    <section className="container-custom py-20 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <ImageReveal src={d.image} alt={d.imageAlt} className="rounded-[2rem] aspect-[4/5] w-full" />
        <div>
          <Reveal><p className="eyebrow mb-4">{d.eyebrow}</p></Reveal>
          <h2 className="section-heading"><TextReveal>{d.heading}</TextReveal></h2>
          {d.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.1}>
              <p className="mt-5 font-sans text-sm sm:text-base leading-relaxed text-mutedgrey">{p}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Artist() {
  const d = aboutData.artist
  return (
    <section className="bg-blush/60 dark:bg-[#1d1618] py-20 lg:py-28">
      <div className="container-custom">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <ParallaxImage src={d.image} alt={d.imageAlt} className="rounded-[2rem] aspect-[4/5] w-full" strength={0.1} />
          </div>
          <div>
            <Reveal><p className="eyebrow mb-4">{d.eyebrow}</p></Reveal>
            <h2 className="section-heading"><TextReveal>{d.heading}</TextReveal></h2>
            {d.bio.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.1}>
                <p className="mt-5 font-sans text-sm sm:text-base leading-relaxed text-mutedgrey">{p}</p>
              </Reveal>
            ))}
            <StaggerContainer className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {d.highlights.map((h) => {
                const Icon = iconMap[h.icon] || Sparkles
                return (
                  <StaggerItem key={h.label}>
                    <div className="flex items-center gap-3 rounded-2xl bg-white/70 dark:bg-[#2a2124]/70 px-4 py-3 backdrop-blur border border-elegantdark/5 dark:border-white/5">
                      <Icon size={16} className="shrink-0 text-rosegold" />
                      <span className="font-sans text-xs font-medium text-elegantdark dark:text-blush-light">{h.label}</span>
                    </div>
                  </StaggerItem>
                )
              })}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  )
}

function Philosophy() {
  const d = aboutData.philosophy
  return (
    <section className="container-custom py-20 lg:py-28">
      <SectionHeading eyebrow={d.eyebrow} title={d.heading} />
      <StaggerContainer className="grid gap-8 md:grid-cols-3">
        {d.items.map((item) => {
          const Icon = iconMap[item.icon] || Gem
          return (
            <StaggerItem key={item.title}>
              <div className="group h-full rounded-3xl border border-elegantdark/8 dark:border-white/8 bg-white/60 dark:bg-[#2a2124]/60 p-8 text-center backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-rosegold/10">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rosegold/10 dark:bg-rosegold/15 text-rosegold transition-transform duration-500 group-hover:scale-110">
                  <Icon size={22} />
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

function Mission() {
  const d = aboutData.mission
  return (
    <section className="relative overflow-hidden bg-elegantdark py-20 lg:py-28">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-rosegold/10 blur-3xl" />
      <div className="container-custom relative grid gap-10 md:grid-cols-2">
        {[d.mission, d.vision].map((item, i) => (
          <Reveal key={item.title} delay={i * 0.15}>
            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-8 sm:p-10">
              <p className="eyebrow mb-4">{item.title}</p>
              <p className="font-serif text-lg sm:text-xl italic leading-relaxed text-blush-light/90">
                {item.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function StudioExperience() {
  const d = aboutData.whyUs
  return (
    <section className="container-custom py-20 lg:py-28">
      <SectionHeading eyebrow={d.eyebrow} title={d.heading} />
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Steps */}
        <div className="space-y-6">
          {d.items.map((item, i) => {
            const Icon = iconMap[item.icon] || CheckCircle2
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="group flex gap-5 rounded-3xl border border-elegantdark/8 dark:border-white/8 bg-white/60 dark:bg-[#2a2124]/60 p-6 backdrop-blur transition-all duration-500 hover:border-rosegold/40">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rosegold text-white font-display text-lg">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-elegantdark dark:text-white flex items-center gap-2">
                      {item.title}
                      <Icon size={16} className="text-rosegold opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-mutedgrey">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
        {/* Editorial image stack */}
        <div className="relative">
          <ImageReveal src={aboutData.galleryImages[0].image} alt={aboutData.galleryImages[0].alt} className="rounded-[2rem] aspect-[4/5] w-full" />
          <ImageReveal
            src={aboutData.galleryImages[2].image}
            alt={aboutData.galleryImages[2].alt}
            className="absolute -bottom-10 -left-4 sm:-left-10 w-40 sm:w-56 rounded-3xl aspect-[3/4] border-4 border-warmwhite dark:border-elegantdark shadow-2xl"
            delay={0.3}
          />
        </div>
      </div>
    </section>
  )
}

function Stats() {
  return (
    <section className="bg-blush/60 dark:bg-[#1d1618] py-16">
      <div className="container-custom grid grid-cols-2 gap-8 sm:grid-cols-4">
        {aboutData.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="text-center">
            <CountUp target={s.value} suffix={s.suffix} />
            <p className="mt-2 font-sans text-xs uppercase tracking-widest2 text-mutedgrey">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function GalleryStrip() {
  return (
    <section className="container-custom py-20">
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-12">
        {aboutData.galleryImages.map((g, i) => {
          const span = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'][i] || 'lg:col-span-6'
          return (
            <ImageReveal
              key={g.alt}
              src={g.image}
              alt={g.alt}
              className={`${span} rounded-3xl overflow-hidden ${i % 2 === 0 ? 'aspect-[4/3] lg:aspect-[16/10]' : 'aspect-[4/3] lg:aspect-[16/10] lg:mt-8'}`}
              delay={i * 0.1}
            />
          )
        })}
      </div>
    </section>
  )
}

function CTA() {
  const d = aboutData.cta
  return (
    <section className="container-custom pb-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-elegantdark px-8 py-16 text-center sm:px-16">
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-rosegold/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-rosegold/10 blur-3xl" />
          <h2 className="relative section-heading text-white">{d.heading}</h2>
          <p className="relative mx-auto mt-5 max-w-xl font-sans text-sm text-white/70">{d.subheading}</p>
          <Button to={d.primaryCta.path} className="relative mt-8" magnetic>
            {d.primaryCta.label}
          </Button>
        </div>
      </Reveal>
    </section>
  )
}

export default function About() {
  return (
    <>
      <PageMeta title={`About — ${brandData.name}`} description="Our story, philosophy and the artist behind The Parul Beauty Art." />
      <PageHero />
      <Story />
      <Artist />
      <Philosophy />
      <Mission />
      <StudioExperience />
      <Stats />
      <GalleryStrip />
      <CTA />
    </>
  )
}
