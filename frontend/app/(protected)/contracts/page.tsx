"use client";
import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import StatusBadge from "@/components/StatusBadge";
import Modal from "@/components/Modal";
import { useRouter } from "next/navigation";
import {
  fetchContracts, ContractDto, STATUS_LABELS,
  fetchDictionaries, Dictionaries, createContract, updateContract, deleteContract, ContractUpsert,
} from "@/lib/api";
import { getUser } from "@/lib/auth";

export default function ContractsPage() {
  const [contracts, setContracts] = useState<ContractDto[]>([]);
  const [dicts, setDicts] = useState<Dictionaries | null>(null);
  const [role, setRole] = useState<string>("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<number | "">("");

  const router = useRouter();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<ContractUpsert>({
    number: "", conclusionDate: "", endDate: "", type: 1, status: 1,
    supplierId: 0, customerId: 0, employeeId: 0,
    totalCost: 0, penaltyCost: 0, resourceAmount: 0,
    paymentTerms: "", description: "", priority: 1,
    resourceId: null, cargoId: null,
  });
  const [error, setError] = useState("");

  const canEdit = role === "manager" || role === "deputy";

  const load = () => {
    fetchContracts({
      search: search || undefined,
      status: statusFilter === "" ? undefined : statusFilter,
    }).then(setContracts).catch(console.error);
  };

  useEffect(() => {
    setRole(getUser()?.role || "");
    fetchDictionaries().then(setDicts).catch(console.error);
    load();
  }, [statusFilter]);

  const openCreate = () => {
    setEditingId(null);
    setError("");
    setForm({
      number: "", conclusionDate: "", endDate: "", type: 1, status: 1,
      supplierId: dicts?.suppliers[0]?.id || 0,
      customerId: dicts?.customers[0]?.id || 0,
      employeeId: dicts?.employees[0]?.id || 0,
      totalCost: 0, penaltyCost: 0, resourceAmount: 1,
      paymentTerms: "", description: "", priority: dicts?.priorities[0]?.id || 1,
      resourceId: null, cargoId: null,
    });
    setModalOpen(true);
  };

  const openEdit = (c: ContractDto) => {
    setEditingId(c.id);
    setError("");
    setForm({
      number: c.number,
      conclusionDate: c.conclusionDate ? c.conclusionDate.slice(0, 10) : "",
      endDate: c.endDate ? c.endDate.slice(0, 10) : "",
      type: c.type,
      status: c.status,
      supplierId: (c as any).supplierId || 0,
      customerId: (c as any).customerId || 0,
      employeeId: (c as any).employeeId || 0,
      totalCost: c.totalCost,
      penaltyCost: c.penaltyCost,
      resourceAmount: c.resourceAmount,
      paymentTerms: (c as any).paymentTerms || "",
      description: c.description || "",
      priority: c.priority,
      resourceId: c.resourceId ?? null,
      cargoId: c.cargoId ?? null,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const payload: ContractUpsert = {
        ...form,
        conclusionDate: form.conclusionDate || undefined,
        endDate: form.endDate || undefined,
      };
      if (editingId) {
        await updateContract(editingId, payload);
      } else {
        await createContract(payload);
      }
      setModalOpen(false);
      load();
    } catch (err: any) {
      setError(err.message || "Ошибка сохранения");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Удалить договор? Заявки по нему тоже удалятся.")) return;
    try {
      await deleteContract(id);
      load();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const isOverdue = (c: ContractDto) =>
    c.endDate && new Date(c.endDate) < new Date() && c.status !== 5 && c.status !== 6;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F4F6FA" }}>
      <Sidebar />
      <main style={{ flex: 1, padding: 32 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <h1 style={{ fontSize: 24, color: "#1E3A5F", margin: 0 }}>Реестр договоров</h1>
          {canEdit && (
            <button onClick={openCreate} style={{
              padding: "10px 20px", background: "#2563EB", color: "#fff",
              border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 600,
            }}>
              + Добавить договор
            </button>
          )}
        </div>

        <div style={{
          background: "#fff", borderRadius: 12, padding: 16, marginBottom: 16,
          display: "flex", gap: 12, flexWrap: "wrap",
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
        }}>
          <input
            placeholder="Поиск: номер, поставщик, исполнитель..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && load()}
            style={{
              flex: 1, minWidth: 240, padding: "10px 14px",
              border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 14,
            }}
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value ? Number(e.target.value) : "")}
            style={{
              padding: "10px 14px", border: "1px solid #E2E8F0",
              borderRadius: 8, fontSize: 14, background: "#fff",
            }}
          >
            <option value="">Все статусы</option>
            {Object.entries(STATUS_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
          <button onClick={load} style={{
            padding: "10px 20px", background: "#2563EB", color: "#fff",
            border: "none", borderRadius: 8, cursor: "pointer",
          }}>
            Найти
          </button>
        </div>

        <div style={{
          background: "#fff", borderRadius: 12, overflow: "hidden",
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
        }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "#F8FAFC", textAlign: "left" }}>
                {["№", "Поставщик / предмет", "Исполнитель", "Срок", "Статус", "Сумма", "Приоритет", ""].map((h) => (
                  <th key={h} style={{ padding: "12px 16px", color: "#64748B", fontSize: 12 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {contracts.map((c) => (
                <tr 
                    key={c.id}
                    style={{ borderTop: "1px solid #F1F5F9", cursor: "pointer" }}
                    onClick={() => router.push(`/contracts/${c.id}`)}
                >
                  <td style={{ padding: "12px 16px", fontWeight: 600, color: "#1E3A5F" }}>{c.number}</td>
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ fontWeight: 500 }}>{c.supplier}</div>
                    <div style={{ fontSize: 12, color: "#94A3B8" }}>{c.description}</div>
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <div>{c.employee}</div>
                    <div style={{ fontSize: 12, color: "#94A3B8" }}>{c.employeePosition}</div>
                  </td>
                  <td style={{
                    padding: "12px 16px",
                    color: isOverdue(c) ? "#EF4444" : "#334155",
                    fontWeight: isOverdue(c) ? 600 : 400,
                  }}>
                    {c.endDate ? new Date(c.endDate).toLocaleDateString("ru-RU") : "—"}
                  </td>
                  <td style={{ padding: "12px 16px" }}><StatusBadge status={c.status} /></td>
                  <td style={{ padding: "12px 16px", fontWeight: 500 }}>
                    {c.totalCost.toLocaleString("ru-RU")} ₽
                  </td>
                  <td style={{ padding: "12px 16px" }}>{c.priorityName || c.priority}</td>
                  <td 
                      style={{ padding: "12px 16px" }}
                      onClick={(e) => e.stopPropagation()}
                  >
                    {canEdit && (
                      <div style={{ display: "flex", gap: 8 }}>
                        <button onClick={() => openEdit(c)} style={{
                          padding: "6px 12px", background: "#E2E8F0", color: "#1E3A5F",
                          border: "none", borderRadius: 6, cursor: "pointer", fontSize: 13,
                          
                        }}>Изм.</button>
                        <button onClick={() => handleDelete(c.id)} style={{
                          padding: "6px 12px", background: "#FEE2E2", color: "#B91C1C",
                          border: "none", borderRadius: 6, cursor: "pointer", fontSize: 13,
                        }}>Уд.</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {contracts.length === 0 && (
                <tr>
                  <td colSpan={8} style={{ padding: 40, textAlign: "center", color: "#94A3B8" }}>
                    Договоры не найдены
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Modal
          open={modalOpen}
          title={editingId ? "Редактировать договор" : "Новый договор"}
          onClose={() => setModalOpen(false)}
        >
          <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <Field label="Номер">
                <input value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })} required style={inputStyle} />
              </Field>
              <Field label="Приоритет">
                <select value={form.priority} onChange={(e) => setForm({ ...form, priority: Number(e.target.value) })} style={inputStyle}>
                  {dicts?.priorities.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </Field>
              <Field label="Дата заключения">
                <input type="date" value={form.conclusionDate} onChange={(e) => setForm({ ...form, conclusionDate: e.target.value })} style={inputStyle} />
              </Field>
              <Field label="Срок окончания">
                <input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} style={inputStyle} />
              </Field>
              <Field label="Тип">
                <select value={form.type} onChange={(e) => setForm({ ...form, type: Number(e.target.value) })} style={inputStyle}>
                  {dicts?.types.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </Field>
              <Field label="Статус">
                <select value={form.status} onChange={(e) => setForm({ ...form, status: Number(e.target.value) })} style={inputStyle}>
                  {dicts?.statuses.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </Field>
              <Field label="Поставщик">
                <select value={form.supplierId} onChange={(e) => setForm({ ...form, supplierId: Number(e.target.value) })} style={inputStyle}>
                  {dicts?.suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </Field>
              <Field label="Заказчик">
                <select value={form.customerId} onChange={(e) => setForm({ ...form, customerId: Number(e.target.value) })} style={inputStyle}>
                  {dicts?.customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </Field>
              <Field label="Исполнитель">
                <select value={form.employeeId} onChange={(e) => setForm({ ...form, employeeId: Number(e.target.value) })} style={inputStyle}>
                  {dicts?.employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
                </select>
              </Field>
              <Field label="Сумма">
                <input type="number" step="0.01" value={form.totalCost} onChange={(e) => setForm({ ...form, totalCost: Number(e.target.value) })} style={inputStyle} />
              </Field>
              <Field label="Пени">
                <input type="number" step="0.01" value={form.penaltyCost} onChange={(e) => setForm({ ...form, penaltyCost: Number(e.target.value) })} style={inputStyle} />
              </Field>
              <Field label="Кол-во ресурса">
                <input type="number" value={form.resourceAmount} onChange={(e) => setForm({ ...form, resourceAmount: Number(e.target.value) })} style={inputStyle} />
              </Field>
              <Field label="Ресурс">
                <select value={form.resourceId ?? ""} onChange={(e) => setForm({ ...form, resourceId: e.target.value ? Number(e.target.value) : null })} style={inputStyle}>
                  <option value="">—</option>
                  {dicts?.resources.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
              </Field>
              <Field label="Груз">
                <select value={form.cargoId ?? ""} onChange={(e) => setForm({ ...form, cargoId: e.target.value ? Number(e.target.value) : null })} style={inputStyle}>
                  <option value="">—</option>
                  {dicts?.cargos.map((c) => <option key={c.id} value={c.id}>{c.cost} ₽</option>)}
                </select>
              </Field>
              <Field label="Условия оплаты">
                <input value={form.paymentTerms || ""} onChange={(e) => setForm({ ...form, paymentTerms: e.target.value })} style={inputStyle} />
              </Field>
            </div>

            <Field label="Описание">
              <textarea value={form.description || ""} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} style={{ ...inputStyle, resize: "vertical" }} />
            </Field>

            {error && <div style={{ color: "#B91C1C", fontSize: 14 }}>{error}</div>}

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 8 }}>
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

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <label style={{ fontSize: 12, color: "#64748B" }}>{label}</label>
      {children}
    </div>
  );
}