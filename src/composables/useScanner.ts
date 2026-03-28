import { db } from '../db';
import { ref } from 'vue';

export function useScanner() {
  const isSearching = ref(false);

  const findProductBySKU = async (sku: string) => {
    isSearching.value = true;
    try {
      // Logic: Cari di Dexie (Sangat cepat <10ms)
      const product = await db.products.where('sku').equals(sku).first();
      return product || null;
    } finally {
      isSearching.value = false;
    }
  };

  return { findProductBySKU, isSearching };
}