import { ref } from 'vue'

export const contracts = ref([
  { id: 1, number: 'Д-001', supplierId: 1, employeeId: 3, totalCost: 470000, status: 'InProgress' },
  { id: 2, number: 'Д-002', supplierId: 2, employeeId: 3, totalCost: 120000, status: 'New' }
])

let nextId = 3

export function addContract({ number, supplierId, employeeId, totalCost, description }) {
  const item = {
    id: nextId,
    number,
    supplierId,
    employeeId,
    totalCost,
    description,
    status: 'New'
  }
  contracts.value.push(item)
  nextId++
  return item
}