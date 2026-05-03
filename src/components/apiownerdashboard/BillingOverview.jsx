import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useSelector } from "react-redux";

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#64748b'];

export default function BillingOverview() {
  const { ownerdata } = useSelector((state) => state.dashboard);

  // 🔥 Convert backend → chart data
  const data = ownerdata?.graphs?.revenue?.map((item, index) => ({
    name: item.date,              // label (date)
    value: item.total,            // revenue
    color: COLORS[index % COLORS.length]
  })) || [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenue by Customer</CardTitle>
      </CardHeader>

      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) =>
                `${name}: ${(percent * 100).toFixed(0)}%`
              }
              outerRadius={100}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>

            <Tooltip formatter={(value) => `₹${value}`} />
          </PieChart>
        </ResponsiveContainer>

        <div className="mt-6 space-y-3">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm">{item.name}</span>
              </div>

              <span className="font-medium">₹{item.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}