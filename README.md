# Stok Kedai — Inventaris & Kalkulator Harga Jual

Aplikasi web sederhana untuk mencatat inventaris barang kedai (besi/baja)
dan menghitung rekomendasi harga jual berdasarkan margin keuntungan.

## Tech Stack

- React.js + Vite
- Tailwind CSS v4
- lucide-react (ikon)
- Penyimpanan data: LocalStorage browser (default, tanpa backend)

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

Untuk build produksi:

```bash
npm run build
npm run preview
```

## Fitur

1. **Manajemen Barang (CRUD)** — tambah, lihat, edit, hapus barang dengan
   atribut nama, jenis bahan (Baja/Besi Biasa), kondisi (Baru/Bekas), satuan
   (Meter/Pcs), jumlah, harga modal, dan harga jual.
2. **Kalkulator Harga Jual** — hitung rekomendasi harga jual dari harga modal
   berdasarkan persentase margin (dengan tombol preset 10%/15%/20%/25%) atau
   nominal untung, lengkap dengan estimasi keuntungan bersih per unit.
   Kalkulator ini bisa dipakai berdiri sendiri di tab "Kalkulator", atau
   langsung di dalam form tambah/edit barang.
3. **Dashboard & Pencarian** — daftar barang (tabel di desktop, kartu di
   mobile), pencarian berdasarkan nama, filter berdasarkan bahan dan
   kondisi, serta ringkasan total jenis barang & total nilai inventaris.
4. **Format Rupiah otomatis** di semua tampilan harga.
5. **Data tidak hilang saat refresh** karena disimpan di LocalStorage.

## Struktur Proyek

```
src/
  components/        Komponen UI (form, tabel, kalkulator, dsb.)
  hooks/
    useInventaris.js Hook CRUD + statistik, memanggil storage adapter
  lib/storage/
    adapter.js                  Kontrak/interface storage adapter
    localStorageAdapter.js      Adapter aktif (default)
    supabaseAdapter.example.js  Contoh adapter cloud (stub, belum aktif)
    index.js                    Titik ganti adapter aktif
  utils/
    format.js             Format Rupiah, angka, persen
    kalkulatorHarga.js    Logika perhitungan harga jual
```

## Pindah ke Penyimpanan Cloud (Supabase/Firebase)

Aplikasi ini sudah disiapkan dengan pola *storage adapter*, jadi UI tidak
perlu diubah sama sekali saat pindah dari LocalStorage ke database cloud.

1. Buat adapter baru yang mengikuti kontrak di `src/lib/storage/adapter.js`
   (contoh lengkap untuk Supabase ada di
   `src/lib/storage/supabaseAdapter.example.js`, tinggal di-uncomment &
   sesuaikan).
2. Ubah satu baris export di `src/lib/storage/index.js` agar menunjuk ke
   adapter baru tersebut.
3. Selesai — seluruh komponen dan hook `useInventaris` otomatis memakai
   adapter baru.
