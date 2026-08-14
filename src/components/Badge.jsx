const VARIAN = {
  baja: "text-[var(--color-steel)] bg-[var(--color-steel-light)]",
  besi: "text-[var(--color-rust)] bg-[var(--color-rust-light)]",
  baru: "text-[var(--color-good)] bg-[var(--color-good)]/10",
  bekas: "text-[var(--color-ink-soft)] bg-black/5",
};

export function BadgeBahan({ bahan }) {
  const varian = bahan === "Baja" ? VARIAN.baja : VARIAN.besi;
  return (
    <span
      className={`stamp inline-flex items-center px-2 py-0.5 text-[11px] font-mono font-medium uppercase tracking-wide rounded ${varian}`}
    >
      {bahan}
    </span>
  );
}

export function BadgeKondisi({ kondisi }) {
  const varian = kondisi === "Baru" ? VARIAN.baru : VARIAN.bekas;
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-[11px] font-mono font-medium uppercase tracking-wide rounded-full ${varian}`}
    >
      {kondisi}
    </span>
  );
}
