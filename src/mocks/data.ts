import type { Product, RestrictionOption, User } from '../types'

export const RESTRICTION_OPTIONS: RestrictionOption[] = [
  { id: 'lactose', label: 'Intolerante a Lactose' },
  { id: 'celiaco', label: 'Celíaco' },
  { id: 'diabetico', label: 'Diabético' },
]

export const mockUser: User = {
  name: 'Usuário',
  email: 'usuario@email.com',
  points: 450,
  restrictionIds: ['celiaco'],
}

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Iogurte Natural Proteico',
    brand: 'NutriVita',
    emoji: '🥛',
    healthScore: 90,
    healthGrade: 'A',
    hasAlert: false,
    macros: [
      { label: 'Proteína', grams: 12, percentage: 80, colorClass: 'bg-emerald-500' },
      { label: 'Carboidrato', grams: 6, percentage: 35, colorClass: 'bg-amber-500' },
      { label: 'Gordura', grams: 2, percentage: 15, colorClass: 'bg-rose-400' },
    ],
  },
  {
    id: '2',
    name: 'Biscoito Recheado',
    brand: 'DoceMix',
    emoji: '🍪',
    healthScore: 30,
    healthGrade: 'D',
    hasAlert: true,
    alertMessage: 'Contém Glúten e Excesso de Açúcar',
    macros: [
      { label: 'Proteína', grams: 3, percentage: 20, colorClass: 'bg-emerald-500' },
      { label: 'Carboidrato', grams: 34, percentage: 95, colorClass: 'bg-amber-500' },
      { label: 'Gordura', grams: 14, percentage: 70, colorClass: 'bg-rose-400' },
    ],
  },
]
