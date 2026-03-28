<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { db } from '../db';

const newCategory = ref("");
const categories = ref<{ id?: number; name: string }[]>([]);
const loading = ref(true);

// Muat data kategori dari Dexie
const loadCategories = async () => {
  loading.value = true;
  categories.value = await db.categories.toArray();
  loading.value = false;
};

// Fungsi Tambah Kategori
const addCategory = async () => {
  const name = newCategory.value.trim();
  if (!name) return;

  try {
    await db.categories.add({ name });
    newCategory.value = "";
    await loadCategories();
  } catch (e) {
    alert("Kategori '" + name + "' sudah ada!");
  }
};

// Fungsi Hapus Kategori
const deleteCategory = async (id: number | undefined, name: string) => {
  if (!id) return;
  if (confirm(`Hapus kategori "${name}"? Ini tidak akan menghapus produk, tapi kategori produk tersebut akan menjadi kosong.`)) {
    await db.categories.delete(id);
    await loadCategories();
  }
};

onMounted(loadCategories);
</script>

<template>
  <div class="max-w-md mx-auto">
    <div class="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-6">
      <h2 class="text-xl font-black text-gray-800 uppercase tracking-tight mb-4">Master Kategori</h2>
      
      <div class="flex gap-2">
        <input 
          v-model="newCategory" 
          @keyup.enter="addCategory"
          type="text" 
          placeholder="Nama Kategori Baru..." 
          class="flex-1 p-3 bg-gray-50 rounded-xl border-0 ring-1 ring-gray-200 focus:ring-2 focus:ring-orange-500 outline-none font-bold transition-all"
        />
        <button 
          @click="addCategory" 
          class="bg-orange-600 text-white px-5 rounded-xl font-black shadow-lg active:scale-95 transition-all"
        >
          +
        </button>
      </div>
      <p class="text-[9px] text-gray-400 font-bold uppercase mt-3 tracking-widest italic">
        * Contoh: Kurma, Air Zam-zam, Kitab, Minyak
      </p>
    </div>

    <div class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      <div v-if="loading" class="p-6 text-center text-gray-400 text-xs italic">Memuat...</div>
      
      <div v-else-if="categories.length === 0" class="p-10 text-center">
        <p class="text-gray-400 text-sm">Belum ada kategori kustom.</p>
      </div>

      <div v-else class="divide-y divide-gray-50">
        <div v-for="cat in categories" :key="cat.id" class="p-4 flex justify-between items-center hover:bg-gray-50 transition">
          <span class="font-bold text-gray-700 uppercase text-sm tracking-tight">{{ cat.name }}</span>
          
          <button 
            @click="deleteCategory(cat.id, cat.name)" 
            class="w-8 h-8 flex items-center justify-center text-red-200 hover:text-red-600 hover:bg-red-50 rounded-full transition"
          >
            <span class="text-xl">×</span>
          </button>
        </div>
      </div>
    </div>

    <p class="text-center text-[10px] font-black text-gray-300 uppercase tracking-[0.3em] mt-8">
      Sinar Pagi Database
    </p>
  </div>
</template>