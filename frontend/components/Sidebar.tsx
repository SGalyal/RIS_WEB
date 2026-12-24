"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getUser, logout } from "@/lib/auth";
import { useEffect, useState } from "react";
import type { AuthUser } from "@/lib/auth";

const navItems = [
  { href: "/", label: "Главная" },
  { href: "/contracts", label: "Договоры" },
  { href: "/profile", label: "Профиль" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    setUser(getUser());
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <aside style={{
      width: 230, minHeight: "100vh", background: "#1E3A5F",
      color: "#fff", padding: "24px 16px", flexShrink: 0,
      display: "flex", flexDirection: "column",
    }}>
      <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 32 }}>СКИД</div>
      <nav style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}
            style={{
              padding: "10px 14px", borderRadius: 8, textDecoration: "none",
              color: pathname === item.href ? "#fff" : "#CBD5E1",
              background: pathname === item.href ? "#2563EB" : "transparent",
              fontWeight: pathname === item.href ? 600 : 400,
            }}>
            {item.label}
          </Link>
        ))}
      </nav>
      <div style={{ borderTop: "1px solid #334E68", paddingTop: 16 }}>
        {user && (
          <div style={{ fontSize: 12, color: "#CBD5E1", marginBottom: 8 }}>
            {user.fullName || user.login}
          </div>
        )}
        <button onClick={handleLogout} style={{
          width: "100%", padding: "8px 12px", borderRadius: 8,
          background: "#7F1D1D", color: "#fff", border: "none",
          cursor: "pointer", fontSize: 13,
        }}>
          Выйти
        </button>
      </div>
    </aside>
  );
}