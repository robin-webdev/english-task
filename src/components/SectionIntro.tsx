import { getBodyTextClass, getHeadingClass, getSectionEyebrowClass, sectionLabelClass } from '../lib/theme'

type SectionIntroProps = {
  eyebrow: string
  title: string
  description?: string
  isDark: boolean
  className?: string
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  isDark,
  className = '',
}: SectionIntroProps) {
  return (
    <div className={className}>
      <p className={`${sectionLabelClass} ${getSectionEyebrowClass(isDark)}`}>{eyebrow}</p>
      <h2 className={`mb-3 text-3xl font-semibold ${getHeadingClass(isDark)}`}>{title}</h2>
      {description ? <p className={`max-w-3xl ${getBodyTextClass(isDark)}`}>{description}</p> : null}
    </div>
  )
}
