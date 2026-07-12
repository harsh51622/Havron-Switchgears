import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMapPin, FiCalendar, FiUser, FiArrowRight } from 'react-icons/fi'
import Breadcrumbs from '../components/common/Breadcrumbs'
import { projects } from '../data/mockData'

export default function Projects() {
  const [selectedCat, setSelectedCat] = useState('All')
  const categories = ['All', 'Infrastructure', 'Commercial', 'Residential', 'Industrial']

  const filteredProjects = useMemo(() => {
    if (selectedCat === 'All') return projects
    return projects.filter(p => p.category === selectedCat)
  }, [selectedCat])

  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen pt-20">
      <Breadcrumbs />

      {/* Header Banner */}
      <section className="bg-slate-950 py-24 text-white relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ec3b1d]">Havron Projects</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold sm:text-6xl tracking-tight leading-tight">
            Proven reliability in high-stakes environments
          </h1>
          <p className="mt-6 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-350">
            From smart cities and rapid metro transit lines to heavy alloys rolling mills, explore our completed projects and high-volume switchgear installations.
          </p>
        </div>
      </section>

      {/* Main Grid Area */}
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

        {/* Project Grid */}
        <motion.div layout className="grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative flex flex-col overflow-hidden rounded-[2.5rem] bg-slate-50 dark:bg-slate-900 border dark:border-slate-850 p-5 shadow-sm hover:shadow-xl transition-all"
              >
                {/* Image Section */}
                <div className="h-64 w-full rounded-3xl overflow-hidden bg-slate-100 relative">
                  <img src={project.image} alt={project.title} className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-500" />
                  <span className="absolute top-4 left-4 z-10 rounded-full bg-slate-900/90 text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                {/* Content Section */}
                <div className="mt-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-[#ec3b1d] transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-slate-650 dark:text-slate-400">
                      {project.description}
                    </p>
                  </div>

                  {/* Metadata Footer */}
                  <div className="mt-6 grid grid-cols-3 gap-3 border-t dark:border-slate-800 pt-5 text-[10px] text-slate-500 font-semibold uppercase">
                    <div className="flex items-center gap-1.5">
                      <FiMapPin className="text-[#ec3b1d]" />
                      <span className="truncate">{project.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <FiUser className="text-[#ec3b1d]" />
                      <span className="truncate">{project.client}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <FiCalendar className="text-[#ec3b1d]" />
                      <span className="truncate">{project.date}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  )
}
