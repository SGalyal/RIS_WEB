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

function onCreate() {
  addContract({
    number: number.value.trim(),
    supplierId: Number(supplierId.value),
    employeeId: Number(employeeId.value),
    totalCost: Number(totalCost.value),
    description: description.value
  })
  router.push('/')
}
</script>

<template>
  <main>
    <h1>Новый договор</h1>
    <form @submit.prevent="onCreate">
      <label for="number">Номер договора</label>
      <input id="number" v-model="number" autofocus />

      <label for="supplierId">Поставщик (id)</label>
      <input id="supplierId" type="number" v-model.number="supplierId" />

      <label for="employeeId">Исполнитель (id)</label>
      <input id="employeeId" type="number" v-model.number="employeeId" />

      <label for="totalCost">Сумма</label>
      <input id="totalCost" type="number" step="0.01" v-model.number="totalCost" />

      <label for="description">Описание</label>
      <textarea id="description" v-model="description"></textarea>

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
</style>