import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

const TABLE = "barang";

export const supabaseAdapter = {
  async getAll() {
    const { data, error } = await supabase
      .from(TABLE)
      .select("*")
      .order("dibuatPada", { ascending: false });
    if (error) throw error;
    return data;
  },

  async add(barang) {
    const { data, error } = await supabase
      .from(TABLE)
      .insert(barang)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, patch) {
    const { data, error } = await supabase
      .from(TABLE)
      .update(patch)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async remove(id) {
    const { error } = await supabase.from(TABLE).delete().eq("id", id);
    if (error) throw error;
  },

  // ---- Transaksi (Beli / Jual) ----

  async getAllTransaksi() {
    const { data, error } = await supabase
      .from("transaksi")
      .select("*")
      .order("tanggal", { ascending: false })
      .order("dibuatPada", { ascending: false });
    if (error) throw error;
    return data;
  },

  async tambahTransaksi({ barangId, jenis, jumlah, hargaSatuan, tanggal, catatan }) {
    const { data, error } = await supabase.rpc("catat_transaksi", {
      p_barang_id: barangId,
      p_jenis: jenis,
      p_jumlah: jumlah,
      p_harga_satuan: hargaSatuan,
      p_tanggal: tanggal,
      p_catatan: catatan || null,
    });
    if (error) throw error;
    return Array.isArray(data) ? data[0] : data;
  },

  async hapusTransaksi(id) {
    const { error } = await supabase.rpc("hapus_transaksi", { p_id: id });
    if (error) throw error;
  },
};