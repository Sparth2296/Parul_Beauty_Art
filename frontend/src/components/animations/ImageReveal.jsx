import { motion } from 'framer-motion'
import Reveal from './Reveal'

// GSAP-powered clip-path image reveal on scroll.
// Falls back to a framer-motion clip reveal for reliability.
export default function ImageReveal({ src, alt, className = '', imgClassName = '', delay = 0 }) {
  return (
    <Reveal className={className} delay={delay}>
      <motion.div
        className={`relative overflow-hidden ${imgClassName}`}
        initial={{ clipPath: 'inset(0 0 100% 0)' }}
        whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay }}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out hover:scale-105"
        />
      </motion.div>
    </Reveal>
  )
}
