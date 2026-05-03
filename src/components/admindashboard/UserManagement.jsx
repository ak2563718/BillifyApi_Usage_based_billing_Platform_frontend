import { Search, UserPlus, MoreVertical, Crown, Award, Zap } from "lucide-react";
import { useState, useMemo } from "react";
import { useSelector } from "react-redux";

export function UserManagement() {
  const [searchQuery, setSearchQuery] = useState("");

  const { admindata } = useSelector((state) => state.dashboard);

  // ✅ 1. Backend Users Data
  const users = useMemo(() => {
    if (!Array.isArray(admindata?.users)) return [];

    return admindata.users.map((user, index) => ({
      id: index + 1,
      name: user.name,
      email: user.email,
      plan: user.plan || "Free",
      apiCalls: user.apiCalls || 0,
      cost: user.cost || 0,
      joined: user.joined
        ? new Date(user.joined).toDateString()
        : "N/A",
      status: user.status || "active",
    }));
  }, [admindata?.users]);

  // ✅ 2. Stats (dynamic)
  const stats = useMemo(() => {
    const totalUsers = users.length;
    const activeUsers = users.filter((u) => u.status === "active").length;

    return [
      { label: "Total Users", value: totalUsers, icon: UserPlus },
      { label: "Active Users", value: activeUsers, icon: Zap },
    ];
  }, [users]);

  // ✅ 3. Plan Badge Config
  const getPlanBadge = (plan) => {
    const configs = {
      Enterprise: { color: "bg-purple-100 text-purple-700", icon: Crown },
      Pro: { color: "bg-blue-100 text-blue-700", icon: Award },
      Starter: { color: "bg-green-100 text-green-700", icon: Zap },
      Free: { color: "bg-gray-100 text-gray-700", icon: null },
    };

    return configs[plan] || configs.Free;
  };

  // ✅ 4. Search Filter
  const filteredUsers = useMemo(() => {
    return users.filter(
      (user) =>
        user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [users, searchQuery]);

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">
          User Management
        </h2>
        <p className="text-gray-500 mt-1">
          Manage users and monitor their API usage
        </p>
      </div>

      {/* ✅ Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-lg border p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-500 mb-1">
                    {stat.label}
                  </div>
                  <div className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </div>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
                  <Icon size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ✅ Users Table */}
      <div className="bg-white rounded-lg border">
        {/* Search + Add */}
        <div className="px-6 py-4 border-b flex items-center justify-between gap-4">
          <div className="flex-1 relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2">
            <UserPlus size={20} />
            Add User
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
              <tr>
                <th className="px-6 py-3 text-left">User</th>
                <th className="px-6 py-3 text-left">Plan</th>
                <th className="px-6 py-3 text-left">API Calls</th>
                <th className="px-6 py-3 text-left">Cost</th>
                <th className="px-6 py-3 text-left">Joined</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => {
                  const planConfig = getPlanBadge(user.plan);
                  const PlanIcon = planConfig.icon;

                  return (
                    <tr key={user.id} className="border-t hover:bg-gray-50">
                      {/* User */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                            {user.name?.charAt(0)}
                          </div>
                          <div>
                            <div className="font-medium">
                              {user.name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {user.email}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Plan */}
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs ${planConfig.color}`}
                        >
                          {PlanIcon && <PlanIcon size={14} />}
                          {user.plan}
                        </span>
                      </td>

                      {/* Calls */}
                      <td className="px-6 py-4">
                        {user.apiCalls.toLocaleString()}
                      </td>

                      {/* Cost */}
                      <td className="px-6 py-4 font-semibold">
                        ₹{user.cost.toFixed(2)}
                      </td>

                      {/* Joined */}
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {user.joined}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-1 text-xs rounded ${
                            user.status === "active"
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">
                        <button className="text-gray-400 hover:text-gray-600">
                          <MoreVertical size={20} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-6 text-gray-500">
                    No users found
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