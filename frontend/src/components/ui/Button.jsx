import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  className = '',
  magnetic = false,
  onClick,
  type = 'button',
}) {
  const base =
    variant === 'primary'
      ? 'btn-primary'
      : variant === 'outline-light'
        ? 'btn-outline-light'
        : 'btn-outline'

  const cls = `${base} ${className}`

  const inner = magnetic ? (
    <motion.span
      className="inline-flex items-center gap-2"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      {children}
    </motion.span>
  ) : (
    children
  )

  if (to) {
    return (
      <Link to={to} className={cls}>
        {inner}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={cls}>
        {inner}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  )
}
