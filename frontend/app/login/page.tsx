"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { login } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [loginValue, setLoginValue] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(loginValue, password);
      router.push("/");
    } catch (err: any) {
      setError(err.message || "Ошибка входа");
    } finally {
      setLoading(false);
    }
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
        padding: "40px 60px", width: "100%", maxWidth: 560,
        boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
      }}>
        <h1 style={{ textAlign: "center", fontSize: 32, marginBottom: 32 }}>
          Вход
        </h1>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <label style={{ width: 90, fontSize: 18 }}>Логин</label>
            <input
              value={loginValue}
              onChange={(e) => setLoginValue(e.target.value)}
              required
              style={{
                flex: 1, padding: "12px 16px", borderRadius: 8,
                border: "none", background: "#475569", color: "#fff",
                fontSize: 16,
              }}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <label style={{ width: 90, fontSize: 18 }}>Пароль</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                flex: 1, padding: "12px 16px", borderRadius: 8,
                border: "none", background: "#475569", color: "#fff",
                fontSize: 16,
              }}
            />
          </div>

          {error && (
            <div style={{ color: "#FCA5A5", fontSize: 14, textAlign: "center" }}>
              {error}
            </div>
          )}

          <div style={{ display: "flex", justifyContent: "center", marginTop: 16 }}>
            <button
              type="submit"
              disabled={loading}
              style={{
                background: "#E2E8F0", color: "#0F2A44",
                border: "none", borderRadius: 8, padding: "12px 40px",
                fontSize: 18, fontWeight: 600, cursor: "pointer",
              }}
            >
              {loading ? "Вход..." : "Войти"}
            </button>
          </div>
        </form>

        <div style={{ textAlign: "center", marginTop: 24, fontSize: 14, color: "#CBD5E1" }}>
          Нет аккаунта?{" "}
          <Link href="/registration" style={{ color: "#93C5FD" }}>
            Зарегистрироваться
          </Link>
        </div>
      </div>
    </div>
  );
}