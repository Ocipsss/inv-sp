import { db, type Product } from './index';

export const productRepo = {
  // 1. Ambil semua produk (untuk tabel/list)
  async getAll() {
    return await db.products.toArray();
  },

  // 2. Cari satu produk berdasarkan SKU (Penting untuk Scanner!)
  async getBySKU(sku: string) {
    return await db.products.where('sku').equals(sku).first();
  },

  // 3. Tambah atau Update produk (Upsert)
  async save(productData: Product) {
    if (productData.sku) {
      const existing = await this.getBySKU(productData.sku);
      if (existing && existing.id) {
        return await db.products.update(existing.id, productData);
      }
    }
    return await db.products.add(productData);
  },

  // 4. Hapus produk berdasarkan ID
  async delete(id: number) {
    return await db.products.delete(id);
  },

  // 5. Cek stok rendah (Contoh fitur tambahan)
  async getLowStock(threshold: number = 5) {
    return await db.products.where('stock').below(threshold).toArray();
  }
};