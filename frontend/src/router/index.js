import { createRouter, createWebHistory } from 'vue-router'
import ContractList from '../pages/ContractList.vue'
import ContractNew from '../pages/ContractNew.vue'
import Login from '../pages/Login.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: ContractList },
    { path: '/new', component: ContractNew },
    { path: '/login', component: Login }
  ]
})