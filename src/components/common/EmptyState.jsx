export default function EmptyState({ title, subtitle, action, onAction, icon = '🍽️' }) {
  return (
    <div className="flex flex-col items-center justify-center text-center gap-3 py-10 px-4">
      <div className="h-16 w-16 rounded-2xl bg-amber-50 text-3xl flex items-center justify-center shadow-inner">{icon}</div>
      <div>
        <p className="text-lg font-semibold text-slate-900">{title}</p>
        {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
      </div>
      {action && (
        <button onClick={onAction} className="px-4 py-2 rounded-xl bg-amber-400 text-black font-semibold shadow soft-shadow">
          {action}
        </button>
      )}
    </div>
  )
}
