import { X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { formatRupiah, hariIni, parseAngkaInput } from "../utils/format";

export function TransaksiFormModal({ daftarBarang, onClose, onSimpan }) {
  const [barangId, setBarangId] = useState(daftarBarang[0]?.id || "");
  const [jenis, setJenis] = useState("Jual");
  const [jumlah, setJumlah] = useState("");
  const [hargaSatuan, setHargaSatuan] = useState(0);
  const [tanggal, setTanggal] = useState(hariIni());
  const [catatan, setCatatan] = useState("");
  const [error, setError] = useState("");
  const [menyimpan, setMenyimpan] = useState(false);

  const barangTerpilih = useMemo(
    () => daftarBarang.find((b) => b.id === barangId),
    [daftarBarang, barangId]
  );

  // Auto-isi harga satuan saat pilih barang/jenis berubah
  useEffect(() => {
    if (!barangTerpilih) return;
    setHargaSatuan(
      jenis === "Jual" ? barangTerpilih.hargaJual : barangTerpilih.hargaModal
    );
  }, [barangTerpilih, jenis]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!barangId) {
      setError("Pilih barang terlebih dahulu.");
      return;
    }
    if (!jumlah || Number(jumlah) <= 0) {
      setError("Jumlah harus lebih dari 0.");
      return;
    }
    if (jenis === "Jual" && barangTerpilih && Number(jumlah) > barangTerpilih.jumlah) {
      setError(`Stok tidak cukup. Sisa stok: ${barangTerpilih.jumlah}`);
      return;
    }
    setError("");
    setMenyimpan(true);
    try {
      await onSimpan({
        barangId,
        jenis,
        jumlah: Number(jumlah),
        hargaSatuan: Number(hargaSatuan) || 0,
        tanggal,
        catatan,
      });
    } catch (err) {
      setError(err.message || "Gagal menyimpan transaksi.");
    } finally {
      setMenyimpan(false);
    }
  }

  if (daftarBarang.length === 0) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
        <div className="bg-[var(--color-surface)] rounded-lg border border-[var(--color-line)] p-5 max-w-sm text-center">
          <p className="text-sm mb-4">
            Belum ada barang di inventaris. Tambahkan barang dulu sebelum
            mencatat transaksi.
          </p>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md bg-[var(--color-ink)] text-white text-sm"
          >
            Tutup
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 p-0 sm:p-4">
      <div className="anim-in bg-[var(--color-canvas)] w-full sm:max-w-lg sm:rounded-lg rounded-t-2xl max-h-[92vh] overflow-y-auto border-t sm:border border-[var(--color-line)] shadow-xl">
        <div className="sticky top-0 bg-[var(--color-ink)] text-white px-5 py-4 flex items-center justify-between sm:rounded-t-lg">
          <h2 className="font-display text-lg uppercase tracking-wide">
            Catat Transaksi
          </h2>
          <button
            onClick={onClose}
            aria-label="Tutup"
            className="p-1 rounded hover:bg-white/10 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setJenis("Beli")}
              className={`flex-1 py-2 rounded-md border text-sm font-medium transition-colors ${
                jenis === "Beli"
                  ? "bg-[var(--color-steel)] border-[var(--color-steel)] text-white"
                  : "border-[var(--color-line)] text-[var(--color-ink-soft)]"
              }`}
            >
              Barang Dibeli (Stok Masuk)
            </button>
            <button
              type="button"
              onClick={() => setJenis("Jual")}
              className={`flex-1 py-2 rounded-md border text-sm font-medium transition-colors ${
                jenis === "Jual"
                  ? "bg-[var(--color-safety)] border-[var(--color-safety-dark)] text-[var(--color-ink)]"
                  : "border-[var(--color-line)] text-[var(--color-ink-soft)]"
              }`}
            >
              Barang Terjual (Stok Keluar)
            </button>
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wide text-[var(--color-ink-soft)] mb-1">
              Barang
            </label>
            <select
              value={barangId}
              onChange={(e) => setBarangId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-md border border-[var(--color-line)] bg-white text-sm outline-none focus:border-[var(--color-ink)]"
            >
              {daftarBarang.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.namaBarang} (stok: {b.jumlah} {b.satuan === "Meter" ? "m" : "pcs"})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wide text-[var(--color-ink-soft)] mb-1">
                Jumlah
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={jumlah}
                onChange={(e) => setJumlah(e.target.value)}
                placeholder="0"
                className="font-mono w-full px-3 py-2.5 rounded-md border border-[var(--color-line)] bg-white text-sm outline-none focus:border-[var(--color-ink)]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wide text-[var(--color-ink-soft)] mb-1">
                Tanggal
              </label>
              <input
                type="date"
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                className="font-mono w-full px-3 py-2.5 rounded-md border border-[var(--color-line)] bg-white text-sm outline-none focus:border-[var(--color-ink)]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wide text-[var(--color-ink-soft)] mb-1">
              Harga {jenis === "Jual" ? "Jual" : "Beli"} / Satuan
            </label>
            <div className="flex items-center border border-[var(--color-line)] rounded-md bg-white px-3 focus-within:border-[var(--color-ink)]">
              <span className="font-mono text-sm text-[var(--color-ink-soft)] mr-1">
                Rp
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={hargaSatuan ? formatRupiah(hargaSatuan).replace("Rp ", "") : ""}
                onChange={(e) => setHargaSatuan(parseAngkaInput(e.target.value))}
                className="font-mono w-full py-2.5 text-sm outline-none bg-transparent"
              />
            </div>
          </div>

          {jumlah && hargaSatuan ? (
            <div className="flex items-center justify-between text-sm bg-[var(--color-surface)] border border-[var(--color-line)] rounded-md px-3 py-2.5">
              <span className="text-[var(--color-ink-soft)]">Total</span>
              <span className="font-mono font-semibold">
                {formatRupiah(Number(jumlah) * Number(hargaSatuan))}
              </span>
            </div>
          ) : null}

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wide text-[var(--color-ink-soft)] mb-1">
              Catatan (opsional)
            </label>
            <textarea
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
              rows={2}
              placeholder="Contoh: beli dari supplier A"
              className="w-full px-3 py-2.5 rounded-md border border-[var(--color-line)] bg-white text-sm outline-none focus:border-[var(--color-ink)] resize-none"
            />
          </div>

          {error && (
            <p className="text-sm text-[var(--color-rust)] font-medium">{error}</p>
          )}

          <div className="flex gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-md border border-[var(--color-line)] text-sm font-medium hover:bg-black/5 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={menyimpan}
              className="flex-1 py-2.5 rounded-md bg-[var(--color-ink)] text-white text-sm font-medium hover:bg-[var(--color-steel)] transition-colors disabled:opacity-50"
            >
              {menyimpan ? "Menyimpan..." : "Simpan Transaksi"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}