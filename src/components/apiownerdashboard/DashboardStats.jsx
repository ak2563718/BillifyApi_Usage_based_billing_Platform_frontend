import {
  TrendingUp,
  TrendingDown,
  IndianRupee,
  Activity,
  Users,
  Zap
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useSelector } from "react-redux";

export default function DashboardStats() {
  const { ownerdata } = useSelector((state) => state.dashboard);

  const stats = [
    {
      title: "Total Revenue",
      value: ownerdata?.stats?.revenue || 0,
      change: "+0%", // you can calculate later
      trend: "up",
      icon: IndianRupee, // ✅ rupee icon
      color: "text-green-600",
      bgColor: "bg-green-100",
      isCurrency: true,
    },
    {
      title: "API Requests",
      value: ownerdata?.stats?.totalCalls || 0,
      change: "+0%",
      trend: "up",
      icon: Activity,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Active Users",
      value: ownerdata?.stats?.users || 0,
      change: "+0%",
      trend: "up",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Avg Response Time",
      value: ownerdata?.stats?.avgresponse || 0,
      suffix: "ms",
      change: "+0%",
      trend: "up",
      icon: Zap,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const TrendIcon =
          stat.trend === "up" ? TrendingUp : TrendingDown;

        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </CardHeader>

            <CardContent>
              <div className="text-2xl font-semibold">
                {/* ✅ Currency handling */}
                {stat.isCurrency ? (
                  <>
                    <IndianRupee className="inline w-5 h-5 mr-1" />
                    {stat.value}
                  </>
                ) : (
                  <>
                    {stat.value}
                    {stat.suffix || ""}
                  </>
                )}
              </div>

              <div className="flex items-center gap-1 mt-2">
                <TrendIcon className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600">
                  {stat.change}
                </span>
                <span className="text-sm text-slate-500">
                  vs last month
                </span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}