<script setup lang="ts">
import { ref } from 'vue'

// Mendefinisikan interface untuk data produk
interface Product {
  id: number
  name: string
  category: 'Kitab' | 'Minyak' | 'Kurma'
  stock: number
  price: number
}

// Data reaktif dengan tipe data Product[]
const products = ref<Product[]>([
  { id: 1, name: 'Mushaf Al-Madinah', category: 'Kitab', stock: 25, price: 150000 },
  { id: 2, name: 'Minyak Zaitun Extra Virgin', category: 'Minyak', stock: 12, price: 85000 },
  { id: 3, name: 'Kurma Ajwa 500g', category: 'Kurma', stock: 50, price: 120000 },
])

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(value)
}
</script>

<template>
  <div class="p-8 bg-slate-50 min-h-screen">
    <header class="mb-8">
      <h1 class="text-4xl font-black text-slate-900 tracking-tight">
        Ringkasan Inventaris
      </h1>
      <p class="text-slate-500">Kelola stok barang dengan presisi Vite 7 & Tailwind 4.</p>
    </header>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <span class="text-sm font-medium text-slate-400 uppercase tracking-wider">Total Produk</span>
        <div class="text-3xl font-bold text-blue-600">{{ products.length }}</div>
      </div>
      <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <span class="text-sm font-medium text-slate-400 uppercase tracking-wider">Stok Rendah</span>
        <div class="text-3xl font-bold text-orange-500">
          {{ products.filter(p => p.stock < 15).length }}
        </div>
      </div>
    </div>

    <div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <table class="w-full text-left border-collapse">
        <thead class="bg-slate-50 border-b border-slate-200">
          <tr>
            <th class="p-4 font-semibold text-slate-700">Nama Produk</th>
            <th class="p-4 font-semibold text-slate-700">Kategori</th>
            <th class="p-4 font-semibold text-slate-700">Stok</th>
            <th class="p-4 font-semibold text-slate-700 text-right">Harga</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in products" :key="product.id" class="border-b border-slate-100 hover:bg-slate-50 transition-colors">
            <td class="p-4 font-medium text-slate-900">{{ product.name }}</td>
            <td class="p-4">
              <span class="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700">
                {{ product.category }}
              </span>
            </td>
            <td class="p-4" :class="product.stock < 15 ? 'text-red-500 font-bold' : 'text-slate-600'">
              {{ product.stock }} pcs
            </td>
            <td class="p-4 text-right font-mono text-slate-900">
              {{ formatCurrency(product.price) }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>