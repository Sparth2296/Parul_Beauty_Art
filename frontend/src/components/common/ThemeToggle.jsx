import { motion } from 'framer-motion'
import { useTheme } from '../../hooks/useTheme'
import { Sun, Moon } from 'lucide-react'

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className={`relative flex h-10 w-10 items-center justify-center rounded-full border border-elegantdark/15 text-elegantdark transition-colors hover:border-rosegold dark:border-white/15 dark:text-blush-light dark:hover:border-rosegold ${className}`}
    >
      <motion.span
        key={theme}
        initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex"
      >
        {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
      </motion.span>
    </button>
  )
}
