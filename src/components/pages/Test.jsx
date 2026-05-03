import { useEffect, useState } from "react";
import TestLayout from "./TestLayout";
import { TestCard } from "./TestCard";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const dummy = {
      user: { name: "Akash", plan: "Pro" },
      usage: { total: 5400, today: 320, limit: 10000 },
      billing: {
        currentBill: 499,
        nextBillingDate: "2026-05-10",
        status: "Active"
      },
      payments: [
        { amount: 499, date: "2026-04-10", status: "Paid" },
        { amount: 499, date: "2026-03-10", status: "Paid" }
      ]
    };

    setTimeout(() => setData(dummy), 500);
  }, []);

  if (!data) return <div style={{ color: "white" }}>Loading...</div>;

  return (
    <TestLayout>
      <h1 style={{ color: "white" }}>Welcome, {data.user.name}</h1>

      {/* TestCards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: 20,
        marginTop: 20
      }}>
        <TestCard title="Total Usage" value={data.usage.total} />
        <TestCard title="Today Usage" value={data.usage.today} />
        <TestCard title="Current Bill" value={`₹${data.billing.currentBill}`} />
        <TestCard title="Plan" value={data.user.plan} />
      </div>

      {/* Usage */}
      <div style={box}>
        <h3>Usage</h3>
        <p>{data.usage.total} / {data.usage.limit}</p>

        <div style={progressBg}>
          <div style={{
            ...progressFill,
            width: `${(data.usage.total / data.usage.limit) * 100}%`
          }} />
        </div>
      </div>

      {/* Billing */}
      <div style={box}>
        <h3>Billing</h3>
        <p>Status: {data.billing.status}</p>
        <p>Next Billing: {data.billing.nextBillingDate}</p>
      </div>

      {/* Payments */}
      <div style={box}>
        <h3>Payment History</h3>
        {data.payments.map((p, i) => (
          <div key={i}>
            ₹{p.amount} — {p.date} — {p.status}
          </div>
        ))}
      </div>
    </TestLayout>
  );
}

const box = {
  marginTop: 30,
  background: "#1e293b",
  padding: 20,
  borderRadius: 12,
  color: "white"
};

const progressBg = {
  height: 10,
  background: "#334155",
  borderRadius: 10
};

const progressFill = {
  height: "100%",
  background: "#38bdf8",
  borderRadius: 10
};