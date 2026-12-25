import { MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { socialLinksData } from '../../data/data'

export default function WhatsAppButton() {
  return (
    <motion.a
      href={socialLinksData.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-[70] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/20"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <MessageCircle size={26} />
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40" style={{ animationDuration: '2.5s' }} />
    </motion.a>
  )
}
