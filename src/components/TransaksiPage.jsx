import { ArrowDownCircle, ArrowUpCircle, Plus, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { awalBulanIni, formatRupiah, formatTanggal, hariIni } from "../utils/format";
import { TransaksiFormModal } from "./TransaksiFormModal";

export function TransaksiPage({
  daftarTransaksi,
  daftarBarang,
  dimuat,
  onTambah,
  onHapus,
}) {
  const [dariTanggal, setDariTanggal] = useState(awalBulanIni());
  const [sampaiTanggal, setSampaiTanggal] = useState(hariIni());
  const [formTerbuka, setFormTerbuka] = useState(false);

  const tersaring = useMemo(() => {
    return daftarTransaksi.filter(
      (t) => t.tanggal >= dariTanggal && t.tanggal <= sampaiTanggal
    );
  }, [daftarTransaksi, dariTanggal, sampaiTanggal]);

  const ringkasan = useMemo(() => {
    let totalPembelian = 0;
    let totalPenjualan = 0;
    let totalUntung = 0;
    for (const t of tersaring) {
      if (t.jenis === "Beli") {
        totalPembelian += Number(t.total) || 0;
      } else {
        totalPenjualan += Number(t.total) || 0;
        const modal = Number(t.hargaModalSnapshot) || 0;
        totalUntung += ((Number(t.hargaSatuan) || 0) - modal) * (Number(t.jumlah) || 0);
      }
    }
    return { totalPembelian, totalPenjualan, totalUntung };
  }, [tersaring]);

  async function handleSimpan(payload) {
    await onTambah(payload);
    setFormTerbuka(false);
  }

  return (
    <div className="anim-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
        <div className="flex gap-2.5">
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wide text-[var(--color-ink-soft)] mb-1">
              Dari
            </label>
            <input
              type="date"
              value={dariTanggal}
              onChange={(e) => setDariTanggal(e.target.value)}
              className="font-mono px-3 py-2 rounded-md border border-[var(--color-line)] bg-white text-sm outline-none focus:border-[var(--color-ink)]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wide text-[var(--color-ink-soft)] mb-1">
              Sampai
            </label>
            <input
              type="date"
              value={sampaiTanggal}
              onChange={(e) => setSampaiTanggal(e.target.value)}
              className="font-mono px-3 py-2 rounded-md border border-[var(--color-line)] bg-white text-sm outline-none focus:border-[var(--color-ink)]"
            />
          </div>
        </div>
        <button
          onClick={() => setFormTerbuka(true)}
          className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-md bg-[var(--color-ink)] text-white text-sm font-medium hover:bg-[var(--color-steel)] transition-colors"
        >
          <Plus size={16} />
          Catat Transaksi
        </button>
      </div>

      {/* Ringkasan */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
        <div className="tag-card bg-[var(--color-surface)] border border-[var(--color-line)] px-4 pt-5 pb-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink-soft)]">
            Total Pembelian
          </p>
          <p className="font-display text-2xl text-[var(--color-steel)] mt-1">
            {formatRupiah(ringkasan.totalPembelian)}
          </p>
        </div>
        <div className="tag-card bg-[var(--color-surface)] border border-[var(--color-line)] px-4 pt-5 pb-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink-soft)]">
            Total Penjualan
          </p>
          <p className="font-display text-2xl text-[var(--color-ink)] mt-1">
            {formatRupiah(ringkasan.totalPenjualan)}
          </p>
        </div>
        <div className="tag-card bg-[var(--color-surface)] border border-[var(--color-line)] px-4 pt-5 pb-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink-soft)]">
            Estimasi Untung
          </p>
          <p className="font-display text-2xl text-[var(--color-safety-dark)] mt-1">
            {formatRupiah(ringkasan.totalUntung)}
          </p>
        </div>
      </div>

      {/* Daftar transaksi */}
      {!dimuat ? (
        <p className="text-sm text-[var(--color-ink-soft)] text-center py-10">
          Memuat riwayat transaksi...
        </p>
      ) : tersaring.length === 0 ? (
        <div className="text-center py-14 border border-dashed border-[var(--color-line)] rounded-lg bg-[var(--color-surface)]/60">
          <p className="text-sm text-[var(--color-ink-soft)]">
            Belum ada transaksi di rentang tanggal ini.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {tersaring.map((t) => {
            const untung =
              t.jenis === "Jual"
                ? ((Number(t.hargaSatuan) || 0) - (Number(t.hargaModalSnapshot) || 0)) *
                  (Number(t.jumlah) || 0)
                : null;
            return (
              <div
                key={t.id}
                className="flex items-center gap-3 bg-[var(--color-surface)] border border-[var(--color-line)] rounded-lg px-4 py-3"
              >
                {t.jenis === "Beli" ? (
                  <ArrowDownCircle size={20} className="text-[var(--color-steel)] shrink-0" />
                ) : (
                  <ArrowUpCircle size={20} className="text-[var(--color-safety-dark)] shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">
                    {t.namaBarangSnapshot}
                  </p>
                  <p className="text-xs text-[var(--color-ink-soft)] font-mono">
                    {formatTanggal(t.tanggal)} · {t.jumlah} × {formatRupiah(t.hargaSatuan)}
                    {t.catatan ? ` · ${t.catatan}` : ""}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-mono font-semibold text-sm">
                    {formatRupiah(t.total)}
                  </p>
                  {untung !== null && (
                    <p
                      className={`text-xs font-mono ${
                        untung >= 0 ? "text-[var(--color-good)]" : "text-[var(--color-rust)]"
                      }`}
                    >
                      {untung >= 0 ? "+" : ""}
                      {formatRupiah(untung)}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => onHapus(t)}
                  aria-label="Hapus transaksi"
                  className="p-1.5 rounded hover:bg-[var(--color-rust-light)] text-[var(--color-rust)] transition-colors shrink-0"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {formTerbuka && (
        <TransaksiFormModal
          daftarBarang={daftarBarang}
          onClose={() => setFormTerbuka(false)}
          onSimpan={handleSimpan}
        />
      )}
    </div>
  );
}