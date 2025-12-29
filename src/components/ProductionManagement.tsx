import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ProductionSidebar } from './production/ProductionSidebar';
import { ProductionTopBar } from './production/ProductionTopBar';
import { ProductionOverview } from './screens/production/ProductionOverview';
import { RawMaterials } from './screens/production/RawMaterials';
import { ProductionPlanning } from './screens/production/ProductionPlanning';
import { WorkOrders } from './screens/production/WorkOrders';
import { ProductionQC } from './screens/production/ProductionQC';
import { MaintenanceAssets } from './screens/production/Maintenance';
import { ProductionStaff } from './screens/production/ProductionWorkforce';
import { ProductionAlerts } from './screens/production/ProductionAlerts';
import { ProductionReports } from './screens/production/ProductionReports';
import { ProductionUtilities } from './screens/production/ProductionUtilities';
import { useAuth } from '../contexts/AuthContext';

export function ProductionManagement() {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#212121] font-sans">
      <ProductionSidebar onLogout={logout} />
      
      <div className="pl-[220px]">
        <ProductionTopBar />
        
        <main className="pt-[88px] px-8 pb-12 min-h-screen max-w-[1920px] mx-auto">
          <Routes>
            <Route path="overview" element={<ProductionOverview />} />
            <Route path="raw-materials" element={<RawMaterials />} />
            <Route path="planning" element={<ProductionPlanning />} />
            <Route path="work-orders" element={<WorkOrders />} />
            <Route path="qc" element={<ProductionQC />} />
            <Route path="maintenance" element={<MaintenanceAssets />} />
            <Route path="workforce" element={<ProductionStaff />} />
            <Route path="alerts" element={<ProductionAlerts />} />
            <Route path="reports" element={<ProductionReports />} />
            <Route path="utilities" element={<ProductionUtilities />} />
            <Route index element={<Navigate to="overview" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
