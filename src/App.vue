<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <nav>
      <RouterLink to="/">Beranda</RouterLink>
      <RouterLink to="/resep">Daftar Resep</RouterLink>
      <RouterLink to="/tentang">Tentang</RouterLink>
    </nav>
  </header>

  <main>
    <RouterView />
  </main>

  <footer>Ade Ratu Safitri · F1D02410033</footer>
</template>

<style scoped>
nav {
  display: flex;
  gap: 1rem;
  padding: 1rem 2rem;
  background: #2c3e50;
}

nav a {
  color: #ddd;
  text-decoration: none;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
}

nav a.router-link-exact-active {
  background: #42b883;
  color: #fff;
  font-weight: bold;
}

main {
  padding: 2rem;
}

footer {
  padding: 1rem 2rem;
  color: #666;
  font-size: 0.9rem;
}
</style>