import { Boxes, Calculator, Receipt } from "lucide-react";

export function Header({ tab, onTab }) {
  return (
    <header className="bg-[var(--color-ink)] text-white sticky top-0 z-40">
      <div className="h-1 bg-[var(--color-safety)]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded bg-[var(--color-safety)] flex items-center justify-center shrink-0">
            <Boxes
              size={17}
              className="text-[var(--color-ink)]"
              strokeWidth={2.5}
            />
          </div>

          <div className="leading-none">
            <h1 className="font-display text-lg sm:text-xl uppercase tracking-wide">
              Stok Kedai
            </h1>

            <p className="text-[10px] text-white/50 font-mono tracking-wide hidden sm:block">
              Inventaris &amp; Harga Jual
            </p>
          </div>
        </div>

        <nav className="flex gap-1 bg-white/10 rounded-md p-1">
          {/* Dashboard */}
          <button
            onClick={() => onTab("dashboard")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors ${
              tab === "dashboard"
                ? "bg-[var(--color-safety)] text-[var(--color-ink)]"
                : "text-white/75 hover:text-white"
            }`}
          >
            <Boxes size={14} />
            <span className="hidden sm:inline">Dashboard</span>
          </button>

          {/* Kalkulator */}
          <button
            onClick={() => onTab("kalkulator")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors ${
              tab === "kalkulator"
                ? "bg-[var(--color-safety)] text-[var(--color-ink)]"
                : "text-white/75 hover:text-white"
            }`}
          >
            <Calculator size={14} />
            <span className="hidden sm:inline">Kalkulator</span>
          </button>

          {/* Transaksi */}
          <button
            onClick={() => onTab("transaksi")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors ${
              tab === "transaksi"
                ? "bg-[var(--color-safety)] text-[var(--color-ink)]"
                : "text-white/75 hover:text-white"
            }`}
          >
            <Receipt size={14} />
            <span className="hidden sm:inline">Transaksi</span>
          </button>
        </nav>
      </div>
    </header>
  );
}