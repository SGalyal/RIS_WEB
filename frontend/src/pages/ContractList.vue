<script setup>
import ContractTable from '../components/ContractTable.vue'
import { contracts } from '../contractsStore.js'
</script>

<template>
  <main>
    <h1>Договоры</h1>
    <ContractTable :items="contracts" />
  </main>
</template>