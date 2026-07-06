import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { AlertBanner } from '../components/AlertBanner'
import { HealthScoreBadge } from '../components/HealthScoreBadge'
import { MacroBar } from '../components/MacroBar'
import { mockProducts } from '../mocks/data'

export function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const product = mockProducts.find((item) => item.id === id)

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 px-4 text-center">
        <p className="text-gray-600">Produto não encontrado.</p>
        <Link to="/home" className="font-medium text-emerald-700 hover:underline">
          Voltar para a Home
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="mx-auto flex max-w-md flex-col gap-6">
        <div className="flex items-center gap-3">
          <Link to="/home" className="rounded-full bg-white p-2 shadow-sm text-gray-600 hover:bg-gray-100">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-lg font-semibold text-gray-900">Detalhe do Produto</h1>
        </div>

        {product.hasAlert && product.alertMessage && <AlertBanner message={product.alertMessage} />}

        <div className="flex items-center gap-4 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl bg-gray-50 text-4xl">
            {product.emoji}
          </div>
          <div className="flex-1">
            <p className="text-lg font-semibold text-gray-900">{product.name}</p>
            <p className="text-sm text-gray-500">{product.brand}</p>
          </div>
          <HealthScoreBadge score={product.healthScore} grade={product.healthGrade} size="lg" />
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-sm font-semibold text-gray-900">Macronutrientes</h2>
          <div className="flex flex-col gap-4">
            {product.macros.map((macro) => (
              <MacroBar key={macro.label} {...macro} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
