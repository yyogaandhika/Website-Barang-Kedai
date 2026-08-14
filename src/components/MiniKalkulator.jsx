import { useMemo, useState } from "react";
import { formatRupiah, parseAngkaInput } from "../utils/format";
import { hitungHargaJual, PRESET_MARGIN } from "../utils/kalkulatorHarga";

/**
 * Kalkulator harga jual.
 * Props:
 *  - hargaModal: number (dikontrol dari luar jika `hargaModalTerkunci` true)
 *  - onHargaModalChange: (n:number) => void
 *  - hargaModalTerkunci: boolean — sembunyikan input modal, pakai nilai dari luar
 *  - onTerapkan: (hargaJual:number) => void — tombol "Gunakan harga ini"
 *  - compact: boolean — versi ringkas untuk dalam modal form
 */
export function MiniKalkulator({
  hargaModal = 0,
  onHargaModalChange,
  hargaModalTerkunci = false,
  onTerapkan,
  compact = false,
}) {
  const [mode, setMode] = useState("persen"); // "persen" | "nominal"
  const [persen, setPersen] = useState(20);
  const [nominal, setNominal] = useState(0);

  const hasil = useMemo(
    () => hitungHargaJual({ hargaModal, mode, persen, nominal }),
    [hargaModal, mode, persen, nominal]
  );

  return (
    <div
      className={`border border-[var(--color-line)] bg-[var(--color-surface)] rounded-md ${
        compact ? "p-3" : "p-4 sm:p-5"
      }`}
    >
      {!hargaModalTerkunci && (
        <div className="mb-3">
          <label className="block text-[11px] font-mono uppercase tracking-wide text-[var(--color-ink-soft)] mb-1">
            Harga Modal
          </label>
          <div className="flex items-center border border-[var(--color-line)] rounded-md bg-white focus-within:border-[var(--color-ink)] px-3">
            <span className="font-mono text-sm text-[var(--color-ink-soft)] mr-1">
              Rp
            </span>
            <input
              type="text"
              inputMode="numeric"
              value={hargaModal ? formatRupiah(hargaModal).replace("Rp ", "") : ""}
              onChange={(e) =>
                onHargaModalChange?.(parseAngkaInput(e.target.value))
              }
              placeholder="0"
              className="font-mono w-full py-2 text-sm outline-none bg-transparent"
            />
          </div>
        </div>
      )}

      <div className="flex gap-1.5 mb-3">
        <button
          type="button"
          onClick={() => setMode("persen")}
          className={`flex-1 text-xs font-medium py-1.5 rounded-md border transition-colors ${
            mode === "persen"
              ? "bg-[var(--color-ink)] text-white border-[var(--color-ink)]"
              : "border-[var(--color-line)] text-[var(--color-ink-soft)] hover:border-[var(--color-ink)]"
          }`}
        >
          % Margin
        </button>
        <button
          type="button"
          onClick={() => setMode("nominal")}
          className={`flex-1 text-xs font-medium py-1.5 rounded-md border transition-colors ${
            mode === "nominal"
              ? "bg-[var(--color-ink)] text-white border-[var(--color-ink)]"
              : "border-[var(--color-line)] text-[var(--color-ink-soft)] hover:border-[var(--color-ink)]"
          }`}
        >
          Nominal Untung
        </button>
      </div>

      {mode === "persen" ? (
        <div>
          <div className="flex flex-wrap gap-1.5 mb-2">
            {PRESET_MARGIN.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPersen(p)}
                className={`px-2.5 py-1 rounded-full text-xs font-mono font-medium border transition-colors ${
                  persen === p
                    ? "bg-[var(--color-safety)] border-[var(--color-safety-dark)] text-[var(--color-ink)]"
                    : "border-[var(--color-line)] text-[var(--color-ink-soft)] hover:border-[var(--color-safety-dark)]"
                }`}
              >
                {p}%
              </button>
            ))}
          </div>
          <div className="flex items-center border border-[var(--color-line)] rounded-md bg-white px-3 focus-within:border-[var(--color-ink)]">
            <input
              type="number"
              min="0"
              step="0.5"
              value={persen}
              onChange={(e) => setPersen(e.target.value)}
              className="font-mono w-full py-2 text-sm outline-none bg-transparent"
            />
            <span className="font-mono text-sm text-[var(--color-ink-soft)]">%</span>
          </div>
        </div>
      ) : (
        <div className="flex items-center border border-[var(--color-line)] rounded-md bg-white px-3 focus-within:border-[var(--color-ink)]">
          <span className="font-mono text-sm text-[var(--color-ink-soft)] mr-1">
            Rp
          </span>
          <input
            type="text"
            inputMode="numeric"
            value={nominal ? formatRupiah(nominal).replace("Rp ", "") : ""}
            onChange={(e) => setNominal(parseAngkaInput(e.target.value))}
            placeholder="0"
            className="font-mono w-full py-2 text-sm outline-none bg-transparent"
          />
        </div>
      )}

      {/* Hasil ala struk */}
      <div className="mt-4 pt-3 border-t border-dashed border-[var(--color-line)] space-y-1.5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--color-ink-soft)]">Harga Modal</span>
          <span className="font-mono">{formatRupiah(hargaModal)}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--color-ink-soft)]">
            Untung / unit ({hasil.persenEfektif.toFixed(1).replace(".", ",")}%)
          </span>
          <span className="font-mono text-[var(--color-good)]">
            +{formatRupiah(hasil.untung)}
          </span>
        </div>
        <div className="flex items-center justify-between pt-1.5 mt-1 border-t border-[var(--color-line)]">
          <span className="font-display text-sm uppercase tracking-wide">
            Harga Jual
          </span>
          <span className="font-mono text-lg font-semibold text-[var(--color-safety-dark)]">
            {formatRupiah(hasil.hargaJual)}
          </span>
        </div>
      </div>

      {onTerapkan && (
        <button
          type="button"
          onClick={() => onTerapkan(Math.round(hasil.hargaJual))}
          className="mt-3 w-full py-2 rounded-md bg-[var(--color-ink)] text-white text-sm font-medium hover:bg-[var(--color-steel)] transition-colors"
        >
          Gunakan harga ini
        </button>
      )}
    </div>
  );
}
