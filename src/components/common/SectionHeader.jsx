export default function SectionHeader({ title, actionLabel, onAction, className = '' }) {
  return (
    <div className={`flex items-center justify-between mb-3 ${className}`}>
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      {actionLabel && (
        <button onClick={onAction} className="text-sm font-semibold text-amber-600">
          {actionLabel}
        </button>
      )}
    </div>
  )
}
