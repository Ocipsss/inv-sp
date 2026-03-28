<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { productRepo } from '../db/products';
import type { Product } from '../db/index';

const allProducts = ref<Product[]>([]);
const searchQuery = ref(""); // State untuk Smart Suggest
const loading = ref(true);

// Ambil data awal dari Dexie
const refreshData = async () => {
  loading.value = true;
  allProducts.value = await productRepo.getAll();
  loading.value = false;
};

// LOGIC: Smart Suggest (Filtering Otomatis)
const filteredProducts = computed(() => {
  const query = searchQuery.value.toLowerCase().trim();
  if (!query) return allProducts.value;

  return allProducts.value.filter(p => 
    p.name.toLowerCase().includes(query) || 
    p.sku.toLowerCase().includes(query)
  );
});

// Fungsi Hapus
const hapusProduk = async (id: number | undefined, name: string) => {
  if (!id) return;
  if (confirm(`Hapus produk "${name}"?`)) {
    await productRepo.delete(id);
    await refreshData();
  }
};

onMounted(refreshData);
</script>

<template>
  <div class="max-w-md mx-auto pb-20">
    
    <div class="sticky top-0 z-10 bg-gray-50/80 backdrop-blur-md pt-2 pb-4">
      <div class="relative group">
        <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">🔍</span>
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="Cari Nama atau Scan Barcode..." 
          class="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border-0 ring-1 ring-gray-200 focus:ring-2 focus:ring-orange-500 shadow-sm outline-none transition-all font-medium"
        />
        <button 
          v-if="searchQuery" 
          @click="searchQuery = ''"
          class="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 bg-gray-100 rounded-full text-gray-400 flex items-center justify-center text-xs hover:bg-gray-200"
        >
          ✕
        </button>
      </div>
    </div>

    <div class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      <div v-if="loading" class="p-10 text-center text-gray-400 text-sm italic">
        Memuat data...
      </div>

      <div v-else-if="filteredProducts.length === 0" class="p-10 text-center text-gray-400">
        <p class="text-sm">Barang tidak ditemukan 😅</p>
        <button v-if="searchQuery" @click="searchQuery = ''" class="text-orange-600 text-xs font-bold mt-2 uppercase">Lihat Semua</button>
      </div>

      <div v-else class="divide-y divide-gray-50">
        <div v-for="p in filteredProducts" :key="p.id" class="p-4 flex justify-between items-center hover:bg-gray-50 transition active:bg-gray-100">
          <div class="flex-1">
            <div class="flex items-center gap-2 mb-1">
              <span class="text-[9px] font-black text-gray-400 uppercase bg-gray-100 px-1.5 py-0.5 rounded tracking-tighter">
                {{ p.sku || 'N/A' }}
              </span>
            </div>
            <h4 class="font-bold text-gray-800 leading-tight">{{ p.name }}</h4>
            <div class="flex gap-2 mt-2">
              <span class="text-[10px] bg-blue-50 text-blue-600 px-2 py-1 rounded-lg font-black uppercase">
                STOK: {{ p.stock }} {{ p.baseUnit }}
              </span>
              <span class="text-[10px] bg-green-50 text-green-600 px-2 py-1 rounded-lg font-black tracking-tight">
                Rp {{ p.lastSellPrice.toLocaleString() }}
              </span>
            </div>
          </div>
          
          <button @click="hapusProduk(p.id, p.name)" class="ml-4 w-8 h-8 flex items-center justify-center text-red-200 hover:text-red-600 hover:bg-red-50 rounded-full transition">
            <span class="text-xl">×</span>
          </button>
        </div>
      </div>
    </div>

    <p class="text-center text-[10px] font-black text-gray-300 uppercase tracking-widest mt-6">
      Total: {{ filteredProducts.length }} Produk
    </p>

  </div>
</template>