<template>
  <header class="app-header">
    <nav>
      <router-link to="/">Договоры</router-link>
      <router-link to="/new">Создать договор</router-link>
      <router-link to="/login">Вход</router-link>
    </nav>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  gap: 12px;
  padding: 12px 16px;
  background: #1e3a5f;
}
.app-header a {
  color: #cbd5e1;
  text-decoration: none;
  font-weight: 500;
}
.app-header a.router-link-active {
  color: #fff;
  text-decoration: underline;
}
</style>