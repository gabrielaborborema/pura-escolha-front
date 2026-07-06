import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Leaf } from 'lucide-react'
import { Input } from '../components/Input'
import { Button } from '../components/Button'
import { RestrictionCheckbox } from '../components/RestrictionCheckbox'
import { RESTRICTION_OPTIONS } from '../mocks/data'

export function Register() {
  const navigate = useNavigate()
  const [selectedRestrictions, setSelectedRestrictions] = useState<string[]>([])

  function toggleRestriction(id: string) {
    setSelectedRestrictions((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    navigate('/home')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-8">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-sm">
        <div className="mb-6 flex flex-col items-center gap-2">
          <div className="rounded-full bg-emerald-100 p-3 text-emerald-700">
            <Leaf size={28} />
          </div>
          <h1 className="text-xl font-semibold text-gray-900">Criar Conta</h1>
          <p className="text-sm text-gray-500">Comece sua jornada nutricional</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input id="name" label="Nome" placeholder="Seu nome completo" required />
          <Input id="email" type="email" label="E-mail" placeholder="voce@email.com" required />
          <Input id="password" type="password" label="Senha" placeholder="••••••••" required />

          <div>
            <p className="mb-2 text-sm font-medium text-gray-700">Restrições Alimentares</p>
            <div className="flex flex-col gap-2">
              {RESTRICTION_OPTIONS.map((option) => (
                <RestrictionCheckbox
                  key={option.id}
                  id={option.id}
                  label={option.label}
                  checked={selectedRestrictions.includes(option.id)}
                  onChange={toggleRestriction}
                />
              ))}
            </div>
          </div>

          <Button type="submit" className="mt-2">
            Criar Conta
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Já tem uma conta?{' '}
          <Link to="/" className="font-medium text-emerald-700 hover:underline">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  )
}
