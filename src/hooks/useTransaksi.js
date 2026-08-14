import { useCallback, useEffect, useState } from "react";
import { storage } from "../lib/storage";

export function useTransaksi() {
  const [daftar, setDaftar] = useState([]);
  const [dimuat, setDimuat] = useState(false);
  const [errorMuat, setErrorMuat] = useState("");

  useEffect(() => {
    let aktif = true;
    storage
      .getAllTransaksi()
      .then((data) => {
        if (aktif) {
          setDaftar(data);
          setDimuat(true);
        }
      })
      .catch((err) => {
        console.error("Gagal memuat transaksi:", err);
        if (aktif) {
          setErrorMuat("Gagal memuat riwayat transaksi.");
          setDimuat(true);
        }
      });
    return () => {
      aktif = false;
    };
  }, []);

  const tambahTransaksi = useCallback(async (payload) => {
    const baru = await storage.tambahTransaksi(payload);
    setDaftar((prev) => [baru, ...prev]);
    return baru;
  }, []);

  const hapusTransaksi = useCallback(async (id) => {
    await storage.hapusTransaksi(id);
    setDaftar((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { daftar, dimuat, errorMuat, tambahTransaksi, hapusTransaksi };
}