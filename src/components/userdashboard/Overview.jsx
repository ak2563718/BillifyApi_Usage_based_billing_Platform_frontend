import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, DollarSign, Layers, IndianRupee } from "lucide-react";
import { useSelector } from "react-redux";

export default function Overview() {
  const { userdata } = useSelector((state) => state.dashboard);

  // ✅ stats from backend
  const stats = [
    {
      title: "Total Requests",
      value: userdata?.stats?.totalCalls || 0,
      icon: TrendingUp,
      color: "blue",
    },
    {
      title: "Total Bill",
      value: `₹${userdata?.billing?.current?.amount || 0}`,
      icon: IndianRupee,
      color: "green",
    },
    {
      title: "Total Requests",
      value: userdata?.topApis?.[0]?.totalCalls || 0,
      icon: Layers,
      color: "purple",
    },
  ];

  // ✅ graph data from backend
  const chartData =
    userdata?.graphs?.usage?.map((item) => ({
      date: item.date,
      requests: item.total,
    })) || [];

  const colorClasses = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Overview</h2>
        <p className="text-gray-500 mt-2">
          Monitor your API usage and performance
        </p>
      </div>

      {/* ✅ Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>

                <div
                  className={`p-3 rounded-lg ${
                    colorClasses[stat.color]
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ✅ Chart */}
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">
          API Requests
        </h3>

        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

            <XAxis
              dataKey="date"
              stroke="#6b7280"
              style={{ fontSize: "12px" }}
            />

            <YAxis
              stroke="#6b7280"
              style={{ fontSize: "12px" }}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
            />

            <Line
              type="monotone"
              dataKey="requests"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: "#3b82f6", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}