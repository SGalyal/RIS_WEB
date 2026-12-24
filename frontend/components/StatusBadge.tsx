import { STATUS_LABELS, STATUS_COLORS } from "@/lib/api";

export default function StatusBadge({ status }: { status: number }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500,
      background: `${STATUS_COLORS[status]}18`,
      color: STATUS_COLORS[status],
    }}>
      <span style={{
        width: 6, height: 6, borderRadius: "50%",
        background: STATUS_COLORS[status],
      }} />
      {STATUS_LABELS[status]}
    </span>
  );
}