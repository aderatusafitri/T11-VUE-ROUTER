<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { resepAwal } from '../data/resep.js'

const route = useRoute()

const resep = computed(() => {
  const id = Number(route.params.id)
  return resepAwal.find((item) => item.id === id)
})
</script>

<template>
  <div v-if="resep" class="detail">
    <h1>{{ resep.nama }}</h1>
    <table>
      <tbody>
        <tr><th>ID</th><td>{{ resep.id }}</td></tr>
        <tr><th>Nama</th><td>{{ resep.nama }}</td></tr>
        <tr><th>Asal</th><td>{{ resep.asal }}</td></tr>
        <tr><th>Bahan utama</th><td>{{ resep.bahanUtama }}</td></tr>
        <tr><th>Waktu masak</th><td>{{ resep.waktuMasak }} menit</td></tr>
        <tr><th>Porsi</th><td>{{ resep.porsi }} porsi</td></tr>
      </tbody>
    </table>
    <RouterLink to="/resep">← Kembali ke daftar</RouterLink>
  </div>

  <div v-else class="tidak-ada">
    <h1>Resep tidak ditemukan</h1>
    <p>Resep dengan ID "{{ route.params.id }}" tidak ada.</p>
    <RouterLink to="/resep">← Kembali ke daftar resep</RouterLink>
  </div>
</template>

<style scoped>
table {
  border-collapse: collapse;
  margin: 1rem 0;
  background: #fff;
}

th,
td {
  border: 1px solid #ddd;
  padding: 0.6rem 1rem;
  text-align: left;
}

th {
  background: #f0f0f0;
  width: 160px;
}

a {
  color: #42b883;
  font-weight: bold;
}
</style>