import { useMemo, useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import HeroSection from '../components/HeroSection'
import ProductCard from '../components/products/ProductCard'
import QuickViewModal from '../components/products/QuickViewModal'
import { FiArrowRight, FiShield, FiCpu, FiAward, FiTruck, FiChevronDown, FiMail, FiMapPin, FiPhone, FiCheck } from 'react-icons/fi'
import { GiLightningArc } from 'react-icons/gi'
import { products, categories, blogs, testimonials, faqs, industries, certificates } from '../data/mockData'
import { useToast } from '../context/ToastContext'
import { useTheme } from '../context/ThemeContext'

// Import Swiper styling
import 'swiper/css'
import 'swiper/css/pagination'

// Count-Up Animation Component
function Counter({ value, duration = 1.5 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  useEffect(() => {
    if (inView) {
      let start = 0
      const end = parseInt(value, 10)
      if (start === end) return

      const totalMiliseconds = duration * 1000
      const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 10)

      const timer = setInterval(() => {
        start += Math.ceil(end / 100)
        if (start >= end) {
          start = end
          clearInterval(timer)
        }
        setCount(start)
      }, incrementTime)

      return () => clearInterval(timer)
    }
  }, [inView, value, duration])

  return <span ref={ref}>{count}</span>
}

// FAQ Accordion Row Component
function FaqAccordionItem({ faq }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className="border-b border-slate-200 dark:border-slate-800 py-4">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left font-bold text-slate-900 dark:text-white"
      >
        <span className="text-sm sm:text-base">{faq.question}</span>
        <FiChevronDown className={`h-5 w-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-[#ec3b1d]' : ''}`} />
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed mt-2"
      >
        <p className="pb-2">{faq.answer}</p>
      </motion.div>
    </div>
  )
}

export default function Home() {
  const { showToast } = useToast()
  const { setIsQuoteOpen } = useTheme()
  const [activeCategory, setActiveCategory] = useState('MCB')
  const [selectedProduct, setSelectedProduct] = useState(null)

  const featuredCategories = useMemo(() => {
    const available = categories.filter((cat) => products.some((product) => product.category === cat))
    return available.length > 0 ? available.slice(0, 6) : ['MCB', 'RCCB', 'Switches']
  }, [])

  useEffect(() => {
    if (featuredCategories.length <= 1) return

    const interval = window.setInterval(() => {
      setActiveCategory((current) => {
        const currentIndex = featuredCategories.indexOf(current)
        const nextIndex = (currentIndex + 1) % featuredCategories.length
        return featuredCategories[nextIndex]
      })
    }, 4000)

    return () => window.clearInterval(interval)
  }, [featuredCategories])

  const featuredProducts = useMemo(() => {
    const matched = products.filter((product) => product.category === activeCategory)
    if (matched.length >= 2) return matched.slice(0, 2)

    const fallback = products.filter((product) => product.category !== activeCategory).slice(0, 2 - matched.length)
    return [...matched, ...fallback]
  }, [activeCategory])

  const stats = [
    { value: "12", suffix: "M+", label: "Units Sold Yearly" },
    { value: "250", suffix: "+", label: "Authorized Dealers" },
    { value: "45", suffix: "+", label: "Industrial Projects Completed" },
    { value: "24", suffix: "/7", label: "Engineering Hotline Support" },
  ]

  const features = [
    { title: 'Rigorous routine testing', icon: FiShield, description: 'Every single breaker is calibrated on computerized automatic tripping setups.' },
    { title: 'Smart Grid Ready', icon: FiCpu, description: 'Products are integrated with IoT capabilities to support energy analytics.' },
    { title: 'National MEP Partner', icon: FiAward, description: 'Specified by leading builders, contractors and architects across the states.' },
    { title: 'Responsive Logistics', icon: FiTruck, description: 'Swift execution loops to prevent site delays and project backlogs.' },
  ]

  const clientLogos = [
    "ABB Group", "Siemens", "Schneider Electric", "Legrand", "L&T Electricals", "Havells"
  ]

  return (
    <div className="bg-white dark:bg-slate-950">
      {/* Premium Hero Slider */}
      <HeroSection />

      {/* Intro Section */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 bg-grid-pattern relative">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-bold uppercase tracking-widest text-[#ec3b1d]">Havron Switchgears</span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-5xl leading-tight tracking-tight">
              Pioneering electrical safety with heavy-duty switchgear technology
            </h2>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              For over a decade, Havron Switchgears has manufactured high-quality circuit breakers, distribution boards, capacitors, and selector controls. We combine advanced machinery calibration, pure electrolytic copper components, and flame-retardant materials to guarantee total safety for homes and heavy manufacturing.
            </p>
            <div className="mt-8 flex gap-4">
              <Link to="/about" className="rounded-full bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors">
                Our Story
              </Link>
              <button
                type="button"
                onClick={() => {
                  showToast('Downloading Havron Switchgears Catalogue...', 'success')
                  window.open('https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', '_blank')
                }}
                className="flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-850 px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 hover:border-[#ec3b1d] hover:text-[#ec3b1d] transition-all"
              >
                Catalogue <FiArrowRight />
              </button>
            </div>
          </motion.div>

          {/* Interactive Categories Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-[2.5rem] bg-slate-50 dark:bg-slate-900 p-8 border dark:border-slate-850 shadow-sm"
          >
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Product Categories</h3>
            <p className="text-xs text-slate-400 mt-1">Explore our diverse lines of electrical utilities</p>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {categories.slice(0, 9).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-2xl px-4 py-3.5 text-center text-xs font-bold transition-all border ${
                    activeCategory === cat
                      ? 'bg-[#ec3b1d] border-transparent text-white shadow-lg shadow-orange-950/30'
                      : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200/60 dark:border-slate-800 hover:border-[#ec3b1d]/40'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Link to="/products" className="inline-flex items-center gap-1 text-xs font-bold text-[#ec3b1d] uppercase tracking-wider hover:text-[#c92f14]">
                Browse all products &rarr;
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products Auto Slider */}
      <section className="border-y border-slate-200/50 bg-slate-50 py-20 dark:border-slate-800/40 dark:bg-slate-900/30 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#ec3b1d]">Featured Selection</span>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
                Recommended in {activeCategory}
              </h2>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                {featuredProducts.length} curated products • auto-rotating every 4 seconds
              </p>
            </div>

            <div className="flex items-center gap-3 self-start md:self-auto">
              <div className="rounded-full border border-[#ec3b1d]/20 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#ec3b1d] shadow-sm dark:bg-slate-900">
                {activeCategory}
              </div>
              <Link to={`/products?category=${encodeURIComponent(activeCategory)}`} className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#ec3b1d] transition hover:underline">
                View Category <FiArrowRight />
              </Link>
            </div>
          </div>

          <div className="mt-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 gap-6 md:grid-cols-2"
              >
                {featuredProducts.map((product) => (
                  <div key={product.id} className="h-full">
                    <ProductCard product={product} onQuickView={setSelectedProduct} />
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ec3b1d]">Engineering Benchmarks</span>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-5xl leading-tight">
            Why leading consultants choose Havron
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-500">
            We operate fully equipped multi-acre factories to manufacture products conforming to international ASTA and IEC standards.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feat) => {
            const Icon = feat.icon
            return (
              <div key={feat.title} className="rounded-3xl border border-slate-200/60 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm hover:border-[#ec3b1d]/20 transition-all hover:shadow-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 dark:bg-orange-950/20 text-[#ec3b1d]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-lg font-bold text-slate-900 dark:text-white">{feat.title}</h3>
                <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{feat.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Company Statistics with Animated Counters */}
      <section className="bg-slate-950 py-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(236,59,29,0.25),_transparent_40%)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-8 grid-cols-2 lg:grid-cols-4 relative z-10 text-center">
          {stats.map((stat, i) => (
            <div key={i} className="space-y-2">
              <div className="text-4xl font-extrabold sm:text-6xl text-[#ec3b1d]">
                <Counter value={stat.value} />
                {stat.suffix}
              </div>
              <p className="text-xs uppercase tracking-widest font-semibold text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications & Compliances */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ec3b1d]">Quality Assurance</span>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-5xl leading-tight">
            Certified by Leading Labs
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-500">
            All our switchgears, breakers, and capacitors are certified for load-endurance and safety tolerances by reputable testing bodies.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certificates.map((cert) => (
            <div key={cert.title} className="rounded-3xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 p-6 flex flex-col justify-between">
              <div>
                <span className="rounded bg-emerald-100 dark:bg-emerald-950/40 text-emerald-500 text-[10px] font-bold px-2.5 py-1 flex w-fit items-center gap-1 uppercase">
                  <FiCheck /> Certified
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">{cert.title}</h3>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{cert.authority}</p>
              </div>
              <span className="mt-6 text-[10px] font-black uppercase text-slate-400 border-t dark:border-slate-800 pt-4 block">
                {cert.code}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="bg-slate-50 dark:bg-slate-900/30 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#ec3b1d]">Application Areas</span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-5xl leading-tight">
              Powering Key Sectors
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind) => (
              <div key={ind.name} className="group relative overflow-hidden rounded-[2rem] bg-white dark:bg-slate-900 shadow-sm border dark:border-slate-850 flex flex-col h-[320px] justify-between p-6 hover:-translate-y-1.5 transition-all">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 z-10" />
                <img src={ind.image} alt={ind.name} className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="relative z-20 text-white flex flex-col justify-end h-full">
                  <h3 className="text-lg font-bold">{ind.name}</h3>
                  <p className="mt-2 text-xs text-slate-300 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-350">{ind.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Logo Slider */}
      <section className="py-16 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 border-b dark:border-slate-850">
        <h4 className="text-center text-[10px] font-black uppercase tracking-widest text-slate-400 mb-8">Supply Chain Partnerships & Client Networks</h4>
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          spaceBetween={30}
          slidesPerView={2}
          breakpoints={{
            480: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 6 },
          }}
          loop
          className="flex items-center"
        >
          {clientLogos.map((logo, i) => (
            <SwiperSlide key={i} className="flex justify-center items-center text-center">
              <span className="text-slate-400 dark:text-slate-500 text-sm font-extrabold tracking-widest uppercase py-4 select-none">
                {logo}
              </span>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Testimonials Slider */}
      <section className="bg-slate-50 dark:bg-slate-900/30 py-24 border-b border-slate-200/50 dark:border-slate-800/40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ec3b1d]">Customer Endorsements</span>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-5xl leading-tight">
            Trusted by Procurement Managers
          </h2>

          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            spaceBetween={50}
            slidesPerView={1}
            loop
            className="mt-12"
          >
            {testimonials.map((test, i) => (
              <SwiperSlide key={i} className="pb-12">
                <blockquote className="text-lg sm:text-xl font-medium italic text-slate-700 dark:text-slate-300 leading-relaxed">
                  "{test.quote}"
                </blockquote>
                <div className="mt-6">
                  <p className="font-extrabold text-slate-900 dark:text-white">{test.name}</p>
                  <p className="text-xs text-slate-400">{test.role}, {test.company}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* FAQ Accordion Grid */}
      <section className="mx-auto max-w-4xl px-4 py-24 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ec3b1d]">Knowledge Base</span>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-5xl leading-tight">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="mt-12 bg-white dark:bg-slate-900 rounded-[2rem] border dark:border-slate-800 p-8 space-y-2">
          {faqs.map((faq, i) => (
            <FaqAccordionItem key={i} faq={faq} />
          ))}
        </div>
      </section>

      {/* Latest Blog Post Highlights */}
      <section className="bg-slate-50 dark:bg-slate-900/30 py-24 border-t border-slate-200/50 dark:border-slate-800/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#ec3b1d]">Technical Logs</span>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-5xl leading-tight">
                Latest Insights & Guides
              </h2>
            </div>
            <Link to="/blog" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ec3b1d] uppercase tracking-wider hover:underline">
              Visit Blog <FiArrowRight />
            </Link>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((post) => (
              <article key={post.id} className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-white dark:bg-slate-900 shadow-sm border dark:border-slate-800 p-5 hover:shadow-xl transition-all">
                <div>
                  <div className="h-48 w-full rounded-2xl overflow-hidden bg-slate-100">
                    <img src={post.image} alt={post.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="mt-5">
                    <span className="text-[10px] font-bold text-[#ec3b1d] uppercase tracking-wider">{post.category}</span>
                    <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white leading-snug line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400 line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between border-t dark:border-slate-800 pt-4 text-[10px] text-slate-400 font-semibold uppercase">
                  <span>{post.date}</span>
                  <Link to="/blog" className="text-[#ec3b1d] hover:text-[#c92f14] transition-colors flex items-center gap-1 font-bold">
                    Read Post <FiArrowRight />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Banner & Contact Redirect */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-950 py-20 text-white relative">
        <div className="absolute inset-0 bg-dot-pattern opacity-10" />
        <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center relative z-10">
          <h2 className="text-3xl font-extrabold sm:text-5xl tracking-tight">Ready to switch to premium protection?</h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Get in touch with our engineering estimators today to request detailed pricing catalogs, customized CAD layouts, or project-wide MEP supply contract pricing.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <button
              type="button"
              onClick={() => setIsQuoteOpen(true)}
              className="rounded-full bg-[#ec3b1d] hover:bg-[#c92f14] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-xl transition-colors flex items-center gap-2"
            >
              <GiLightningArc /> Get Project Estimate
            </button>
            <Link to="/contact" className="rounded-full border border-slate-700 hover:border-slate-500 px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors">
              Contact Sales
            </Link>
          </div>
        </div>
      </section>

      {/* Google Map & Contact Details Block */}
      <section className="relative h-[420px] w-full bg-slate-100">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.8872589333917!2d75.76180517551722!3d26.843538463066348!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db5f72cf7f7bb%3A0xe2128bb5bfa56a65!2sRIICO%20Industrial%20Area%2C%20Mansarovar%2C%20Jaipur%2C%20Rajasthan%20302020!5e0!3m2!1sen!2sin!4v1710926500000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Havron Switchgears Headquarters Google Map Location"
        />
        {/* Address Floating Card */}
        <div className="absolute top-8 left-8 z-10 hidden md:block rounded-3xl bg-white dark:bg-slate-900 p-6 shadow-2xl border dark:border-slate-800 max-w-sm">
          <h3 className="font-extrabold text-slate-900 dark:text-white">HQ Operations</h3>
          <div className="mt-4 space-y-3.5 text-xs text-slate-600 dark:text-slate-400">
            <div className="flex gap-2">
              <FiMapPin className="text-[#ec3b1d] h-4 w-4 shrink-0 mt-0.5" />
              <span>SP-4, Phase III, RIICO Industrial Area, Mansarovar, Jaipur - 302020</span>
            </div>
            <div className="flex items-center gap-2">
              <FiPhone className="text-[#ec3b1d]" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-2">
              <FiMail className="text-[#ec3b1d]" />
              <span>info@havron.com</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick View overlay */}
      {selectedProduct && (
        <QuickViewModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </div>
  )
}
