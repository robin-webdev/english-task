import { getHeadingClass, getMutedTextClass } from '../lib/theme'

type Stat = {
  value: string
  label: string
}

type StatsGridProps = {
  stats: Stat[]
  isDark: boolean
}

export function StatsGrid({ stats, isDark }: StatsGridProps) {
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`rounded-3xl px-4 py-5 text-center ${
            isDark ? 'bg-gradient-to-b from-slate-900 to-slate-800' : 'bg-gradient-to-b from-slate-50 to-slate-100'
          }`}
        >
          <strong className={`block text-3xl font-bold ${getHeadingClass(isDark)}`}>{stat.value}</strong>
          <span className={`text-sm ${getMutedTextClass(isDark)}`}>{stat.label}</span>
        </div>
      ))}
    </div>
  )
}
