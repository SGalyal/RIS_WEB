import { mockGetTickets, mockCreateTicket } from './mockTickets.js'

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'
const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

export async function getTickets() {
  if (USE_MOCK) return mockGetTickets()

  const res = await fetch(`${baseUrl}/api/contracts`)
  if (!res.ok) {
    const err = new Error(`HTTP ${res.status}`)
    err.status = res.status
    throw err
  }
  return { ok: true, status: res.status, data: await res.json() }
}

export async function createTicket(body) {
  if (USE_MOCK) return mockCreateTicket(body)

  const res = await fetch(`${baseUrl}/api/contracts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    const err = new Error(data.message || `HTTP ${res.status}`)
    err.status = res.status
    throw err
  }
  return { ok: true, status: res.status, data: await res.json() }
}