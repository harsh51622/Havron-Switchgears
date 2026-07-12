import { FaWhatsapp } from 'react-icons/fa'
import { motion } from 'framer-motion'

export default function WhatsAppButton() {
  const phoneNumber = '+919876543210'
  const message = 'Hello Havron Switchgears, I am interested in your products and would like to get more information.'
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-40 flex h-12 items-center gap-2 rounded-full bg-emerald-500 px-4 text-white shadow-xl hover:bg-emerald-600 transition-colors duration-200"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <FaWhatsapp className="h-6 w-6" />
      <span className="text-xs font-semibold uppercase tracking-wider hidden sm:inline">WhatsApp Chat</span>
    </motion.a>
  )
}
