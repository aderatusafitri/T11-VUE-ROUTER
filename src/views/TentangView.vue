<script setup>
import { resepAwal } from '../data/resep.js'

const nama = 'Ade Ratu Safitri'
const nim = 'F1D02410033'
</script>

<template>
  <h1>Tentang</h1>
  <table>
    <tbody>
      <tr><th>Nama</th><td>{{ nama }}</td></tr>
      <tr><th>NIM</th><td>{{ nim }}</td></tr>
      <tr><th>Tema data</th><td>Resep</td></tr>
      <tr><th>Jumlah resep</th><td>{{ resepAwal.length }}</td></tr>
    </tbody>
  </table>
</template>

<style scoped>
table {
  border-collapse: collapse;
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
</style>