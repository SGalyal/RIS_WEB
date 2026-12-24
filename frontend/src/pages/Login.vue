<script setup>
import { ref } from 'vue'

const login = ref('')
const password = ref('')
</script>

<template>
  <main>
    <h1>Вход</h1>
    <form @submit.prevent>
      <label for="login">Логин</label>
      <input id="login" v-model="login" />

      <label for="password">Пароль</label>
      <input id="password" type="password" v-model="password" />

      <button type="submit">Войти</button>
    </form>
  </main>
</template>

<style scoped>
form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 420px;
}
</style>