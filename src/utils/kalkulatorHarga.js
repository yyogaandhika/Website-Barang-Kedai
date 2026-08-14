/**
 * Hitung harga jual & keuntungan berdasarkan mode margin persen atau nominal.
 *
 * mode "persen": hargaJual = hargaModal + (hargaModal * persen / 100)
 * mode "nominal": hargaJual = hargaModal + nominalProfit
 */
export function hitungHargaJual({ hargaModal, mode, persen, nominal }) {
  const modal = Number(hargaModal) || 0;

  if (mode === "nominal") {
    const untung = Number(nominal) || 0;
    return {
      hargaJual: modal + untung,
      untung,
      persenEfektif: modal > 0 ? (untung / modal) * 100 : 0,
    };
  }

  // default: mode persen
  const p = Number(persen) || 0;
  const untung = modal * (p / 100);
  return {
    hargaJual: modal + untung,
    untung,
    persenEfektif: p,
  };
}

export const PRESET_MARGIN = [10, 15, 20, 25];
