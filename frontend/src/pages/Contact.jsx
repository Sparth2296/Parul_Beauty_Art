import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, MessageCircle, Mail, MapPin, Clock, Instagram, Facebook, Youtube, Send, CheckCircle2 } from 'lucide-react'
import { contactData, brandData, socialLinksData } from '../data/data'
import Button from '../components/ui/Button'
import Reveal from '../components/animations/Reveal'
import TextReveal from '../components/animations/TextReveal'
import PageMeta from '../components/common/PageMeta'

const iconMap = { Phone, MessageCircle, Mail, MapPin }

const socialIcons = { Instagram, Facebook, Youtube }

export default function Contact() {
  const d = contactData
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Please enter your name'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Please enter a valid email'
    if (!form.message.trim()) errs.message = 'Please enter a message'
    setErrors(errs)
    if (Object.keys(errs).length === 0) setSent(true)
  }

  return (
    <>
      <PageMeta title={`Contact — ${brandData.name}`} description="Get in touch with The Parul Beauty Art for bookings and inquiries." />

      <section className="relative pb-10 pt-36">
        <div className="container-custom">
          <Reveal><p className="eyebrow mb-4">{d.eyebrow}</p></Reveal>
          <h1 className="section-heading max-w-3xl"><TextReveal>{d.heading}</TextReveal></h1>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl font-sans text-sm sm:text-base leading-relaxed text-mutedgrey">{d.subheading}</p>
          </Reveal>
        </div>
      </section>

      <section className="container-custom pb-24">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Contact details */}
          <div className="lg:col-span-2 space-y-5">
            {d.details.map((item, i) => {
              const Icon = iconMap[item.icon] || Phone
              const inner = (
                <div className="flex items-start gap-4 rounded-3xl border border-elegantdark/8 dark:border-white/8 bg-white/60 dark:bg-[#2a2124]/60 p-5 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-rosegold/40 hover:shadow-lg hover:shadow-rosegold/10">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rosegold/10 dark:bg-rosegold/15 text-rosegold">
                    <Icon size={20} />
                  </span>
                  <div>
                    <p className="font-sans text-[10px] font-medium uppercase tracking-widest2 text-mutedgrey">{item.label}</p>
                    <p className="mt-1 font-sans text-sm font-medium text-elegantdark dark:text-white">{item.value}</p>
                    {item.isPlaceholder && (
                      <p className="mt-0.5 font-sans text-[10px] italic text-mutedgrey/70">placeholder</p>
                    )}
                  </div>
                </div>
              )
              return item.href ? (
                <Reveal key={item.label} delay={i * 0.08}>
                  <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="block">
                    {inner}
                  </a>
                </Reveal>
              ) : (
                <Reveal key={item.label} delay={i * 0.08}>{inner}</Reveal>
              )
            })}

            {/* Hours */}
            <Reveal delay={0.35}>
              <div className="rounded-3xl bg-elegantdark p-6 text-white">
                <p className="flex items-center gap-2 font-display text-lg">
                  <Clock size={17} className="text-rosegold-light" /> Opening Hours
                </p>
                <ul className="mt-4 space-y-2.5">
                  {d.hours.map((h) => (
                    <li key={h.day} className="flex justify-between font-sans text-sm text-white/75">
                      <span>{h.day}</span>
                      <span className="text-rosegold-light">{h.time}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 font-sans text-[10px] italic text-white/40">{d.hoursNote}</p>
              </div>
            </Reveal>

            {/* Social */}
            <Reveal delay={0.45}>
              <div>
                <p className="eyebrow mb-4">{d.socialTitle}</p>
                <div className="flex gap-3">
                  {[
                    { key: 'instagram', icon: Instagram, href: socialLinksData.instagram },
                    { key: 'facebook', icon: Facebook, href: socialLinksData.facebook },
                    { key: 'youtube', icon: Youtube, href: socialLinksData.youtube },
                  ].map(({ key, icon: Icon, href }) => (
                    <a
                      key={key}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={key}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-elegantdark/15 dark:border-white/15 text-elegantdark dark:text-white transition-all hover:border-rosegold hover:text-rosegold hover:-translate-y-1"
                    >
                      <Icon size={17} />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Form + Map */}
          <div className="lg:col-span-3 space-y-8">
            <Reveal delay={0.1}>
              <div className="rounded-[2rem] border border-elegantdark/8 dark:border-white/8 bg-white/70 dark:bg-[#2a2124]/70 p-7 sm:p-9 backdrop-blur">
                <h2 className="font-display text-2xl text-elegantdark dark:text-white">{d.form.title}</h2>
                <p className="mt-2 font-sans text-xs leading-relaxed text-mutedgrey">{d.form.subtitle}</p>

                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-8 flex flex-col items-center rounded-2xl bg-blush dark:bg-white/5 p-10 text-center"
                  >
                    <CheckCircle2 size={44} className="text-rosegold" />
                    <p className="mt-4 font-display text-xl text-elegantdark dark:text-white">Message noted</p>
                    <p className="mt-2 max-w-sm font-sans text-sm text-mutedgrey">{d.form.successMessage}</p>
                    <Button
                      href={socialLinksData.whatsapp}
                      variant="primary"
                      className="mt-6"
                      magnetic
                    >
                      <MessageCircle size={16} /> Chat on WhatsApp
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-elegantdark dark:text-blush-light">
                          {d.form.nameLabel}
                        </label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder={d.form.namePlaceholder}
                          className="input-field"
                        />
                        {errors.name && <p className="mt-1.5 font-sans text-xs text-red-500">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-elegantdark dark:text-blush-light">
                          {d.form.emailLabel}
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder={d.form.emailPlaceholder}
                          className="input-field"
                        />
                        {errors.email && <p className="mt-1.5 font-sans text-xs text-red-500">{errors.email}</p>}
                      </div>
                    </div>
                    <div>
                      <label className="mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-elegantdark dark:text-blush-light">
                        {d.form.messageLabel}
                      </label>
                      <textarea
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder={d.form.messagePlaceholder}
                        className="input-field resize-none"
                      />
                      {errors.message && <p className="mt-1.5 font-sans text-xs text-red-500">{errors.message}</p>}
                    </div>
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <Button type="submit" variant="primary" magnetic>
                        <Send size={15} /> {d.form.submitLabel}
                      </Button>
                      <Button href={socialLinksData.whatsapp} variant="outline">
                        {d.form.whatsappLabel}
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>

            {/* Map */}
            <Reveal delay={0.2}>
              <div className="overflow-hidden rounded-[2rem] border border-elegantdark/8 dark:border-white/8">
                <iframe
                  title="Studio location map"
                  src={d.mapEmbedUrl}
                  className="h-72 w-full grayscale-[30%]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <p className="bg-blush/60 dark:bg-[#2a2124]/60 px-5 py-3 text-center font-sans text-[11px] italic text-mutedgrey">
                  {d.mapNote}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
