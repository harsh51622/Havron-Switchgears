import { Link, useLocation } from 'react-router-dom'
import { FiChevronRight, FiHome } from 'react-icons/fi'

export default function Breadcrumbs() {
  const location = useLocation()
  const pathnames = location.pathname.split('/').filter((x) => x)

  if (pathnames.length === 0) return null

  return (
    <nav aria-label="Breadcrumb" className="bg-slate-50 dark:bg-slate-900/40 border-b border-slate-200/50 dark:border-slate-800/40 py-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
        <Link to="/" className="flex items-center gap-1.5 hover:text-[#ec3b1d] transition-colors">
          <FiHome className="h-3.5 w-3.5" />
          Home
        </Link>

        {pathnames.map((value, index) => {
          const to = `/${pathnames.slice(0, index + 1).join('/')}`
          const isLast = index === pathnames.length - 1
          // Format label by replacing hyphens and capitalizing
          const label = decodeURIComponent(value).replace(/-/g, ' ')

          return (
            <div key={to} className="flex items-center gap-2.5">
              <FiChevronRight className="h-3 w-3 text-slate-400" />
              {isLast ? (
                <span className="text-[#ec3b1d] font-bold" aria-current="page">
                  {label}
                </span>
              ) : (
                <Link to={to} className="hover:text-[#ec3b1d] transition-colors">
                  {label}
                </Link>
              )}
            </div>
          )
        })}
      </div>
    </nav>
  )
}
