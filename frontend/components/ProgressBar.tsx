export default function ProgressBar({ value }: { value: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{
        width: 80, height: 6, background: "#E2E8F0", borderRadius: 3, overflow: "hidden",
      }}>
        <div style={{
          width: `${Math.min(value, 100)}%`, height: "100%",
          background: value >= 80 ? "#22C55E" : value >= 40 ? "#F59E0B" : "#EF4444",
          borderRadius: 3,
        }} />
      </div>
      <span style={{ fontSize: 12, color: "#64748B" }}>{value}%</span>
    </div>
  );
}
