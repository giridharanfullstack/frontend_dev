import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { FinanceSidebar } from './finance/FinanceSidebar';
import { FinanceTopBar } from './finance/FinanceTopBar';
import { FinanceOverview } from './screens/finance/FinanceOverview';
import { CustomerPayments } from './screens/finance/CustomerPayments';
import { VendorPayments } from './screens/finance/VendorPayments';
import { RefundsReturns } from './screens/finance/RefundsReturns';
import { ReconciliationAudits } from './screens/finance/ReconciliationAudits';
import { LedgerAccounting } from './screens/finance/LedgerAccounting';
import { BillingInvoicing } from './screens/finance/BillingInvoicing';
import { FinanceAlerts } from './screens/finance/FinanceAlerts';
import { FinanceAnalytics } from './screens/finance/FinanceAnalytics';
import { TaskApprovals } from './screens/finance/TaskApprovals';
import { SystemMonitoring } from './screens/finance/SystemMonitoring';
import { CommunicationHub } from './screens/finance/CommunicationHub';
import { UtilitiesTools } from './screens/finance/UtilitiesTools';
import { useAuth } from '../contexts/AuthContext';

export function FinanceManagement() {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#212121] font-sans">
      <FinanceSidebar onLogout={logout} />
      
      <div className="pl-[240px]">
        <FinanceTopBar />
        
        <main className="pt-[88px] px-8 pb-12 min-h-screen max-w-[1920px] mx-auto">
          <Routes>
            <Route path="overview" element={<FinanceOverview />} />
            <Route path="customer-payments" element={<CustomerPayments />} />
            <Route path="vendor-payments" element={<VendorPayments />} />
            <Route path="refunds" element={<RefundsReturns />} />
            <Route path="reconciliation" element={<ReconciliationAudits />} />
            <Route path="ledger" element={<LedgerAccounting />} />
            <Route path="billing" element={<BillingInvoicing />} />
            <Route path="alerts" element={<FinanceAlerts />} />
            <Route path="analytics" element={<FinanceAnalytics />} />
            <Route path="approvals" element={<TaskApprovals />} />
            <Route path="monitoring" element={<SystemMonitoring />} />
            <Route path="communication" element={<CommunicationHub />} />
            <Route path="utilities" element={<UtilitiesTools />} />
            <Route index element={<Navigate to="overview" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
