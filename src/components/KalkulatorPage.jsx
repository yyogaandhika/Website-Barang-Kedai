import { Calculator } from "lucide-react";
import { useState } from "react";
import { MiniKalkulator } from "./MiniKalkulator";

export function KalkulatorPage() {
  const [hargaModal, setHargaModal] = useState(0);

  return (
    <div className="max-w-xl mx-auto anim-in">
      <div className="flex items-center gap-2.5 mb-1">
        <div className="w-8 h-8 rounded-md bg-[var(--color-ink)] flex items-center justify-center shrink-0">
          <Calculator size={16} className="text-[var(--color-safety)]" />
        </div>
        <h2 className="font-display text-xl uppercase tracking-wide">
          Kalkulator Harga Jual
        </h2>
      </div>
      <p className="text-sm text-[var(--color-ink-soft)] mb-5 ml-[42px]">
        Masukkan harga modal, pilih margin, dan dapatkan rekomendasi harga
        jual beserta estimasi untungnya.
      </p>

      <MiniKalkulator
        hargaModal={hargaModal}
        onHargaModalChange={setHargaModal}
      />

      <p className="text-[11px] text-[var(--color-ink-soft)] mt-3 text-center">
        Hasil ini hanya perhitungan cepat — buka menu Dashboard untuk
        menyimpan barang sekaligus harga jualnya.
      </p>
    </div>
  );
}
