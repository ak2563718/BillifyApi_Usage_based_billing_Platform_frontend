import {
  LayoutDashboard,
  BarChart3,
  Users,
  CreditCard,
  Settings,
  Key,
  FileText,
  Activity,
} from "lucide-react";
import { useSelector } from "react-redux";

export default function Sidebar({ activeTab, setActiveTab }) {
  const { user } = useSelector((state)=>state.user)
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "users", label: "API Users", icon: Users },
    { id: "billing", label: "Billing", icon: CreditCard },
    { id: "keys", label: "Manage Endpoints", icon: Key },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white h-screen flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <h1 className="font-semibold text-xl">ApiOwner Dashboard</h1>
        <p className="text-slate-400 text-lg mt-1">{user?.name}</p>
        <p className="text-slate-400 text-xs ml-1">{user?.email}</p>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === item.id
                      ? "bg-blue-600 text-white"
                      : "text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-700">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
            <span>AO</span>
          </div>
          <div>
            <p className="font-medium">API Owner</p>
            <p className="text-sm text-slate-400">owner@company.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}