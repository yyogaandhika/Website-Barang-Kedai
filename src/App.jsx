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
import { useInventaris } from "./hooks/useInventaris";
import { formatRupiah } from "./utils/format";

export default function App() {
  const { daftar, dimuat, statistik, tambahBarang, updateBarang, hapusBarang } =
    useInventaris();

  const [tab, setTab] = useState("dashboard");
  const [query, setQuery] = useState("");
  const [filterBahan, setFilterBahan] = useState("Semua");
  const [filterKondisi, setFilterKondisi] = useState("Semua");

  const [formTerbuka, setFormTerbuka] = useState(false);
  const [barangEdit, setBarangEdit] = useState(null);
  const [barangDihapus, setBarangDihapus] = useState(null);

  const daftarTersaring = useMemo(() => {
    return daftar.filter((b) => {
      const cocokNama = b.namaBarang
        .toLowerCase()
        .includes(query.trim().toLowerCase());
      const cocokBahan = filterBahan === "Semua" || b.bahan === filterBahan;
      const cocokKondisi =
        filterKondisi === "Semua" || b.kondisi === filterKondisi;
      return cocokNama && cocokBahan && cocokKondisi;
    });
  }, [daftar, query, filterBahan, filterKondisi]);

  function bukaTambah() {
    setBarangEdit(null);
    setFormTerbuka(true);
  }

  function bukaEdit(barang) {
    setBarangEdit(barang);
    setFormTerbuka(true);
  }

  async function simpanBarang(data) {
    if (barangEdit) {
      await updateBarang(barangEdit.id, data);
    } else {
      await tambahBarang(data);
    }
    setFormTerbuka(false);
    setBarangEdit(null);
  }

  async function konfirmasiHapus(id) {
    await hapusBarang(id);
    setBarangDihapus(null);
  }

  const adaFilterAktif =
    query.trim() !== "" || filterBahan !== "Semua" || filterKondisi !== "Semua";

  return (
    <div className="min-h-screen pb-16">
      <Header tab={tab} onTab={setTab} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        {tab === "kalkulator" ? (
          <KalkulatorPage />
        ) : (
          <>
            {/* Ringkasan statistik */}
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

            <Toolbar
              query={query}
              onQuery={setQuery}
              filterBahan={filterBahan}
              onFilterBahan={setFilterBahan}
              filterKondisi={filterKondisi}
              onFilterKondisi={setFilterKondisi}
              onTambah={bukaTambah}
            />

            {!dimuat ? (
              <p className="text-sm text-[var(--color-ink-soft)] text-center py-10">
                Memuat data inventaris...
              </p>
            ) : daftarTersaring.length === 0 ? (
              <EmptyState adaFilter={adaFilterAktif} onTambah={bukaTambah} />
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

      <ConfirmHapusModal
        barang={barangDihapus}
        onBatal={() => setBarangDihapus(null)}
        onKonfirmasi={konfirmasiHapus}
      />
    </div>
  );
}
