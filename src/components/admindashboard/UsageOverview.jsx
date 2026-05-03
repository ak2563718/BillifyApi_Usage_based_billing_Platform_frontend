import {
  TrendingUp,
  DollarSign,
  Users,
  Zap,
  IndianRupee,
} from "lucide-react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useSelector } from "react-redux";
import { useMemo, memo } from "react";

export function UsageOverview() {
  const { admindata } = useSelector((state) => state.dashboard);

  // ✅ 1. Metrics (memoized)
  const metrics = useMemo(() => [
    {
      label: "Total API Calls",
      value: admindata?.stats?.totalCalls || 0,
      icon: Zap,
      color: "blue",
    },
    {
      label: "Active Users",
      value: admindata?.stats?.users || 0,
      icon: Users,
      color: "green",
    },
    {
      label: "Total APIs",
      value: admindata?.stats?.apis || 0,
      icon: TrendingUp,
      color: "purple",
    },
    {
      label: "Revenue",
      value: `₹${admindata?.stats?.revenue || 0}`,
      icon: IndianRupee,
      color: "green",
    },
  ], [admindata?.stats]);

  // ✅ 2. Chart Data (lightweight like owner)
  const chartData = useMemo(() => {
    if (!Array.isArray(admindata?.graphs?.usage)) return [];

    return admindata.graphs.usage.map((item) => ({
      date: item.date, // 🔥 removed expensive formatting
      calls: item.total,
    }));
  }, [admindata?.graphs?.usage]);

  // ✅ 3. Recent Activity (memoized + limited)
  const recentActivity = useMemo(() => {
    if (!Array.isArray(admindata?.topUsers)) return [];

    return admindata.topUsers.slice(0, 5).map((user) => ({
      user: user.name,
      endpoint: "Multiple APIs",
      calls: user.totalCalls,
      cost: `₹${(user.totalCalls * 0.05).toFixed(2)}`,
      time: "Recently",
    }));
  }, [admindata?.topUsers]);

  // 🎨 Colors
  const getColorClasses = (color) => {
    const colors = {
      blue: "bg-blue-100 text-blue-600",
      green: "bg-green-100 text-green-600",
      purple: "bg-purple-100 text-purple-600",
    };
    return colors[color];
  };

  return (
    <div className="p-8">

      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">
          Dashboard Overview
        </h2>
        <p className="text-gray-500 mt-1">
          Monitor your API usage and performance
        </p>
      </div>

      {/* ✅ Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div key={metric.label} className="bg-white rounded-lg border p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${getColorClasses(metric.color)}`}>
                  <Icon size={24} />
                </div>
              </div>

              <div className="text-2xl font-bold text-gray-900 mb-1">
                {metric.value}
              </div>
              <div className="text-sm text-gray-500">
                {metric.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* ✅ Chart (only render if data exists) */}
      <div className="bg-white rounded-lg border p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4">
          API Usage Trend
        </h3>

        {chartData.length > 0 && (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="calls"
                stroke="#3b82f6"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* ✅ Activity Table */}
      <div className="bg-white rounded-lg border">
        <div className="px-6 py-4 border-b">
          <h3 className="font-semibold text-gray-900">
            Top Users Activity
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">
                  Endpoint
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">
                  Calls
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">
                  Cost
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">
                  Time
                </th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {recentActivity.length > 0 ? (
                recentActivity.map((activity, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm">{activity.user}</td>
                    <td className="px-6 py-4 text-sm">
                      <code className="bg-gray-100 px-2 py-1 rounded">
                        {activity.endpoint}
                      </code>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {activity.calls}
                    </td>
                    <td className="px-6 py-4 font-medium">
                      {activity.cost}
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      {activity.time}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-gray-500">
                    No activity found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// 🔥 prevent re-render
export default UsageOverview;