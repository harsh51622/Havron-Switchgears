import { useParams, Link } from 'react-router-dom'
import { useState, useMemo } from 'react'
import { FiDownload, FiCheck, FiMail, FiPhone, FiFileText, FiBookmark, FiActivity } from 'react-icons/fi'
import Breadcrumbs from '../components/common/Breadcrumbs'
import ProductCard from '../components/products/ProductCard'
import { products } from '../data/mockData'
import { useToast } from '../context/ToastContext'
import { useTheme } from '../context/ThemeContext'

export default function ProductDetails() {
  const { id } = useParams()
  const { showToast } = useToast()
  const { toggleWishlist, isInWishlist, addToCompare, isInCompare } = useTheme()

  // Find current product
  const product = useMemo(() => {
    return products.find(p => p.id === id) || products[0]
  }, [id])

  // Form state
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', qty: '10', message: '' })

  // Find related products in same category
  const similarProducts = useMemo(() => {
    return products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3)
  }, [product])

  const handleSubmit = (e) => {
    e.preventDefault()
    showToast(`Inquiry sent for ${product.title}! Estimators will contact you shortly.`, 'success')
    setFormData({ name: '', email: '', phone: '', company: '', qty: '10', message: '' })
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleDownload = (doc) => {
    showToast(`Downloading ${product.title} ${doc}...`, 'success')
    setTimeout(() => {
      window.open('https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', '_blank')
    }, 1000)
  }

  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen pt-20">
      <Breadcrumbs />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Core Product Grid */}
        <div className="grid gap-12 lg:grid-cols-2">
          
          {/* Left: Product Image Column with Hover Zoom */}
          <div className="flex flex-col gap-6">
            <div className="overflow-hidden rounded-[2.5rem] bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 p-8 flex items-center justify-center h-[420px] relative group cursor-crosshair">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-80 w-auto object-contain transition-transform duration-500 group-hover:scale-125 bg-white dark:bg-slate-950 p-4 rounded-3xl border dark:border-slate-850 shadow-inner"
              />
              <span className="absolute bottom-6 right-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-white/80 dark:bg-slate-950/80 px-4 py-1.5 rounded-full border dark:border-slate-800">
                Hover to zoom
              </span>
            </div>

            {/* Quick Actions */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => {
                  toggleWishlist(product)
                  showToast(isInWishlist(product.id) ? 'Removed from Wishlist' : 'Added to Wishlist!', 'success')
                }}
                className={`flex-1 rounded-2xl border px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition flex items-center justify-center gap-2 ${
                  isInWishlist(product.id)
                    ? 'border-[#ec3b1d] text-[#ec3b1d]'
                    : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#ec3b1d]'
                }`}
              >
                <FiBookmark /> {isInWishlist(product.id) ? 'Bookmarked' : 'Add to Wishlist'}
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCompare(product)
                }}
                className={`flex-1 rounded-2xl border px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition flex items-center justify-center gap-2 ${
                  isInCompare(product.id)
                    ? 'border-orange-500 text-orange-500'
                    : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-orange-500'
                }`}
              >
                <FiActivity /> Compare
              </button>
            </div>
          </div>

          {/* Right: Technical specifications and details */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="rounded bg-orange-100 dark:bg-orange-950/40 text-[#ec3b1d] text-[10px] font-black tracking-widest uppercase px-3 py-1.5">
                {product.category}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold sm:text-5xl text-slate-900 dark:text-white leading-tight tracking-tight">
                {product.title}
              </h1>
              <p className="mt-2 text-sm text-slate-400 font-semibold">{product.brand} Range | Rated 5 Stars (★ {product.rating})</p>

              <p className="mt-6 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                {product.description}
              </p>

              {/* Technical Spec Table */}
              <div className="mt-8">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b dark:border-slate-800 pb-3">Technical Specifications</h3>
                <div className="mt-4 border dark:border-slate-800 rounded-[1.75rem] overflow-hidden">
                  <table className="w-full text-xs sm:text-sm text-left">
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                      {Object.entries(product.specifications).map(([key, val]) => (
                        <tr key={key}>
                          <td className="px-5 py-3 font-bold text-slate-450 uppercase bg-slate-50/50 dark:bg-slate-950/20 w-1/2 text-xs">{key}</td>
                          <td className="px-5 py-3 text-slate-800 dark:text-slate-200 font-semibold">{val}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Downloads Block */}
            <div className="mt-8 border-t dark:border-slate-800 pt-6 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => handleDownload('Datasheet')}
                className="rounded-full bg-slate-900 hover:bg-slate-800 dark:bg-slate-850 dark:hover:bg-slate-850 text-white px-5 py-3 text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition"
              >
                <FiFileText /> Download Datasheet
              </button>
              <button
                type="button"
                onClick={() => handleDownload('Brochure')}
                className="rounded-full border border-slate-200 dark:border-slate-800 hover:border-[#ec3b1d] hover:text-[#ec3b1d] text-slate-700 dark:text-slate-300 px-5 py-3 text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all"
              >
                <FiDownload /> Catalogue PDF
              </button>
            </div>
          </div>
        </div>

        {/* Features & Benefits details */}
        <div className="mt-20 grid gap-10 md:grid-cols-2">
          {/* Features */}
          <div className="bg-slate-50 dark:bg-slate-900 rounded-[2.5rem] border dark:border-slate-850 p-8">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Key Engineering Features</h3>
            <ul className="space-y-4">
              {product.features.map((feat, i) => (
                <li key={i} className="flex gap-3 items-start text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/30 text-emerald-500 mt-0.5">
                    <FiCheck className="h-3.5 w-3.5" />
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Benefits */}
          <div className="bg-slate-50 dark:bg-slate-900 rounded-[2.5rem] border dark:border-slate-850 p-8">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Client Operational Benefits</h3>
            <ul className="space-y-4">
              {product.benefits.map((ben, i) => (
                <li key={i} className="flex gap-3 items-start text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-950/30 text-[#ec3b1d] mt-0.5">
                    <FiCheck className="h-3.5 w-3.5" />
                  </span>
                  <span>{ben}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Large Quote Form */}
        <div className="mt-20 bg-slate-950 text-white rounded-[2.5rem] p-8 sm:p-12 relative overflow-hidden border border-white/5">
          <div className="absolute inset-0 bg-dot-pattern opacity-10" />
          <div className="relative z-10 grid gap-10 lg:grid-cols-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-orange-400">Estimators Desk</span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight leading-tight">Request an official tender quote</h2>
              <p className="mt-4 text-xs sm:text-sm text-slate-400 leading-relaxed">
                Submit this quick request including estimated quantities. Our estimators will draw up an official supply contract schedule matching corporate procurement policies.
              </p>
              <div className="mt-8 space-y-4 text-xs text-slate-400">
                <div className="flex items-center gap-3"><FiPhone className="text-[#ec3b1d]" /><span>+91 98765 43210</span></div>
                <div className="flex items-center gap-3"><FiMail className="text-[#ec3b1d]" /><span>estimates@havron.com</span></div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-slate-800">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-xs outline-none text-white focus:border-[#ec3b1d]"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Corporate Email"
                  required
                  className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-xs outline-none text-white focus:border-[#ec3b1d]"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  required
                  className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-xs outline-none text-white focus:border-[#ec3b1d]"
                />
                <input
                  type="number"
                  name="qty"
                  value={formData.qty}
                  onChange={handleChange}
                  placeholder="Quantity (e.g. 50)"
                  min="1"
                  required
                  className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-xs outline-none text-white focus:border-[#ec3b1d]"
                />
              </div>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Details of your requirement (specifications, curve details)..."
                rows="4"
                required
                className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-xs outline-none text-white focus:border-[#ec3b1d]"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#ec3b1d] hover:bg-[#c92f14] py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors"
              >
                Submit Estimate Request
              </button>
            </form>
          </div>
        </div>

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <div className="mt-20">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mb-8">Related Products</h3>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {similarProducts.map((p) => (
                <ProductCard key={p.id} product={p} onQuickView={products => showToast(products.title, 'info')} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
