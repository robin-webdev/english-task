export const shellClass = 'rounded-[28px] border backdrop-blur-sm transition-colors duration-300'
export const sectionLabelClass = 'mb-3 text-xs font-bold uppercase tracking-[0.22em]'

export function getPageThemeBackgroundClass(isDark: boolean) {
  return isDark
    ? 'bg-[radial-gradient(circle_at_top_left,rgba(110,231,255,0.12),transparent_24%),radial-gradient(circle_at_top_right,rgba(244,114,182,0.12),transparent_30%),linear-gradient(180deg,#09111f_0%,#0f172a_52%,#111827_100%)] text-slate-100'
    : 'bg-[radial-gradient(circle_at_top_left,rgba(213,159,76,0.14),transparent_28%),radial-gradient(circle_at_top_right,rgba(61,104,169,0.12),transparent_30%),linear-gradient(180deg,#f5f1ea_0%,#f7f7f4_48%,#eef2f7_100%)] text-slate-800'
}

export function getPageThemeClass(isDark: boolean) {
  return getPageThemeBackgroundClass(isDark)
}

export function getSurfaceClass(isDark: boolean) {
  return isDark
    ? 'border-white/10 bg-slate-950/55 shadow-[0_18px_45px_rgba(2,6,23,0.45)]'
    : 'border-slate-900/8 bg-white/80 shadow-[0_18px_45px_rgba(26,40,67,0.08)]'
}

export function getSectionEyebrowClass(isDark: boolean) {
  return isDark ? 'text-cyan-300' : 'text-amber-700'
}

export function getHeadingClass(isDark: boolean) {
  return isDark ? 'text-white' : 'text-slate-900'
}

export function getBodyTextClass(isDark: boolean) {
  return isDark ? 'text-slate-300' : 'text-slate-600'
}

export function getMutedTextClass(isDark: boolean) {
  return isDark ? 'text-slate-400' : 'text-slate-500'
}
