import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { useSelector } from 'react-redux';

export default function UsageChart() {
  const { ownerdata } = useSelector((state) => state.dashboard);

  const usage = ownerdata?.graphs?.usage || [];
  const revenue = ownerdata?.graphs?.revenue || [];

  // ✅ Merge usage + revenue by date
  const dataMap = new Map();

  usage.forEach((item) => {
    dataMap.set(item.date, {
      date: item.date,
      requests: item.total,
      revenue: 0
    });
  });

  revenue.forEach((item) => {
    if (dataMap.has(item.date)) {
      dataMap.get(item.date).revenue = item.total;
    } else {
      dataMap.set(item.date, {
        date: item.date,
        requests: 0,
        revenue: item.total
      });
    }
  });

  const data = Array.from(dataMap.values()).sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>API Usage & Revenue Trends</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="date" stroke="#64748b" />
            <YAxis yAxisId="left" stroke="#3b82f6" />
            <YAxis yAxisId="right" orientation="right" stroke="#10b981" />
            <Tooltip />
            <Legend />

            <Area
              yAxisId="left"
              type="monotone"
              dataKey="requests"
              stroke="#3b82f6"
              fillOpacity={1}
              fill="url(#colorRequests)"
              name="API Requests"
            />

            <Area
              yAxisId="right"
              type="monotone"
              dataKey="revenue"
              stroke="#10b981"
              fillOpacity={1}
              fill="url(#colorRevenue)"
              name="Revenue (₹)"  // ✅ only text changed
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}