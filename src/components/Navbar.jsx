import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FiMenu, FiX, FiSearch, FiSun, FiMoon, FiChevronDown, FiHeart, FiActivity } from 'react-icons/fi'
import { GiLightningArc } from 'react-icons/gi'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { useToast } from '../context/ToastContext'
import { categories, products } from '../data/mockData'
import logo from '../assets/logo.png'

export default function Navbar() {
  const { darkMode, toggleTheme, wishlist, compareList, setIsQuoteOpen } = useTheme()
  const { showToast } = useToast()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [productsHovered, setProductsHovered] = useState(false)
  const location = useLocation()

  // Track page scroll depth to transition navbar background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile drawer on route changes
  useEffect(() => {
    setMobileOpen(false)
    setSearchOpen(false)
  }, [location])

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About Us' },
    { to: '/services', label: 'Services' },
    { to: '/projects', label: 'Projects' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/blog', label: 'Blog' },
    { to: '/careers', label: 'Careers' },
    { to: '/contact', label: 'Contact' },
  ]

  // Filtered search results preview
  const searchResults = searchQuery
    ? products.filter(p =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 4)
    : []

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? 'bg-white/90 dark:bg-slate-950/95 shadow-md border-b border-slate-200/50 dark:border-slate-800/60 py-2.5 backdrop-blur-md'
          : 'bg-transparent py-3 text-white'
        }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center sm:-ml-2 lg:-ml-10">
          <img
            src={logo}
            alt="Havron Logo"
            className="h-11 w-auto object-contain transition-transform duration-300 hover:scale-105 sm:h-14 lg:h-20"
          />
        </Link>
        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          {/* Home Link */}
          <NavLink
            to="/"
            className={({ isActive }) =>
              `relative px-1.5 py-1 text-[11px] font-bold uppercase tracking-wider transition ${isActive
                ? 'text-[#ec3b1d]'
                : scrolled
                  ? 'text-slate-700 dark:text-slate-200 hover:text-[#ec3b1d]'
                  : 'text-white hover:text-orange-300'
              }`
            }
          >
            {({ isActive }) => (
              <>
                Home
                {isActive && (
                  <motion.span
                    layoutId="activeUnderline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#ec3b1d]"
                  />
                )}
              </>
            )}
          </NavLink>

          {/* Products Mega-Menu Link */}
          <div
            className="relative"
            onMouseEnter={() => setProductsHovered(true)}
            onMouseLeave={() => setProductsHovered(false)}
          >
            <NavLink
              to="/products"
              className={({ isActive }) =>
                `flex items-center gap-1 px-1.5 py-1 text-[11px] font-bold uppercase tracking-wider transition ${isActive
                  ? 'text-[#ec3b1d]'
                  : scrolled
                    ? 'text-slate-700 dark:text-slate-200 hover:text-[#ec3b1d]'
                    : 'text-white hover:text-orange-300'
                }`
              }
            >
              Products <FiChevronDown className={`h-3 w-3 transition-transform ${productsHovered ? 'rotate-180' : ''}`} />
            </NavLink>

            {/* Mega Menu Drops */}
            <AnimatePresence>
              {productsHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="absolute left-1/2 -translate-x-[40%] top-full mt-3 w-[780px] rounded-[2rem] bg-white dark:bg-slate-900 p-8 shadow-2xl border border-slate-200/50 dark:border-slate-800 text-slate-800 dark:text-slate-200 grid grid-cols-4 gap-8"
                >
                  {/* Category Col 1 */}
                  <div className="col-span-2 space-y-4">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Product Categories</h4>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                      {categories.map((cat) => (
                        <Link
                          key={cat}
                          to={`/products?category=${encodeURIComponent(cat)}`}
                          className="text-xs font-semibold hover:text-[#ec3b1d] transition-colors"
                        >
                          {cat}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Quick Specs Column */}
                  <div className="space-y-4 border-l dark:border-slate-800 pl-6">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Applications</h4>
                    <ul className="space-y-3 text-xs font-semibold">
                      <li><Link to="/services" className="hover:text-[#ec3b1d]">Smart Grid Integration</Link></li>
                      <li><Link to="/services" className="hover:text-[#ec3b1d]">Power Factor Management</Link></li>
                      <li><Link to="/services" className="hover:text-[#ec3b1d]">Electrical Panels Design</Link></li>
                      <li><Link to="/services" className="hover:text-[#ec3b1d]">Human Life Protection</Link></li>
                    </ul>
                  </div>

                  {/* Mega Menu Featured Product Banner */}
                  <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 p-4 border dark:border-slate-800 flex flex-col justify-between">
                    <div>
                      <span className="rounded bg-orange-100 dark:bg-orange-950/40 text-[#ec3b1d] text-[9px] font-extrabold px-2 py-1 uppercase">Best Seller</span>
                      <h4 className="mt-3 text-xs font-bold text-slate-900 dark:text-white line-clamp-2">Havron SafeShield RCCB</h4>
                      <p className="mt-1 text-[10px] text-slate-400 leading-snug">Ensure total safety against shock hazards.</p>
                    </div>
                    <Link to="/product/p6" className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase text-[#ec3b1d] hover:text-[#c92f14]">
                      Explore Now &rarr;
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Standard Navigation Links */}
          {navLinks.slice(1).map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative px-1.5 py-1 text-[11px] font-bold uppercase tracking-wider transition ${isActive
                  ? 'text-[#ec3b1d]'
                  : scrolled
                    ? 'text-slate-700 dark:text-slate-200 hover:text-[#ec3b1d]'
                    : 'text-white hover:text-orange-300'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeUnderline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#ec3b1d]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions Block */}
        <div className="flex items-center gap-1.5 sm:gap-4">
          {/* Wishlist Link */}
          <Link
            to="/products?wishlist=true"
            className={`relative rounded-full p-2 transition hover:bg-slate-100 dark:hover:bg-slate-900/60 ${scrolled ? 'text-slate-700 dark:text-slate-300 hover:text-[#ec3b1d]' : 'text-white hover:text-orange-300'}`}
            title="Wishlist"
          >
            <FiHeart className="h-4.5 w-4.5" />
            {wishlist.length > 0 && (
              <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-[#ec3b1d] text-[9px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Compare Link */}
          <button
            type="button"
            onClick={() => {
              if (compareList.length === 0) {
                showToast('Add products to compare first!', 'info')
              } else {
                showToast('Use the comparison drawer for a side-by-side review.', 'info')
              }
            }}
            className={`relative rounded-full p-2 transition hover:bg-slate-100 dark:hover:bg-slate-900/60 ${scrolled ? 'text-slate-700 dark:text-slate-300 hover:text-[#ec3b1d]' : 'text-white hover:text-orange-300'}`}
            title="Compare List"
          >
            <FiActivity className="h-4.5 w-4.5" />
            {compareList.length > 0 && (
              <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-[#ec3b1d] text-[9px] font-bold text-white">
                {compareList.length}
              </span>
            )}
          </button>

          {/* Search Trigger */}
          <button
            type="button"
            onClick={() => setSearchOpen(prev => !prev)}
            className={`rounded-full p-1.5 sm:p-2 transition hover:bg-slate-100 dark:hover:bg-slate-900/60 ${scrolled ? 'text-slate-700 dark:text-slate-300 hover:text-[#ec3b1d]' : 'text-white hover:text-orange-300'}`}
            title="Search Catalogue"
          >
            <FiSearch className="h-4.5 w-4.5" />
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className={`rounded-full p-1.5 sm:p-2 transition hover:bg-slate-100 dark:hover:bg-slate-900/60 ${scrolled ? 'text-slate-700 dark:text-slate-300 hover:text-[#ec3b1d]' : 'text-white hover:text-orange-300'}`}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <FiSun className="h-4.5 w-4.5" /> : <FiMoon className="h-4.5 w-4.5" />}
          </button>

          {/* Inquiry / Quote Trigger */}
          <button
            type="button"
            onClick={() => setIsQuoteOpen(true)}
            className="hidden sm:flex items-center gap-1.5 rounded-full bg-[#ec3b1d] hover:bg-[#c92f14] px-5 py-2 text-[10px] font-black uppercase tracking-wider text-white shadow-lg transition-all"
          >
            <GiLightningArc className="h-3.5 w-3.5 animate-pulse" /> Get Quote
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(prev => !prev)}
            className={`rounded-xl border border-slate-200/20 p-2 lg:hidden ${scrolled ? 'text-slate-700 dark:text-slate-300' : 'text-white'}`}
          >
            {mobileOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Slide-Down Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="absolute left-0 right-0 top-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 overflow-hidden shadow-xl text-slate-800 dark:text-slate-200"
          >
            <div className="mx-auto max-w-3xl px-4 py-6">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search MCBs, capacitors, panels..."
                  className="w-full rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-6 py-3.5 pl-12 text-sm outline-none focus:border-[#ec3b1d] dark:focus:border-[#ec3b1d] text-slate-900 dark:text-white"
                  autoFocus
                />
                <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white text-xs font-bold"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Search Results Preview */}
              {searchQuery && (
                <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800/80">
                  {searchResults.length > 0 ? (
                    searchResults.map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.id}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between py-3 px-2 hover:bg-slate-50 dark:hover:bg-slate-950 rounded-xl transition"
                      >
                        <div className="flex items-center gap-3">
                          <img src={product.image} alt={product.title} className="h-10 w-10 object-contain bg-white rounded border p-0.5" />
                          <div>
                            <p className="text-xs font-bold text-slate-900 dark:text-white">{product.title}</p>
                            <span className="text-[9px] uppercase tracking-wider text-slate-400">{product.category}</span>
                          </div>
                        </div>
                        <FiChevronDown className="-rotate-90 text-slate-400" />
                      </Link>
                    ))
                  ) : (
                    <p className="text-xs text-slate-500 py-3 text-center">No products found matching "{searchQuery}"</p>
                  )}
                  {searchResults.length > 0 && (
                    <Link
                      to={`/products?search=${encodeURIComponent(searchQuery)}`}
                      onClick={() => setSearchOpen(false)}
                      className="block text-center py-2 text-xs font-bold text-[#ec3b1d] hover:text-[#c92f14] pt-4"
                    >
                      View all matching products &rarr;
                    </Link>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sliding Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed inset-y-0 right-0 z-40 w-full max-w-xs bg-white dark:bg-slate-900 shadow-2xl border-l dark:border-slate-800 flex flex-col justify-between"
          >
            {/* Header placeholder space */}
            <div className="px-6 py-6 border-b dark:border-slate-800 flex items-center justify-between mt-16">
              <span className="text-sm font-black text-slate-900 dark:text-white tracking-widest uppercase">Navigation</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            {/* Menu Links */}
            <nav className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-5">
              <NavLink
                to="/products"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `text-sm font-bold uppercase tracking-wider ${isActive ? 'text-[#ec3b1d]' : 'text-slate-800 dark:text-slate-200'}`
                }
              >
                Product Catalogue
              </NavLink>

              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `text-sm font-bold uppercase tracking-wider ${isActive ? 'text-[#ec3b1d]' : 'text-slate-800 dark:text-slate-200'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Footer buttons */}
            <div className="p-6 border-t dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  setIsQuoteOpen(true)
                }}
                className="w-full rounded-full bg-[#ec3b1d] hover:bg-[#c92f14] py-3 text-center text-xs font-bold uppercase tracking-wider text-white shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <GiLightningArc /> Get Free Quote
              </button>

              <div className="flex justify-between items-center text-xs font-semibold text-slate-400">
                <span>Theme Mode</span>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="rounded-full bg-white dark:bg-slate-800 border dark:border-slate-700 px-3 py-1 text-slate-800 dark:text-white"
                >
                  {darkMode ? 'Light' : 'Dark'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}