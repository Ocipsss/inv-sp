import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import TambahProduk from './components/TambahProduk.vue';
import DaftarProduk from './components/DaftarProduk.vue';
import KelolaKategori from './components/KelolaKategori.vue';

const routes: Array<RouteRecordRaw> = [
  { 
    path: '/', 
    redirect: '/daftar' 
  },
  { 
    path: '/tambah', 
    name: 'Tambah',
    component: TambahProduk 
  },
  { 
    path: '/daftar', 
    name: 'Daftar',
    component: DaftarProduk 
  },
  {
    path: '/kategori',
    name: 'Kategori',
    component: KelolaKategori
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;