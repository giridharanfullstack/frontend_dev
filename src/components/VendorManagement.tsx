import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { VendorSidebar } from './vendor/VendorSidebar';
import { VendorTopBar } from './vendor/VendorTopBar';
import { VendorOverview } from './screens/vendor/VendorOverview';
import { VendorList } from './screens/vendor/VendorListComplete';
import { VendorOnboarding } from './screens/vendor/VendorOnboarding';
import { PurchaseOrders } from './screens/vendor/PurchaseOrders';
import { InboundOperations } from './screens/vendor/InboundOperations';
import { InventoryCoordination } from './screens/vendor/InventoryCoordination';
import { QCCompliance } from './screens/vendor/QCCompliance';
import { VendorTaskApprovals } from './screens/vendor/VendorTaskApprovals';
import { VendorAlerts } from './screens/vendor/VendorAlerts';
import { VendorCommunication } from './screens/vendor/VendorCommunication';
import { ReportsAnalytics } from './screens/vendor/ReportsAnalytics';
import { VendorSystemHealth } from './screens/vendor/VendorSystemHealth';
import { VendorFinance } from './screens/vendor/VendorFinance';
import { VendorUtilities } from './screens/vendor/VendorUtilities';
import { useAuth } from '../contexts/AuthContext';

export function VendorManagement() {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#212121] font-sans">
      <VendorSidebar onLogout={logout} />
      
      <div className="pl-[240px]">
        <VendorTopBar />
        
        <main className="pt-[88px] px-8 pb-12 min-h-screen max-w-[1920px] mx-auto">
          <Routes>
            <Route path="overview" element={<VendorOverview />} />
            <Route path="vendor-list" element={<VendorList />} />
            <Route path="onboarding" element={<VendorOnboarding />} />
            <Route path="po" element={<PurchaseOrders />} />
            <Route path="inbound" element={<InboundOperations />} />
            <Route path="inventory" element={<InventoryCoordination />} />
            <Route path="qc" element={<QCCompliance />} />
            <Route path="approvals" element={<VendorTaskApprovals />} />
            <Route path="alerts" element={<VendorAlerts />} />
            <Route path="communication" element={<VendorCommunication />} />
            <Route path="analytics" element={<ReportsAnalytics />} />
            <Route path="system" element={<VendorSystemHealth />} />
            <Route path="finance" element={<VendorFinance />} />
            <Route path="utilities" element={<VendorUtilities />} />
            <Route index element={<Navigate to="overview" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}