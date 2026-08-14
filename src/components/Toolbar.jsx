import { Plus, Search } from "lucide-react";

export function Toolbar({
  query,
  onQuery,
  filterBahan,
  onFilterBahan,
  filterKondisi,
  onFilterKondisi,
  onTambah,
}) {
  return (
    <div className="flex flex-col sm:flex-row gap-2.5 mb-4">
      <div className="relative flex-1">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-soft)]"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Cari nama barang..."
          className="w-full pl-9 pr-3 py-2.5 rounded-md border border-[var(--color-line)] bg-white text-sm outline-none focus:border-[var(--color-ink)]"
        />
      </div>

      <div className="flex gap-2.5">
        <select
          value={filterBahan}
          onChange={(e) => onFilterBahan(e.target.value)}
          className="px-3 py-2.5 rounded-md border border-[var(--color-line)] bg-white text-sm outline-none focus:border-[var(--color-ink)]"
        >
          <option value="Semua">Semua Bahan</option>
          <option value="Baja">Baja</option>
          <option value="Besi Biasa">Besi Biasa</option>
        </select>
        <select
          value={filterKondisi}
          onChange={(e) => onFilterKondisi(e.target.value)}
          className="px-3 py-2.5 rounded-md border border-[var(--color-line)] bg-white text-sm outline-none focus:border-[var(--color-ink)]"
        >
          <option value="Semua">Semua Kondisi</option>
          <option value="Baru">Baru</option>
          <option value="Bekas">Bekas</option>
        </select>
        <button
          onClick={onTambah}
          className="shrink-0 flex items-center gap-1.5 px-3.5 py-2.5 rounded-md bg-[var(--color-ink)] text-white text-sm font-medium hover:bg-[var(--color-steel)] transition-colors"
        >
          <Plus size={16} />
          <span className="hidden sm:inline">Tambah</span>
        </button>
      </div>
    </div>
  );
}
