export default function Divider({ label = "Atau" }: { label?: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        margin: "14px 0",
      }}
    >
      <div style={{ flex: 1, height: "1px", backgroundColor: "#e5e7eb" }} />
      <span
        style={{
          fontSize: "12px",
          color: "#9ca3af",
          fontWeight: 400,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
      <div style={{ flex: 1, height: "1px", backgroundColor: "#e5e7eb" }} />
    </div>
  );
}