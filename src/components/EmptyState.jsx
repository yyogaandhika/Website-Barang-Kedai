import { PackageSearch, PackagePlus } from "lucide-react";

export function EmptyState({ adaFilter, onTambah }) {
  return (
    <div className="text-center py-16 px-4 border border-dashed border-[var(--color-line)] rounded-lg bg-[var(--color-surface)]/60">
      <div className="w-12 h-12 rounded-full bg-[var(--color-canvas-2)] flex items-center justify-center mx-auto mb-3">
        {adaFilter ? (
          <PackageSearch size={22} className="text-[var(--color-ink-soft)]" />
        ) : (
          <PackagePlus size={22} className="text-[var(--color-ink-soft)]" />
        )}
      </div>
      {adaFilter ? (
        <>
          <p className="font-display uppercase tracking-wide text-[var(--color-ink)]">
            Barang tidak ditemukan
          </p>
          <p className="text-sm text-[var(--color-ink-soft)] mt-1">
            Coba ubah kata kunci pencarian atau filter yang dipakai.
          </p>
        </>
      ) : (
        <>
          <p className="font-display uppercase tracking-wide text-[var(--color-ink)]">
            Rak masih kosong
          </p>
          <p className="text-sm text-[var(--color-ink-soft)] mt-1 mb-4">
            Mulai catat barang pertama di inventaris kedai kamu.
          </p>
          <button
            onClick={onTambah}
            className="px-4 py-2 rounded-md bg-[var(--color-ink)] text-white text-sm font-medium hover:bg-[var(--color-steel)] transition-colors"
          >
            + Tambah Barang
          </button>
        </>
      )}
    </div>
  );
}
