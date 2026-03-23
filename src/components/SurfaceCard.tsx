import type { PropsWithChildren } from 'react'
import { getSurfaceClass, shellClass } from '../lib/theme'

type SurfaceCardProps = PropsWithChildren<{
  className?: string
  isDark: boolean
}>

export function SurfaceCard({ children, className = '', isDark }: SurfaceCardProps) {
  return <div className={`${shellClass} ${getSurfaceClass(isDark)} ${className}`}>{children}</div>
}
