import { useSelector } from "react-redux";

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";

export default function BillingDetails() {
  const { ownerdata } = useSelector((state) => state.dashboard);

  const data = ownerdata?.billingDetails || [];

  const getStatusBadge = (status) => {
    if (status === "success") {
      return <Badge className="bg-green-100 text-green-800">Paid</Badge>;
    }
    if (status === "pending") {
      return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
    }
    return <Badge>{status}</Badge>;
  };

  const formatTime = (date) => {
    const d = new Date(date);
    return d.toLocaleDateString() + " " + d.toLocaleTimeString();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Billing Details</CardTitle>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {data.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">
                  {item.user}
                </TableCell>

                <TableCell>
                  {item.email}
                </TableCell>

                <TableCell className="font-medium">
                  ₹{item.amount}
                </TableCell>

                <TableCell>
                  {getStatusBadge(item.status)}
                </TableCell>

                <TableCell className="text-slate-500">
                  {formatTime(item.createdAt)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}