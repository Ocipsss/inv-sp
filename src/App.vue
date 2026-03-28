<script setup lang="ts">
// Import komponen yang baru kita buat
import TestDB from './views/TestDB.vue'
</script>

<template>
  <main class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-2xl mx-auto">
      <h1 class="text-3xl font-bold text-orange-600 mb-8 text-center">
        Sinar Pagi Dashboard ☀️
      </h1>
      
      <TestDB />

      <footer class="mt-12 text-center text-sm text-gray-400">
        Vite 7 + Vue 3 + Dexie.js (Offline First)
      </footer>
    </div>
  </main>
</template>

<style>
/* Karena pakai Tailwind 4, pastikan main.css sudah di-import di main.ts */
body {
  margin: 0;
  font-family: sans-serif;
}
</style>