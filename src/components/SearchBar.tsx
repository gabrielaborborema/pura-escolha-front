import { Search } from 'lucide-react'

export function SearchBar() {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-sm">
      <Search size={20} className="text-gray-400" />
      <input
        type="text"
        placeholder="Buscar produtos..."
        className="w-full outline-none text-gray-900 placeholder:text-gray-400"
      />
    </div>
  )
}
