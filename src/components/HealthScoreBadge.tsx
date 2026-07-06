import type { HealthGrade } from '../types'

interface HealthScoreBadgeProps {
  score: number
  grade: HealthGrade
  size?: 'sm' | 'lg'
}

const GRADE_COLORS: Record<HealthGrade, string> = {
  A: 'bg-emerald-500',
  B: 'bg-emerald-500',
  C: 'bg-amber-500',
  D: 'bg-red-500',
  E: 'bg-red-500',
}

export function HealthScoreBadge({ score, grade, size = 'sm' }: HealthScoreBadgeProps) {
  const dimensions = size === 'lg' ? 'h-20 w-20 text-2xl' : 'h-12 w-12 text-base'

  return (
    <div
      className={`flex flex-col items-center justify-center rounded-full text-white font-bold ${GRADE_COLORS[grade]} ${dimensions}`}
    >
      <span>{grade}</span>
      {size === 'lg' && <span className="text-xs font-normal">{score}/100</span>}
    </div>
  )
}
