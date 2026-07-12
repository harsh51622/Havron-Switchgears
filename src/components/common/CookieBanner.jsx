import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      // delay showing it slightly for better UX
      const timer = setTimeout(() => setVisible(true), 2500)
      return () => clearTimeout(timer)
    }
  }, [])

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setVisible(false)
  }

  const declineCookies = () => {
    localStorage.setItem('cookie-consent', 'declined')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 z-[60] max-w-md rounded-3xl glass p-6 shadow-2xl border border-slate-200/50 dark:border-slate-800"
        >
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Cookie Consent</h3>
          <p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-400">
            We use cookies to improve your digital experience, analyze traffic flow, and personalize content. By clicking "Accept All", you agree to our use of cookies in accordance with our Privacy Policy.
          </p>
          <div className="mt-4 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={declineCookies}
              className="rounded-full border border-slate-200 dark:border-slate-800 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={acceptCookies}
              className="rounded-full bg-[#ec3b1d] hover:bg-[#c92f14] px-5 py-2 text-xs font-semibold text-white transition-colors"
            >
              Accept All
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
