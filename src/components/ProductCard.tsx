import { Link } from 'react-router-dom'
import type { Product } from '../types'
import { HealthScoreBadge } from './HealthScoreBadge'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      to={`/produto/${product.id}`}
      className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gray-50 text-3xl">
        {product.emoji}
      </div>
      <div className="flex-1">
        <p className="font-medium text-gray-900">{product.name}</p>
        <p className="text-sm text-gray-500">{product.brand}</p>
      </div>
      <HealthScoreBadge score={product.healthScore} grade={product.healthGrade} />
    </Link>
  )
}
