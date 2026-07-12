import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiEye, FiPlay, FiX } from 'react-icons/fi'
import Breadcrumbs from '../components/common/Breadcrumbs'
import { factoryGallery } from '../data/mockData'

export default function Gallery() {
  const [selectedCat, setSelectedCat] = useState('All')
  const [lightboxItem, setLightboxItem] = useState(null) // image or video path

  const categories = ['All', 'Assembly', 'Machinery', 'Testing', 'Logistics']

  const filteredMedia = useMemo(() => {
    if (selectedCat === 'All') return factoryGallery
    return factoryGallery.filter(item => item.category === selectedCat)
  }, [selectedCat])

  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen pt-20">
      <Breadcrumbs />

      {/* Header Banner */}
      <section className="bg-slate-950 py-24 text-white relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ec3b1d]">Havron Media</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold sm:text-6xl tracking-tight leading-tight">
            Our Assembly Floor & Advanced Labs
          </h1>
          <p className="mt-6 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-350">
            Witness the modern assembly floor lines, robotic testing rigs, CNC press shops, and high-voltage calibration equipment that make Havron products reliable.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2.5 justify-center mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all border ${
                selectedCat === cat
                  ? 'bg-[#ec3b1d] border-transparent text-white shadow-lg'
                  : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200/60 dark:border-slate-800 hover:border-[#ec3b1d]/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Media Grid */}
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredMedia.map((pic) => (
              <motion.div
                key={pic.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => setLightboxItem(pic)}
                className="group relative overflow-hidden rounded-[2.5rem] bg-slate-50 dark:bg-slate-900 border dark:border-slate-850 p-3 shadow-sm hover:shadow-lg cursor-pointer"
              >
                <div className="h-56 w-full overflow-hidden rounded-2xl bg-slate-100 relative">
                  <img src={pic.image} alt={pic.title} className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                    {pic.id === 'fg5' ? (
                      <div className="rounded-full bg-[#ec3b1d] p-4 shadow-lg"><FiPlay className="h-6 w-6 ml-0.5 fill-current" /></div>
                    ) : (
                      <div className="rounded-full bg-[#ec3b1d] p-4 shadow-lg"><FiEye className="h-6 w-6" /></div>
                    )}
                  </div>
                </div>
                <div className="mt-4 px-2 pb-2">
                  <span className="text-[9px] uppercase font-bold text-[#ec3b1d] tracking-widest">{pic.category}</span>
                  <h4 className="font-extrabold text-slate-900 dark:text-white text-sm mt-1">{pic.title}</h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox / Video Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-6 right-6 rounded-full border border-slate-700 bg-slate-900 text-white p-2.5 hover:text-[#ec3b1d] z-10"
            >
              <FiX className="h-5 w-5" />
            </button>

            {lightboxItem.id === 'fg5' ? (
              // Video Player Mock
              <div className="w-full max-w-3xl aspect-video rounded-3xl overflow-hidden bg-black border border-slate-800 relative flex items-center justify-center p-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                  title={lightboxItem.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full rounded-2xl"
                />
              </div>
            ) : (
              // Image
              <motion.img
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="max-h-[85vh] max-w-full rounded-2xl object-contain border border-slate-800"
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
