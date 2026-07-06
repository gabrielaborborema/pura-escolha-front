import { type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Leaf } from 'lucide-react'
import { Input } from '../components/Input'
import { Button } from '../components/Button'

export function Login() {
  const navigate = useNavigate()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    navigate('/home')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-sm">
        <div className="mb-6 flex flex-col items-center gap-2">
          <div className="rounded-full bg-emerald-100 p-3 text-emerald-700">
            <Leaf size={28} />
          </div>
          <h1 className="text-xl font-semibold text-gray-900">Pura Escolha</h1>
          <p className="text-sm text-gray-500">Entre para continuar</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input id="email" type="email" label="E-mail" placeholder="voce@email.com" required />
          <Input id="password" type="password" label="Senha" placeholder="••••••••" required />
          <Button type="submit" className="mt-2">
            Entrar
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Não tem uma conta?{' '}
          <Link to="/cadastro" className="font-medium text-emerald-700 hover:underline">
            Cadastre-se
          </Link>
        </p>
      </div>
    </div>
  )
}
