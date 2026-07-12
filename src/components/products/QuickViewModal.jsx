import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiCheckCircle } from 'react-icons/fi'
import { useToast } from '../../context/ToastContext'

export default function QuickViewModal({ product, onClose }) {
  const { showToast } = useToast()
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', qty: '1' })

  if (!product) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    showToast(`Quick inquiry submitted for ${product.title}!`, 'success')
    onClose()
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-4xl rounded-[2.5rem] bg-white dark:bg-slate-900 overflow-hidden shadow-2xl border dark:border-slate-800"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 z-10 rounded-full border dark:border-slate-800 p-2 bg-white/80 dark:bg-slate-900/80 text-slate-500 hover:text-[#ec3b1d] transition-colors"
        >
          <FiX className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-2 max-h-[90vh] overflow-y-auto">
          {/* Product Image Section */}
          <div className="bg-slate-50 dark:bg-slate-950/50 p-8 flex items-center justify-center border-r dark:border-slate-800">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-72 w-auto object-contain bg-white dark:bg-slate-900 p-4 rounded-3xl border dark:border-slate-850"
            />
          </div>

          {/* Product Details Section */}
          <div className="p-8 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#ec3b1d]">
                {product.category}
              </span>
              <h3 className="mt-2 text-2xl font-black text-slate-900 dark:text-white leading-tight">
                {product.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {product.description}
              </p>

              {/* Specs Table */}
              <div className="mt-6 border dark:border-slate-800 rounded-2xl overflow-hidden">
                <table className="w-full text-xs text-left">
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {Object.entries(product.specifications).slice(0, 4).map(([key, val]) => (
                      <tr key={key}>
                        <td className="px-4 py-2.5 font-bold text-slate-400 uppercase bg-slate-50/50 dark:bg-slate-950/20 w-1/2">{key}</td>
                        <td className="px-4 py-2.5 text-slate-800 dark:text-slate-200 font-semibold">{val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Enquiry Form */}
            <form onSubmit={handleSubmit} className="mt-8 border-t border-slate-100 dark:border-slate-800/80 pt-6 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Quick Purchase Inquiry</h4>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs outline-none focus:border-[#ec3b1d] bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                  className="rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs outline-none focus:border-[#ec3b1d] bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  required
                  className="col-span-2 rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs outline-none focus:border-[#ec3b1d] bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200"
                />
                <input
                  type="number"
                  name="qty"
                  value={formData.qty}
                  onChange={handleChange}
                  placeholder="Qty"
                  min="1"
                  required
                  className="rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs outline-none focus:border-[#ec3b1d] bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-[#ec3b1d] hover:bg-[#c92f14] py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors"
              >
                Send Request
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
