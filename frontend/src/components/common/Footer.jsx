import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Instagram, Facebook, Youtube, Phone, Mail, MapPin } from 'lucide-react'
import { footerData, navigationData, servicesData, brandData, contactData, socialLinksData } from '../../data/data'
import ThemeToggle from './ThemeToggle'

const socialIcons = {
  Instagram,
  Facebook,
  Youtube,
}

export default function Footer() {
  const year = new Date().getFullYear()
  const socials = [
    { key: 'instagram', icon: Instagram, href: socialLinksData.instagram, label: 'Instagram' },
    { key: 'facebook', icon: Facebook, href: socialLinksData.facebook, label: 'Facebook' },
    { key: 'youtube', icon: Youtube, href: socialLinksData.youtube, label: 'YouTube' },
  ]

  return (
    <footer className="relative bg-elegantdark text-blush-light overflow-hidden">
      {/* decorative glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-rosegold/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="container-custom relative py-16 lg:py-20"
      >
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-3">
              <img src="/logo/logo.svg" alt={brandData.name} className="h-12 w-12" />
              <div className="leading-tight">
                <span className="block font-display text-xl text-white">{brandData.shortName}</span>
                <span className="block font-sans text-[10px] uppercase tracking-widest2 text-rosegold-light">
                  Beauty Art
                </span>
              </div>
            </Link>
            <p className="mt-5 max-w-sm font-sans text-sm leading-relaxed text-blush-light/60">
              {footerData.about}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <ThemeToggle className="!border-white/15 !text-blush-light" />
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-blush-light/70 transition-all hover:border-rosegold-light hover:text-rosegold-light hover:-translate-y-1"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-lg text-white">{footerData.quickLinksTitle}</h4>
            <ul className="mt-5 space-y-3">
              {navigationData.links.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="link-underline font-sans text-sm text-blush-light/60 hover:text-rosegold-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-lg text-white">{footerData.servicesTitle}</h4>
            <ul className="mt-5 grid grid-cols-1 gap-2.5">
              {servicesData.services.slice(0, 6).map((s) => (
                <li key={s.name}>
                  <Link
                    to="/services"
                    className="font-sans text-sm text-blush-light/60 hover:text-rosegold-light transition-colors"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-lg text-white">{footerData.contactTitle}</h4>
            <ul className="mt-5 space-y-4">
              <li className="flex items-start gap-3 font-sans text-sm text-blush-light/60">
                <Phone size={15} className="mt-0.5 shrink-0 text-rosegold-light" />
                {contactData.details[0].value}
              </li>
              <li className="flex items-start gap-3 font-sans text-sm text-blush-light/60">
                <Mail size={15} className="mt-0.5 shrink-0 text-rosegold-light" />
                {contactData.details[2].value}
              </li>
              <li className="flex items-start gap-3 font-sans text-sm text-blush-light/60">
                <MapPin size={15} className="mt-0.5 shrink-0 text-rosegold-light" />
                {contactData.details[3].value}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="font-sans text-xs text-blush-light/50">
            {footerData.copyright.replace('{year}', year)}
          </p>
          <p className="font-sans text-xs italic text-blush-light/40">{footerData.credits}</p>
        </div>
      </motion.div>
    </footer>
  )
}
