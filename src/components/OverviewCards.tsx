import { getBodyTextClass, getHeadingClass } from '../lib/theme'
import type { Phase } from '../types/rollout'
import { SurfaceCard } from './SurfaceCard'

type OverviewCardsProps = {
  phase: Phase
  isDark: boolean
}

export function OverviewCards({ phase, isDark }: OverviewCardsProps) {
  return (
    <section className="mx-auto mb-6 grid w-full max-w-7xl gap-4 lg:grid-cols-4">
      <article
        className={`rounded-[28px] border p-6 backdrop-blur-sm transition-colors duration-300 ${
          isDark
            ? 'border-white/10 bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 text-white'
            : 'border-slate-900/8 bg-gradient-to-br from-slate-800 to-slate-600 text-white'
        }`}
      >
        <p className={`mb-3 text-xs font-bold uppercase tracking-[0.22em] ${isDark ? 'text-slate-300/80' : 'text-white/75'}`}>
          {phase.title}
        </p>
        <h2 className="mb-3 text-2xl font-semibold">{phase.subtitle}</h2>
        <p className={isDark ? 'text-slate-200/85' : 'text-white/85'}>{phase.objective}</p>
      </article>

      {[
        { title: 'Why this phase matters', content: phase.justification },
        { title: 'Readiness and transition', content: phase.readinessNote },
      ].map((item) => (
        <SurfaceCard key={item.title} isDark={isDark} className="p-6">
          <h3 className={`mb-3 text-xl font-semibold ${getHeadingClass(isDark)}`}>{item.title}</h3>
          <p className={getBodyTextClass(isDark)}>{item.content}</p>
        </SurfaceCard>
      ))}

      <SurfaceCard isDark={isDark} className="p-6">
        <h3 className={`mb-3 text-xl font-semibold ${getHeadingClass(isDark)}`}>Suggested success measures</h3>
        <ul className={`list-disc space-y-2 pl-5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
          {phase.metrics.map((metric) => (
            <li key={metric}>{metric}</li>
          ))}
        </ul>
      </SurfaceCard>
    </section>
  )
}
