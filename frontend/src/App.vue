<script setup>
import { ref } from 'vue'

const screen = ref('list')

const contracts = ref([
  { id: 1, number: 'Д-001', supplierId: 1, employeeId: 3, totalCost: 470000, status: 'InProgress' },
  { id: 2, number: 'Д-002', supplierId: 2, employeeId: 3, totalCost: 120000, status: 'New' }
])
</script>

<template>
  <div>
    <header>
      <button type="button" @click="screen = 'list'">Договоры</button>
      <button type="button" @click="screen = 'new'">Создать договор</button>
      <button type="button" @click="screen = 'login'">Вход</button>
    </header>

    <main v-if="screen === 'list'">
      <h1>Договоры</h1>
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
          <tr v-for="c in contracts" :key="c.id">
            <td>{{ c.number }}</td>
            <td>{{ c.supplierId }}</td>
            <td>{{ c.employeeId }}</td>
            <td>{{ c.totalCost }}</td>
            <td>{{ c.status }}</td>
          </tr>
        </tbody>
      </table>
    </main>

    <main v-else-if="screen === 'new'">
      <h1>Новый договор</h1>
      <form @submit.prevent>
        <label for="number">Номер договора</label>
        <input id="number" name="number" autofocus />

        <label for="supplierId">Поставщик (id)</label>
        <input id="supplierId" name="supplierId" type="number" />

        <label for="customerId">Заказчик (id)</label>
        <input id="customerId" name="customerId" type="number" />

        <label for="employeeId">Исполнитель (id)</label>
        <input id="employeeId" name="employeeId" type="number" />

        <label for="totalCost">Сумма</label>
        <input id="totalCost" name="totalCost" type="number" step="0.01" />

        <label for="description">Описание</label>
        <textarea id="description" name="description"></textarea>

        <button type="submit">Создать</button>
      </form>
    </main>

    <main v-else>
      <h1>Вход</h1>
      <form @submit.prevent>
        <label for="login">Логин</label>
        <input id="login" name="login" />

        <label for="password">Пароль</label>
        <input id="password" name="password" type="password" />

        <button type="submit">Войти</button>
      </form>
    </main>
  </div>
</template>