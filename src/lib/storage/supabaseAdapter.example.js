// CONTOH ADAPTER CLOUD (Supabase) — TIDAK AKTIF SECARA DEFAULT.
//
// Cara mengaktifkan:
//   1. `npm install @supabase/supabase-js`
//   2. Isi VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY di file .env
//   3. Buat tabel "barang" di Supabase dengan kolom yang sesuai
//      struktur data Barang (lihat adapter.js).
//   4. Di `storage/index.js`, ganti:
//        export { localStorageAdapter as storage } from "./localStorageAdapter";
//      menjadi:
//        export { supabaseAdapter as storage } from "./supabaseAdapter.example";
//      (dan rename file ini menjadi supabaseAdapter.js)
//
// File ini sengaja tidak diimpor di mana pun agar build tidak gagal
// walau dependency @supabase/supabase-js belum terpasang.

/*
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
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
    const payload = { ...barang, dibuatPada: new Date().toISOString() };
    const { data, error } = await supabase
      .from(TABLE)
      .insert(payload)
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
};
*/
