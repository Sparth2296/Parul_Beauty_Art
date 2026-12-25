import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useEffect } from 'react'

export default function Modal({
  open,
  onClose,
  children,
  showNav = false,
  onPrev,
  onNext,
  counter,
}) {
  const handleKey = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose?.()
      if (showNav && e.key === 'ArrowLeft') onPrev?.()
      if (showNav && e.key === 'ArrowRight') onNext?.()
    },
    [onClose, showNav, onPrev, onNext]
  )

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKey)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [open, handleKey])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-elegantdark/90 backdrop-blur-md p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
        >
          <motion.div
            className="relative max-h-full max-w-5xl w-full"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {children}

            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-warmwhite text-elegantdark shadow-lg transition-transform hover:scale-110 dark:bg-white"
            >
              <X size={18} />
            </button>

            {showNav && (
              <>
                <button
                  onClick={onPrev}
                  aria-label="Previous"
                  className="absolute left-2 sm:-left-14 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-all hover:bg-rosegold"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={onNext}
                  aria-label="Next"
                  className="absolute right-2 sm:-right-14 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-all hover:bg-rosegold"
                >
                  <ChevronRight size={20} />
                </button>
                {counter && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 font-sans text-xs tracking-widest text-white backdrop-blur">
                    {counter}
                  </div>
                )}
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
