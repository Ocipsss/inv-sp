<script setup lang="ts">
import { ref } from 'vue';
import { db } from '../db';

const status = ref('Siap ngetes...');

const tambahDataDummy = async () => {
  try {
    await db.products.add({
      sku: '888123',
      name: 'Kurma Sukari 500g',
      baseUnit: 'Pcs',
      stock: 50,
      lastBuyPrice: 45000,
      lastSellPrice: 55000,
      synced: 0
    });
    status.value = "✅ Data berhasil masuk ke Dexie!";
  } catch (err) {
    status.value = "❌ Error: " + err;
  }
};
</script>

<template>
  <div class="p-8 border-2 border-dashed border-orange-400 rounded-xl">
    <h2 class="text-xl font-bold mb-4">Tes Database Sinar Pagi</h2>
    <p class="mb-4">{{ status }}</p>
    <button 
      @click="tambahDataDummy"
      class="bg-orange-500 text-white px-4 py-2 rounded-lg active:scale-95 transition"
    >
      Tambah Data Kurma (Dummy)
    </button>
  </div>
</template>