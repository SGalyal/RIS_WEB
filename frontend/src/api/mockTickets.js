const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

let items = [
  { id: 1, number: 'Д-001', supplierId: 1, employeeId: 3, totalCost: 470000, status: 'InProgress' },
  { id: 2, number: 'Д-002', supplierId: 2, employeeId: 3, totalCost: 120000, status: 'New' }
]
let nextId = 3

export async function mockGetTickets() {
  await delay(500)
  return { ok: true, status: 200, data: items }
}

export async function mockCreateTicket(body) {
  await delay(500)
  if (!body.number || body.number.trim().length < 2) {
    return { ok: false, status: 400, data: { message: 'Проверьте поля' } }
  }
  if (body.force500) {
    return { ok: false, status: 500, data: { message: 'Сервер не смог обработать запрос' } }
  }
  const item = {
    id: nextId++,
    number: body.number.trim(),
    supplierId: body.supplierId,
    employeeId: body.employeeId,
    totalCost: body.totalCost,
    description: body.description,
    status: 'New'
  }
  items.push(item)
  return { ok: true, status: 201, data: item }
}