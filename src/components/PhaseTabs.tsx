import { getMutedTextClass } from '../lib/theme'
import type { Phase, PhaseKey } from '../types/rollout'

type PhaseTabsProps = {
  phases: Phase[]
  activePhase: PhaseKey
  isDark: boolean
  onSelect: (phaseKey: PhaseKey) => void
}

export function PhaseTabs({ phases, activePhase, isDark, onSelect }: PhaseTabsProps) {
  return (
    <div className="mb-5 grid gap-3 lg:grid-cols-3" role="tablist" aria-label="Rollout phases">
      {phases.map((phase) => {
        const isActive = phase.key === activePhase

        return (
          <button
            key={phase.key}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`rounded-3xl border px-5 py-4 text-left transition duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
              isActive
                ? isDark
                  ? 'border-slate-500/40 bg-gradient-to-br from-slate-700 to-slate-600 text-white shadow-[0_14px_28px_rgba(15,23,42,0.24)]'
                  : 'border-transparent bg-gradient-to-br from-slate-800 to-slate-600 text-white shadow-[0_14px_28px_rgba(31,43,61,0.2)]'
                : isDark
                  ? 'border-white/10 bg-slate-900/70 text-slate-100'
                  : 'border-slate-900/10 bg-slate-50 text-slate-800'
            }`}
            onClick={() => onSelect(phase.key)}
          >
            <span className="mb-1 block text-base font-bold">{phase.title}</span>
            <small
              className={`text-sm ${
                isActive ? (isDark ? 'text-slate-200/85' : 'text-white/80') : getMutedTextClass(isDark)
              }`}
            >
              {phase.subtitle}
            </small>
          </button>
        )
      })}
    </div>
  )
}
