import { AlertTriangle } from 'lucide-react'

interface AlertBannerProps {
  message: string
}

export function AlertBanner({ message }: AlertBannerProps) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-red-500 px-4 py-3 text-white shadow-sm">
      <AlertTriangle size={22} className="flex-shrink-0" />
      <p className="text-sm font-medium">{message}</p>
    </div>
  )
}
