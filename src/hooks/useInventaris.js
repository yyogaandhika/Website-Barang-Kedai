import { useCallback, useEffect, useMemo, useState } from "react";
import { storage } from "../lib/storage";

export function useInventaris() {
  const [daftar, setDaftar] = useState([]);
  const [dimuat, setDimuat] = useState(false);

  useEffect(() => {
    let aktif = true;
    storage.getAll().then((data) => {
      if (aktif) {
        setDaftar(data);
        setDimuat(true);
      }
    });
    return () => {
      aktif = false;
    };
  }, []);

  const tambahBarang = useCallback(async (barang) => {
    const baru = await storage.add(barang);
    setDaftar((prev) => [baru, ...prev]);
    return baru;
  }, []);

  const updateBarang = useCallback(async (id, patch) => {
    const updated = await storage.update(id, patch);
    setDaftar((prev) => prev.map((b) => (b.id === id ? updated : b)));
    return updated;
  }, []);

  const hapusBarang = useCallback(async (id) => {
    await storage.remove(id);
    setDaftar((prev) => prev.filter((b) => b.id !== id));
  }, []);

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

  return {
    daftar,
    dimuat,
    statistik,
    tambahBarang,
    updateBarang,
    hapusBarang,
  };
}
