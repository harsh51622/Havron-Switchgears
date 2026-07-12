import { FiPhoneCall } from 'react-icons/fi'
import { motion } from 'framer-motion'

export default function CallButton() {
  const phoneNumber = '+919876543210'

  return (
    <motion.a
      href={`tel:${phoneNumber}`}
      className="fixed bottom-20 left-6 z-40 flex h-12 items-center gap-2 rounded-full bg-[#ec3b1d] px-4 text-white shadow-xl hover:bg-[#c92f14] transition-colors duration-200"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <FiPhoneCall className="h-5 w-5" />
      <span className="text-xs font-semibold uppercase tracking-wider hidden sm:inline">Call Hotline</span>
    </motion.a>
  )
}
