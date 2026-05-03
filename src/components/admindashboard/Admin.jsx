import { useEffect, useState } from 'react';
import { LayoutDashboard, Activity, CreditCard, Users, Key, Settings } from 'lucide-react';
import { UsageOverview } from './UsageOverview';
import { UsageCharts } from './UsageCharts';
import { BillingInvoices } from './BillingInvoices';
import { UserManagement } from './UserManagement';
import { useDispatch, useSelector } from 'react-redux';
import { admindashboard } from '@/redux/Action/dashboardAction';
import { useNavigate } from 'react-router-dom';


export default function Admin() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview');
  const { loading, admindata } = useSelector((state)=>state.dashboard)
  const { logout, user } = useSelector((state)=>state.user)
  const dispatch = useDispatch()

  useEffect(()=>{
    dispatch(admindashboard())
  },[loading])

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'analytics', label: 'Analytics', icon: Activity },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'users', label: 'Users', icon: Users },
  ];

  const tabComponents = {
    overview: <UsageOverview />,
    analytics: <UsageCharts />,
    billing: <BillingInvoices />,
    users: <UserManagement />,
  };

  if(logout) return navigate('/')
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-lg text-gray-500 mt-1">{user?.name}</p>
          <p className="text-xs text-gray-500 ml-1">{user?.email}</p>
        </div>

        <nav className="flex-1 p-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
                  activeTab === item.id
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
            <Settings size={20} />
            <span className="font-medium">Settings</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8 max-w-7xl mx-auto">
          {tabComponents[activeTab]}
        </div>
      </div>
    </div>
  );
}