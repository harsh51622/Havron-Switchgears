import { FiHeart, FiEye, FiActivity } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'
import { useToast } from '../../context/ToastContext'

export default function ProductCard({ product, onQuickView }) {
  const { toggleWishlist, isInWishlist, addToCompare, removeFromCompare, isInCompare } = useTheme()
  const { showToast } = useToast()

  const handleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product)
    if (isInWishlist(product.id)) {
      showToast('Removed from Wishlist', 'info')
    } else {
      showToast('Added to Wishlist!', 'success')
    }
  }

  const handleCompare = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (isInCompare(product.id)) {
      removeFromCompare(product.id)
      showToast('Removed from comparison list', 'info')
    } else {
      addToCompare(product)
    }
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="group relative flex w-full flex-col justify-between overflow-hidden rounded-[2rem] border border-slate-200/60 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-[#ec3b1d]/20 dark:border-slate-800 dark:bg-slate-900 sm:p-5"
    >
      {/* Badges and actions */}
      <div className="absolute top-8 left-8 z-10 flex flex-col gap-2">
        <span className="rounded-full bg-slate-100 dark:bg-slate-800/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
          {product.category}
        </span>
      </div>

      <div className="absolute top-8 right-8 z-10 flex flex-col gap-2.5">
        <button
          type="button"
          onClick={handleWishlist}
          className={`flex h-9 w-9 items-center justify-center rounded-full shadow bg-white dark:bg-slate-800 transition ${isInWishlist(product.id) ? 'text-[#ec3b1d]' : 'text-slate-400 dark:text-slate-500 hover:text-[#ec3b1d]'}`}
          title="Add to Wishlist"
        >
          <FiHeart className={`h-4.5 w-4.5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
        </button>

        <button
          type="button"
          onClick={handleCompare}
          className={`flex h-9 w-9 items-center justify-center rounded-full shadow bg-white dark:bg-slate-800 transition ${isInCompare(product.id) ? 'text-orange-500' : 'text-slate-400 dark:text-slate-500 hover:text-orange-500'}`}
          title="Compare Product"
        >
          <FiActivity className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Image zoom on hover */}
      <Link to={`/product/${product.id}`} className="mt-4 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-slate-50 to-slate-100 p-3 dark:from-slate-950 dark:to-slate-900 sm:p-5">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
        />
      </Link>

      {/* Product Details */}
      <div className="mt-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1">
            <span className="text-xs text-orange-400 font-semibold">★ {product.rating}</span>
            <span className="text-[10px] text-slate-400">({product.brand})</span>
          </div>
          <Link to={`/product/${product.id}`} className="mt-2 block">
            <h3 className="text-lg font-bold leading-snug text-slate-900 dark:text-white hover:text-[#ec3b1d] dark:hover:text-[#ec3b1d] transition-colors line-clamp-1">
              {product.title}
            </h3>
          </Link>
          <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400 line-clamp-2">
            {product.description}
          </p>

          {/* Quick Specifications preview */}
          <div className="mt-4 grid grid-cols-2 gap-y-2 border-t border-slate-100 dark:border-slate-800/80 pt-4 text-[10px] text-slate-500 font-medium">
            {Object.entries(product.specifications).slice(0, 2).map(([key, val]) => (
              <div key={key} className="min-w-0 pr-2">
                <span className="block text-slate-400 text-[9px] uppercase tracking-wider">{key}</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300 truncate block">{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-[#ec3b1d] hover:text-[#ec3b1d] transition-colors"
            title="Quick View"
          >
            <FiEye className="h-4.5 w-4.5" />
          </button>

          <Link
            to={`/product/${product.id}`}
            className="flex-1 flex h-11 items-center justify-center rounded-full bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-semibold text-white transition-colors"
          >
            Details
          </Link>

          <button
            type="button"
            onClick={() => showToast(`Inquiry sent for ${product.title}!`, 'success')}
            className="flex-1 flex h-11 items-center justify-center rounded-full bg-[#ec3b1d] hover:bg-[#c92f14] text-xs font-semibold text-white transition-colors"
          >
            Inquire
          </button>
        </div>
      </div>
    </motion.div>
  )
}
