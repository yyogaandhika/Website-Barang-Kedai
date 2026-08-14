import { Package, Pencil, Trash2 } from "lucide-react";
import { formatAngka, formatRupiah } from "../utils/format";
import { BadgeBahan, BadgeKondisi } from "./Badge";

function untungPerUnit(b) {
  return (Number(b.hargaJual) || 0) - (Number(b.hargaModal) || 0);
}

function Thumbnail({ gambar, nama, className }) {
  if (gambar) {
    return (
      <img
        src={gambar}
        alt={nama}
        className={`object-cover ${className}`}
      />
    );
  }
  return (
    <div
      className={`flex items-center justify-center bg-[var(--color-canvas-2)] ${className}`}
    >
      <Package size={16} className="text-[var(--color-ink-soft)]" />
    </div>
  );
}

export function DaftarBarang({ daftar, onEdit, onHapus }) {
  return (
    <>
      {/* Tabel ledger — desktop & tablet */}
      <div className="hidden md:block border border-[var(--color-line)] rounded-lg overflow-hidden bg-[var(--color-surface)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[var(--color-ink)] text-white">
              <th className="px-3 py-3 w-14"></th>
              <th className="text-left font-display font-medium uppercase tracking-wide text-xs px-4 py-3">
                Nama Barang
              </th>
              <th className="text-left font-display font-medium uppercase tracking-wide text-xs px-3 py-3">
                Bahan
              </th>
              <th className="text-left font-display font-medium uppercase tracking-wide text-xs px-3 py-3">
                Kondisi
              </th>
              <th className="text-right font-display font-medium uppercase tracking-wide text-xs px-3 py-3">
                Jumlah
              </th>
              <th className="text-right font-display font-medium uppercase tracking-wide text-xs px-3 py-3">
                Modal
              </th>
              <th className="text-right font-display font-medium uppercase tracking-wide text-xs px-3 py-3">
                Jual
              </th>
              <th className="text-right font-display font-medium uppercase tracking-wide text-xs px-3 py-3">
                Untung/Unit
              </th>
              <th className="px-3 py-3 w-20"></th>
            </tr>
          </thead>
          <tbody>
            {daftar.map((b, i) => {
              const untung = untungPerUnit(b);
              return (
                <tr
                  key={b.id}
                  className={`border-t border-[var(--color-line)] hover:bg-[var(--color-canvas)]/60 transition-colors ${
                    i % 2 === 1 ? "bg-black/[0.015]" : ""
                  }`}
                >
                  <td className="px-3 py-2">
                    <Thumbnail
                      gambar={b.gambar}
                      nama={b.namaBarang}
                      className="w-10 h-10 rounded-md border border-[var(--color-line)]"
                    />
                  </td>
                  <td className="px-4 py-3 font-medium">{b.namaBarang}</td>
                  <td className="px-3 py-3">
                    <BadgeBahan bahan={b.bahan} />
                  </td>
                  <td className="px-3 py-3">
                    <BadgeKondisi kondisi={b.kondisi} />
                  </td>
                  <td className="px-3 py-3 text-right font-mono">
                    {formatAngka(b.jumlah)} {b.satuan === "Meter" ? "m" : "pcs"}
                  </td>
                  <td className="px-3 py-3 text-right font-mono">
                    {formatRupiah(b.hargaModal)}
                  </td>
                  <td className="px-3 py-3 text-right font-mono">
                    {formatRupiah(b.hargaJual)}
                  </td>
                  <td
                    className={`px-3 py-3 text-right font-mono font-medium ${
                      untung >= 0 ? "text-[var(--color-good)]" : "text-[var(--color-rust)]"
                    }`}
                  >
                    {untung >= 0 ? "+" : ""}
                    {formatRupiah(untung)}
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => onEdit(b)}
                        aria-label={`Ubah ${b.namaBarang}`}
                        className="p-1.5 rounded hover:bg-[var(--color-steel-light)] text-[var(--color-steel)] transition-colors"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => onHapus(b)}
                        aria-label={`Hapus ${b.namaBarang}`}
                        className="p-1.5 rounded hover:bg-[var(--color-rust-light)] text-[var(--color-rust)] transition-colors"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Kartu — mobile */}
      <div className="md:hidden space-y-2.5">
        {daftar.map((b) => {
          const untung = untungPerUnit(b);
          return (
            <div
              key={b.id}
              className="bg-[var(--color-surface)] border border-[var(--color-line)] rounded-lg p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-3">
                  <Thumbnail
                    gambar={b.gambar}
                    nama={b.namaBarang}
                    className="w-12 h-12 rounded-md border border-[var(--color-line)] shrink-0"
                  />
                  <div>
                    <p className="font-medium">{b.namaBarang}</p>
                    <div className="flex gap-1.5 mt-1.5">
                      <BadgeBahan bahan={b.bahan} />
                      <BadgeKondisi kondisi={b.kondisi} />
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => onEdit(b)}
                    aria-label={`Ubah ${b.namaBarang}`}
                    className="p-1.5 rounded hover:bg-[var(--color-steel-light)] text-[var(--color-steel)] transition-colors"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => onHapus(b)}
                    aria-label={`Hapus ${b.namaBarang}`}
                    className="p-1.5 rounded hover:bg-[var(--color-rust-light)] text-[var(--color-rust)] transition-colors"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-y-1.5 gap-x-3 mt-3 pt-3 border-t border-dashed border-[var(--color-line)] text-sm">
                <span className="text-[var(--color-ink-soft)]">Jumlah</span>
                <span className="font-mono text-right">
                  {formatAngka(b.jumlah)} {b.satuan === "Meter" ? "m" : "pcs"}
                </span>
                <span className="text-[var(--color-ink-soft)]">Modal</span>
                <span className="font-mono text-right">
                  {formatRupiah(b.hargaModal)}
                </span>
                <span className="text-[var(--color-ink-soft)]">Jual</span>
                <span className="font-mono text-right">
                  {formatRupiah(b.hargaJual)}
                </span>
                <span className="text-[var(--color-ink-soft)]">Untung/Unit</span>
                <span
                  className={`font-mono text-right font-medium ${
                    untung >= 0 ? "text-[var(--color-good)]" : "text-[var(--color-rust)]"
                  }`}
                >
                  {untung >= 0 ? "+" : ""}
                  {formatRupiah(untung)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}