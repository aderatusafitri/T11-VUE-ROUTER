<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <h1>404 - Halaman tidak ditemukan</h1>
  <p>Alamat yang kamu buka tidak tersedia.</p>
  <RouterLink to="/">← Kembali ke Beranda</RouterLink>
</template>

<style scoped>
a {
  color: #42b883;
  font-weight: bold;
}
</style>