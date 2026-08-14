import { ImagePlus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { formatRupiah, parseAngkaInput } from "../utils/format";
import { resizeGambar } from "../utils/image";
import { MiniKalkulator } from "./MiniKalkulator";

const KOSONG = {
  namaBarang: "",
  bahan: "Baja",
  kondisi: "Baru",
  satuan: "Meter",
  jumlah: "",
  hargaModal: 0,
  hargaJual: 0,
  gambar: "",
};

export function BarangFormModal({ barangEdit, onClose, onSimpan }) {
  const [form, setForm] = useState(KOSONG);
  const [showKalkulator, setShowKalkulator] = useState(false);
  const [error, setError] = useState("");
  const [errorGambar, setErrorGambar] = useState("");
  const [memprosesGambar, setMemprosesGambar] = useState(false);
  const inputFileRef = useRef(null);

  useEffect(() => {
    if (barangEdit) {
      setForm({ ...KOSONG, ...barangEdit });
    } else {
      setForm(KOSONG);
    }
  }, [barangEdit]);

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handlePilihGambar(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorGambar("");
    setMemprosesGambar(true);
    try {
      const dataUrl = await resizeGambar(file);
      set("gambar", dataUrl);
    } catch (err) {
      setErrorGambar(err.message || "Gagal memproses gambar.");
    } finally {
      setMemprosesGambar(false);
      e.target.value = "";
    }
  }

  function hapusGambar() {
    set("gambar", "");
    if (inputFileRef.current) inputFileRef.current.value = "";
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.namaBarang.trim()) {
      setError("Nama barang wajib diisi.");
      return;
    }
    if (!form.jumlah || Number(form.jumlah) <= 0) {
      setError("Ukuran / jumlah harus lebih dari 0.");
      return;
    }
    setError("");
    onSimpan({
      ...form,
      jumlah: Number(form.jumlah),
      hargaModal: Number(form.hargaModal) || 0,
      hargaJual: Number(form.hargaJual) || 0,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 p-0 sm:p-4">
      <div className="anim-in bg-[var(--color-canvas)] w-full sm:max-w-lg sm:rounded-lg rounded-t-2xl max-h-[92vh] overflow-y-auto border-t sm:border border-[var(--color-line)] shadow-xl">
        <div className="sticky top-0 bg-[var(--color-ink)] text-white px-5 py-4 flex items-center justify-between sm:rounded-t-lg">
          <h2 className="font-display text-lg uppercase tracking-wide">
            {barangEdit ? "Ubah Barang" : "Tambah Barang"}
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
          {/* Foto Barang */}
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wide text-[var(--color-ink-soft)] mb-1">
              Foto Barang (opsional)
            </label>
            <div className="flex items-center gap-3">
              <div className="w-20 h-20 rounded-md border border-[var(--color-line)] bg-white overflow-hidden flex items-center justify-center shrink-0">
                {form.gambar ? (
                  <img
                    src={form.gambar}
                    alt="Pratinjau barang"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ImagePlus size={22} className="text-[var(--color-ink-soft)]" />
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => inputFileRef.current?.click()}
                  disabled={memprosesGambar}
                  className="px-3 py-1.5 rounded-md border border-[var(--color-line)] text-xs font-medium hover:bg-black/5 transition-colors disabled:opacity-50"
                >
                  {memprosesGambar
                    ? "Memproses..."
                    : form.gambar
                    ? "Ganti Foto"
                    : "Pilih Foto"}
                </button>
                {form.gambar && (
                  <button
                    type="button"
                    onClick={hapusGambar}
                    className="px-3 py-1.5 rounded-md text-xs font-medium text-[var(--color-rust)] hover:bg-[var(--color-rust-light)] transition-colors"
                  >
                    Hapus Foto
                  </button>
                )}
                <input
                  ref={inputFileRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePilihGambar}
                  className="hidden"
                />
              </div>
            </div>
            {errorGambar && (
              <p className="text-xs text-[var(--color-rust)] font-medium mt-1.5">
                {errorGambar}
              </p>
            )}
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wide text-[var(--color-ink-soft)] mb-1">
              Nama Barang
            </label>
            <input
              type="text"
              value={form.namaBarang}
              onChange={(e) => set("namaBarang", e.target.value)}
              placeholder="Contoh: Besi Hollow 4x4"
              className="w-full px-3 py-2.5 rounded-md border border-[var(--color-line)] bg-white text-sm outline-none focus:border-[var(--color-ink)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wide text-[var(--color-ink-soft)] mb-1">
                Jenis Bahan
              </label>
              <select
                value={form.bahan}
                onChange={(e) => set("bahan", e.target.value)}
                className="w-full px-3 py-2.5 rounded-md border border-[var(--color-line)] bg-white text-sm outline-none focus:border-[var(--color-ink)]"
              >
                <option value="Baja">Baja</option>
                <option value="Besi Biasa">Besi Biasa</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wide text-[var(--color-ink-soft)] mb-1">
                Kondisi
              </label>
              <select
                value={form.kondisi}
                onChange={(e) => set("kondisi", e.target.value)}
                className="w-full px-3 py-2.5 rounded-md border border-[var(--color-line)] bg-white text-sm outline-none focus:border-[var(--color-ink)]"
              >
                <option value="Baru">Baru</option>
                <option value="Bekas">Bekas</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wide text-[var(--color-ink-soft)] mb-1">
                Tipe Satuan
              </label>
              <select
                value={form.satuan}
                onChange={(e) => set("satuan", e.target.value)}
                className="w-full px-3 py-2.5 rounded-md border border-[var(--color-line)] bg-white text-sm outline-none focus:border-[var(--color-ink)]"
              >
                <option value="Meter">Meter</option>
                <option value="Pcs">Pcs</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wide text-[var(--color-ink-soft)] mb-1">
                Ukuran / Jumlah
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.jumlah}
                onChange={(e) => set("jumlah", e.target.value)}
                placeholder="0"
                className="font-mono w-full px-3 py-2.5 rounded-md border border-[var(--color-line)] bg-white text-sm outline-none focus:border-[var(--color-ink)]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wide text-[var(--color-ink-soft)] mb-1">
              Harga Modal / HPP (per {form.satuan === "Meter" ? "meter" : "pcs"})
            </label>
            <div className="flex items-center border border-[var(--color-line)] rounded-md bg-white px-3 focus-within:border-[var(--color-ink)]">
              <span className="font-mono text-sm text-[var(--color-ink-soft)] mr-1">
                Rp
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={
                  form.hargaModal ? formatRupiah(form.hargaModal).replace("Rp ", "") : ""
                }
                onChange={(e) => set("hargaModal", parseAngkaInput(e.target.value))}
                placeholder="0"
                className="font-mono w-full py-2.5 text-sm outline-none bg-transparent"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-[11px] font-mono uppercase tracking-wide text-[var(--color-ink-soft)]">
                Harga Jual (per {form.satuan === "Meter" ? "meter" : "pcs"})
              </label>
              <button
                type="button"
                onClick={() => setShowKalkulator((v) => !v)}
                className="text-[11px] font-medium text-[var(--color-steel)] hover:text-[var(--color-ink)] underline underline-offset-2"
              >
                {showKalkulator ? "Tutup kalkulator" : "Pakai kalkulator"}
              </button>
            </div>
            <div className="flex items-center border border-[var(--color-line)] rounded-md bg-white px-3 focus-within:border-[var(--color-ink)]">
              <span className="font-mono text-sm text-[var(--color-ink-soft)] mr-1">
                Rp
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={
                  form.hargaJual ? formatRupiah(form.hargaJual).replace("Rp ", "") : ""
                }
                onChange={(e) => set("hargaJual", parseAngkaInput(e.target.value))}
                placeholder="0"
                className="font-mono w-full py-2.5 text-sm outline-none bg-transparent"
              />
            </div>

            {showKalkulator && (
              <div className="mt-2.5">
                <MiniKalkulator
                  compact
                  hargaModal={form.hargaModal}
                  hargaModalTerkunci
                  onTerapkan={(hasil) => {
                    set("hargaJual", hasil);
                    setShowKalkulator(false);
                  }}
                />
              </div>
            )}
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
              className="flex-1 py-2.5 rounded-md bg-[var(--color-ink)] text-white text-sm font-medium hover:bg-[var(--color-steel)] transition-colors"
            >
              {barangEdit ? "Simpan Perubahan" : "Tambah Barang"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}