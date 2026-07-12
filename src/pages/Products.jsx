import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FiFilter, FiX, FiSearch, FiSliders, FiList, FiGrid } from 'react-icons/fi'
import Breadcrumbs from '../components/common/Breadcrumbs'
import ProductCard from '../components/products/ProductCard'
import QuickViewModal from '../components/products/QuickViewModal'
import SkeletonLoader from '../components/common/SkeletonLoader'
import { products, categories } from '../data/mockData'
import { useTheme } from '../context/ThemeContext'

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { wishlist } = useTheme()

  // State filters
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [selectedCats, setSelectedCats] = useState(() => {
    const cat = searchParams.get('category')
    return cat ? [cat] : []
  })
  const [selectedBrands, setSelectedBrands] = useState([])
  const [maxPrice, setMaxPrice] = useState(15000)
  const [sortBy, setSortBy] = useState('popular')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [loading, setLoading] = useState(false)
  const [viewMode, setViewMode] = useState('grid') // grid or list
  const [showFiltersMobile, setShowFiltersMobile] = useState(false)

  // Listen to URL search param changes
  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat) {
      setSelectedCats([cat])
    }
    const q = searchParams.get('search')
    if (q) {
      setSearch(q)
    }
  }, [searchParams])

  // Get list of unique brands
  const brands = useMemo(() => {
    return Array.from(new Set(products.map(p => p.brand)))
  }, [])

  // Simulate skeleton load on filter changes
  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 550)
    return () => clearTimeout(timer)
  }, [search, selectedCats, selectedBrands, maxPrice, sortBy, searchParams])

  // Filtered and sorted products calculation
  const filteredProducts = useMemo(() => {
    let result = [...products]

    // 1. Wishlist parameter toggle
    if (searchParams.get('wishlist') === 'true') {
      return wishlist
    }

    // 2. Search text
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      )
    }

    // 3. Category filters
    if (selectedCats.length > 0) {
      result = result.filter(p => selectedCats.includes(p.category))
    }

    // 4. Brand filters
    if (selectedBrands.length > 0) {
      result = result.filter(p => selectedBrands.includes(p.brand))
    }

    // 5. Price filter
    result = result.filter(p => p.price <= maxPrice)

    // 6. Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating)
    }

    return result
  }, [search, selectedCats, selectedBrands, maxPrice, sortBy, searchParams, wishlist])

  // Pagination bounds calculation
  const itemsPerPage = 6
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredProducts.slice(start, start + itemsPerPage)
  }, [filteredProducts, currentPage])

  const toggleCategory = (cat) => {
    setSelectedCats(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    )
    setCurrentPage(1)
  }

  const toggleBrand = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    )
    setCurrentPage(1)
  }

  const resetFilters = () => {
    setSearch('')
    setSelectedCats([])
    setSelectedBrands([])
    setMaxPrice(15000)
    setSortBy('popular')
    setSearchParams({})
    setCurrentPage(1)
  }

  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen pt-20">
      <Breadcrumbs />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Filters Sidebar (Desktop) */}
          <aside className="hidden lg:block w-64 shrink-0 space-y-8">
            <div className="flex items-center justify-between border-b dark:border-slate-800 pb-4">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                <FiSliders className="text-[#ec3b1d]" /> Filters
              </h3>
              <button
                type="button"
                onClick={resetFilters}
                className="text-[10px] uppercase font-bold text-[#ec3b1d] hover:underline"
              >
                Reset All
              </button>
            </div>

            {/* Search Input */}
            <div className="space-y-2.5">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Search</h4>
              <div className="relative">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value)
                    setCurrentPage(1)
                  }}
                  placeholder="Keyword search..."
                  className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-4 py-2.5 pl-10 text-xs outline-none focus:border-[#ec3b1d] dark:focus:border-[#ec3b1d] text-slate-800 dark:text-white"
                />
                <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
              </div>
            </div>

            {/* Categories */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Categories</h4>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                {categories.map((cat) => (
                  <label key={cat} className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCats.includes(cat)}
                      onChange={() => toggleCategory(cat)}
                      className="rounded border-slate-300 dark:border-slate-800 text-[#ec3b1d] focus:ring-[#ec3b1d]"
                    />
                    <span>{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Brands */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Brands</h4>
              <div className="space-y-2">
                {brands.map((brand) => (
                  <label key={brand} className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="rounded border-slate-300 dark:border-slate-800 text-[#ec3b1d] focus:ring-[#ec3b1d]"
                    />
                    <span>{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Max Price (INR)</h4>
              <input
                type="range"
                min="100"
                max="15000"
                step="200"
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(parseInt(e.target.value, 10))
                  setCurrentPage(1)
                }}
                className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#ec3b1d]"
              />
              <div className="flex justify-between text-[11px] font-extrabold text-[#ec3b1d]">
                <span>₹100</span>
                <span>₹{maxPrice.toLocaleString()}</span>
              </div>
            </div>
          </aside>

          {/* Product Grid Area */}
          <main className="flex-1">
            {/* Top Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b dark:border-slate-800 pb-5">
              <div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                  {searchParams.get('wishlist') === 'true' ? 'My Bookmarked Wishlist' : 'Products Catalogue'}
                </h2>
                <p className="text-xs text-slate-400 mt-1">Showing {filteredProducts.length} premium products</p>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-auto">
                {/* Mobile filters open trigger */}
                <button
                  type="button"
                  onClick={() => setShowFiltersMobile(true)}
                  className="lg:hidden flex items-center gap-1.5 rounded-full border dark:border-slate-800 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-300"
                >
                  <FiFilter /> Filters
                </button>

                {/* Sorting */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 outline-none focus:border-[#ec3b1d]"
                >
                  <option value="popular">Popularity</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Rating</option>
                </select>
              </div>
            </div>

            {/* Catalogue Items Grid */}
            <div className="mt-8">
              {loading ? (
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  <SkeletonLoader type="card" count={3} />
                </div>
              ) : paginatedProducts.length > 0 ? (
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} onQuickView={setSelectedProduct} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/20 rounded-[2rem] border border-dashed dark:border-slate-800">
                  <p className="text-slate-500 text-sm">No products found matching your current filter choices.</p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-4 rounded-full bg-[#ec3b1d] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#c92f14] transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && !loading && (
              <nav className="mt-12 flex justify-center items-center gap-2.5">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  className="rounded-xl border dark:border-slate-800 px-4 py-2.5 text-xs font-bold uppercase text-slate-500 hover:text-[#ec3b1d] disabled:opacity-30 disabled:hover:text-slate-500 transition-colors"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCurrentPage(i + 1)}
                    className={`h-9 w-9 rounded-xl text-xs font-bold ${currentPage === i + 1 ? 'bg-[#ec3b1d] text-white shadow-md' : 'border dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-[#ec3b1d] hover:text-[#ec3b1d] transition-all'}`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  className="rounded-xl border dark:border-slate-800 px-4 py-2.5 text-xs font-bold uppercase text-slate-500 hover:text-[#ec3b1d] disabled:opacity-30 disabled:hover:text-slate-500 transition-colors"
                >
                  Next
                </button>
              </nav>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filters Drawer Overlay */}
      {showFiltersMobile && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 p-4 flex justify-end">
          <div className="w-full max-w-xs bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl overflow-y-auto space-y-6">
            <div className="flex items-center justify-between border-b dark:border-slate-800 pb-3">
              <h3 className="font-extrabold text-slate-900 dark:text-white">Mobile Filters</h3>
              <button type="button" onClick={() => setShowFiltersMobile(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white"><FiX className="h-5 w-5" /></button>
            </div>

            {/* Mobile Categories Checkboxes */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Categories</h4>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <label key={cat} className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                    <input
                      type="checkbox"
                      checked={selectedCats.includes(cat)}
                      onChange={() => toggleCategory(cat)}
                      className="rounded border-slate-300 text-[#ec3b1d]"
                    />
                    <span>{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Mobile Brands Checkboxes */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Brands</h4>
              <div className="space-y-2">
                {brands.map((brand) => (
                  <label key={brand} className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="rounded border-slate-300 text-[#ec3b1d]"
                    />
                    <span>{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowFiltersMobile(false)}
              className="w-full rounded-full bg-[#ec3b1d] py-3 text-xs font-bold uppercase tracking-wider text-white"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}

      {/* Quick View Modal Overlay */}
      {selectedProduct && (
        <QuickViewModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </div>
  )
}
