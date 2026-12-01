<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <h1>Selamat Datang di Buku Resep</h1>
  <p>
    Kumpulan resep masakan Nusantara lengkap dengan asal daerah, bahan utama,
    waktu masak, dan jumlah porsi.
  </p>
  <RouterLink to="/resep" class="tombol">Lihat Daftar Resep</RouterLink>
</template>

<style scoped>
.tombol {
  display: inline-block;
  margin-top: 1rem;
  padding: 0.6rem 1.2rem;
  background: #42b883;
  color: #fff;
  text-decoration: none;
  border-radius: 6px;
  font-weight: bold;
}
</style>