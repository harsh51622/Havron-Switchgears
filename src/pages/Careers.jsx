import { motion } from 'framer-motion'
import { FiUploadCloud, FiBriefcase, FiHeart, FiShield, FiCheckCircle } from 'react-icons/fi'
import { useState } from 'react'
import Breadcrumbs from '../components/common/Breadcrumbs'
import { careers } from '../data/mockData'
import { useToast } from '../context/ToastContext'

export default function Careers() {
  const { showToast } = useToast()
  const [resumeName, setResumeName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    showToast('Your application has been received. Our HR team will review it shortly.', 'success')
    setResumeName('')
  }

  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen pt-20">
      <Breadcrumbs />

      <section className="bg-slate-950 py-24 text-white relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ec3b1d]">Join Havron</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold sm:text-6xl tracking-tight leading-tight">Build the future of electrical protection with us</h1>
          <p className="mt-6 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-350">We are looking for hands-on engineers, design specialists, sales leaders, and manufacturing professionals who believe in quality and reliability.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.3em] text-[#ec3b1d]">
              <FiBriefcase /> Open Positions
            </div>
            <div className="mt-6 space-y-4">
              {careers.map((role) => (
                <motion.div
                  key={role.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="rounded-[2rem] border border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{role.title}</h3>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{role.location} • {role.type}</p>
                    </div>
                    <span className="rounded-full bg-orange-100 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#ec3b1d] dark:bg-orange-950/30">{role.experience}</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{role.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="rounded-[2.5rem] border border-slate-200/60 bg-slate-50 p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Apply for a role</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">Share your CV and experience details and our HR team will reach out when a suitable opportunity opens up.</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#ec3b1d] dark:border-slate-800 dark:bg-slate-950" placeholder="Full Name" required />
              <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#ec3b1d] dark:border-slate-800 dark:bg-slate-950" placeholder="Email Address" type="email" required />
              <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#ec3b1d] dark:border-slate-800 dark:bg-slate-950" placeholder="Phone Number" required />
              <label className="flex cursor-pointer items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-5 text-sm text-slate-600 transition hover:border-[#ec3b1d] hover:text-[#ec3b1d] dark:border-slate-800 dark:bg-slate-950">
                <FiUploadCloud className="h-4 w-4" />
                <span>{resumeName || 'Upload your CV / Resume'}</span>
                <input type="file" className="hidden" onChange={(e) => setResumeName(e.target.files?.[0]?.name || '')} />
              </label>
              <button type="submit" className="w-full rounded-full bg-[#ec3b1d] px-4 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#c92f14]">Submit Application</button>
            </form>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/70 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white"><FiHeart className="text-[#ec3b1d]" /> Employee Benefits</div>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Flexible work culture, training plans, and performance bonuses.</p>
              </div>
              <div className="rounded-2xl border border-slate-200/70 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white"><FiShield className="text-[#ec3b1d]" /> Safe Workplace</div>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Safety-first environment with modern tooling and PPE.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
