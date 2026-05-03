import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const ApiOwner = () => {
  // 📊 Dummy Data (replace with API data later)
  const revenueData = [
    { month: "Jan", revenue: 400 },
    { month: "Feb", revenue: 800 },
    { month: "Mar", revenue: 1200 },
    { month: "Apr", revenue: 900 },
    { month: "May", revenue: 1500 },
  ];

  const usageData = [
    { name: "API-1", requests: 2400 },
    { name: "API-2", requests: 1398 },
    { name: "API-3", requests: 9800 },
    { name: "API-4", requests: 3908 },
  ];

  const pieData = [
    { name: "Free Plan", value: 400 },
    { name: "Pro Plan", value: 300 },
    { name: "Enterprise", value: 300 },
  ];

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

  return (
    <div style={{ padding: "20px", background: "#0f172a", color: "#fff" }}>
      <h2 style={{ marginBottom: "20px" }}>API Owner Dashboard</h2>

      {/* 🔢 Stats Cards */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
        <div className="card">💰 Revenue: ₹12,000</div>
        <div className="card">📊 Requests: 45,000</div>
        <div className="card">👥 Users: 1,200</div>
        <div className="card">🚀 APIs: 8</div>
      </div>

      {/* 📈 Revenue Line Chart */}
      <div style={{ marginBottom: "40px" }}>
        <h3>Monthly Revenue</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
            <Line type="monotone" dataKey="revenue" stroke="#4ade80" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 📊 API Usage Bar Chart */}
      <div style={{ marginBottom: "40px" }}>
        <h3>API Usage</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={usageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
            <Bar dataKey="requests" fill="#60a5fa" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 🥧 Subscription Distribution */}
      <div>
        <h3>Subscription Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              outerRadius={100}
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* 💅 Simple CSS */}
      <style>
        {`
          .card {
            flex: 1;
            background: #1e293b;
            padding: 20px;
            border-radius: 10px;
            text-align: center;
            font-weight: bold;
            box-shadow: 0 0 10px rgba(0,0,0,0.3);
          }
        `}
      </style>
    </div>
  );
};

export default ApiOwner;