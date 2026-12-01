<script setup>
import { RouterLink } from 'vue-router'
import { resepAwal } from '../data/resep.js'
</script>

<template>
  <h1>Daftar Resep</h1>
  <p>Total: {{ resepAwal.length }} resep</p>

  <div class="grid">
    <div v-for="resep in resepAwal" :key="resep.id" class="kartu">
      <h2>{{ resep.nama }}</h2>
      <p>Asal: {{ resep.asal }}</p>
      <p>Bahan utama: {{ resep.bahanUtama }}</p>
      <RouterLink :to="'/resep/' + resep.id">Lihat detail</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
}

.kartu {
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 1rem;
}

.kartu h2 {
  margin: 0 0 0.5rem;
  font-size: 1.2rem;
}

.kartu p {
  margin: 0.2rem 0;
}

.kartu a {
  display: inline-block;
  margin-top: 0.5rem;
  color: #42b883;
  font-weight: bold;
}
</style>