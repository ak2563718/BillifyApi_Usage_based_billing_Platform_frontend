import { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import DashboardStats from './DashboardStats';
import UsageChart from './UsageChart';
import EndpointBreakdown from './EndpointBreakdown';
import RecentActivity from './RecentActivity';
import BillingOverview from './BillingOverview';
import EndpointManagement from './EndpointManagement';
import { useDispatch, useSelector } from 'react-redux';
import { apiownderDashboard } from '@/redux/Action/dashboardAction';
import UserInfo from './UserInfo';
import BillingDetails from './BillingDetails';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('dashboard');
  const dispatch = useDispatch()
  const {ownerdata } = useSelector((state)=>state.dashboard)
  const { logout } = useSelector((state)=>state.user)

  useEffect(()=>{
    dispatch(apiownderDashboard())
  },[])
  
  if(logout){
    return navigate('/')
  }
  
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <>
            <div className="mb-8">
              <h2 className="text-3xl font-semibold text-slate-900">Dashboard Overview</h2>
              <p className="text-slate-600 mt-2">Monitor your API usage, billing, and performance metrics</p>
            </div>

            <DashboardStats />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <UsageChart />
              <BillingOverview />
            </div>

            

            <div className="grid grid-cols-1 gap-6">
              <RecentActivity />
            </div>
          </>
        );

      case 'analytics':
        return (
          <>
            <div className="mb-8">
              <h2 className="text-3xl font-semibold text-slate-900">Analytics</h2>
              <p className="text-slate-600 mt-2">Detailed API usage analytics and insights</p>
            </div>
            <DashboardStats />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <UsageChart />
              <BillingOverview />
            </div>
          </>
        );

      case 'keys':
        return <EndpointManagement />;

      case 'users':
        return <UserInfo />;

      case "billing":
        return <BillingDetails/>;

      default:
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-slate-900">{activeTab}</h2>
            <p className="text-slate-600 mt-2">This section is under construction</p>
          </div>
        );
    }
  };



  return (
    <div className="size-full flex bg-slate-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}