import { motion } from 'framer-motion'
import { FiSearch, FiTag } from 'react-icons/fi'
import Breadcrumbs from '../components/common/Breadcrumbs'
import { blogs } from '../data/mockData'

export default function Blog() {
  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen pt-20">
      <Breadcrumbs />

      <section className="bg-slate-950 py-24 text-white relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ec3b1d]">Havron Insights</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold sm:text-6xl tracking-tight leading-tight">Knowledge for safer, smarter electrical infrastructure</h1>
          <p className="mt-6 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-350">Explore articles on electrical safety, power factor correction, switchgear design, and engineering best practices.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 rounded-[2rem] border border-slate-200/60 bg-slate-50 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <FiSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search articles"
              className="w-full rounded-full border border-slate-200 bg-white px-4 py-3 pl-11 text-sm outline-none focus:border-[#ec3b1d] dark:border-slate-800 dark:bg-slate-950"
            />
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
            <FiTag className="text-[#ec3b1d]" /> Trending: Safety, Panels, Energy
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {blogs.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04, duration: 0.3 }}
              className="overflow-hidden rounded-[2rem] border border-slate-200/60 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="h-48 overflow-hidden bg-slate-100">
                <img src={post.image} alt={post.title} className="h-full w-full object-cover transition duration-500 hover:scale-105" />
              </div>
              <div className="p-6">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#ec3b1d]">{post.category}</p>
                <h3 className="mt-3 text-xl font-extrabold text-slate-900 dark:text-white">{post.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{post.excerpt}</p>
                <div className="mt-6 flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>{post.author}</span>
                  <span>{post.date}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  )
}
