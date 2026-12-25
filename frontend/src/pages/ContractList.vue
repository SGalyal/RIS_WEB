<script setup>
import { ref, onMounted } from 'vue'
import ContractTable from '../components/ContractTable.vue'
import { getTickets } from '../api/tickets.js'

const screen = ref('loading')
const items = ref([])
const errorText = ref('')

async function load() {
  screen.value = 'loading'
  errorText.value = ''
  try {
    const res = await getTickets()
    const list = Array.isArray(res) ? res : res.data
    items.value = list
    screen.value = list.length === 0 ? 'empty' : 'data'
  } catch (e) {
    errorText.value = 'Нет связи с сервером'
    screen.value = 'error'
  }
}

onMounted(load)
</script>

<template>
  <main>
    <h1>Договоры</h1>
    <p v-if="screen === 'loading'">Загрузка…</p>
    <p v-else-if="screen === 'empty'">Записей пока нет</p>
    <p v-else-if="screen === 'error'">{{ errorText }}</p>
    <ContractTable v-else :items="items" />
  </main>
</template>