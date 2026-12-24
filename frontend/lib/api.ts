import { AuthUser, getToken, logout, saveAuth } from "@/lib/auth";

export interface ContractDto {
  id: number;
  number: string;
  conclusionDate?: string;
  endDate?: string;
  status: number;
  statusName?: string;
  supplier?: string;
  customer?: string;
  employee?: string;
  employeePosition?: string;
  totalCost: number;
  penaltyCost: number;
  resourceAmount: number;
  description?: string;
  priority: number;
  priorityName?: string;
  type: number;
  typeName?: string;
  resourceId: number;
  cargoId: number;
  createdAt: string;
  orders?: OrderDto[] | null;
}

export const STATUS_LABELS: Record<number, string> = {
  1: "Новый",
  2: "В работе",
  3: "На согласовании",
  4: "Ожидает оплаты",
  5: "Завершён",
  6: "Отменён",
};

export const STATUS_COLORS: Record<number, string> = {
  1: "#3B82F6",
  2: "#F59E0B",
  3: "#8B5CF6",
  4: "#14B8A6",
  5: "#22C55E",
  6: "#EF4444",
};


export interface DictionaryItem { id: number; name: string; }
export interface PriorityItem { id: number; number: number; name: string; }
export interface CargoItem { id: number; cost: number; }


const API_BASE = "http://localhost:5000/api";

async function apiFetch(input: string, init?: RequestInit) {
  const token = getToken();
  const headers: Record<string, string> = {
    ...(init?.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${input}`, { ...init, headers });
  if (res.status === 401) {
    logout();
    if (typeof window !== "undefined") window.location.href = "/login";
    throw new Error("Unauthorized");
  }
  return res;
}

export async function login(loginValue: string, password: string) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ login: loginValue, password }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Ошибка входа");
  }
  const data = await res.json();
  saveAuth(data.token, data.user);
  return data.user as AuthUser;
}

export async function register(payload: {
  login: string;
  password: string;
  email?: string;
  phone?: string;
  position?: string;
  birthDate?: string;
  lastName?: string;
  firstName?: string;
  middleName?: string;
}) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Ошибка регистрации");
  }
  const data = await res.json();
  saveAuth(data.token, data.user);
  return data.user as AuthUser;
}

export async function fetchMe(): Promise<AuthUser> {
  const res = await apiFetch("/auth/me");
  if (!res.ok) throw new Error("Failed to fetch me");
  return res.json();
}

export async function fetchContracts(params?: { status?: number; search?: string }) {
  const q = new URLSearchParams();
  if (params?.status) q.set("status", String(params.status));
  if (params?.search) q.set("search", params.search);
  const res = await apiFetch(`/contracts?${q}`);
  if (!res.ok) throw new Error("Failed to load contracts");
  return (await res.json()) as ContractDto[];
}

export async function fetchSummary() {
  const res = await apiFetch("/contracts/summary");
  if (!res.ok) throw new Error("Failed to load summary");
  return res.json();
}


export interface Dictionaries {
  statuses: DictionaryItem[];
  types: DictionaryItem[];
  priorities: PriorityItem[];
  suppliers: DictionaryItem[];
  customers: DictionaryItem[];
  employees: DictionaryItem[];
  resources: DictionaryItem[];
  cargos: CargoItem[];
}

export async function fetchDictionaries(): Promise<Dictionaries> {
  const [statuses, types, priorities, suppliers, customers, employees, resources, cargos] =
    await Promise.all([
      apiFetch("/dictionaries/statuses").then(r => r.json()),
      apiFetch("/dictionaries/types").then(r => r.json()),
      apiFetch("/dictionaries/priorities").then(r => r.json()),
      apiFetch("/dictionaries/suppliers").then(r => r.json()),
      apiFetch("/dictionaries/customers").then(r => r.json()),
      apiFetch("/dictionaries/employees").then(r => r.json()),
      apiFetch("/dictionaries/resources").then(r => r.json()),
      apiFetch("/dictionaries/cargos").then(r => r.json()),
    ]);
  return { statuses, types, priorities, suppliers, customers, employees, resources, cargos };
}

export interface ContractUpsert {
  number: string;
  conclusionDate?: string;
  endDate?: string;
  type: number;
  status: number;
  supplierId: number;
  customerId: number;
  employeeId: number;
  totalCost: number;
  penaltyCost: number;
  resourceAmount: number;
  paymentTerms?: string;
  description?: string;
  priority: number;
  resourceId?: number | null;
  cargoId?: number | null;
}

export async function createContract(data: ContractUpsert) {
  const res = await apiFetch("/contracts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Не удалось создать договор");
  return res.json();
}

export async function updateContract(id: number, data: ContractUpsert) {
  const res = await apiFetch(`/contracts/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Не удалось обновить договор");
}

export async function deleteContract(id: number) {
  const res = await apiFetch(`/contracts/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Не удалось удалить договор");
}

export async function fetchContractById(id: number) {
  const res = await apiFetch(`/contracts/${id}`);
  if (!res.ok) throw new Error("Договор не найден");
  return res.json();
}


export interface OrderDto {
  id: number;
  number: string;
  address: string;
  startDate?: string;
  endDate?: string;
  cost: number;
  contractId: number;
}

export interface OrderUpsert {
  number: string;
  address: string;
  startDate?: string;
  endDate?: string;
  cost: number;
  contractId: number;
}

export async function fetchOrdersByContract(contractId: number): Promise<OrderDto[]> {
  const res = await apiFetch(`/orders?contractId=${contractId}`);
  if (!res.ok) throw new Error("Не удалось загрузить заявки");
  return res.json();
}

export async function fetchOrderById(id: number): Promise<OrderDto> {
  const res = await apiFetch(`/orders/${id}`);
  if (!res.ok) throw new Error("Заявка не найдена");
  return res.json();
}

export async function createOrder(data: OrderUpsert) {
  const res = await apiFetch("/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Не удалось создать заявку");
  return res.json();
}

export async function updateOrder(id: number, data: OrderUpsert) {
  const res = await apiFetch(`/orders/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Не удалось обновить заявку");
}

export async function deleteOrder(id: number) {
  const res = await apiFetch(`/orders/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Не удалось удалить заявку");
}
