import React, { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { MerchSidebar } from './merch/MerchSidebar';
import { MerchTopBar } from './merch/MerchTopBar';
import { MerchOverview } from './screens/merch/MerchOverview';
import { CatalogMerch } from './screens/merch/CatalogMerch';
import { PricingEngine } from './screens/merch/PricingEngine';
import { PromoCampaigns } from './screens/merch/PromoCampaigns';
import { AllocationStock } from './screens/merch/AllocationStock';
import { GeofenceTargeting } from './screens/merch/GeofenceTargeting';
import { MerchAnalytics } from './screens/merch/MerchAnalytics';
import { MerchAlerts } from './screens/merch/MerchAlerts';
import { ComplianceApprovals } from './screens/merch/ComplianceApprovals';
import { useAuth } from '../contexts/AuthContext';

export function MerchManagement() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [region, setRegion] = useState('North America');
  const [scope, setScope] = useState<'Global' | 'Local'>('Global');

  const handleNavigate = (path: string) => {
    navigate(`/merch/${path}`);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#212121] font-sans">
      <MerchSidebar onLogout={logout} />
      
      <div className="pl-[220px]">
        <MerchTopBar 
            onSearch={setSearchQuery} 
            onRegionChange={setRegion}
            onScopeChange={setScope}
            currentRegion={region}
            currentScope={scope}
        />
        
        <main className="pt-[88px] px-8 pb-12 min-h-screen max-w-[1920px] mx-auto">
          <Routes>
            <Route path="overview" element={<MerchOverview onNavigate={handleNavigate} />} />
            <Route path="catalog" element={<CatalogMerch />} />
            <Route path="pricing" element={<PricingEngine />} />
            <Route path="promotions" element={<PromoCampaigns searchQuery={searchQuery} region={region} scope={scope} onNavigate={handleNavigate} />} />
            <Route path="allocation" element={<AllocationStock />} />
            <Route path="geofence" element={<GeofenceTargeting />} />
            <Route path="analytics" element={<MerchAnalytics />} />
            <Route path="alerts" element={<MerchAlerts />} />
            <Route path="compliance" element={<ComplianceApprovals />} />
            <Route index element={<Navigate to="overview" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
