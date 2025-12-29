import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { RiderSidebar } from './rider/RiderSidebar';
import { RiderTopBar } from './rider/RiderTopBar';
import { RiderOverview } from './screens/rider/RiderOverview';
import { RiderHR } from './screens/rider/RiderHR';
import { DispatchOps } from './screens/rider/DispatchOps';
import { FleetManagement } from './screens/fleet/FleetManagement';
import { AlertsDashboard as RiderAlerts } from './screens/AlertsDashboard';
import { RiderAnalytics } from './screens/rider/RiderAnalytics';
import { StaffShifts } from './screens/rider/StaffShifts';
import { CommunicationHub } from './screens/rider/CommunicationHub';
import { SystemHealth } from './screens/rider/SystemHealth';
import { TaskApprovals } from './screens/rider/TaskApprovals';
import { useAuth } from '../contexts/AuthContext';

export function RiderManagement() {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#212121] font-sans">
      <RiderSidebar onLogout={logout} />
      
      <div className="pl-[220px]">
        <RiderTopBar />
        
        <main className="pt-[88px] px-8 pb-12 min-h-screen max-w-[1920px] mx-auto">
          <Routes>
            <Route path="overview" element={<RiderOverview />} />
            <Route path="hr" element={<RiderHR />} />
            <Route path="dispatch" element={<DispatchOps />} />
            <Route path="fleet" element={<FleetManagement />} />
            <Route path="alerts" element={<RiderAlerts />} />
            <Route path="analytics" element={<RiderAnalytics />} />
            <Route path="shifts" element={<StaffShifts />} />
            <Route path="communication" element={<CommunicationHub />} />
            <Route path="health" element={<SystemHealth />} />
            <Route path="approvals" element={<TaskApprovals />} />
            <Route index element={<Navigate to="overview" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
