export type RoleKey = 'teachers' | 'students' | 'management' | 'administration'
export type PhaseKey = 'phase1' | 'phase2' | 'phase3'
export type ThemeMode = 'light' | 'dark'

export type RoleMeta = {
  label: string
  description: string
  accent: string
}

export type RoleSection = {
  key: RoleKey
  label: string
  summary: string
  color: string
  items: string[]
}

export type Phase = {
  key: PhaseKey
  title: string
  subtitle: string
  objective: string
  justification: string
  readinessNote: string
  metrics: string[]
  roles: RoleSection[]
}

export type SubRole = {
  title: string
  detail: string
}
