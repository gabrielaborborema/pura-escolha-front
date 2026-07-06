interface RestrictionCheckboxProps {
  id: string
  label: string
  checked: boolean
  onChange: (id: string) => void
}

export function RestrictionCheckbox({ id, label, checked, onChange }: RestrictionCheckboxProps) {
  return (
    <label
      htmlFor={id}
      className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 cursor-pointer hover:border-emerald-300"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={() => onChange(id)}
        className="h-4 w-4 rounded accent-emerald-600"
      />
      <span className="text-sm text-gray-700">{label}</span>
    </label>
  )
}
