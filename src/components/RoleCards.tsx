import { getHeadingClass } from '../lib/theme'
import type { RoleSection } from '../types/rollout'

type RoleCardsProps = {
  roles: RoleSection[]
  isDark: boolean
}

export function RoleCards({ roles, isDark }: RoleCardsProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {roles.map((role) => (
        <article
          key={role.key}
          className={`rounded-[28px] border border-t-[6px] p-6 backdrop-blur-sm transition-colors duration-300 ${
            isDark
              ? 'border-x-white/10 border-b-white/10 bg-slate-950/55 shadow-[0_18px_45px_rgba(2,6,23,0.45)]'
              : 'border-x-slate-900/8 border-b-slate-900/8 bg-white/80 shadow-[0_18px_45px_rgba(26,40,67,0.08)]'
          }`}
          style={{ borderTopColor: role.color }}
        >
          <header className="mb-4">
            <p className={`mb-1 text-[1.05rem] font-bold ${getHeadingClass(isDark)}`}>{role.label}</p>
            <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>{role.summary}</span>
          </header>
          <ul className={`list-disc space-y-2.5 pl-5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            {role.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}
