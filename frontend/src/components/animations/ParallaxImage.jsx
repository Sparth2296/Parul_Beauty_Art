import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// Parallax image wrapper — subtle scale/translate tied to scroll.
export default function ParallaxImage({ src, alt, className = '', strength = 0.15 }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [`${strength * 100}%`, `${-strength * 100}%`])
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1])

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ y, scale }}
        className="h-full w-full object-cover"
      />
    </div>
  )
}
