"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { register } from "@/lib/api";

export default function RegistrationPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    login: "",
    password: "",
    email: "",
    phone: "",
    position: "",
    birthDate: "",
    lastName: "",
    firstName: "",
    middleName: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (key: string, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register({
        ...form,
        birthDate: form.birthDate || undefined,
      });
      router.push("/");
    } catch (err: any) {
      setError(err.message || "Ошибка регистрации");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    flex: 1, padding: "10px 14px", borderRadius: 8,
    border: "none", background: "#475569", color: "#fff", fontSize: 14,
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#fff",
      display: "flex", flexDirection: "column", alignItems: "center",
      padding: "40px 20px",
    }}>
      <div style={{ width: "100%", maxWidth: 900, marginBottom: 40 }}>
        <div style={{ fontSize: 16, color: "#94A3B8", marginBottom: 4 }}>
          Система контроля исполнения договоров
        </div>
        <div style={{ fontSize: 36, fontWeight: 800, color: "#1E3A5F" }}>
          СКИД
        </div>
      </div>

      <div style={{
        background: "#0F2A44", color: "#fff", borderRadius: 16,
        padding: "40px 60px", width: "100%", maxWidth: 900,
        boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
      }}>
        <h1 style={{ textAlign: "center", fontSize: 32, marginBottom: 32 }}>
          Регистрация
        </h1>

        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <label style={{ width: 80, fontSize: 15 }}>Логин</label>
                <input value={form.login} onChange={(e) => update("login", e.target.value)} required style={inputStyle} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <label style={{ width: 80, fontSize: 15 }}>Пароль</label>
                <input type="password" value={form.password} onChange={(e) => update("password", e.target.value)} required style={inputStyle} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <label style={{ width: 80, fontSize: 15 }}>Почта</label>
                <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} style={inputStyle} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <label style={{ width: 80, fontSize: 15 }}>Телефон</label>
                <input value={form.phone} onChange={(e) => update("phone", e.target.value)} style={inputStyle} />
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <label style={{ width: 100, fontSize: 15 }}>Должность</label>
                <input value={form.position} onChange={(e) => update("position", e.target.value)} style={inputStyle} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <label style={{ width: 100, fontSize: 15 }}>Дата рожд.</label>
                <input type="date" value={form.birthDate} onChange={(e) => update("birthDate", e.target.value)} style={inputStyle} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <label style={{ width: 100, fontSize: 15 }}>Фамилия</label>
                <input value={form.lastName} onChange={(e) => update("lastName", e.target.value)} style={inputStyle} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <label style={{ width: 100, fontSize: 15 }}>Имя</label>
                <input value={form.firstName} onChange={(e) => update("firstName", e.target.value)} style={inputStyle} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <label style={{ width: 100, fontSize: 15 }}>Отчество</label>
                <input value={form.middleName} onChange={(e) => update("middleName", e.target.value)} style={inputStyle} />
              </div>
            </div>
          </div>

          {error && (
            <div style={{ color: "#FCA5A5", fontSize: 14, textAlign: "center", marginTop: 16 }}>
              {error}
            </div>
          )}

          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 24 }}>
            <button
              type="submit"
              disabled={loading}
              style={{
                background: "#E2E8F0", color: "#0F2A44",
                border: "none", borderRadius: 8, padding: "12px 32px",
                fontSize: 16, fontWeight: 600, cursor: "pointer",
              }}
            >
              {loading ? "Регистрация..." : "Зарегистрироваться"}
            </button>
          </div>
        </form>

        <div style={{ textAlign: "center", marginTop: 16, fontSize: 14, color: "#CBD5E1" }}>
          Уже есть аккаунт?{" "}
          <Link href="/login" style={{ color: "#93C5FD" }}>
            Войти
          </Link>
        </div>
      </div>
    </div>
  );
}