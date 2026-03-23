import { getBodyTextClass, getHeadingClass } from '../lib/theme'
import { SurfaceCard } from './SurfaceCard'

type TextCard = {
  title: string
  content: string
}

type TextCardGridProps = {
  cards: TextCard[]
  isDark: boolean
  columns?: string
  className?: string
}

export function TextCardGrid({
  cards,
  isDark,
  columns = 'lg:grid-cols-3',
  className = '',
}: TextCardGridProps) {
  return (
    <div className={`grid gap-4 ${columns} ${className}`}>
      {cards.map((card) => (
        <SurfaceCard key={card.title} isDark={isDark} className="p-6">
          <h3 className={`mb-3 text-xl font-semibold ${getHeadingClass(isDark)}`}>{card.title}</h3>
          <p className={getBodyTextClass(isDark)}>{card.content}</p>
        </SurfaceCard>
      ))}
    </div>
  )
}
