<script setup>
import Header from './components/Header.vue';
import Footer from './components/Footer.vue';
</script>

<template>
  <Header />
  <main>
    <RouterView />
  </main>
  <Footer />
</template>

<style scoped>
main {
  max-width: 1000px;
  margin: 0 auto;
  padding: 1.5rem;
}
</style>
