"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import StatusBadge from "@/components/StatusBadge";
import Modal from "@/components/Modal";
import {
  fetchContractById, fetchOrdersByContract, createOrder, updateOrder, deleteOrder,
  OrderDto, OrderUpsert,
} from "@/lib/api";
import { getUser } from "@/lib/auth";

export default function ContractDetailPage() {
  const params = useParams();
  const router = useRouter();
  const contractId = Number(params.id);

  const [contract, setContract] = useState<any>(null);
  const [orders, setOrders] = useState<OrderDto[]>([]);
  const [role, setRole] = useState("");
  const [userId, setUserId] = useState(0);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<OrderUpsert>({
    number: "", address: "", startDate: "", endDate: "", cost: 0, contractId,
  });
  const [error, setError] = useState("");

  const loadOrders = () => {
    fetchOrdersByContract(contractId).then(setOrders).catch(console.error);
  };

  useEffect(() => {
    const u = getUser();
    setRole(u?.role || "");
    setUserId(u?.id || 0);

    fetchContractById(contractId).then(setContract).catch(console.error);
    loadOrders();
  }, [contractId]);

  const canCreateOrder = role === "employee" && contract?.employeeId === userId;

  const openCreate = () => {
    setEditingId(null);
    setError("");
    setForm({ number: "", address: "", startDate: "", endDate: "", cost: 0, contractId });
    setModalOpen(true);
  };

  const openEdit = (o: OrderDto) => {
    setEditingId(o.id);
    setError("");
    setForm({
      number: o.number,
      address: o.address,
      startDate: o.startDate ? o.startDate.slice(0, 10) : "",
      endDate: o.endDate ? o.endDate.slice(0, 10) : "",
      cost: o.cost,
      contractId,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const payload: OrderUpsert = {
        ...form,
        startDate: form.startDate || undefined,
        endDate: form.endDate || undefined,
      };
      if (editingId) await updateOrder(editingId, payload);
      else await createOrder(payload);
      setModalOpen(false);
      loadOrders();
    } catch (err: any) {
      setError(err.message || "Ошибка сохранения");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Удалить заявку?")) return;
    try {
      await deleteOrder(id);
      loadOrders();
    } catch (err: any) {
      alert(err.message);
    }
  };

  if (!contract) return <div style={{ padding: 40 }}>Загрузка...</div>;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F4F6FA" }}>
      <Sidebar />
      <main style={{ flex: 1, padding: 32 }}>
        <button onClick={() => router.push("/contracts")} style={{
          background: "none", border: "none", color: "#2563EB",
          cursor: "pointer", fontSize: 14, marginBottom: 12, padding: 0,
        }}>
          ← Назад к договорам
        </button>

        <div style={{
          background: "#fff", borderRadius: 12, padding: 24, marginBottom: 24,
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <h1 style={{ fontSize: 24, color: "#1E3A5F", margin: 0 }}>
                Договор № {contract.number}
              </h1>
              <div style={{ marginTop: 8, color: "#64748B", fontSize: 14 }}>
                {contract.supplier} → {contract.customer}
              </div>
            </div>
            <StatusBadge status={contract.status} />
          </div>

          <div style={{
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 16, marginTop: 20, fontSize: 14,
          }}>
            <Info label="Исполнитель" value={contract.employee} />
            <Info label="Срок окончания" value={contract.endDate ? new Date(contract.endDate).toLocaleDateString("ru-RU") : "—"} />
            <Info label="Сумма" value={`${Number(contract.totalCost).toLocaleString("ru-RU")} ₽`} />
            <Info label="Приоритет" value={contract.priorityName} />
            <Info label="Описание" value={contract.description || "—"} />
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2 style={{ fontSize: 18, color: "#1E3A5F", margin: 0 }}>Заявки по договору</h2>
          {canCreateOrder && (
            <button onClick={openCreate} style={{
              padding: "10px 20px", background: "#2563EB", color: "#fff",
              border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 600,
            }}>
              + Добавить заявку
            </button>
          )}
        </div>

        <div style={{
          background: "#fff", borderRadius: 12, overflow: "hidden",
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
        }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "#F8FAFC", textAlign: "left" }}>
                {["№", "Адрес", "Период", "Стоимость", ""].map((h) => (
                  <th key={h} style={{ padding: "12px 16px", color: "#64748B", fontSize: 12 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}
                  onClick={() => router.push(`/orders/${o.id}`)}
                  style={{ borderTop: "1px solid #F1F5F9", cursor: "pointer" }}>
                  <td style={{ padding: "12px 16px", fontWeight: 600, color: "#1E3A5F" }}>{o.number}</td>
                  <td style={{ padding: "12px 16px" }}>{o.address}</td>
                  <td style={{ padding: "12px 16px" }}>
                    {o.startDate ? new Date(o.startDate).toLocaleDateString("ru-RU") : "—"} —{" "}
                    {o.endDate ? new Date(o.endDate).toLocaleDateString("ru-RU") : "—"}
                  </td>
                  <td style={{ padding: "12px 16px", fontWeight: 500 }}>
                    {o.cost.toLocaleString("ru-RU")} ₽
                  </td>
                  <td style={{ padding: "12px 16px" }} onClick={(e) => e.stopPropagation()}>
                    {canCreateOrder && (
                      <div style={{ display: "flex", gap: 8 }}>
                        <button onClick={() => openEdit(o)} style={{
                          padding: "6px 12px", background: "#E2E8F0", color: "#1E3A5F",
                          border: "none", borderRadius: 6, cursor: "pointer", fontSize: 13,
                        }}>Изм.</button>
                        <button onClick={() => handleDelete(o.id)} style={{
                          padding: "6px 12px", background: "#FEE2E2", color: "#B91C1C",
                          border: "none", borderRadius: 6, cursor: "pointer", fontSize: 13,
                        }}>Уд.</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ padding: 40, textAlign: "center", color: "#94A3B8" }}>
                    Заявок по этому договору нет
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Modal open={modalOpen} title={editingId ? "Редактировать заявку" : "Новая заявка"} onClose={() => setModalOpen(false)}>
          <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <Field label="Номер заявки">
                <input value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })} required style={inputStyle} />
              </Field>
              <Field label="Стоимость">
                <input type="number" step="0.01" value={form.cost} onChange={(e) => setForm({ ...form, cost: Number(e.target.value) })} style={inputStyle} />
              </Field>
              <Field label="Дата начала">
                <input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} style={inputStyle} />
              </Field>
              <Field label="Дата окончания">
                <input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} style={inputStyle} />
              </Field>
            </div>
            <Field label="Адрес доставки">
              <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required style={inputStyle} />
            </Field>
            {error && <div style={{ color: "#B91C1C", fontSize: 14 }}>{error}</div>}
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
              <button type="button" onClick={() => setModalOpen(false)} style={{
                padding: "10px 20px", background: "#E2E8F0", color: "#1E3A5F",
                border: "none", borderRadius: 8, cursor: "pointer",
              }}>Отмена</button>
              <button type="submit" style={{
                padding: "10px 20px", background: "#2563EB", color: "#fff",
                border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 600,
              }}>Сохранить</button>
            </div>
          </form>
        </Modal>
      </main>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "10px 12px", border: "1px solid #E2E8F0",
  borderRadius: 8, fontSize: 14, background: "#fff", boxSizing: "border-box",
};

function Info({ label, value }: { label: string; value: any }) {
  return (
    <div>
      <div style={{ fontSize: 12, color: "#94A3B8", marginBottom: 4 }}>{label}</div>
      <div style={{ fontWeight: 500, color: "#334155" }}>{value}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <label style={{ fontSize: 12, color: "#64748B" }}>{label}</label>
      {children}
    </div>
  );
}