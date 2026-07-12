import { useEffect, useState } from 'react'
import { FiArrowUp } from 'react-icons/fi'
import { motion, AnimatePresence } from 'framer-motion'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      // Toggle visibility
      if (window.scrollY > 400) {
        setVisible(true)
      } else {
        setVisible(false)
      }

      // Calculate progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      if (totalHeight > 0) {
        const scrolled = (window.scrollY / totalHeight) * 100
        setProgress(scrolled)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Circular progress SVG values
  const radius = 20
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (progress / 100) * circumference

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          type="button"
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-white dark:bg-slate-900 shadow-xl border border-slate-200/50 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-[#ec3b1d] dark:hover:text-[#ec3b1d] transition-colors"
          aria-label="Back to top"
        >
          {/* Progress Ring */}
          <svg className="absolute h-full w-full -rotate-90">
            <circle
              cx="24"
              cy="24"
              r={radius}
              stroke="currentColor"
              strokeWidth="2"
              fill="transparent"
              className="text-slate-100 dark:text-slate-800"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              stroke="#ec3b1d"
              strokeWidth="2.5"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </svg>
          <FiArrowUp className="relative z-10 h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
