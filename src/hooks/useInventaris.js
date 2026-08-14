import { useCallback, useEffect, useMemo, useState } from "react";
import { storage } from "../lib/storage";

export function useInventaris() {
  const [daftar, setDaftar] = useState([]);
  const [dimuat, setDimuat] = useState(false);
  const [errorMuat, setErrorMuat] = useState(null);

  // =========================
  // MUAT DATA INVENTARIS
  // =========================
  const muatUlang = useCallback(async () => {
    try {
      setDimuat(false);
      setErrorMuat(null);

      const data = await storage.getAll();

      setDaftar(data);
    } catch (error) {
      console.error("Gagal memuat inventaris:", error);
      setErrorMuat(error);
    } finally {
      setDimuat(true);
    }
  }, []);

  // =========================
  // LOAD PERTAMA KALI
  // =========================
  useEffect(() => {
    muatUlang();
  }, [muatUlang]);

  // =========================
  // TAMBAH BARANG
  // =========================
  const tambahBarang = useCallback(async (barang) => {
    const baru = await storage.add(barang);

    setDaftar((prev) => [baru, ...prev]);

    return baru;
  }, []);

  // =========================
  // UPDATE BARANG
  // =========================
  const updateBarang = useCallback(async (id, patch) => {
    const updated = await storage.update(id, patch);

    setDaftar((prev) =>
      prev.map((b) => (b.id === id ? updated : b))
    );

    return updated;
  }, []);

  // =========================
  // HAPUS BARANG
  // =========================
  const hapusBarang = useCallback(async (id) => {
    await storage.remove(id);

    setDaftar((prev) =>
      prev.filter((b) => b.id !== id)
    );
  }, []);

  // =========================
  // STATISTIK
  // =========================
  const statistik = useMemo(() => {
    const totalJenis = daftar.length;

    const totalNilaiModal = daftar.reduce((sum, b) => {
      const jumlah = Number(b.jumlah) || 0;
      const modal = Number(b.hargaModal) || 0;

      return sum + jumlah * modal;
    }, 0);

    const totalNilaiJual = daftar.reduce((sum, b) => {
      const jumlah = Number(b.jumlah) || 0;
      const jual = Number(b.hargaJual) || 0;

      return sum + jumlah * jual;
    }, 0);

    return {
      totalJenis,
      totalNilaiModal,
      totalNilaiJual,
      estimasiUntung: totalNilaiJual - totalNilaiModal,
    };
  }, [daftar]);

  // =========================
  // RETURN
  // =========================
  return {
    daftar,
    dimuat,
    errorMuat,
    statistik,
    tambahBarang,
    updateBarang,
    hapusBarang,
    muatUlang,
  };
}