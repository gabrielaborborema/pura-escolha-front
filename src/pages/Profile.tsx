import { ArrowLeft, Pencil, UserCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { mockUser, RESTRICTION_OPTIONS } from '../mocks/data'

export function Profile() {
  const userRestrictions = RESTRICTION_OPTIONS.filter((option) =>
    mockUser.restrictionIds.includes(option.id),
  )

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="mx-auto flex max-w-md flex-col gap-6">
        <div className="flex items-center gap-3">
          <Link to="/home" className="rounded-full bg-white p-2 shadow-sm text-gray-600 hover:bg-gray-100">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-lg font-semibold text-gray-900">Meu Perfil</h1>
        </div>

        <div className="flex flex-col items-center gap-3 rounded-2xl bg-white p-6 shadow-sm">
          <div className="rounded-full bg-emerald-100 p-4 text-emerald-700">
            <UserCircle size={48} />
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold text-gray-900">{mockUser.name}</p>
            <p className="text-sm text-gray-500">{mockUser.email}</p>
          </div>
          <button
            type="button"
            className="flex items-center gap-2 rounded-xl border border-emerald-200 px-4 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-50 cursor-pointer"
          >
            <Pencil size={16} />
            Editar
          </button>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-3 text-sm font-semibold text-gray-900">Restrições Alimentares</h2>
          {userRestrictions.length === 0 ? (
            <p className="text-sm text-gray-500">Nenhuma restrição cadastrada.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {userRestrictions.map((restriction) => (
                <span
                  key={restriction.id}
                  className="rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-700"
                >
                  {restriction.label}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
