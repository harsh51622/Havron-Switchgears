export default function SkeletonLoader({ type = 'card', count = 1 }) {
  const items = Array.from({ length: count })

  if (type === 'card') {
    return (
      <>
        {items.map((_, i) => (
          <div key={i} className="animate-pulse rounded-[1.75rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="h-44 w-full rounded-2xl bg-slate-200 dark:bg-slate-800" />
            <div className="h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-6 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-4 w-full rounded bg-slate-200 dark:bg-slate-800" />
            <div className="flex gap-2">
              <div className="h-9 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-9 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
        ))}
      </>
    )
  }

  if (type === 'detail') {
    return (
      <div className="animate-pulse grid gap-10 lg:grid-cols-2">
        <div className="h-96 w-full rounded-[2rem] bg-slate-200 dark:bg-slate-800" />
        <div className="space-y-6">
          <div className="h-4 w-1/4 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-10 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-4 w-full rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-4 w-5/6 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-16 w-full rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-10 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    )
  }

  return null
}
