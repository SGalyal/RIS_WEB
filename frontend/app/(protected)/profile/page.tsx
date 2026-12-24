"use client";
import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import { fetchMe } from "@/lib/api";
import { getUser, logout } from "@/lib/auth";
import type { AuthUser } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    setUser(getUser());
    fetchMe().then(setUser).catch(() => {});
  }, []);

  if (!user) return <div style={{ padding: 40 }}>Загрузка...</div>;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F4F6FA" }}>
      <Sidebar />
      <main style={{ flex: 1, padding: 32 }}>
        <h1 style={{ fontSize: 24, color: "#1E3A5F", marginBottom: 24 }}>
          Профиль
        </h1>

        <div style={{
          background: "#fff", borderRadius: 12, padding: 32,
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
          display: "flex", gap: 32, flexWrap: "wrap",
        }}>
          <div style={{
            width: 160, height: 200, background: "#E2E8F0",
            borderRadius: 8, flexShrink: 0,
          }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ fontSize: 18, fontWeight: 600, color: "#1E3A5F" }}>
              {user.fullName || [user.lastName, user.firstName, user.middleName].filter(Boolean).join(" ")}
            </div>
            <div style={{ color: "#475569" }}>Логин: {user.login}</div>
            <div style={{ color: "#475569" }}>Должность: {user.position || "—"}</div>
            <div style={{ color: "#475569" }}>Роль: {user.role}</div>
            <div style={{ color: "#475569" }}>Почта: {user.email || "—"}</div>
            <div style={{ color: "#475569" }}>Телефон: {user.phone || "—"}</div>
            <div style={{ color: "#475569" }}>
              Дата рождения: {user.birthDate ? new Date(user.birthDate).toLocaleDateString("ru-RU") : "—"}
            </div>
          </div>
        </div>

        <div style={{ marginTop: 24 }}>
          <button
            onClick={() => { logout(); router.push("/login"); }}
            style={{
              background: "#7F1D1D", color: "#fff", border: "none",
              borderRadius: 8, padding: "12px 32px", fontSize: 15,
              fontWeight: 600, cursor: "pointer",
            }}
          >
            ВЫЙТИ
          </button>
        </div>
      </main>
    </div>
  );
}