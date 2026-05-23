export default function ProgressBar({ current, total, section, totalSections }) {
  const progressPercent = (current / total) * 100

  return (
    <div className="bg-brand-dark/5 border-b border-brand-gold/20 sticky top-16 z-10">
      <div className="container mx-auto px-4 max-w-2xl py-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-brand-dark/70">
            Seção {section} de {totalSections}
          </span>
          <span className="text-brand-dark/60">
            {current} de {total} respondidas
          </span>
        </div>
        <div className="mt-3 h-1 bg-brand-dark/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-brand-gold transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  )
}
