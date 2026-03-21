export default function AppShell({ children }) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-b from-[#fff8e8] via-[#f7f3ea] to-[#f1ecdd] relative overflow-hidden">
      <div className="pointer-events-none absolute -left-10 top-10 w-48 h-48 rounded-full bg-amber-200/60 blur-3xl" />
      <div className="pointer-events-none absolute right-0 -top-6 w-40 h-40 rounded-full bg-yellow-300/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-orange-200/30 blur-3xl" />

      <div className="relative w-full max-w-md h-[calc(100dvh-32px)] md:h-[calc(100dvh-40px)] bg-white rounded-[32px] md:rounded-[40px] border border-yellow-50 shadow-[0_30px_80px_rgba(0,0,0,0.12)] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,225,150,0.28),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(255,210,100,0.2),transparent_30%)] pointer-events-none" />
        <div className="relative flex flex-col h-full">{children}</div>
      </div>
    </div>
  )
}
