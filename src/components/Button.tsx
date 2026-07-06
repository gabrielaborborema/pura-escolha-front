import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
}

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  const base = 'w-full rounded-xl px-4 py-3 font-medium transition-colors cursor-pointer'
  const variants = {
    primary: 'bg-emerald-600 text-white hover:bg-emerald-700',
    secondary: 'bg-white text-emerald-700 border border-emerald-200 hover:bg-emerald-50',
  }

  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />
}
