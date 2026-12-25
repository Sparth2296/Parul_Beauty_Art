import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { homeData, brandData } from '../../data/data'
import Button from '../ui/Button'
import BentoGrid from './BentoGrid'

gsap.registerPlugin(ScrollTrigger)

const EASE = [0.22, 1, 0.36, 1]

// Initial (hero) positions of the flying images, in % of the stage.
const FLYERS = [
  { key: 'bridal', start: { left: '42%', top: '17%', width: '42%', height: '57%', rot: 0 } },
  { key: 'artist', start: { left: '86%', top: '12%', width: '11%', height: '21%', rot: 5 } },
  { key: 'transform', start: { left: '5%', top: '54%', width: '13%', height: '20%', rot: -4 } },
  { key: 'booking', start: { left: '85%', top: '57%', width: '12%', height: '18%', rot: 4 } },
]

const flyerData = (key) => {
  const b = homeData.bento[key]
  const path = b.cta?.path || b.link?.path || '/'
  return { ...b, path }
}

// ============================================================
//  CINEMATIC STAGE — sticky 128vh stage inside a 288vh wrapper.
//  GSAP scrub flies hero images into their bento grid cells.
// ============================================================
function CinematicStage() {
  const wrapRef = useRef(null)
  const stageRef = useRef(null)
  const cellRefs = useRef({})
  const travelerRefs = useRef({})

  const registerCell = (key, el) => {
    cellRefs.current[key] = el
  }
  const slot = (key) => (travelerRefs.current[key] ??= {})
  const registerTraveler = (key) => (el) => {
    if (el) slot(key).outer = el
  }

  useLayoutEffect(() => {
    const wrap = wrapRef.current
    const stage = stageRef.current
    if (!wrap || !stage) return

    const ctx = gsap.context(() => {
      const measure = (el) => {
        const s = stage.getBoundingClientRect()
        const r = el.getBoundingClientRect()
        return { left: r.left - s.left, top: r.top - s.top, width: r.width, height: r.height }
      }

      // ---- initial hidden states (before entrance animation) ----
      gsap.set('.traveler', { opacity: 0, y: 70 })
      gsap.set('.hero-copy > *', { opacity: 0, y: 34 })
      gsap.set('.scroll-cue', { opacity: 0 })
      gsap.set('.bento-grid-wrap', { opacity: 0 })
      gsap.set('.cell-anim', { opacity: 0, y: 26 })
      gsap.set('.trav-caption', { opacity: 0, y: 16 })
      FLYERS.forEach((f) => {
        const t = travelerRefs.current[f.key]
        if (t?.inner) gsap.set(t.inner, { rotationY: 14, transformPerspective: 900 })
        if (t?.img) gsap.set(t.img, { scale: 1.18 })
      })

      // ---- one-time entrance (after page loader) ----
      const enter = gsap.timeline({ delay: 1.75 })
      enter.to('.traveler', { opacity: 1, y: 0, duration: 1.1, stagger: 0.12, ease: 'power3.out' })
      enter.to('.hero-copy > *', { opacity: 1, y: 0, duration: 0.9, stagger: 0.09, ease: 'power3.out' }, '-=0.75')
      enter.to('.scroll-cue', { opacity: 1, duration: 0.7 }, '-=0.5')

      // ---- cinematic scroll timeline (scrubbed) ----
      const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } })

      // hero copy + cue exit
      tl.to('.hero-copy, .scroll-cue, .float-deco', { opacity: 0, y: -40, duration: 0.45, stagger: 0.06 }, 0)
      // background wash transitions toward blush
      tl.to('.bg-wash', { opacity: 1, duration: 0.7 }, 0.05)
      // bento frames fade in as flight targets
      tl.to('.bento-grid-wrap', { opacity: 1, duration: 0.5 }, 0.3)
      // text-card contents reveal
      tl.to('.cell-anim', { opacity: 1, y: 0, duration: 0.55, stagger: 0.05, ease: 'power2.out' }, 0.55)

      // image flights into grid cells
      FLYERS.forEach((f, i) => {
        const t = travelerRefs.current[f.key]
        const cell = cellRefs.current[f.key]
        if (!t?.outer || !cell) return
        const at = 0.34 + i * 0.1

        tl.to(
          t.outer,
          {
            left: () => measure(cell).left,
            top: () => measure(cell).top,
            width: () => measure(cell).width,
            height: () => measure(cell).height,
            borderRadius: '1.5rem',
            duration: 0.8,
            ease: 'power2.inOut',
          },
          at
        )
        tl.to(t.inner, { rotationY: 0, duration: 0.8, ease: 'power2.inOut' }, at)
        tl.to(t.img, { scale: 1, duration: 1.05, ease: 'power2.out' }, at)
        tl.to(t.caption, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, at + 0.5)
      })

      ScrollTrigger.create({
        trigger: wrap,
        start: 'top top',
        end: '+=160%',
        scrub: 0.9,
        animation: tl,
        invalidateOnRefresh: true,
      })
    }, wrap)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={wrapRef} className="relative" style={{ height: '288vh' }}>
      <div
        ref={stageRef}
        className="sticky top-0 h-[128vh] overflow-hidden bg-warmwhite dark:bg-elegantdark"
      >
        {/* theme-agnostic background wash */}
        <div className="bg-wash absolute inset-0 bg-blush/60 opacity-0 dark:bg-[#3a2d33]/50" />

        {/* floating decor frames (desktop only) */}
        <div className="float-deco pointer-events-none absolute left-[24%] top-[8%] hidden h-24 w-16 rounded-2xl border border-rosegold/30 lg:block" />
        <div className="float-deco pointer-events-none absolute bottom-[16%] right-[16%] hidden h-20 w-28 rounded-2xl border border-rosegold/20 lg:block" />
        <img
          src="/logo/logo.svg"
          alt=""
          aria-hidden
          className="float-deco pointer-events-none absolute right-[6%] top-[38%] hidden h-40 w-40 opacity-[0.08] dark:opacity-[0.15] lg:block"
        />

        {/* ================= HERO COPY ================= */}
        <div className="hero-copy absolute left-[5%] top-[15%] z-30 w-[36%] max-w-xl">
          <p className="font-sans text-[11px] font-medium uppercase tracking-widest2 text-rosegold sm:text-xs">
            {homeData.hero.eyebrow}
          </p>
          <h1 className="mt-4 font-display text-5xl font-medium leading-[1.05] text-elegantdark dark:text-white sm:text-6xl lg:text-7xl">
            <span className="block">{brandData.name}</span>
          </h1>
          <p className="mt-3 font-serif text-xl italic text-rosegold dark:text-rosegold-light sm:text-2xl">
            {homeData.hero.heading}
          </p>
          <p className="mt-4 hidden font-sans text-sm leading-relaxed text-mutedgrey sm:block">
            {homeData.hero.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button to={homeData.hero.primaryCta.path} variant="primary" magnetic className="!px-6 !py-3">
              {homeData.hero.primaryCta.label}
            </Button>
            <Button to={homeData.hero.secondaryCta.path} variant="outline" magnetic className="!px-6 !py-3">
              {homeData.hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        {/* vertical scroll cue */}
        <div className="scroll-cue absolute right-[4%] top-[42%] z-30 hidden flex-col items-center gap-3 lg:flex">
          <span className="font-sans text-[10px] uppercase tracking-widest2 text-mutedgrey [writing-mode:vertical-rl]">
            {homeData.hero.scrollLabel}
          </span>
          <ArrowDown size={15} className="text-rosegold" />
        </div>

        {/* ================= FLYING IMAGES ================= */}
        {FLYERS.map((f) => {
          const d = flyerData(f.key)
          const s = f.start
          const isLink = !!d.path
          const Inner = isLink ? Link : 'div'
          const innerProps = isLink ? { to: d.path } : {}
          const large = f.key === 'bridal'
          return (
            <Inner
              key={f.key}
              {...innerProps}
              ref={registerTraveler(f.key)}
              className="traveler absolute z-20 block"
              style={{ left: s.left, top: s.top, width: s.width, height: s.height, borderRadius: '2rem' }}
            >
              <div
                ref={(el) => {
                  if (el) slot(f.key).inner = el
                }}
                className="traveler-inner h-full w-full"
              >
                <div className="traveler-frame relative h-full w-full overflow-hidden rounded-[1.5rem] bg-blush dark:bg-[#2a2124]">
                  <img
                    ref={(el) => {
                      if (el) slot(f.key).img = el
                    }}
                    src={d.image}
                    alt={d.title}
                    className="traveler-img h-full w-full object-cover"
                  />
                  <div
                    ref={(el) => {
                      if (el) slot(f.key).caption = el
                    }}
                    className="trav-caption absolute inset-0"
                  >
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-elegantdark/75 via-elegantdark/10 to-transparent p-4">
                      <span className="w-fit rounded-full bg-white/90 dark:bg-white/10 backdrop-blur px-2.5 py-1 font-sans text-[9px] font-medium uppercase tracking-widest2 text-elegantdark dark:text-white">
                        {d.tag || d.title}
                      </span>
                      <p className="mt-2 font-display text-base text-white">{d.title}</p>
                      {large && d.desc && (
                        <p className="mt-1 font-sans text-[11px] leading-relaxed text-white/75 line-clamp-2">{d.desc}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Inner>
          )
        })}

        {/* ================= BENTO GRID (flight targets) ================= */}
        <div className="bento-grid-wrap absolute inset-0">
          <BentoGrid variant="stage" registerCell={registerCell} />
        </div>
      </div>
    </section>
  )
}

// ============================================================
//  STATIC HERO — mobile / reduced-motion / tablet
// ============================================================
function HeroSimple() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={homeData.bento.bridal.image}
          alt="Bridal makeup artistry"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-elegantdark/60 via-elegantdark/40 to-elegantdark/75" />
      </div>
      <div className="container-custom relative z-10 pt-24 pb-16">
        <p className="font-sans text-[11px] font-medium uppercase tracking-widest2 text-rosegold-light">
          {homeData.hero.eyebrow}
        </p>
        <h1 className="mt-4 font-display text-4xl font-medium leading-[1.05] text-white sm:text-6xl">
          {brandData.name}
        </h1>
        <p className="mt-3 font-serif text-xl italic text-blush-light/90 sm:text-2xl">
          {homeData.hero.heading}
        </p>
        <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-white/75">
          {homeData.hero.description}
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button to={homeData.hero.primaryCta.path} variant="primary" magnetic>
            {homeData.hero.primaryCta.label}
          </Button>
          <Button to={homeData.hero.secondaryCta.path} variant="outline-light" magnetic>
            {homeData.hero.secondaryCta.label}
          </Button>
        </div>
        <a
          href="#welcome-bento"
          className="mt-12 inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-widest2 text-white/60 transition-colors hover:text-rosegold-light"
        >
          {homeData.hero.scrollLabel} <ArrowDown size={13} />
        </a>
      </div>
    </section>
  )
}

// ============================================================
//  PUBLIC COMPONENT — picks cinematic vs static by capability
// ============================================================
export default function CinematicHero() {
  const [mode, setMode] = useState(() => {
    if (typeof window === 'undefined') return 'static'
    return window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)').matches
      ? 'cine'
      : 'static'
  })

  useLayoutEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)')
    const onChange = () => setMode(mq.matches ? 'cine' : 'static')
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  if (mode === 'cine') return <CinematicStage />

  return (
    <>
      <HeroSimple />
      <section id="welcome-bento" className="container-custom py-16 lg:py-20">
        <BentoGrid variant="static" />
      </section>
    </>
  )
}
