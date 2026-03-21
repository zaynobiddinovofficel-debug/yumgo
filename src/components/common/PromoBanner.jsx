import { ArrowRight } from 'lucide-react'

export default function PromoBanner({ title, subtitle, cta, image, badge, onClick }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-400 via-amber-300 to-orange-300 p-5 shadow-[0_18px_50px_rgba(255,193,7,0.35)] text-black">
      <div className="absolute -right-6 -top-6 h-24 w-24 bg-white/30 rounded-full blur-2xl" />
      <div className="flex items-center gap-4">
        <div className="flex-1 space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wide">{badge}</p>
          <h3 className="text-xl font-extrabold leading-tight">{title}</h3>
          <p className="text-sm text-black/70">{subtitle}</p>
          <button
            onClick={onClick}
            className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-black text-white text-sm font-semibold shadow-lg"
          >
            {cta} <ArrowRight size={16} />
          </button>
        </div>
        {image && (
          <div className="h-24 w-24 rounded-2xl overflow-hidden shadow-lg ring-2 ring-white/40">
            <img src={image} alt={title} className="h-full w-full object-cover" />
          </div>
        )}
      </div>
    </div>
  )
}
