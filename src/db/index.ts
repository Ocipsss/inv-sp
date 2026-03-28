import Dexie, { type EntityTable } from 'dexie';

// Interface Data
export interface Product {
  id?: number;
  sku: string;
  name: string;
  baseUnit: string;        // e.g., 'Pcs'
  stock: number;           // Stok dalam satuan terkecil
  lastBuyPrice: number;    // Harga modal terakhir per Pcs
  lastSellPrice: number;   // Harga jual eceran terakhir
  synced: number;          // 0 untuk false, 1 untuk true (Dexie index lebih cepat pakai number)
}

// Inisialisasi Database
const db = new Dexie('SinarPagiDB') as Dexie & {
  products: EntityTable<Product, 'id'>;
};

// Definisi Skema
// Tanda & berarti Unique (SKU tidak boleh kembar)
db.version(1).stores({
  products: '++id, &sku, name, synced',
  purchases: '++id, productId, supplierName, timestamp',
  suppliers: '++id, &name'
});

export { db };