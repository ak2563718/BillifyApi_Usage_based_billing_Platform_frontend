// components/Layout.jsx
import { useState } from "react";

export default function TestLayout({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0f172a" }}>
      
      {/* Sidebar */}
      <div style={{
        width: open ? 220 : 70,
        background: "#020617",
        color: "white",
        transition: "0.3s",
        padding: 10
      }}>
        <button onClick={() => setOpen(!open)} style={{ marginBottom: 20 }}>
          ☰
        </button>

        <div>🏠 {open && "Dashboard"}</div>
        <div>💳 {open && "Billing"}</div>
        <div>📊 {open && "Usage"}</div>
        <div>⚙️ {open && "Settings"}</div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: 20 }}>
        
        {/* Topbar */}
        <div style={{
          background: "#020617",
          padding: 15,
          borderRadius: 10,
          marginBottom: 20,
          color: "white"
        }}>
          User Dashboard
        </div>

        {children}
      </div>
    </div>
  );
}