import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "СКИД — Система контроля исполнения договоров",
  description: "Рабочее место руководителя",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body style={{ margin: 0, fontFamily: "system-ui, -apple-system, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}