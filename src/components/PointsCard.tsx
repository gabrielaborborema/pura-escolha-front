import { Award } from 'lucide-react'

interface PointsCardProps {
  points: number
}

export function PointsCard({ points }: PointsCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-emerald-600 p-5 text-white shadow-sm">
      <div className="rounded-full bg-white/20 p-3">
        <Award size={28} />
      </div>
      <div>
        <p className="text-sm text-emerald-50">Resumo de Pontos</p>
        <p className="text-2xl font-semibold">Você tem {points} pontos</p>
      </div>
    </div>
  )
}
