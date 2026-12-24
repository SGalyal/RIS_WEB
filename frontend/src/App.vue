<script setup>
import AppHeader from './components/AppHeader.vue'
</script>

<template>
  <AppHeader />
  <router-view />
</template>

<style>
body {
  margin: 0;
  font-family: system-ui, -apple-system, sans-serif;
}
main {
  padding: 24px;
}
</style>