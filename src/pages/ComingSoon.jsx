import { motion } from 'framer-motion'
import { FiClock } from 'react-icons/fi'

export default function ComingSoon() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-24 text-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl rounded-[2.5rem] border border-white/10 bg-white/5 p-8 text-center shadow-2xl backdrop-blur"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#ec3b1d]/10 text-[#ec3b1d]">
          <FiClock className="h-8 w-8" />
        </div>
        <h1 className="mt-8 text-4xl font-extrabold sm:text-5xl">Coming Soon</h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">This section is being prepared for launch. Please visit again soon for the full experience.</p>
      </motion.div>
    </div>
  )
}
