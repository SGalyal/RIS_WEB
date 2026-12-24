"use client";
import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import { fetchSummary, STATUS_LABELS, STATUS_COLORS } from "@/lib/api";

export default function DashboardPage() {
  const [summary, setSummary] = useState<any>(null);
  useEffect(() => { fetchSummary().then(setSummary).catch(console.error); }, []);

  if (!summary) return <div style={{ padding: 40 }}>Загрузка...</div>;

  const kpis = [
    { label: "Активных договоров", value: summary.active, color: "#2563EB" },
    { label: "Просрочено", value: summary.overdue, color: "#EF4444" },
    { label: "Всего договоров", value: summary.total, color: "#1E3A5F" },
    { label: "Общая сумма", value: `${Number(summary.totalCost).toLocaleString("ru-RU")} ₽`, color: "#F59E0B" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F4F6FA" }}>
      <Sidebar />
      <main style={{ flex: 1, padding: 32 }}>
        <h1 style={{ fontSize: 24, color: "#1E3A5F", marginBottom: 24 }}>
          Сводный дашборд руководителя
        </h1>

        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 16, marginBottom: 24,
        }}>
          {kpis.map((k) => (
            <div key={k.label} style={{
              background: "#fff", borderRadius: 12, padding: 20,
              borderLeft: `4px solid ${k.color}`,
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}>
              <div style={{ fontSize: 13, color: "#64748B", marginBottom: 8 }}>{k.label}</div>
              <div style={{ fontSize: 28, fontWeight: 700, color: k.color }}>{k.value}</div>
            </div>
          ))}
        </div>

        <div style={{
          background: "#fff", borderRadius: 12, padding: 24,
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
        }}>
          <h2 style={{ fontSize: 16, color: "#1E3A5F", marginBottom: 16 }}>
            Распределение по статусам
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {summary.byStatus.map((item: any) => (
              <div key={item.status} style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "8px 14px", borderRadius: 8, background: "#F8FAFC",
              }}>
                <span style={{
                  width: 10, height: 10, borderRadius: "50%",
                  background: STATUS_COLORS[item.status] || "#94A3B8",
                }} />
                <span style={{ fontSize: 13, color: "#334155" }}>
                  {STATUS_LABELS[item.status] || item.status}
                </span>
                <span style={{ fontWeight: 700, color: "#1E3A5F" }}>{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}