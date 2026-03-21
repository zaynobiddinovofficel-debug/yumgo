export default function StatusTimeline({ steps = [] }) {
  return (
    <div className="space-y-3">
      {steps.map((step, idx) => (
        <div key={idx} className="flex items-center gap-3">
          <div
            className={`h-9 w-9 rounded-full flex items-center justify-center ${
              step.done ? 'bg-amber-400 text-black' : 'bg-slate-100 text-slate-400'
            }`}
          >
            {step.done ? '✓' : idx + 1}
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-slate-900">{step.label}</p>
            <div className="h-1 mt-1 rounded-full bg-slate-100 overflow-hidden">
              <div className={`h-full ${step.done ? 'w-full bg-amber-400' : 'w-1/4 bg-amber-100'}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
