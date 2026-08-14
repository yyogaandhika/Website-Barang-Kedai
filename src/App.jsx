import { Boxes, Coins, Layers } from "lucide-react";
import { useMemo, useState } from "react";

import { BarangFormModal } from "./components/BarangFormModal";
import { ConfirmHapusModal } from "./components/ConfirmHapusModal";
import { DaftarBarang } from "./components/DaftarBarang";
import { EmptyState } from "./components/EmptyState";
import { Header } from "./components/Header";
import { KalkulatorPage } from "./components/KalkulatorPage";
import { StatCard } from "./components/StatCard";
import { Toolbar } from "./components/Toolbar";
import { TransaksiPage } from "./components/TransaksiPage";

import { useInventaris } from "./hooks/useInventaris";
import { useTransaksi } from "./hooks/useTransaksi";

import { formatRupiah } from "./utils/format";

export default function App() {
  // =========================
  // INVENTARIS
  // =========================
  const {
    daftar,
    dimuat,
    statistik,
    tambahBarang,
    updateBarang,
    hapusBarang,
    muatUlang,
  } = useInventaris();

  // =========================
  // TRANSAKSI
  // =========================
  const {
    daftar: daftarTransaksi,
    dimuat: transaksiDimuat,
    tambahTransaksi,
    hapusTransaksi,
  } = useTransaksi();

  // =========================
  // STATE
  // =========================
  const [tab, setTab] = useState("dashboard");

  const [query, setQuery] = useState("");
  const [filterBahan, setFilterBahan] = useState("Semua");
  const [filterKondisi, setFilterKondisi] = useState("Semua");

  const [formTerbuka, setFormTerbuka] = useState(false);
  const [barangEdit, setBarangEdit] = useState(null);
  const [barangDihapus, setBarangDihapus] = useState(null);

  // =========================
  // FILTER BARANG
  // =========================
  const daftarTersaring = useMemo(() => {
    return daftar.filter((b) => {
      const cocokNama = b.namaBarang
        .toLowerCase()
        .includes(query.trim().toLowerCase());

      const cocokBahan =
        filterBahan === "Semua" || b.bahan === filterBahan;

      const cocokKondisi =
        filterKondisi === "Semua" || b.kondisi === filterKondisi;

      return cocokNama && cocokBahan && cocokKondisi;
    });
  }, [daftar, query, filterBahan, filterKondisi]);

  // =========================
  // TAMBAH BARANG
  // =========================
  function bukaTambah() {
    setBarangEdit(null);
    setFormTerbuka(true);
  }

  // =========================
  // EDIT BARANG
  // =========================
  function bukaEdit(barang) {
    setBarangEdit(barang);
    setFormTerbuka(true);
  }

  // =========================
  // SIMPAN BARANG
  // =========================
  async function simpanBarang(data) {
    if (barangEdit) {
      await updateBarang(barangEdit.id, data);
    } else {
      await tambahBarang(data);
    }

    setFormTerbuka(false);
    setBarangEdit(null);
  }

  // =========================
  // TAMBAH TRANSAKSI
  // =========================
  async function tambahTransaksiBaru(payload) {
    await tambahTransaksi(payload);

    // Refresh data barang supaya stok terbaru langsung muncul
    await muatUlang();
  }

  // =========================
  // HAPUS TRANSAKSI
  // =========================
  async function hapusTransaksiTerpilih(transaksi) {
    await hapusTransaksi(transaksi.id);

    // Refresh data barang karena stok dikembalikan
    await muatUlang();
  }

  // =========================
  // HAPUS BARANG
  // =========================
  async function konfirmasiHapus(id) {
    await hapusBarang(id);
    setBarangDihapus(null);
  }

  // =========================
  // CEK FILTER AKTIF
  // =========================
  const adaFilterAktif =
    query.trim() !== "" ||
    filterBahan !== "Semua" ||
    filterKondisi !== "Semua";

  // =========================
  // RENDER
  // =========================
  return (
    <div className="min-h-screen pb-16">
      <Header tab={tab} onTab={setTab} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6">

        {/* =====================================
            KALKULATOR
        ===================================== */}
        {tab === "kalkulator" ? (
          <KalkulatorPage />

        ) : tab === "transaksi" ? (

          /* =====================================
             TRANSAKSI
          ===================================== */
          <TransaksiPage
            daftarTransaksi={daftarTransaksi}
            daftarBarang={daftar}
            dimuat={transaksiDimuat}
            onTambah={tambahTransaksiBaru}
            onHapus={hapusTransaksiTerpilih}
          />

        ) : (

          /* =====================================
             DASHBOARD
          ===================================== */
          <>
            {/* ===============================
                RINGKASAN STATISTIK
            =============================== */}
            <div className="flex flex-wrap gap-3 mb-5">
              <StatCard
                label="Total Jenis Barang"
                value={statistik.totalJenis}
                sub="jenis barang tercatat"
                icon={Layers}
                accent="ink"
              />

              <StatCard
                label="Nilai Inventaris"
                value={formatRupiah(statistik.totalNilaiModal)}
                sub="total harga modal"
                icon={Boxes}
                accent="steel"
              />

              <StatCard
                label="Estimasi Untung"
                value={formatRupiah(statistik.estimasiUntung)}
                sub="jika seluruh stok terjual"
                icon={Coins}
                accent="safety"
              />
            </div>

            {/* ===============================
                TOOLBAR
            =============================== */}
            <Toolbar
              query={query}
              onQuery={setQuery}
              filterBahan={filterBahan}
              onFilterBahan={setFilterBahan}
              filterKondisi={filterKondisi}
              onFilterKondisi={setFilterKondisi}
              onTambah={bukaTambah}
            />

            {/* ===============================
                DATA INVENTARIS
            =============================== */}
            {!dimuat ? (
              <p className="text-sm text-[var(--color-ink-soft)] text-center py-10">
                Memuat data inventaris...
              </p>
            ) : daftarTersaring.length === 0 ? (
              <EmptyState
                adaFilter={adaFilterAktif}
                onTambah={bukaTambah}
              />
            ) : (
              <DaftarBarang
                daftar={daftarTersaring}
                onEdit={bukaEdit}
                onHapus={setBarangDihapus}
              />
            )}
          </>
        )}
      </main>

      {/* =====================================
          MODAL TAMBAH / EDIT BARANG
      ===================================== */}
      {formTerbuka && (
        <BarangFormModal
          barangEdit={barangEdit}
          onClose={() => {
            setFormTerbuka(false);
            setBarangEdit(null);
          }}
          onSimpan={simpanBarang}
        />
      )}

      {/* =====================================
          MODAL KONFIRMASI HAPUS BARANG
      ===================================== */}
      <ConfirmHapusModal
        barang={barangDihapus}
        onBatal={() => setBarangDihapus(null)}
        onKonfirmasi={konfirmasiHapus}
      />
    </div>
  );
}