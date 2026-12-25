import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { homeData, brandData } from '../../data/data'
import BentoCard, { BentoTag, BentoArrow } from '../ui/BentoCard'

const B = () => homeData.bento

// Overlay caption used inside image cards (static cells + flying travelers)
function ImageCaption({ d, large = false }) {
  return (
    <div className={`absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-elegantdark/80 via-elegantdark/15 to-transparent ${large ? 'p-6 sm:p-8' : 'p-5'}`}>
      {d.tag && <BentoTag>{d.tag}</BentoTag>}
      <h3 className={`mt-3 font-display text-white ${large ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'}`}>
        {d.title}
      </h3>
      {d.desc && (
        <p className={`mt-1.5 font-sans text-white/75 ${large ? 'text-sm max-w-xs' : 'text-xs line-clamp-2'}`}>
          {d.desc}
        </p>
      )}
      {(d.cta || d.link) && (
        <span className="mt-4 inline-flex w-fit items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-widest2 text-rosegold-light">
          {(d.cta || d.link).label}
          <ArrowRight size={13} />
        </span>
      )}
    </div>
  )
}

// ---------- Individual cells ----------
function BridalCell({ span, variant, register }) {
  const d = B().bridal
  if (variant === 'stage') {
    return (
      <div
        ref={register?.('bridal')}
        className={`relative overflow-hidden rounded-[1.5rem] bg-blush dark:bg-[#2a2124] ${span}`}
      />
    )
  }
  return (
    <BentoCard to={d.cta.path} className={span} hover={false}>
      <img src={d.image} alt={d.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
      <ImageCaption d={d} large />
    </BentoCard>
  )
}

function ArtistCell({ span, variant, register }) {
  const d = B().artist
  if (variant === 'stage') {
    return <div ref={register?.('artist')} className={`relative overflow-hidden rounded-[1.5rem] bg-blush dark:bg-[#2a2124] ${span}`} />
  }
  return (
    <BentoCard to={d.link.path} className={span}>
      <img src={d.image} alt={d.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
      <ImageCaption d={d} />
    </BentoCard>
  )
}

function BrandCell({ span, variant }) {
  const d = B().brand
  return (
    <BentoCard className={`${span} justify-center`} hover={false}>
      <div className="cell-anim flex h-full flex-col justify-center p-6">
        <img src="/logo/logo.svg" alt={brandData.name} className="h-14 w-14" />
        <h3 className="mt-4 font-display text-2xl leading-tight text-elegantdark dark:text-white">{d.title}</h3>
        <p className="mt-1 font-sans text-[10px] font-medium uppercase tracking-widest2 text-rosegold">{d.tagline}</p>
        <p className="mt-3 font-sans text-xs leading-relaxed text-mutedgrey line-clamp-3">{d.text}</p>
        <p className="mt-4 font-sans text-[10px] uppercase tracking-widest2 text-mutedgrey">{d.est}</p>
      </div>
    </BentoCard>
  )
}

function ServicesCell({ span, variant }) {
  const d = B().services
  return (
    <BentoCard to={d.link.path} className={span}>
      <div className="cell-anim flex h-full flex-col justify-between p-6">
        <div>
          <BentoTag>{d.title}</BentoTag>
          <p className="mt-3 font-sans text-xs text-mutedgrey">{d.text}</p>
          <ul className="mt-4 space-y-2.5">
            {d.items.map((item) => (
              <li key={item} className="flex items-center gap-2.5 font-sans text-xs text-elegantdark dark:text-blush-light/85">
                <Check size={13} className="shrink-0 text-rosegold" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <span className="mt-5 inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-widest2 text-rosegold">
          {d.link.label} <ArrowRight size={13} />
        </span>
      </div>
    </BentoCard>
  )
}

function TransformCell({ span, variant, register }) {
  const d = B().transform
  if (variant === 'stage') {
    return <div ref={register?.('transform')} className={`relative overflow-hidden rounded-[1.5rem] bg-blush dark:bg-[#2a2124] ${span}`} />
  }
  return (
    <BentoCard to={d.link.path} className={span}>
      <img src={d.image} alt={d.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
      <ImageCaption d={d} />
    </BentoCard>
  )
}

function StudioCell({ span, variant }) {
  const d = B().studio
  return (
    <BentoCard className={span} hover={false}>
      <div className="cell-anim flex h-full flex-col justify-center p-6">
        <BentoTag>The Studio</BentoTag>
        <h3 className="mt-3 font-display text-2xl text-elegantdark dark:text-white">{d.title}</h3>
        <p className="mt-2 font-sans text-xs leading-relaxed text-mutedgrey line-clamp-3">{d.text}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {d.points.map((p) => (
            <span key={p} className="rounded-full bg-blush dark:bg-white/10 px-3 py-1.5 font-sans text-[10px] font-medium uppercase tracking-wider text-elegantdark dark:text-blush-light/80">
              {p}
            </span>
          ))}
        </div>
      </div>
    </BentoCard>
  )
}

function BookingCell({ span, variant, register }) {
  const d = B().booking
  if (variant === 'stage') {
    return <div ref={register?.('booking')} className={`relative overflow-hidden rounded-[1.5rem] bg-blush dark:bg-[#2a2124] ${span}`} />
  }
  return (
    <BentoCard to={d.cta.path} className={span}>
      <img src={d.image} alt={d.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
      <ImageCaption d={d} />
    </BentoCard>
  )
}

// ---------- Grid ----------
// span = Tailwind classes controlling column/row span on lg+
const SPANS = {
  bridal: 'sm:col-span-2 lg:col-span-6 lg:row-span-2',
  artist: 'lg:col-span-3',
  brand: 'lg:col-span-3',
  services: 'lg:col-span-3',
  transform: 'lg:col-span-3',
  studio: 'lg:col-span-3',
  booking: 'lg:col-span-3',
}

export default function BentoGrid({ variant = 'static', registerCell }) {
  const register = (key) => (el) => registerCell?.(key, el)
  const isStage = variant === 'stage'

  return (
    <div
      className={
        isStage
          ? 'absolute inset-0 z-10 grid grid-cols-12 grid-rows-[1.15fr_1fr_0.85fr] gap-4 px-5 pb-5 pt-24'
          : 'grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:h-[80vh] lg:grid-rows-[1.15fr_1fr_0.85fr] lg:gap-4'
      }
    >
      <BridalCell span={SPANS.bridal} variant={variant} register={register} />
      <ArtistCell span={SPANS.artist} variant={variant} register={register} />
      <BrandCell span={SPANS.brand} variant={variant} />
      <ServicesCell span={SPANS.services} variant={variant} />
      <TransformCell span={SPANS.transform} variant={variant} register={register} />
      <StudioCell span={SPANS.studio} variant={variant} />
      <BookingCell span={SPANS.booking} variant={variant} register={register} />
    </div>
  )
}
