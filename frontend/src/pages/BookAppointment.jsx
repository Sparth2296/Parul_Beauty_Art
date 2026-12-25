import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CalendarDays, CheckCircle2, MessageCircle } from 'lucide-react'
import { appointmentData, servicesData, brandData, socialLinksData } from '../data/data'
import Button from '../components/ui/Button'
import Reveal from '../components/animations/Reveal'
import TextReveal from '../components/animations/TextReveal'
import PageMeta from '../components/common/PageMeta'

const EASE = [0.22, 1, 0.36, 1]

export default function BookAppointment() {
  const d = appointmentData
  const [form, setForm] = useState({ name: '', mobile: '', service: '', date: '', time: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const today = useMemo(() => new Date().toISOString().split('T')[0], [])

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = d.form.errors.name
    if (!/^[6-9]\d{9}$/.test(form.mobile.replace(/\s/g, ''))) e.mobile = d.form.errors.mobile
    if (!form.service) e.service = d.form.errors.service
    if (!form.date) e.date = d.form.errors.date
    if (!form.time) e.time = d.form.errors.time
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const whatsappLink = useMemo(() => {
    if (!submitted) return socialLinksData.whatsapp
    const msg = d.whatsappMessageTemplate
      .replace('{name}', form.name)
      .replace('{mobile}', form.mobile)
      .replace('{service}', form.service)
      .replace('{date}', form.date)
      .replace('{time}', form.time)
    return `${socialLinksData.whatsapp}?text=${encodeURIComponent(msg)}`
  }, [submitted, form, d])

  const reset = () => {
    setForm({ name: '', mobile: '', service: '', date: '', time: '', message: '' })
    setSubmitted(false)
    setErrors({})
  }

  return (
    <>
      <PageMeta title={`Book Appointment — ${brandData.name}`} description="Book your beauty appointment at The Parul Beauty Art." />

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
        <div className="mx-auto max-w-2xl">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="rounded-[2.5rem] border border-rosegold/20 bg-white dark:bg-[#2a2124] p-10 text-center shadow-xl shadow-rosegold/10"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 260, damping: 16 }}
                >
                  <CheckCircle2 size={64} className="mx-auto text-rosegold" />
                </motion.div>
                <h2 className="mt-6 font-display text-3xl text-elegantdark dark:text-white">{d.confirmation.title}</h2>
                <p className="mx-auto mt-4 max-w-md font-sans text-sm leading-relaxed text-mutedgrey">{d.confirmation.subtitle}</p>

                <div className="mx-auto mt-8 max-w-sm rounded-2xl bg-blush dark:bg-white/5 p-5 text-left">
                  <p className="font-sans text-[10px] uppercase tracking-widest2 text-mutedgrey mb-3">Your Booking</p>
                  {[
                    ['Name', form.name],
                    ['Mobile', form.mobile],
                    ['Service', form.service],
                    ['Date', form.date],
                    ['Time', form.time],
                    ...(form.message ? [['Message', form.message]] : []),
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 py-1.5 border-b border-elegantdark/5 dark:border-white/5 last:border-0">
                      <span className="font-sans text-xs text-mutedgrey">{k}</span>
                      <span className="font-sans text-xs font-medium text-elegantdark dark:text-white text-right">{v}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Button href={whatsappLink} variant="primary" magnetic>
                    <MessageCircle size={16} /> {d.confirmation.whatsappButton}
                  </Button>
                  <Button onClick={reset} variant="outline" magnetic>
                    <CalendarDays size={15} /> {d.confirmation.anotherButton}
                  </Button>
                </div>
                <p className="mt-6 font-sans text-[10px] italic text-mutedgrey">{d.note}</p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                noValidate
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="rounded-[2.5rem] border border-elegantdark/8 dark:border-white/8 bg-white/70 dark:bg-[#2a2124]/70 p-8 backdrop-blur sm:p-10"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label className="mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-elegantdark dark:text-blush-light">
                      {d.form.nameLabel} <span className="text-rosegold">*</span>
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

                  {/* Mobile */}
                  <div>
                    <label className="mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-elegantdark dark:text-blush-light">
                      {d.form.mobileLabel} <span className="text-rosegold">*</span>
                    </label>
                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value.replace(/\D/g, '') })}
                      placeholder={d.form.mobilePlaceholder}
                      className="input-field"
                    />
                    {errors.mobile && <p className="mt-1.5 font-sans text-xs text-red-500">{errors.mobile}</p>}
                  </div>

                  {/* Service */}
                  <div>
                    <label className="mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-elegantdark dark:text-blush-light">
                      {d.form.serviceLabel} <span className="text-rosegold">*</span>
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className={`input-field appearance-none ${!form.service ? 'text-mutedgrey/70' : ''}`}
                    >
                      <option value="" disabled>{d.form.servicePlaceholder}</option>
                      {servicesData.services.map((s) => (
                        <option key={s.name} value={s.name}>{s.name}</option>
                      ))}
                    </select>
                    {errors.service && <p className="mt-1.5 font-sans text-xs text-red-500">{errors.service}</p>}
                  </div>

                  {/* Date */}
                  <div>
                    <label className="mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-elegantdark dark:text-blush-light">
                      {d.form.dateLabel} <span className="text-rosegold">*</span>
                    </label>
                    <input
                      type="date"
                      min={today}
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="input-field"
                    />
                    {errors.date && <p className="mt-1.5 font-sans text-xs text-red-500">{errors.date}</p>}
                  </div>

                  {/* Time */}
                  <div className="sm:col-span-2">
                    <label className="mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-elegantdark dark:text-blush-light">
                      {d.form.timeLabel} <span className="text-rosegold">*</span>
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {d.times.map((t) => (
                        <button
                          type="button"
                          key={t}
                          onClick={() => setForm({ ...form, time: t })}
                          className={`rounded-full px-5 py-2.5 font-sans text-xs font-medium transition-all duration-300 ${
                            form.time === t
                              ? 'bg-rosegold text-white shadow-md shadow-rosegold/30'
                              : 'border border-elegantdark/15 dark:border-white/15 text-elegantdark dark:text-blush-light hover:border-rosegold hover:text-rosegold'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    {errors.time && <p className="mt-1.5 font-sans text-xs text-red-500">{errors.time}</p>}
                  </div>

                  {/* Message */}
                  <div className="sm:col-span-2">
                    <label className="mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-elegantdark dark:text-blush-light">
                      {d.form.messageLabel}
                    </label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder={d.form.messagePlaceholder}
                      className="input-field resize-none"
                    />
                  </div>
                </div>

                <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
                  <p className="text-center font-sans text-[11px] italic text-mutedgrey sm:text-left">{d.note}</p>
                  <Button type="submit" variant="primary" magnetic className="w-full sm:w-auto">
                    <CalendarDays size={15} /> {d.form.submitLabel}
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}
