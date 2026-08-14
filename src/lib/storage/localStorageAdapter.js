// Adapter penyimpanan default: browser LocalStorage.
// Cocok untuk penggunaan 1 perangkat, tanpa perlu setup backend apa pun.

const STORAGE_KEY = "kedai-inventaris:barang";

function readRaw() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("Gagal membaca data inventaris dari LocalStorage:", err);
    return [];
  }
}

function writeRaw(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function generateId() {
  return (
    "brg_" +
    Date.now().toString(36) +
    "_" +
    Math.random().toString(36).slice(2, 8)
  );
}

export const localStorageAdapter = {
  async getAll() {
    return readRaw();
  },

  async add(barang) {
    const list = readRaw();
    const baru = {
      id: generateId(),
      dibuatPada: new Date().toISOString(),
      ...barang,
    };
    list.unshift(baru);
    writeRaw(list);
    return baru;
  },

  async update(id, patch) {
    const list = readRaw();
    const idx = list.findIndex((b) => b.id === id);
    if (idx === -1) throw new Error("Barang tidak ditemukan");
    const updated = { ...list[idx], ...patch, id };
    list[idx] = updated;
    writeRaw(list);
    return updated;
  },

  async remove(id) {
    const list = readRaw();
    writeRaw(list.filter((b) => b.id !== id));
  },
};
