<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { addContract } from '../contractsStore.js'

const router = useRouter()

const number = ref('')
const supplierId = ref(0)
const employeeId = ref(0)
const totalCost = ref(0)
const description = ref('')

const error = ref('')

function onCreate() {
  error.value = ''

  const num = number.value.trim()
  if (num.length < 2 || num.length > 50) {
    error.value = 'Номер: от 2 до 50 символов'
    return
  }
  if (!Number.isInteger(supplierId.value) || supplierId.value <= 0) {
    error.value = 'Поставщик: целое число больше нуля'
    return
  }
  if (!Number.isInteger(employeeId.value) || employeeId.value <= 0) {
    error.value = 'Исполнитель: целое число больше нуля'
    return
  }
  if (totalCost.value < 0) {
    error.value = 'Сумма: не может быть отрицательной'
    return
  }
  if (description.value.trim().length < 10 || description.value.trim().length > 500) {
    error.value = 'Описание: от 10 до 500 символов'
    return
  }

  addContract({
    number: num,
    supplierId: supplierId.value,
    employeeId: employeeId.value,
    totalCost: totalCost.value,
    description: description.value.trim()
  })

  number.value = ''
  supplierId.value = 0
  employeeId.value = 0
  totalCost.value = 0
  description.value = ''

  router.push('/')
}
</script>

<template>
  <main>
    <h1>Новый договор</h1>
    <form @submit.prevent="onCreate">
      <label for="number">Номер договора, 2–50 символов</label>
      <input id="number" v-model="number" autofocus />

      <label for="supplierId">Поставщик (id), целое &gt; 0</label>
      <input id="supplierId" type="number" v-model.number="supplierId" />

      <label for="employeeId">Исполнитель (id), целое &gt; 0</label>
      <input id="employeeId" type="number" v-model.number="employeeId" />

      <label for="totalCost">Сумма</label>
      <input id="totalCost" type="number" step="0.01" v-model.number="totalCost" />

      <label for="description">Описание, 10–500 символов</label>
      <textarea id="description" v-model="description"></textarea>

      <div v-if="error" class="error">{{ error }}</div>

      <button type="submit">Создать</button>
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
.error {
  color: #b91c1c;
  font-size: 14px;
}
</style>