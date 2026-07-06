export interface RestrictionOption {
  id: string
  label: string
}

export interface User {
  name: string
  email: string
  points: number
  restrictionIds: string[]
}

export interface MacroNutrient {
  label: string
  grams: number
  percentage: number
  colorClass: string
}

export type HealthGrade = 'A' | 'B' | 'C' | 'D' | 'E'

export interface Product {
  id: string
  name: string
  brand: string
  emoji: string
  healthScore: number
  healthGrade: HealthGrade
  hasAlert: boolean
  alertMessage?: string
  macros: MacroNutrient[]
}
