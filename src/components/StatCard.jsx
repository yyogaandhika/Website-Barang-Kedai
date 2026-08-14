export function StatCard({ label, value, sub, accent = "ink", icon: Icon }) {
  const accentColor =
    accent === "safety"
      ? "text-[var(--color-safety-dark)]"
      : accent === "rust"
      ? "text-[var(--color-rust)]"
      : accent === "steel"
      ? "text-[var(--color-steel)]"
      : "text-[var(--color-ink)]";

  return (
    <div className="tag-card bg-[var(--color-surface)] border border-[var(--color-line)] shadow-sm px-4 pt-5 pb-4 min-w-[150px] flex-1">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink-soft)]">
          {label}
        </p>
        {Icon ? <Icon size={15} className={accentColor} strokeWidth={2.25} /> : null}
      </div>
      <p className={`font-display text-2xl sm:text-[28px] leading-tight mt-1 ${accentColor}`}>
        {value}
      </p>
      {sub ? (
        <p className="text-[11px] text-[var(--color-ink-soft)] mt-1">{sub}</p>
      ) : null}
    </div>
  );
}
