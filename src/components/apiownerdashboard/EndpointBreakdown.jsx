import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function EndpointBreakdown() {
  const data = [
    { endpoint: '/api/users', requests: 45000, errors: 120 },
    { endpoint: '/api/products', requests: 38000, errors: 85 },
    { endpoint: '/api/orders', requests: 32000, errors: 95 },
    { endpoint: '/api/analytics', requests: 28000, errors: 45 },
    { endpoint: '/api/search', requests: 25000, errors: 150 },
    { endpoint: '/api/payments', requests: 18000, errors: 30 },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Endpoints by Usage</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="endpoint" stroke="#64748b" angle={-15} textAnchor="end" height={80} />
            <YAxis stroke="#64748b" />
            <Tooltip />
            <Legend />
            <Bar key="bar-requests" dataKey="requests" fill="#3b82f6" name="Requests" radius={[8, 8, 0, 0]} />
            <Bar key="bar-errors" dataKey="errors" fill="#ef4444" name="Errors" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
