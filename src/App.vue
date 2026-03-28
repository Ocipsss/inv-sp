<script setup lang="ts">

</script>

<template>
  <div class="min-h-screen bg-gray-50 pb-24">
    <header class="text-center p-6 bg-white border-b border-gray-100 mb-4">
      <h1 class="text-2xl font-black text-orange-600 uppercase tracking-tighter">Sinar Pagi</h1>
      <p class="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">Inventory System</p>
    </header>

    <main class="p-4 max-w-md mx-auto">
      <router-view></router-view>
    </main>

    <nav class="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-100 flex justify-around p-3 shadow-2xl z-50">
      
      <router-link to="/daftar" v-slot="{ isActive }">
        <div :class="['flex flex-col items-center gap-1 transition-all duration-300', isActive ? 'text-orange-600 scale-110' : 'text-gray-400']">
          <span class="text-xl" :class="{'drop-shadow-[0_0_8px_rgba(234,88,12,0.3)]': isActive}">📋</span>
          <span class="text-[10px] font-bold uppercase tracking-tight">Stok</span>
        </div>
      </router-link>

      <router-link to="/tambah" v-slot="{ isActive }">
        <div :class="['flex flex-col items-center gap-1 transition-all duration-300', isActive ? 'text-orange-600 scale-110' : 'text-gray-400']">
          <span class="text-xl" :class="{'drop-shadow-[0_0_8px_rgba(234,88,12,0.3)]': isActive}">➕</span>
          <span class="text-[10px] font-bold uppercase tracking-tight">Tambah</span>
        </div>
      </router-link>

      <router-link to="/kategori" v-slot="{ isActive }">
  <div :class="['flex flex-col items-center gap-1 transition-all duration-300', isActive ? 'text-orange-600 scale-110' : 'text-gray-400']">
    <span class="text-xl" :class="{'drop-shadow-[0_0_8px_rgba(234,88,12,0.3)]': isActive}">🏷️</span>
    <span class="text-[10px] font-bold uppercase tracking-tight">Kategori</span>
  </div>
</router-link>

    </nav>
  </div>
</template>