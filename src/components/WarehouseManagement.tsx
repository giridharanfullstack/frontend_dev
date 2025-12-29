import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { WarehouseSidebar } from './warehouse/WarehouseSidebar';
import { WarehouseTopBar } from './warehouse/WarehouseTopBar';
import { WarehouseOverview } from './screens/warehouse/WarehouseOverview';
import { InboundOps } from './screens/warehouse/InboundOps';
import { InventoryStorage } from './screens/warehouse/InventoryStorage';
import { OutboundOps } from './screens/warehouse/OutboundOps';
import { Transfers } from './screens/warehouse/Transfers';
import { QCCompliance } from './screens/warehouse/QCCompliance';
import { WorkforceShifts } from './screens/warehouse/WorkforceShifts';
import { EquipmentAssets } from './screens/warehouse/EquipmentAssets';
import { Exceptions } from './screens/warehouse/Exceptions';
import { ReportsAnalytics } from './screens/warehouse/ReportsAnalytics';
import { WarehouseUtilities } from './screens/warehouse/WarehouseUtilities';
import { useAuth } from '../contexts/AuthContext';

export function WarehouseManagement() {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B] font-sans">
      <WarehouseSidebar onLogout={logout} />
      
      <div className="pl-[240px]">
        <WarehouseTopBar />
        
        <main className="pt-[88px] px-8 pb-12 min-h-screen max-w-[1920px] mx-auto">
          <Routes>
            <Route path="overview" element={<WarehouseOverview />} />
            <Route path="inbound" element={<InboundOps />} />
            <Route path="inventory" element={<InventoryStorage />} />
            <Route path="outbound" element={<OutboundOps />} />
            <Route path="transfers" element={<Transfers />} />
            <Route path="qc" element={<QCCompliance />} />
            <Route path="workforce" element={<WorkforceShifts />} />
            <Route path="equipment" element={<EquipmentAssets />} />
            <Route path="exceptions" element={<Exceptions />} />
            <Route path="analytics" element={<ReportsAnalytics />} />
            <Route path="utilities" element={<WarehouseUtilities />} />
            <Route index element={<Navigate to="overview" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
