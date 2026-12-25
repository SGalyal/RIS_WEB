<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { createTicket } from '../api/tickets.js'

const router = useRouter()

const number = ref('')
const supplierId = ref(0)
const employeeId = ref(0)
const totalCost = ref(0)
const description = ref('')

const error = ref('')
const isSubmitting = ref(false)

async function onCreate() {
  error.value = ''
  if (isSubmitting.value) return
  isSubmitting.value = true
  try {
    await createTicket({
      number: number.value.trim(),
      supplierId: supplierId.value,
      employeeId: employeeId.value,
      totalCost: totalCost.value,
      description: description.value.trim()
    })
    router.push('/')
  } catch (e) {
    if (e.status === 400) error.value = 'Проверьте поля'
    else if (e.status === 500) error.value = 'Сервер не смог обработать запрос'
    else error.value = 'Нет связи с сервером'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <main>
    <h1>Новый договор</h1>
    <form @submit.prevent="onCreate">
      <label for="number">Номер</label>
      <input id="number" v-model="number" autofocus />

      <label for="supplierId">Поставщик (id)</label>
      <input id="supplierId" type="number" v-model.number="supplierId" />

      <label for="employeeId">Исполнитель (id)</label>
      <input id="employeeId" type="number" v-model.number="employeeId" />

      <label for="totalCost">Сумма</label>
      <input id="totalCost" type="number" step="0.01" v-model.number="totalCost" />

      <label for="description">Описание</label>
      <textarea id="description" v-model="description"></textarea>

      <div v-if="error" class="error">{{ error }}</div>

      <button type="submit" :disabled="isSubmitting">
        {{ isSubmitting ? 'Создаём…' : 'Создать' }}
      </button>
    </form>
  </main>
</template>

<style scoped>
form { display: flex; flex-direction: column; gap: 12px; max-width: 420px; }
.error { color: #b91c1c; font-size: 14px; }
</style>