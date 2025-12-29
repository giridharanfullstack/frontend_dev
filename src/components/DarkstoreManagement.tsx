import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { DashboardHome } from './screens/DashboardHome';
import { LiveOrders } from './screens/LiveOrders';
import { PickTasks } from './screens/PickTasks';
import { PackStation } from './screens/PackStation';
import { InventoryOps } from './screens/InventoryOps';
import { StaffShifts } from './screens/StaffShifts';
import { HSDManagement } from './screens/HSDManagement';
import { QualityControl } from './screens/QualityControl';
import { StoreHealth } from './screens/StoreHealth';
import { AlertsDashboard } from './screens/AlertsDashboard';
import { ReportsDashboard } from './screens/ReportsDashboard';
import { Utilities } from './screens/Utilities';
import { InboundOps } from './screens/InboundOps';
import { OutboundOps } from './screens/OutboundOps';
import { useAuth } from '../contexts/AuthContext';

export function DarkstoreManagement() {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#212121] font-sans">
      <Sidebar onLogout={logout} />
      
      <div className="pl-[220px]">
        <TopBar />
        
        <main className="pt-[88px] px-8 pb-12 min-h-screen max-w-[1920px] mx-auto">
          <Routes>
            <Route path="overview" element={<DashboardHome />} />
            <Route path="liveorders" element={<LiveOrders />} />
            <Route path="pickpack" element={
              <div className="space-y-12">
                <PickTasks />
                <div className="border-t border-[#E0E0E0] pt-12">
                  <PackStation />
                </div>
              </div>
            } />
            <Route path="inventory" element={<InventoryOps />} />
            <Route path="staff" element={<StaffShifts />} />
            <Route path="health" element={<StoreHealth />} />
            <Route path="alerts" element={<AlertsDashboard />} />
            <Route path="reports" element={<ReportsDashboard />} />
            <Route path="hsd" element={<HSDManagement />} />
            <Route path="qc" element={<QualityControl />} />
            <Route path="inbound" element={<InboundOps />} />
            <Route path="outbound" element={<OutboundOps />} />
            <Route path="utilities" element={<Utilities />} />
            <Route index element={<Navigate to="overview" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
