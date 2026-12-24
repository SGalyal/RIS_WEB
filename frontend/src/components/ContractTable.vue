<script setup>
defineProps({
  items: { type: Array, required: true }
})
</script>

<template>
  <table>
    <thead>
      <tr>
        <th>Номер</th>
        <th>Поставщик (id)</th>
        <th>Исполнитель (id)</th>
        <th>Сумма</th>
        <th>Статус</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="c in items" :key="c.id">
        <td>{{ c.number }}</td>
        <td>{{ c.supplierId }}</td>
        <td>{{ c.employeeId }}</td>
        <td>{{ c.totalCost }}</td>
        <td>{{ c.status }}</td>
      </tr>
      <tr v-if="items.length === 0">
        <td colspan="5">Договоры не найдены</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
table {
  border-collapse: collapse;
  width: 100%;
  max-width: 720px;
}
th, td {
  border: 1px solid #cbd5e1;
  padding: 8px 10px;
  text-align: left;
}
</style>