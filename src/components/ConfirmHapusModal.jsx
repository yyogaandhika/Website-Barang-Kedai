import { AlertTriangle } from "lucide-react";

export function ConfirmHapusModal({ barang, onBatal, onKonfirmasi }) {
  if (!barang) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
      <div className="anim-in bg-[var(--color-surface)] w-full max-w-sm rounded-lg border border-[var(--color-line)] shadow-xl p-5">
        <div className="w-10 h-10 rounded-full bg-[var(--color-rust-light)] flex items-center justify-center mb-3">
          <AlertTriangle size={19} className="text-[var(--color-rust)]" />
        </div>
        <h3 className="font-display text-lg uppercase tracking-wide mb-1">
          Hapus Barang?
        </h3>
        <p className="text-sm text-[var(--color-ink-soft)] mb-5">
          <span className="font-medium text-[var(--color-ink)]">
            {barang.namaBarang}
          </span>{" "}
          akan dihapus permanen dari daftar inventaris. Tindakan ini tidak
          bisa dibatalkan.
        </p>
        <div className="flex gap-2.5">
          <button
            onClick={onBatal}
            className="flex-1 py-2.5 rounded-md border border-[var(--color-line)] text-sm font-medium hover:bg-black/5 transition-colors"
          >
            Batal
          </button>
          <button
            onClick={() => onKonfirmasi(barang.id)}
            className="flex-1 py-2.5 rounded-md bg-[var(--color-rust)] text-white text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Ya, Hapus
          </button>
        </div>
      </div>
    </div>
  );
}
