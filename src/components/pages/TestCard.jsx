// components/ui/Card.jsx
export function TestCard({ title, value }) {
  return (
    <div style={{
      flex: 1,
      background: "#1e293b",
      padding: 20,
      borderRadius: 12,
      color: "white"
    }}>
      <p style={{ opacity: 0.7 }}>{title}</p>
      <h2>{value}</h2>
    </div>
  );
}