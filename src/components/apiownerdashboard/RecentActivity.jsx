import { useEffect, useState } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { useSelector } from "react-redux";

export default function RecentActivity() {
  const {ownerdata} = useSelector((state)=>state.dashboard)
  const recentActivity = ownerdata.recentActivity;
  console.log('recent activity',recentActivity)

  // 🟢 Status Badge
  const getStatusBadge = (status) => {
    if (status >= 200 && status < 300) {
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{status}</Badge>;
    } else if (status >= 400 && status < 500) {
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">{status}</Badge>;
    } else if (status >= 500) {
      return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">{status}</Badge>;
    }
    return <Badge>{status}</Badge>;
  };

  // 🔵 Method Badge
  const getMethodBadge = (method) => {
    const colors = {
      GET: "bg-blue-100 text-blue-800",
      POST: "bg-green-100 text-green-800",
      PUT: "bg-orange-100 text-orange-800",
      DELETE: "bg-red-100 text-red-800",
    };

    return (
      <Badge className={`${colors[method]} hover:${colors[method]}`}>
        {method}
      </Badge>
    );
  };

  // ⏱ time formatter
  const formatTime = (date) => {
    const diff = Math.floor((new Date() - new Date(date)) / 1000);

    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hr ago`;

    return `${Math.floor(diff / 86400)} days ago`;
  };

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Recent API Activity</CardTitle>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Endpoint</TableHead>
              <TableHead>Method</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Cost</TableHead>
              <TableHead>Time</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {Array.isArray(recentActivity) && recentActivity.map((activity) => (
              <TableRow key={activity.id}>
                <TableCell className="font-medium">
                  {activity.user}
                </TableCell>

                <TableCell className="font-mono text-sm">
                  {activity.endpoint}
                </TableCell>

                <TableCell>
                  {getMethodBadge(activity.method)}
                </TableCell>

                <TableCell>
                  {getStatusBadge(activity.status)}
                </TableCell>

                <TableCell className="font-medium">
                  ₹{activity.cost} {/* 👈 backend gives number */}
                </TableCell>

                <TableCell className="text-slate-500">
                  {formatTime(activity.createdAt)} {/* 👈 FIX */}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}