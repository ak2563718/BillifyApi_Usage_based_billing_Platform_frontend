import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Activity } from "lucide-react";
import { useSelector } from "react-redux";

export default function Usage() {
  const { userdata } = useSelector((state) => state.dashboard);

  // ✅ Daily usage from backend
  const dailyUsage =
    userdata?.graphs?.usage?.map((item) => ({
      day: item.date, // you can format if needed
      requests: item.total,
    })) || [];

  // ✅ Endpoint breakdown
  const totalCalls = userdata?.stats?.totalCalls || 0;

  const endpointData =
    userdata?.topApis?.map((api) => {
      const percentage =
        totalCalls > 0
          ? ((api.totalCalls / totalCalls) * 100).toFixed(1)
          : 0;

      return {
        endpoint: api.apiName || api.endpoint || "Unknown",
        requests: api.totalCalls,
        percentage,
      };
    }) || [];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">
          Usage Analytics
        </h2>
        <p className="text-gray-500 mt-2">
          Detailed breakdown of your API consumption
        </p>
      </div>

      {/* ✅ Daily Usage Chart */}
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">
          Daily Requests
        </h3>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={dailyUsage}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

            <XAxis
              dataKey="day"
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

            <Bar
              dataKey="requests"
              fill="#3b82f6"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ✅ Endpoint Breakdown */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900">
            Usage by Endpoint
          </h3>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            {endpointData.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-gray-400" />
                    <code className="text-sm font-mono text-gray-900">
                      {item.endpoint}
                    </code>
                  </div>

                  <div className="text-right">
                    <span className="text-sm font-semibold text-gray-900">
                      {item.requests.toLocaleString()}
                    </span>
                    <span className="text-sm text-gray-500 ml-2">
                      ({item.percentage}%)
                    </span>
                  </div>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}