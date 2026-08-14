/**
 * KONTRAK STORAGE ADAPTER
 * ------------------------------------------------------------------
 * Semua adapter penyimpanan (LocalStorage, Supabase, Firebase, dst.)
 * WAJIB mengimplementasikan method async berikut agar bisa dipakai
 * langsung oleh hook `useInventaris` tanpa mengubah kode UI.
 *
 *   async getAll()            -> Promise<Barang[]>
 *   async add(barang)         -> Promise<Barang>            (barang baru + id)
 *   async update(id, patch)   -> Promise<Barang>            (barang setelah diupdate)
 *   async remove(id)          -> Promise<void>
 *
 * Struktur objek Barang:
 * {
 *   id: string,
 *   namaBarang: string,
 *   bahan: "Baja" | "Besi Biasa",
 *   kondisi: "Baru" | "Bekas",
 *   satuan: "Meter" | "Pcs",
 *   jumlah: number,
 *   hargaModal: number,
 *   hargaJual: number,
 *   dibuatPada: string (ISO date)
 * }
 *
 * Untuk pindah ke Supabase/Firebase:
 *   1. Buat file adapter baru mengikuti kontrak di atas
 *      (lihat contoh di supabaseAdapter.example.js).
 *   2. Ganti export di `storage/index.js` agar menunjuk ke adapter baru.
 *   Tidak ada kode komponen/hook yang perlu diubah.
 */

export const STORAGE_EVENTS = {
  CHANGED: "kedai-inventaris:changed",
};
