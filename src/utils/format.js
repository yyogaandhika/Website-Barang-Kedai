/**
 * Format angka menjadi string Rupiah, contoh: 150000 -> "Rp 150.000"
 */
export function formatRupiah(value) {
  const n = Number(value) || 0;
  return "Rp " + Math.round(n).toLocaleString("id-ID");
}

/**
 * Format angka biasa dengan pemisah ribuan ala Indonesia (titik).
 */
export function formatAngka(value, opts = {}) {
  const n = Number(value) || 0;
  return n.toLocaleString("id-ID", opts);
}

/**
 * Ambil angka murni dari input teks berformat Rupiah/angka
 * (buang semua karakter selain digit).
 */
export function parseAngkaInput(text) {
  if (text === null || text === undefined) return 0;
  const digitsOnly = String(text).replace(/[^\d]/g, "");
  return digitsOnly ? parseInt(digitsOnly, 10) : 0;
}

/**
 * Format persen sederhana, contoh: 12.5 -> "12,5%"
 */
export function formatPersen(value) {
  const n = Number(value) || 0;
  const rounded = Math.round(n * 10) / 10;
  return rounded.toString().replace(".", ",") + "%";
}
