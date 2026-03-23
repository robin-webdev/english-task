import { roles } from '../data/rollout'
import type { RoleKey } from '../types/rollout'

type RoleFilterChipsProps = {
  activeRole: RoleKey | 'all'
  isDark: boolean
  onSelect: (roleKey: RoleKey | 'all') => void
}

export function RoleFilterChips({ activeRole, isDark, onSelect }: RoleFilterChipsProps) {
  return (
    <div className="flex flex-wrap gap-3" aria-label="Filter by role">
      <button
        type="button"
        className={`rounded-full border px-4 py-2.5 text-sm font-medium transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${
          activeRole === 'all'
            ? isDark
              ? 'border-transparent bg-white text-slate-950'
              : 'border-transparent bg-slate-800 text-white'
            : isDark
              ? 'border-white/15 bg-slate-900/70 text-slate-100'
              : 'border-slate-900/15 bg-white text-slate-800'
        }`}
        onClick={() => onSelect('all')}
      >
        All Roles
      </button>
      {Object.entries(roles).map(([key, role]) => {
        const isActive = activeRole === key

        return (
          <button
            key={key}
            type="button"
            className="rounded-full border px-4 py-2.5 text-sm font-medium transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
            style={{
              borderColor: isActive ? role.accent : isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(31, 43, 61, 0.14)',
              backgroundColor: isActive ? role.accent : isDark ? 'rgba(15, 23, 42, 0.72)' : 'rgba(255, 255, 255, 0.96)',
              color: isActive ? 'white' : isDark ? '#e2e8f0' : '#223044',
            }}
            onClick={() => onSelect(key as RoleKey)}
          >
            {role.label}
          </button>
        )
      })}
    </div>
  )
}
