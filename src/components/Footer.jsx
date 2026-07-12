import { Link } from 'react-router-dom'
import { FiInstagram, FiFacebook, FiLinkedin, FiMail, FiMapPin, FiPhone, FiDownload } from 'react-icons/fi'
import { useState } from 'react'
import { useToast } from '../context/ToastContext'
import { categories } from '../data/mockData'

export default function Footer() {
  const { showToast } = useToast()
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email.trim()) {
      showToast('Thank you for subscribing to our newsletter!', 'success')
      setEmail('')
    }
  }

  const handleDownload = (fileType) => {
    showToast(`Downloading Havron Switchgears ${fileType}...`, 'success')
    // Simulate catalog download
    setTimeout(() => {
      window.open('https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', '_blank')
    }, 1000)
  }

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-300">
      {/* Top Newsletter Grid */}
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:px-8 border-b border-slate-800/80 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="text-xl font-bold text-white tracking-tight">Stay updated with engineering innovations</h3>
          <p className="mt-2 text-sm text-slate-400">Subscribe to our quarterly newsletter for products, technical releases, and safety guidelines.</p>
        </div>
        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your corporate email"
            required
            className="flex-1 rounded-full bg-slate-900 border border-slate-800 px-5 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-[#ec3b1d]"
          />
          <button
            type="submit"
            className="rounded-full bg-[#ec3b1d] hover:bg-[#c92f14] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>

      {/* Main Footer Links */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* About column */}
        <div className="space-y-6">
          <Link to="/" className="text-2xl font-black tracking-widest text-white">
            HAVRON<span className="text-[#ec3b1d]">.</span>
          </Link>
          <p className="text-sm leading-relaxed text-slate-400">
            Delivering high-efficiency, certified low-voltage switchgears, capacitors, and modular distribution systems for smart industries and safe workspaces nationwide.
          </p>
          <div className="flex gap-3">
            <a href="https://instagram.com" className="rounded-full bg-slate-900 border border-slate-800 p-2.5 hover:border-[#ec3b1d] hover:text-[#ec3b1d] transition-colors"><FiInstagram /></a>
            <a href="https://facebook.com" className="rounded-full bg-slate-900 border border-slate-800 p-2.5 hover:border-[#ec3b1d] hover:text-[#ec3b1d] transition-colors"><FiFacebook /></a>
            <a href="https://linkedin.com" className="rounded-full bg-slate-900 border border-slate-800 p-2.5 hover:border-[#ec3b1d] hover:text-[#ec3b1d] transition-colors"><FiLinkedin /></a>
          </div>
        </div>

        {/* Products column */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-white">Product Lines</h4>
          <ul className="mt-5 space-y-2.5 text-sm font-semibold">
            {categories.slice(0, 5).map((cat) => (
              <li key={cat}>
                <Link to={`/products?category=${encodeURIComponent(cat)}`} className="text-slate-400 hover:text-[#ec3b1d] transition-colors">
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick links & PDF downloads */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-white">Resources</h4>
          <ul className="mt-5 space-y-2.5 text-sm font-semibold">
            <li><Link to="/about" className="text-slate-400 hover:text-[#ec3b1d] transition-colors">About Story</Link></li>
            <li><Link to="/services" className="text-slate-400 hover:text-[#ec3b1d] transition-colors">Services & AMC</Link></li>
            <li><Link to="/projects" className="text-slate-400 hover:text-[#ec3b1d] transition-colors">Completed Projects</Link></li>
            <li><Link to="/careers" className="text-slate-400 hover:text-[#ec3b1d] transition-colors">Careers at Havron</Link></li>
            <li className="pt-2">
              <button
                type="button"
                onClick={() => handleDownload('Catalogue')}
                className="flex items-center gap-1.5 text-xs text-[#ec3b1d] hover:text-white font-extrabold uppercase tracking-wide"
              >
                <FiDownload /> Product Catalogue
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleDownload('Brochure')}
                className="flex items-center gap-1.5 text-xs text-[#ec3b1d] hover:text-white font-extrabold uppercase tracking-wide"
              >
                <FiDownload /> Company Brochure
              </button>
            </li>
          </ul>
        </div>

        {/* Address and Contacts */}
        <div className="space-y-5">
          <h4 className="text-xs font-bold uppercase tracking-widest text-white">HQ Information</h4>
          <div className="space-y-3.5 text-sm text-slate-400">
            <div className="flex gap-3">
              <FiMapPin className="text-[#ec3b1d] h-5 w-5 shrink-0 mt-0.5" />
              <span>SP-4, Phase III, RIICO Industrial Area, Mansarovar, Jaipur - 302020</span>
            </div>
            <div className="flex items-center gap-3">
              <FiPhone className="text-[#ec3b1d]" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-3">
              <FiMail className="text-[#ec3b1d]" />
              <span>info@havron.com</span>
            </div>
          </div>
          <div className="border-t border-slate-800/80 pt-4 text-xs">
            <p className="font-semibold text-white">Business Hours:</p>
            <p className="mt-1 text-slate-500">Mon - Sat: 9:00 AM - 6:00 PM <br /> Sunday: Closed</p>
          </div>
        </div>
      </div>

      {/* Bottom copyright info */}
      <div className="bg-slate-950/80 py-6 border-t border-slate-900/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-semibold uppercase tracking-wider">
          <p>&copy; {new Date().getFullYear()} Havron Switchgears. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-slate-300">Privacy Policy</Link>
            <Link to="/terms-conditions" className="hover:text-slate-300">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
