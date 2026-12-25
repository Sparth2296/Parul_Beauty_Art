import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, IndianRupee, ArrowUpRight } from 'lucide-react'
import { servicesData } from '../../data/data'
import ImageCard from './ImageCard'

export default function ServiceCard({ service, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-3xl bg-white dark:bg-[#2a2124] shadow-sm transition-shadow duration-500 hover:shadow-2xl hover:shadow-rosegold/15 dark:hover:shadow-black/40"
    >
      <Link to="/book-appointment" className="block">
        <div className="img-hover-zoom relative aspect-[4/3] overflow-hidden">
          <ImageCard src={service.image} alt={service.name} ratio="" className="h-full w-full aspect-auto" />
          <div className="absolute inset-0 bg-gradient-to-t from-elegantdark/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute left-4 top-4 rounded-full bg-white/90 dark:bg-white/10 backdrop-blur px-4 py-1.5 font-sans text-[11px] font-medium uppercase tracking-wider text-elegantdark dark:text-white">
            {service.category}
          </span>
          <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 dark:bg-white/10 backdrop-blur text-elegantdark dark:text-white opacity-0 translate-y-3 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
            <ArrowUpRight size={18} />
          </span>
        </div>

        <div className="p-6 sm:p-7">
          <h3 className="font-display text-2xl text-elegantdark dark:text-white transition-colors group-hover:text-rosegold">
            {service.name}
          </h3>
          <p className="mt-3 line-clamp-2 font-sans text-sm leading-relaxed text-mutedgrey">
            {service.description}
          </p>
          <div className="mt-5 flex items-center justify-between border-t border-elegantdark/10 dark:border-white/10 pt-4">
            <div className="flex items-center gap-4 font-sans text-xs text-mutedgrey">
              <span className="flex items-center gap-1.5">
                <IndianRupee size={13} className="text-rosegold" />
                {service.price}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={13} className="text-rosegold" />
                {service.duration}
              </span>
            </div>
            <span className="font-sans text-xs font-medium uppercase tracking-widest text-rosegold opacity-0 -translate-x-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0">
              Book Now
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
