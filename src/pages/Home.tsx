import { Header } from '../components/Header'
import { SearchBar } from '../components/SearchBar'
import { PointsCard } from '../components/PointsCard'
import { ProductCard } from '../components/ProductCard'
import { mockUser, mockProducts } from '../mocks/data'

export function Home() {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="mx-auto flex max-w-md flex-col gap-6">
        <Header userName={mockUser.name} />
        <SearchBar />
        <PointsCard points={mockUser.points} />

        <div>
          <h2 className="mb-3 text-lg font-semibold text-gray-900">Produtos</h2>
          <div className="flex flex-col gap-3">
            {mockProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
