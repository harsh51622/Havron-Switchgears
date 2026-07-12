import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4 py-24 dark:bg-slate-950">
      <div className="w-full max-w-xl rounded-[2.5rem] border border-slate-200/60 bg-slate-50 p-10 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-[#ec3b1d]">404 Error</p>
        <h1 className="mt-4 text-5xl font-extrabold text-slate-900 dark:text-white sm:text-6xl">Page Not Found</h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">The page you requested could not be found. Return home to continue browsing our premium switchgear solutions.</p>
        <Link to="/" className="mt-8 inline-flex rounded-full bg-[#ec3b1d] px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#c92f14]">Back to Home</Link>
      </div>
    </div>
  )
}
