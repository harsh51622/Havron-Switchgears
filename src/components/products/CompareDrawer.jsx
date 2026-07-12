import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiCheck, FiChevronUp, FiTrash2, FiMinus } from 'react-icons/fi'
import { useTheme } from '../../context/ThemeContext'
import { useToast } from '../../context/ToastContext'

export default function CompareDrawer() {
  const { compareList, removeFromCompare, clearCompare } = useTheme()
  const { showToast } = useToast()
  const [modalOpen, setModalOpen] = useState(false)

  if (compareList.length === 0) return null

  // Collect all unique specification keys across all selected products
  const allSpecKeys = Array.from(
    new Set(
      compareList.flatMap(p => Object.keys(p.specifications))
    )
  )

  const handleRemove = (id, title) => {
    removeFromCompare(id)
    showToast(`Removed ${title} from comparison`, 'info')
  }

  const handleClear = () => {
    clearCompare()
    showToast('Comparison cleared', 'info')
  }

  return (
    <>
      {/* Floating Bottom Bar */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 dark:bg-slate-950/95 border-t border-slate-800 text-white py-4 px-6 shadow-2xl backdrop-blur"
      >
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ec3b1d] text-[11px] font-bold">
              {compareList.length}
            </span>
            <div>
              <h4 className="font-bold text-sm tracking-wide">Compare Products</h4>
              <p className="text-[10px] text-slate-400">Select up to 3 products to compare technical specs</p>
            </div>
          </div>

          {/* Compared Items List */}
          <div className="flex flex-wrap items-center gap-4">
            {compareList.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-2 rounded-2xl bg-slate-800 px-3 py-1.5 border border-slate-700/50"
              >
                <img src={product.image} alt={product.title} className="h-8 w-8 object-contain bg-white rounded p-0.5" />
                <span className="text-xs font-semibold line-clamp-1 max-w-[120px]">{product.title}</span>
                <button
                  type="button"
                  onClick={() => handleRemove(product.id, product.title)}
                  className="text-slate-400 hover:text-rose-500 transition-colors"
                >
                  <FiX className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}

            {/* Empty slots placeholders */}
            {Array.from({ length: 3 - compareList.length }).map((_, i) => (
              <div
                key={i}
                className="hidden md:flex h-[42px] w-[180px] items-center justify-center rounded-2xl border border-dashed border-slate-700 text-[10px] font-semibold text-slate-500 uppercase tracking-wider"
              >
                Slot Empty
              </div>
            ))}
          </div>

          {/* Compare Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleClear}
              className="text-xs text-slate-400 hover:text-white transition flex items-center gap-1.5 font-bold uppercase tracking-wider"
            >
              <FiTrash2 className="h-4 w-4" /> Clear
            </button>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="rounded-full bg-[#ec3b1d] hover:bg-[#c92f14] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-colors flex items-center gap-1.5"
            >
              Compare Now <FiChevronUp className="h-4 w-4 animate-bounce" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Side by side comparison modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 py-8 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="relative w-full max-w-6xl rounded-[2.5rem] bg-white dark:bg-slate-900 p-8 md:p-10 shadow-2xl border dark:border-slate-800"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="absolute top-6 right-6 rounded-full border dark:border-slate-800 p-2 text-slate-500 dark:text-slate-400 hover:text-[#ec3b1d] transition-colors"
              >
                <FiX className="h-5 w-5" />
              </button>

              <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Technical Comparison</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Comparing specifications side-by-side to assist procurement choices.</p>

              {/* Table wrapper */}
              <div className="mt-8 overflow-x-auto border dark:border-slate-800 rounded-3xl">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
                      <th className="p-5 font-bold text-xs uppercase tracking-wider text-slate-400 w-1/4">Specification</th>
                      {compareList.map((product) => (
                        <th key={product.id} className="p-5 w-1/4">
                          <div className="flex flex-col gap-2">
                            <img src={product.image} alt={product.title} className="h-20 w-full object-contain bg-white dark:bg-slate-950 p-1.5 rounded-2xl border dark:border-slate-800" />
                            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white line-clamp-1">{product.title}</h3>
                            <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">{product.category}</span>
                          </div>
                        </th>
                      ))}
                      {/* empty slots fill */}
                      {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                        <th key={i} className="p-5 w-1/4 text-slate-400 text-xs text-center font-medium italic">Empty Slot</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-sm">
                    {/* Basic details */}
                    <tr>
                      <td className="p-5 font-bold text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-950/20 text-xs uppercase tracking-wider">Brand</td>
                      {compareList.map(p => (
                        <td key={p.id} className="p-5 text-slate-800 dark:text-slate-200 font-semibold">{p.brand}</td>
                      ))}
                      {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                        <td key={i} className="p-5 text-slate-300">-</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-5 font-bold text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-950/20 text-xs uppercase tracking-wider">Rating</td>
                      {compareList.map(p => (
                        <td key={p.id} className="p-5 text-orange-400 font-bold">★ {p.rating}</td>
                      ))}
                      {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                        <td key={i} className="p-5 text-slate-300">-</td>
                      ))}
                    </tr>
                    {/* Specifications row mappings */}
                    {allSpecKeys.map(specKey => (
                      <tr key={specKey}>
                        <td className="p-5 font-bold text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-950/20 text-xs uppercase tracking-wider">{specKey}</td>
                        {compareList.map(p => (
                          <td key={p.id} className="p-5 text-slate-700 dark:text-slate-300 font-medium">
                            {p.specifications[specKey] || <span className="text-slate-400 dark:text-slate-600 font-normal italic">N/A</span>}
                          </td>
                        ))}
                        {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                          <td key={i} className="p-5 text-slate-300">-</td>
                        ))}
                      </tr>
                    ))}
                    {/* Inquiry Actions Row */}
                    <tr className="bg-slate-50/20 dark:bg-slate-950/10">
                      <td className="p-5 font-bold text-slate-400 text-xs uppercase">Actions</td>
                      {compareList.map(p => (
                        <td key={p.id} className="p-5">
                          <button
                            type="button"
                            onClick={() => {
                              showToast(`Inquiry sent for ${p.title}!`, 'success')
                            }}
                            className="w-full rounded-full bg-[#ec3b1d] hover:bg-[#c92f14] py-2 text-xs font-bold text-white transition-colors"
                          >
                            Inquire Now
                          </button>
                        </td>
                      ))}
                      {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                        <td key={i} className="p-5 text-slate-300">-</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
