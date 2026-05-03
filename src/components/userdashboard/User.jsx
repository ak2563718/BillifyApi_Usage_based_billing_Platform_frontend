import { useEffect, useState } from 'react';
import { Home, Key, CreditCard, BarChart3, Settings } from 'lucide-react';
import Overview from './Overview';
import ApiKey from './ApiKey';
import Billing from './Billing';
import Usage from './Usage';
import SettingsPage from './SettingsPage';
import { useDispatch, useSelector } from 'react-redux';
import { userdashboard } from '@/redux/Action/dashboardAction';
import { useNavigate } from 'react-router-dom';

export default function User() {
  const [activeTab, setActiveTab] = useState('overview');
  const { userdata } = useSelector((state)=>state.dashboard)
  const { logout,user } = useSelector((state)=>state.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(()=>{
    dispatch(userdashboard())
  },[])

  console.log('userdata from user dashboard', userdata)
  
  const navigation = [
    { id: 'overview', name: 'Overview', icon: Home },
    { id: 'apikey', name: 'API Key', icon: Key },
    { id: 'billing', name: 'Billing', icon: CreditCard },
    { id: 'usage', name: 'Usage', icon: BarChart3 },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview />;
      case 'apikey':
        return <ApiKey />;
      case 'billing':
        return <Billing />;
      case 'usage':
        return <Usage />;
      default:
        return <Overview />;
    }
  };

  if(logout) return navigate('/')
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="font-semibold text-xl text-gray-900">User Dashboard</h1>
          <p className="text-lg text-gray-500 mt-1">{user?.name}</p>
          <p className="text-xs text-gray-600 ml-1">{user?.email}</p>
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === item.id
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {renderContent()}
      </div>
    </div>
  );
}