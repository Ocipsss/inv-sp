<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';
import { db } from '../db';
import { productRepo } from '../db/products';
import type { Product } from '../db/index';

const emit = defineEmits(['open-scanner', 'saved']);

// --- STATE UTAMA ---
const product = ref({
  name: '',
  sku: '',
  category: 'Umum',
  unit: 'pcs',
  price_modal: 0,
  price_sell: 0,
  stock: 0,
  pack_price: 0,
  pack_size: 1
});

// --- STATE UI & DATA ---
const allProducts = ref<Product[]>([]);
const categoriesList = ref<{ id?: number; name: string }[]>([]);
const suggestions = ref<Product[]>([]);
const showSuggestions = ref(false);
const isExistingProduct = ref(false);

const displayModal = ref("");
const displaySell = ref("");
const displayPack = ref("");

// --- INITIAL LOAD ---
const loadInitialData = async () => {
  const [products, categories] = await Promise.all([
    productRepo.getAll(),
    db.categories.toArray()
  ]);
  allProducts.value = products;
  categoriesList.value = categories;
};

onMounted(loadInitialData);

// --- UTILITIES ---
const formatDisplay = (val: number) => {
  return val > 0 ? val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") : "";
};

const selectProduct = (p: Product) => {
  product.value = {
    name: p.name,
    sku: p.sku || '',
    category: p.category || 'Umum',
    unit: p.baseUnit,
    price_modal: p.lastBuyPrice,
    price_sell: p.lastSellPrice,
    stock: 0, 
    pack_price: 0,
    pack_size: 1
  };
  displayModal.value = formatDisplay(p.lastBuyPrice);
  displaySell.value = formatDisplay(p.lastSellPrice);
  isExistingProduct.value = true;
  showSuggestions.value = false;
};

const handleReset = () => {
  product.value = { name: '', sku: '', category: 'Umum', unit: 'pcs', price_modal: 0, price_sell: 0, stock: 0, pack_price: 0, pack_size: 1 };
  displayModal.value = ""; displaySell.value = ""; displayPack.value = "";
  isExistingProduct.value = false;
};

// --- WATCHERS ---
watch(() => product.value.name, (newName) => {
  if (isExistingProduct.value) return;
  if (newName && newName.length >= 2) {
    const query = newName.toLowerCase();
    suggestions.value = allProducts.value.filter(p => 
      p.name.toLowerCase().includes(query)
    ).slice(0, 5);
    showSuggestions.value = suggestions.value.length > 0;
  } else {
    showSuggestions.value = false;
  }
});

watch(() => product.value.sku, async (newSku) => {
  if (newSku && newSku.trim() !== "") {
    const exist = await productRepo.getBySKU(newSku);
    if (exist) selectProduct(exist);
    else isExistingProduct.value = false;
  }
});

// --- INPUT HANDLERS ---
const updateNumber = (field: 'price_modal' | 'price_sell' | 'pack_price', event: Event) => {
  const target = event.target as HTMLInputElement;
  let numValue = parseInt(target.value.replace(/\D/g, "")) || 0;
  
  (product.value as any)[field] = numValue;
  
  if (field === 'price_modal') displayModal.value = formatDisplay(numValue);
  if (field === 'price_sell') displaySell.value = formatDisplay(numValue);
  if (field === 'pack_price') {
    displayPack.value = formatDisplay(numValue);
    updatePackCalculation();
  }
};

const updatePackCalculation = () => {
  if (product.value.pack_price > 0 && product.value.pack_size > 0) {
    const unitModal = Math.round(product.value.pack_price / product.value.pack_size);
    product.value.price_modal = unitModal;
    displayModal.value = formatDisplay(unitModal);
  }
};

// --- SAVE LOGIC ---
const saveProduct = async () => {
  if(!product.value.name || !product.value.price_sell) {
    alert("Nama dan Harga Jual wajib diisi!");
    return;
  }

  try {
    let finalStock = product.value.stock;
    
    // Jika barang sudah ada, stok baru bersifat akumulatif
    if (isExistingProduct.value) {
      const existing = allProducts.value.find(p => p.sku === product.value.sku || p.name === product.value.name);
      if (existing) finalStock = (existing.stock || 0) + product.value.stock;
    }

    await productRepo.save({
      sku: product.value.sku,
      name: product.value.name,
      category: product.value.category,
      baseUnit: product.value.unit,
      stock: finalStock,
      lastBuyPrice: product.value.price_modal,
      lastSellPrice: product.value.price_sell,
      synced: 0
    });

    alert("✅ Berhasil Disimpan!");
    handleReset();
    await loadInitialData(); 
    emit('saved');
  } catch (err: any) { 
    alert("Gagal: " + err.message); 
  }
};
</script>

<template>
  <div class="flex flex-col gap-3 pb-24 max-w-md mx-auto">
    <div class="p-5 bg-white rounded-3xl shadow-sm border border-gray-100 flex flex-col gap-4 relative">
      
      <div class="flex justify-between items-center">
        <h2 class="text-xl font-black text-gray-800 uppercase tracking-tight">
          {{ isExistingProduct ? 'Update Stok' : 'Tambah Produk' }}
        </h2>
        <button v-if="isExistingProduct" @click="handleReset" class="text-[9px] bg-gray-100 px-3 py-1.5 rounded-full font-black uppercase hover:bg-gray-200 transition">
          Reset / Baru
        </button>
      </div>

      <div class="form-group relative">
        <label class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Nama Produk</label>
        <input v-model="product.name" type="text" class="w-full p-3 bg-gray-50 rounded-xl border-0 ring-1 ring-gray-200 outline-none font-bold focus:ring-2 focus:ring-orange-500 transition-all" placeholder="Ketik nama...">
        
        <div v-if="showSuggestions" class="absolute left-0 right-0 top-19 bg-white border border-gray-100 shadow-2xl rounded-2xl z-50 overflow-hidden divide-y divide-gray-50 max-h-60 overflow-y-auto">
          <div v-for="s in suggestions" :key="s.id" @click="selectProduct(s)" class="p-4 hover:bg-orange-50 cursor-pointer flex justify-between items-center active:bg-orange-100 transition-colors">
            <div class="flex-1">
              <div class="flex items-center gap-2 mb-0.5">
                <p class="font-black text-gray-800 text-sm uppercase tracking-tight">{{ s.name }}</p>
                <span v-if="s.sku" class="text-[8px] bg-gray-100 text-gray-400 px-1 rounded font-bold uppercase">{{ s.sku }}</span>
              </div>
              <div class="flex gap-3">
                <p class="text-[10px] font-bold text-green-600">Rp {{ s.lastSellPrice.toLocaleString() }}</p>
                <p class="text-[10px] font-bold text-blue-500 uppercase">Stok: {{ s.stock }} {{ s.baseUnit }}</p>
              </div>
            </div>
            <div class="flex flex-col items-end">
               <span class="text-[9px] bg-orange-100 text-orange-600 px-2 py-1 rounded-full font-black uppercase tracking-tighter">Pilih</span>
               <p class="text-[8px] text-gray-300 mt-1 font-bold uppercase italic">Modal: {{ s.lastBuyPrice.toLocaleString() }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="form-group">
        <label class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Kategori</label>
        <select v-model="product.category" class="w-full p-3 bg-gray-50 rounded-xl border-0 ring-1 ring-gray-200 outline-none font-bold appearance-none">
          <option value="Umum">Umum</option>
          <option v-for="cat in categoriesList" :key="cat.id" :value="cat.name">{{ cat.name }}</option>
        </select>
      </div>

      <div class="form-group">
        <label class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Kode / Barcode</label>
        <div class="flex gap-2 h-12"> 
          <input v-model="product.sku" type="text" class="flex-1 p-3 bg-gray-50 rounded-xl border-0 ring-1 ring-gray-200 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium" placeholder="Scan...">
          <button @click="emit('open-scanner')" class="bg-blue-50 text-blue-600 px-4 rounded-xl border-0 active:bg-blue-100 transition-colors">📸</button>
        </div>
      </div>

      <div class="p-4 bg-blue-50/50 rounded-2xl border border-blue-100 flex flex-col gap-3">
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="text-[9px] font-black text-gray-400 uppercase mb-1 block">Harga 1 Pak</label>
            <input :value="displayPack" @input="updateNumber('pack_price', $event)" type="text" inputmode="numeric" class="w-full p-3 bg-white rounded-xl border-0 ring-1 ring-blue-100 font-bold outline-none focus:ring-2 focus:ring-blue-400">
          </div>
          <div>
            <label class="text-[9px] font-black text-gray-400 uppercase mb-1 block">Isi Per Pak</label>
            <input v-model.number="product.pack_size" @input="updatePackCalculation" type="number" class="w-full p-3 bg-white rounded-xl border-0 ring-1 ring-blue-100 font-bold outline-none focus:ring-2 focus:ring-blue-400">
          </div>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="text-[10px] font-black text-red-400 uppercase mb-1 block">Modal (/pcs)</label>
          <input :value="displayModal" @input="updateNumber('price_modal', $event)" type="text" inputmode="numeric" class="w-full p-3 bg-red-50/20 rounded-xl border-0 ring-1 ring-red-100 font-bold text-red-600 outline-none">
        </div>
        <div>
          <label class="text-[10px] font-black text-green-500 uppercase mb-1 block">Jual (/pcs)</label>
          <input :value="displaySell" @input="updateNumber('price_sell', $event)" type="text" inputmode="numeric" class="w-full p-3 bg-green-50/20 rounded-xl border-0 ring-1 ring-green-100 font-bold text-green-600 outline-none">
        </div>
      </div>

      <div class="form-group">
        <label class="text-[10px] font-black text-gray-400 uppercase mb-1 block">
          {{ isExistingProduct ? 'Tambah Stok Baru' : 'Stok Awal' }}
        </label>
        <input v-model.number="product.stock" type="number" class="w-full p-3 bg-gray-50 rounded-xl border-0 ring-1 ring-gray-200 font-bold outline-none focus:ring-2 focus:ring-blue-500">
      </div>

      <button @click="saveProduct" class="w-full mt-2 bg-blue-600 text-white py-4 rounded-2xl font-black shadow-lg uppercase active:scale-95 transition-all hover:bg-blue-700">
        {{ isExistingProduct ? 'Update Stok' : 'Simpan Produk Baru' }}
      </button>

    </div>
  </div>
</template>