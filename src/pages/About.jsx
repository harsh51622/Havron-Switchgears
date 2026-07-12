import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiCompass, FiFlag, FiTarget, FiTrendingUp, FiCpu, FiShield, FiEye, FiX, FiLinkedin, FiMail } from 'react-icons/fi'
import { timelineEvents, manufacturingSteps, team, certificates, factoryGallery } from '../data/mockData'

export default function About() {
  const [activeYear, setActiveYear] = useState(timelineEvents[0].year)
  const [lightboxImage, setLightboxImage] = useState(null)

  const activeMilestone = timelineEvents.find(e => e.year === activeYear) || timelineEvents[0]

  const coreValues = [
    { title: 'Customer Commitment', description: 'Aligning our manufacturing and estimators to deliver on-time custom layouts.', icon: FiTarget },
    { title: 'Engineering Excellence', icon: FiCompass, description: 'Rigorously testing each unit to ensure standard-conforming safety.' },
    { title: 'Global Vision', icon: FiFlag, description: 'We make in India to supply global infrastructures with trusted products.' },
    { title: 'Sustainable Growth', icon: FiTrendingUp, description: 'Developing intelligent grid circuit breakers to optimize electricity use.' }
  ]

  return (
    <div className="bg-white dark:bg-slate-950">
      {/* Header Banner */}
      <section className="bg-slate-950 py-24 text-white relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ec3b1d]">About Havron</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold sm:text-6xl tracking-tight leading-tight">
            We engineer protection for sustainable infrastructures
          </h1>
          <p className="mt-6 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-350">
            Founded with a commitment to build reliable electrical protective utilities, Havron Switchgears combines modern CAD modeling simulations, smart robotic assembly lines, and extensive calibration checks.
          </p>
        </div>
      </section>

      {/* Story & Legacy */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#ec3b1d]">Our Legacy</span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl tracking-tight">
              Shaped by decade of manufacturing expertise
            </h2>
            <p className="mt-6 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Havron Switchgears began with a single vision: to elevate local manufacturing of safety equipment in India to meet global IEC benchmarks. Every MCB, capacitor, and distribution panel is the result of continuous iterations, materials science audit, and strict thermal calibration.
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Our factories feature multi-stage quality control. From sourcing ETP-grade copper conductors to pressing high-rigidity DMC composite structures, we leave no detail unchecked.
            </p>
          </div>
          <div className="rounded-[2.5rem] bg-slate-50 dark:bg-slate-900 p-8 border dark:border-slate-850 flex flex-col gap-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Highlights</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border dark:border-slate-800/80">
                <span className="text-2xl font-black text-[#ec3b1d]">100%</span>
                <p className="text-xs text-slate-400 mt-1 uppercase font-semibold">Routine Calibrated</p>
              </div>
              <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border dark:border-slate-800/80">
                <span className="text-2xl font-black text-[#ec3b1d]">24+ Mo.</span>
                <p className="text-xs text-slate-400 mt-1 uppercase font-semibold">Replacement Warranty</p>
              </div>
              <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border dark:border-slate-800/80">
                <span className="text-2xl font-black text-[#ec3b1d]">CPRI</span>
                <p className="text-xs text-slate-400 mt-1 uppercase font-semibold">Tested Capacity</p>
              </div>
              <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border dark:border-slate-800/80">
                <span className="text-2xl font-black text-[#ec3b1d]">ISO</span>
                <p className="text-xs text-slate-400 mt-1 uppercase font-semibold">9001 Compliance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="bg-slate-50 dark:bg-slate-900/30 py-24 border-y border-slate-200/50 dark:border-slate-800/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#ec3b1d]">Company Principles</span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-5xl leading-tight">
              Values that guide our innovations
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((val) => {
              const Icon = val.icon
              return (
                <div key={val.title} className="rounded-3xl border border-slate-200/60 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 dark:bg-orange-950/20 text-[#ec3b1d]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-slate-900 dark:text-white">{val.title}</h3>
                  <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{val.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Interactive Milestones Timeline */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ec3b1d]">Roadmap</span>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-5xl leading-tight">
            Our Timeline & Milestones
          </h2>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900 rounded-[2.5rem] border dark:border-slate-850 p-8 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] items-center">
          {/* Year Buttons */}
          <div className="flex flex-row lg:flex-col overflow-x-auto gap-3 pb-4 lg:pb-0 border-b lg:border-b-0 lg:border-r dark:border-slate-800 lg:pr-6">
            {timelineEvents.map((e) => (
              <button
                key={e.year}
                type="button"
                onClick={() => setActiveYear(e.year)}
                className={`rounded-2xl px-6 py-4 text-center lg:text-left text-sm font-bold uppercase tracking-wider transition-all border ${
                  activeYear === e.year
                    ? 'bg-[#ec3b1d] border-transparent text-white shadow-lg'
                    : 'bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-slate-200/60 dark:border-slate-800 hover:border-[#ec3b1d]/40'
                }`}
              >
                {e.year}
              </button>
            ))}
          </div>

          {/* Active Milestone Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMilestone.year}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              <span className="text-xs font-black uppercase text-[#ec3b1d] tracking-widest">Year achievement</span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">{activeMilestone.title}</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400">{activeMilestone.description}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Manufacturing Process */}
      <section className="bg-slate-50 dark:bg-slate-900/30 py-24 border-t border-slate-200/50 dark:border-slate-800/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#ec3b1d]">Operations</span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-5xl leading-tight">
              Manufacturing Process Steps
            </h2>
            <p className="mt-4 text-slate-500 text-xs sm:text-sm">
              We employ precision automation machinery to ensure consistent tolerances across millions of batches.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-5">
            {manufacturingSteps.map((step) => (
              <div key={step.step} className="rounded-3xl border border-slate-200/60 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between shadow-sm">
                <div>
                  <span className="text-3xl font-black text-[#ec3b1d]/20 dark:text-[#ec3b1d]/10 block mb-4">{step.step}</span>
                  <h3 className="text-sm font-extrabold text-slate-950 dark:text-white uppercase tracking-wider">{step.title}</h3>
                  <p className="mt-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team / Leadership */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ec3b1d]">Leadership</span>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-5xl leading-tight">
            Our Executive Team
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div key={member.name} className="group overflow-hidden rounded-[2rem] border border-slate-200/60 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm hover:shadow-xl transition-all">
              <div className="relative h-60 w-full overflow-hidden rounded-2xl bg-slate-100">
                <img src={member.image} alt={member.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                {/* Social links hover overlay */}
                <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  {member.socials.linkedin && (
                    <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#ec3b1d] p-3 text-white hover:bg-[#c92f14] transition">
                      <FiLinkedin className="h-4 w-4" />
                    </a>
                  )}
                  {member.socials.email && (
                    <a href={`mailto:${member.socials.email}`} className="rounded-full bg-[#ec3b1d] p-3 text-white hover:bg-[#c92f14] transition">
                      <FiMail className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
              <div className="mt-5">
                <h3 className="font-extrabold text-slate-900 dark:text-white leading-snug">{member.name}</h3>
                <span className="text-[10px] uppercase font-bold text-[#ec3b1d] tracking-wider">{member.role}</span>
                <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400 line-clamp-2">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Factory Gallery */}
      <section className="bg-slate-50 dark:bg-slate-900/30 py-24 border-t border-slate-200/50 dark:border-slate-800/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#ec3b1d]">Floor Layouts</span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-5xl leading-tight">
              Factory & Infrastructure Gallery
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {factoryGallery.map((pic) => (
              <div
                key={pic.id}
                onClick={() => setLightboxImage(pic.image)}
                className="group relative overflow-hidden rounded-[2.5rem] bg-white dark:bg-slate-900 border dark:border-slate-800 p-3 shadow-sm hover:shadow-lg cursor-pointer"
              >
                <div className="h-56 w-full overflow-hidden rounded-2xl bg-slate-100 relative">
                  <img src={pic.image} alt={pic.title} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                    <FiEye className="h-6 w-6" />
                  </div>
                </div>
                <div className="mt-4 px-2 pb-2">
                  <span className="text-[9px] uppercase font-bold text-[#ec3b1d] tracking-widest">{pic.category}</span>
                  <h4 className="font-extrabold text-slate-900 dark:text-white text-xs mt-1">{pic.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 rounded-full border border-slate-700 bg-slate-900 text-white p-2.5 hover:text-[#ec3b1d]"
            >
              <FiX className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              src={lightboxImage}
              alt="Factory Zoom View"
              className="max-h-[85vh] max-w-full rounded-2xl object-contain border border-slate-800"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
