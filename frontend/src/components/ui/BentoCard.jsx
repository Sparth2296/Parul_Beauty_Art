import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

// Presentational bento shell — rounded card with hover lift + optional image.
export default function BentoCard({
  className = '',
  image,
  alt = '',
  children,
  onClick,
  href,
  to,
  hover = true,
}) {
  const Comp = to ? Link : href ? 'a' : 'div'
  const extra = to ? { to } : href ? { href, target: '_blank', rel: 'noreferrer' } : {}

  return (
    <Comp
      {...extra}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-[1.5rem] bg-white/70 dark:bg-[#2a2124]/70 backdrop-blur border border-elegantdark/5 dark:border-white/5 ${
        hover ? 'transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-rosegold/15' : ''
      } ${className}`}
    >
      {image && (
        <img
          src={image}
          alt={alt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
        />
      )}
      <div className="relative flex h-full flex-col">{children}</div>
    </Comp>
  )
}

export function BentoTag({ children }) {
  return (
    <span className="w-fit rounded-full bg-white/90 dark:bg-white/10 backdrop-blur px-3.5 py-1.5 font-sans text-[10px] font-medium uppercase tracking-widest2 text-elegantdark dark:text-white">
      {children}
    </span>
  )
}

export function BentoArrow({ className = '' }) {
  return (
    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/90 dark:bg-white/10 backdrop-blur text-elegantdark dark:text-white transition-all duration-500 group-hover:bg-rosegold group-hover:text-white ${className}`}>
      <ArrowUpRight size={15} />
    </span>
  )
}
