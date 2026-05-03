import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import { useSelector } from "react-redux";
import { useMemo, memo } from "react";

export function UsageCharts() {
  const { admindata } = useSelector((state) => state.dashboard);

  // ✅ 1. Usage Data (lightweight)
  const usageData = useMemo(() => {
    if (!Array.isArray(admindata?.graphs?.usage)) return [];

    return admindata.graphs.usage.map((item) => ({
      date: item.date,
      calls: item.total,
    }));
  }, [admindata?.graphs?.usage]);

  // ✅ 2. Top APIs (limit already backend, but safe here)
  const endpointData = useMemo(() => {
    if (!Array.isArray(admindata?.topApis)) return [];

    return admindata.topApis.slice(0, 5).map((api) => ({
      endpoint: api.apiName || api._id,
      calls: api.totalCalls,
    }));
  }, [admindata?.topApis]);

  // ✅ 3. Pie Data (🔥 CRITICAL OPTIMIZATION)
  const pieData = useMemo(() => {
    if (!Array.isArray(admindata?.distributions?.apis)) return [];

    return admindata.distributions.apis.slice(0, 5); // 🔥 limit
  }, [admindata?.distributions?.apis]);

  const COLORS = ["#3b82f6", "#8b5cf6", "#10b981", "#f59e0b"];

  return (
    <div className="p-6">

      {/* ✅ LINE CHART (fast like owner) */}
      <div className="bg-white rounded-lg border p-6 mb-6">
        <h3 className="font-semibold mb-4">API Calls Trend</h3>

        {usageData.length > 0 && (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={usageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="calls"
                stroke="#3b82f6"
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* ✅ BAR CHART */}
      <div className="bg-white rounded-lg border p-6 mb-6">
        <h3 className="font-semibold mb-4">Top APIs</h3>

        {endpointData.length > 0 && (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={endpointData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="endpoint" hide />
              <YAxis />
              <Tooltip />
              <Bar dataKey="calls" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* ✅ PIE CHART (optimized heavily) */}
      <div className="bg-white rounded-lg border p-6">
        <h3 className="font-semibold mb-4">API Distribution</h3>

        {pieData.length > 0 && (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}

                // 🔥 PERFORMANCE FIXES
                isAnimationActive={false}
                label={false}
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

// 🔥 prevent unnecessary re-renders
export default memo(UsageCharts);