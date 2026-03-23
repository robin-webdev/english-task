import { compliancePillars, phases, subRoles, summaryStats } from './data/rollout'
import { OverviewCards } from './components/OverviewCards'
import { PhaseTabs } from './components/PhaseTabs'
import { RoleCards } from './components/RoleCards'
import { RoleFilterChips } from './components/RoleFilterChips'
import { SectionIntro } from './components/SectionIntro'
import { StatsGrid } from './components/StatsGrid'
import { SurfaceCard } from './components/SurfaceCard'
import { TextCardGrid } from './components/TextCardGrid'
import { ThemeToggle } from './components/ThemeToggle'
import { useThemeMode } from './hooks/useThemeMode'
import {
  getBodyTextClass,
  getHeadingClass,
  getPageThemeBackgroundClass,
  getPageThemeClass,
  getSectionEyebrowClass,
} from './lib/theme'
import type { PhaseKey, RoleKey, ThemeMode } from './types/rollout'
import { useState } from 'react'

const roleBreakdownDescription =
  'The original diagram separates capabilities by role. This section turns that into a readable manual with interaction and justification.'

const rolloutDescription =
  'Choose a phase to inspect the roadmap. Use the role filter to focus on one group or view the full rollout matrix.'

const logicCards = [
  {
    title: 'Order of implementation',
    content:
      'The model moves from essential workflows to intelligent automation and then to strategic expansion. That sequence reduces risk because the institution learns the system before it depends on advanced features.',
  },
  {
    title: 'Why it is interactive',
    content:
      'A static diagram is difficult to explain during a presentation. This manual makes each phase clickable, filters content by role, and surfaces a short justification for the professor\'s requirement of "something that can justify the working."',
  },
]

const subRoleCards = subRoles.map((role) => ({
  title: role.title,
  content: role.detail,
}))

function App() {
  const [activePhase, setActivePhase] = useState<PhaseKey>('phase1')
  const [activeRole, setActiveRole] = useState<RoleKey | 'all'>('all')
  const [transitionTheme, setTransitionTheme] = useState<ThemeMode | null>(null)
  const { theme, isDark, setTheme } = useThemeMode()

  const selectedPhase = phases.find((phase) => phase.key === activePhase) ?? phases[0]
  const visibleRoles =
    activeRole === 'all'
      ? selectedPhase.roles
      : selectedPhase.roles.filter((role) => role.key === activeRole)
  const handleThemeToggle = () => {
    const nextTheme: ThemeMode = theme === 'dark' ? 'light' : 'dark'
    setTransitionTheme(theme)
    setTheme(nextTheme)
  }

  return (
    <main
      className={`relative min-h-screen overflow-hidden px-4 py-6 transition-colors duration-300 sm:px-6 sm:py-10 lg:px-8 lg:py-14 ${getPageThemeClass(isDark)}`}
    >
      {transitionTheme ? (
        <div
          className={`pointer-events-none fixed inset-0 z-40 animate-theme-reveal-top-right ${getPageThemeBackgroundClass(
            transitionTheme === 'dark',
          )}`}
          aria-hidden="true"
          onAnimationEnd={() => setTransitionTheme(null)}
        />
      ) : null}

      <section className="mx-auto mb-8 grid w-full max-w-7xl gap-6 lg:grid-cols-[1.45fr_1fr]">
        <SurfaceCard isDark={isDark} className="p-6 sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className={`mb-3 text-xs font-bold uppercase tracking-[0.22em] ${getSectionEyebrowClass(isDark)}`}>
                Interactive Manual
              </p>
              <h1 className={`mb-4 max-w-4xl text-4xl leading-[0.95] font-bold tracking-[-0.05em] sm:text-6xl xl:text-7xl ${getHeadingClass(isDark)}`}>
                SCROLLE LMS: Phased Rollout Model
              </h1>
              <p className={`max-w-3xl text-base sm:text-[1.05rem] ${getBodyTextClass(isDark)}`}>
                This manual explains how the LMS is introduced in a logical order, why each phase exists,
                and how different user groups benefit from the rollout.
              </p>
            </div>

            <ThemeToggle isDark={isDark} onToggle={handleThemeToggle} />
          </div>
        </SurfaceCard>

        <SurfaceCard isDark={isDark} className="flex flex-col justify-between p-6 sm:p-7">
          <div>
            <h2 className={`mb-3 text-2xl font-semibold ${getHeadingClass(isDark)}`}>Model Summary</h2>
            <p className={getBodyTextClass(isDark)}>
              The platform starts with core academic operations, adds AI support after readiness is
              proven, and then expands into advanced global and institutional capabilities.
            </p>
          </div>
          <StatsGrid stats={summaryStats} isDark={isDark} />
        </SurfaceCard>
      </section>

      <SurfaceCard isDark={isDark} className="mx-auto mb-6 w-full max-w-7xl p-6 sm:p-7">
        <SectionIntro
          eyebrow="Explore the Diagram"
          title="Interactive rollout view"
          description={rolloutDescription}
          isDark={isDark}
          className="mb-5"
        />
        <PhaseTabs
          phases={phases}
          activePhase={activePhase}
          isDark={isDark}
          onSelect={setActivePhase}
        />
        <RoleFilterChips activeRole={activeRole} isDark={isDark} onSelect={setActiveRole} />
      </SurfaceCard>

      <OverviewCards phase={selectedPhase} isDark={isDark} />

      <section className="mx-auto mb-6 w-full max-w-7xl">
        <SectionIntro
          eyebrow="Role Breakdown"
          title={`What each group gets in ${selectedPhase.title}`}
          description={roleBreakdownDescription}
          isDark={isDark}
          className="mb-5"
        />
        <RoleCards roles={visibleRoles} isDark={isDark} />
      </section>

      <section className="mx-auto mb-6 w-full max-w-7xl">
        <SectionIntro eyebrow="Working Logic" title="How the rollout is justified" isDark={isDark} className="mb-5" />
        <div className="grid gap-4 lg:grid-cols-3">
          <TextCardGrid
            cards={logicCards}
            isDark={isDark}
            columns="md:grid-cols-2"
            className="lg:col-span-2"
          />
          <SurfaceCard isDark={isDark} className="p-6 lg:col-span-1">
            <h3 className={`mb-3 text-xl font-semibold ${getHeadingClass(isDark)}`}>Continuous governance</h3>
            <div className="my-4 flex flex-wrap gap-2.5">
              {compliancePillars.map((pillar) => (
                <span
                  key={pillar}
                  className={`rounded-full px-3 py-2 text-sm font-semibold ${
                    isDark ? 'bg-slate-900 text-cyan-100' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {pillar}
                </span>
              ))}
            </div>
            <p className={getBodyTextClass(isDark)}>
              Governance is not placed in a single phase. It runs throughout the model so compliance,
              ethics, and updates remain active during the full rollout.
            </p>
          </SurfaceCard>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl">
        <SectionIntro
          eyebrow="Administrative Sub-Roles"
          title="Specialized responsibilities"
          isDark={isDark}
          className="mb-5"
        />
        <TextCardGrid cards={subRoleCards} isDark={isDark} />
      </section>
    </main>
  )
}

export default App
