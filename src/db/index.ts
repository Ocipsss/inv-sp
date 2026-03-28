import Dexie, { type EntityTable } from 'dexie';

// 1. Interface Data
export interface Product {
  id?: number;
  sku: string;
  name: string;
  category: string;
  baseUnit: string;        // e.g., 'pcs'
  stock: number;           // Stok dalam satuan terkecil
  lastBuyPrice: number;    // Harga modal terakhir per pcs
  lastSellPrice: number;   // Harga jual eceran terakhir
  synced: number;          // 0 untuk false, 1 untuk true
}

export interface Category {
  id?: number;
  name: string;            // Nama kategori (e.g., 'Kurma', 'Air Zam-zam')
}

export interface Supplier {
  id?: number;
  name: string;
  phone?: string;
}

// 2. Inisialisasi Database dengan Type Safety yang Kuat
const db = new Dexie('SinarPagiDB') as Dexie & {
  products: EntityTable<Product, 'id'>;
  categories: EntityTable<Category, 'id'>;
  suppliers: EntityTable<Supplier, 'id'>;
};

// 3. Definisi Skema (Versi 2 karena ada penambahan tabel)
// Gunakan tanda '&' untuk field yang harus unik (seperti SKU dan Nama Kategori)
db.version(1).stores({
  products: '++id, &sku, name, category, synced',
  categories: '++id, &name',
  suppliers: '++id, &name',
  purchases: '++id, productId, supplierName, timestamp'
});

export { db };