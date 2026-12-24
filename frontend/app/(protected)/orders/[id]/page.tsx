"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { fetchOrderById, OrderDto } from "@/lib/api";

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);
  const [order, setOrder] = useState<OrderDto | null>(null);

  useEffect(() => {
    fetchOrderById(id).then(setOrder).catch(console.error);
  }, [id]);

  if (!order) return <div style={{ padding: 40 }}>Загрузка...</div>;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F4F6FA" }}>
      <Sidebar />
      <main style={{ flex: 1, padding: 32 }}>
        <button onClick={() => router.back()} style={{
          background: "none", border: "none", color: "#2563EB",
          cursor: "pointer", fontSize: 14, marginBottom: 12, padding: 0,
        }}>
          ← Назад
        </button>

        <h1 style={{ fontSize: 24, color: "#1E3A5F", marginBottom: 24 }}>
          Заявка № {order.number}
        </h1>

        <div style={{
          background: "#0F2A44", color: "#fff", borderRadius: 16,
          padding: 32, maxWidth: 720,
        }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, fontSize: 16 }}>
            <div><strong>Номер заявки:</strong> {order.number}</div>
            <div><strong>Адрес доставки:</strong> {order.address}</div>
            <div>
              <strong>Период поставки:</strong>{" "}
              {order.startDate ? new Date(order.startDate).toLocaleDateString("ru-RU") : "—"} —{" "}
              {order.endDate ? new Date(order.endDate).toLocaleDateString("ru-RU") : "—"}
            </div>
            <div><strong>Стоимость:</strong> {order.cost.toLocaleString("ru-RU")} ₽</div>
          </div>
        </div>
      </main>
    </div>
  );
}