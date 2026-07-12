import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CustomCursor from './components/common/CustomCursor'
import ScrollProgressBar from './components/common/ScrollProgressBar'
import BackToTop from './components/common/BackToTop'
import WhatsAppButton from './components/common/WhatsAppButton'
import CallButton from './components/common/CallButton'
import Chatbot from './components/common/Chatbot'
import CookieBanner from './components/common/CookieBanner'
import CompareDrawer from './components/products/CompareDrawer'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import { ToastProvider } from './context/ToastContext'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Projects from './pages/Projects'
import Gallery from './pages/Gallery'
import Blog from './pages/Blog'
import Careers from './pages/Careers'
import Contact from './pages/Contact'
import ComingSoon from './pages/ComingSoon'
import Maintenance from './pages/Maintenance'
import NotFound from './pages/NotFound'

function AppShell() {
  const { isQuoteOpen, setIsQuoteOpen } = useTheme()

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <CustomCursor />
      <ScrollProgressBar />
      <BackToTop />
      <WhatsAppButton />
      <CallButton />
      <Chatbot />
      <CookieBanner />
      <CompareDrawer />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/coming-soon" element={<ComingSoon />} />
        <Route path="/maintenance" element={<Maintenance />} />
        <Route path="/privacy-policy" element={<ComingSoon />} />
        <Route path="/terms-conditions" element={<ComingSoon />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />

      {isQuoteOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 px-4 py-6 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-[2rem] border border-slate-200/70 bg-white p-7 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.35em] text-[#ec3b1d]">Request a Quote</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">Tell us about your project</h2>
              </div>
              <button type="button" onClick={() => setIsQuoteOpen(false)} className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-800">×</button>
            </div>
            <form className="mt-6 space-y-4">
              <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#ec3b1d] dark:border-slate-800 dark:bg-slate-950" placeholder="Your Name" required />
              <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#ec3b1d] dark:border-slate-800 dark:bg-slate-950" placeholder="Phone Number" required />
              <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#ec3b1d] dark:border-slate-800 dark:bg-slate-950" placeholder="Email" required />
              <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#ec3b1d] dark:border-slate-800 dark:bg-slate-950" placeholder="Which product or solution?" required />
              <button type="button" onClick={() => setIsQuoteOpen(false)} className="w-full rounded-full bg-[#ec3b1d] px-4 py-3 font-semibold text-white transition hover:bg-[#c92f14]">Submit Request</button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </ToastProvider>
    </ThemeProvider>
  )
}
