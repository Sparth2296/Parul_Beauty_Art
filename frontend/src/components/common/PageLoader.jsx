import { motion } from 'framer-motion'
import { brandData } from '../../data/data'

export default function PageLoader({ onComplete }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-warmwhite dark:bg-elegantdark"
      exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
    >
      <motion.img
        src="/logo/logo.svg"
        alt={brandData.name}
        className="h-20 w-20"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="mt-6 h-px w-40 overflow-hidden bg-rosegold/20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <motion.div
          className="h-full w-1/2 bg-rosegold"
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
      <motion.p
        className="eyebrow mt-6"
        initial={{ opacity: 0, letterSpacing: '0.1em' }}
        animate={{ opacity: 1, letterSpacing: '0.35em' }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        {brandData.shortName}
      </motion.p>
    </motion.div>
  )
}
