import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navigationData, brandData } from '../../data/data'
import ThemeToggle from './ThemeToggle'
import Button from '../ui/Button'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => setScrolled(latest > 40))

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-[80] transition-all duration-500 ${
          scrolled
            ? 'bg-warmwhite/80 dark:bg-elegantdark/80 backdrop-blur-xl shadow-lg shadow-elegantdark/5 border-b border-elegantdark/5 dark:border-white/5'
            : 'bg-transparent'
        }`}
      >
        <nav className="container-custom flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <motion.img
              src="/logo/logo.svg"
              alt={brandData.name}
              className="h-11 w-11 transition-transform duration-500 group-hover:rotate-6"
            />
            <div className="leading-tight">
              <span className="block font-display text-lg tracking-wide text-elegantdark dark:text-white">
                {brandData.shortName}
              </span>
              <span className="block font-sans text-[10px] uppercase tracking-widest2 text-rosegold">
                Beauty Art
              </span>
            </div>
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-7">
            {navigationData.links.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `link-underline font-sans text-[13px] font-medium tracking-wide transition-colors ${
                      isActive
                        ? 'text-rosegold'
                        : 'text-elegantdark/70 dark:text-blush-light/70 hover:text-rosegold dark:hover:text-rosegold'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-4">
            <ThemeToggle />
            <Button to={navigationData.cta.path} magnetic className="!px-6 !py-3">
              {navigationData.cta.label}
            </Button>
          </div>

          {/* Mobile controls */}
          <div className="flex lg:hidden items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-elegantdark/15 text-elegantdark dark:border-white/15 dark:text-white"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[95] bg-elegantdark/98 backdrop-blur-2xl flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="container-custom flex h-20 items-center justify-between">
              <div className="flex items-center gap-3">
                <img src="/logo/logo.svg" alt="" className="h-10 w-10" />
                <span className="font-display text-lg text-white">{brandData.shortName}</span>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white"
              >
                <X size={20} />
              </button>
            </div>
            <nav className="container-custom flex flex-1 flex-col justify-center gap-2">
              {navigationData.links.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <NavLink
                    to={link.path}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block font-display text-4xl sm:text-5xl py-2 transition-colors ${
                        isActive || location.pathname === link.path
                          ? 'text-rosegold-light'
                          : 'text-white/80 hover:text-rosegold-light'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-8"
              >
                <Button to={navigationData.cta.path} variant="outline-light" onClick={() => setOpen(false)}>
                  {navigationData.cta.label}
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
