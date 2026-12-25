import { mockGetContracts, mockCreateContract } from './mockContracts.js'

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'
const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

async function request(path, options = {}) {
  const res = await fetch(`${baseUrl}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    const err = new Error(data.message || `HTTP ${res.status}`)
    err.status = res.status
    throw err
  }
  return res.json()
}

export async function getContracts() {
  if (USE_MOCK) return mockGetContracts()
  return request('/api/contracts')
}

export async function createContract(body) {
  if (USE_MOCK) return mockCreateContract(body)
  return request('/api/contracts', {
    method: 'POST',
    body: JSON.stringify(body)
  })
}