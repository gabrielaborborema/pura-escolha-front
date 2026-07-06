import { UserCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

interface HeaderProps {
  userName: string
}

export function Header({ userName }: HeaderProps) {
  return (
    <header className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">Olá,</p>
        <h1 className="text-xl font-semibold text-gray-900">{userName}</h1>
      </div>
      <Link
        to="/perfil"
        className="rounded-full bg-white p-2 shadow-sm text-emerald-700 hover:bg-emerald-50"
        aria-label="Ir para o perfil"
      >
        <UserCircle size={28} />
      </Link>
    </header>
  )
}
