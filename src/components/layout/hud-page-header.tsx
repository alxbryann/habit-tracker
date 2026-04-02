export function HudPageHeader({
  title,
  subtitle,
  eyebrow,
}: {
  title: string
  subtitle?: string
  eyebrow?: string
}) {
  return (
    <header className="px-6 md:px-12 py-8 border-b border-white/5">
      {eyebrow ? (
        <p className="text-[10px] font-bold text-teal-500/60 uppercase tracking-[0.2em] font-display mb-2">{eyebrow}</p>
      ) : null}
      <h1 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-tight">{title}</h1>
      {subtitle ? <p className="text-sm text-slate-500 mt-2 max-w-2xl leading-relaxed">{subtitle}</p> : null}
    </header>
  )
}
