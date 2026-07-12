import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronLeft, FiChevronRight, FiArrowRight } from 'react-icons/fi'
import { GiLightningArc } from 'react-icons/gi'
import { Link } from 'react-router-dom'
import { useState } from 'react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import heroOne from '../assets/slider/new.jpeg'
import heroTwo from '../assets/slider/network-and-Infra.jpg'
import heroThree from '../assets/slider/istockphoto-1459941554-612x612.jpg'
import { useTheme } from '../context/ThemeContext'

const slides = [
  {
    title: 'Precision Engineered Switchgears',
    eyebrow: 'World-Class Electrical Protection',
    description: 'Protecting industrial operations, grids, and residential hubs with certified, high-end miniature circuit breakers (MCBs) and switch assemblies.',
    image: heroOne,
    cta: 'Explore Catalogue',
    link: '/products'
  },
  {
    title: 'Optimize Grid Performance',
    eyebrow: 'Power Factor Solutions',
    description: 'Eradicate utility reactive power penalties with our heavy-duty cylindrical MPP capacitors and intelligent APFC panel setups.',
    image: heroTwo,
    cta: 'Our Services',
    link: '/services'
  },
  {
    title: 'Trusted by Top Contractors',
    eyebrow: 'National MEP Supply Partner',
    description: 'Providing robust distribution boards, cam selector switches, and changeovers backed by rigorous routine type-testing.',
    image: heroThree,
    cta: 'Contact Sales',
    link: '/contact'
  },
]

export default function HeroSection() {
  const { setIsQuoteOpen } = useTheme()
  const [swiper, setSwiper] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="relative h-[88vh] min-h-[560px] w-full overflow-hidden bg-slate-950 sm:min-h-[640px] lg:min-h-[760px]">
      <Swiper
        onSwiper={setSwiper}
        onSlideChange={(s) => setActiveIndex(s.activeIndex)}
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        speed={1000}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        loop
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index} className="relative h-full w-full overflow-hidden">
            {/* Background Image overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-transparent z-10" />
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 h-full w-full object-cover object-center transform scale-105 transition-transform duration-[6000ms] ease-out"
              style={{
                transform: activeIndex === index ? 'scale(1.0)' : 'scale(1.08)'
              }}
            />

            {/* Slide Content */}
            <div className="absolute inset-0 z-20 mx-auto flex max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
              <div className="max-w-2xl text-white">
                <span className="inline-block rounded-full bg-[#ec3b1d]/10 border border-[#ec3b1d]/30 text-orange-400 text-xs font-bold uppercase tracking-widest px-4 py-1.5 mb-4">
                  {slide.eyebrow}
                </span>

                <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
                  {slide.title.split(' ').map((word, i) => (
                    <span key={i} className="inline-block mr-3">
                      {word === 'Switchgears' || word === 'Grid' || word === 'Contractors' ? (
                        <span className="text-[#ec3b1d]">{word}</span>
                      ) : (
                        word
                      )}
                    </span>
                  ))}
                </h1>

                <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:mt-6 sm:text-lg">
                  {slide.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
                  <Link
                    to={slide.link}
                    className="rounded-full bg-[#ec3b1d] px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#c92f14] sm:px-7 sm:text-xs"
                  >
                    {slide.cta}
                  </Link>

                  <button
                    type="button"
                    onClick={() => setIsQuoteOpen(true)}
                    className="flex items-center gap-1.5 rounded-full border border-white/20 px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-white transition hover:border-[#ec3b1d] hover:text-[#ec3b1d] sm:px-7 sm:text-xs"
                  >
                    Get Quote <GiLightningArc className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation Arrows */}
      <button
        type="button"
        onClick={() => swiper?.slidePrev()}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-30 hidden md:flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white hover:bg-[#ec3b1d] hover:border-transparent transition-all"
        aria-label="Previous Slide"
      >
        <FiChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={() => swiper?.slideNext()}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-30 hidden md:flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white hover:bg-[#ec3b1d] hover:border-transparent transition-all"
        aria-label="Next Slide"
      >
        <FiChevronRight className="h-5 w-5" />
      </button>

      {/* Custom pagination layout details */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => swiper?.slideToLoop(i)}
            className={`h-2.5 rounded-full transition-all duration-300 ${activeIndex === i ? 'w-8 bg-[#ec3b1d]' : 'w-2.5 bg-slate-600 hover:bg-slate-400'}`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
