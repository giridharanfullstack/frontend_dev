import React, { useState } from 'react';
import { PageHeader } from '../../ui/page-header';
import { toast } from 'sonner@2.0.3';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { Alert, AlertStatus } from './alerts/types';
import { INITIAL_ALERTS } from './alerts/mockData';
import { AlertTile } from './alerts/AlertTile';
import { AlertDetailDrawer } from './alerts/AlertDetailDrawer';
import { PricingConflictDialog } from './alerts/PricingConflictDialog';
import { StockAllocationModal } from './alerts/StockAllocationModal';
import { PauseCampaignDialog } from './alerts/PauseCampaignDialog';
import { AlertsFilterBar } from './alerts/AlertsFilterBar';

export function MerchAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>(INITIAL_ALERTS);
  const [selectedAlerts, setSelectedAlerts] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState({
    type: 'all',
    severity: 'all',
    status: 'active', // default to show new/in-progress
    search: '',
  });

  // Dialog States
  const [detailAlert, setDetailAlert] = useState<Alert | null>(null);
  const [pricingAlert, setPricingAlert] = useState<Alert | null>(null);
  const [stockAlert, setStockAlert] = useState<Alert | null>(null);
  const [pauseAlert, setPauseAlert] = useState<Alert | null>(null);
  const [isClearConfirmOpen, setIsClearConfirmOpen] = useState(false);

  // Filtering Logic
  const filteredAlerts = useMemo(() => {
    return alerts.filter(alert => {
      // Search
      if (filters.search) {
        const query = filters.search.toLowerCase();
        if (!alert.title.toLowerCase().includes(query) && !alert.description.toLowerCase().includes(query)) return false;
      }
      // Type
      if (filters.type !== 'all' && alert.type !== filters.type) return false;
      // Severity
      if (filters.severity !== 'all' && alert.severity !== filters.severity) return false;
      // Status
      if (filters.status === 'active') {
          if (alert.status === 'Resolved' || alert.status === 'Dismissed') return false;
      } else if (filters.status !== 'all' && alert.status !== filters.status) {
          return false;
      }
      
      return true;
    }).sort((a, b) => {
        // Sort by severity (critical > warning > info) then date
        const severityScore = { critical: 3, warning: 2, info: 1 };
        const scoreA = severityScore[a.severity];
        const scoreB = severityScore[b.severity];
        if (scoreA !== scoreB) return scoreB - scoreA;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [alerts, filters]);

  // Actions
  const handleResolve = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'Resolved' as AlertStatus, updatedAt: new Date().toISOString() } : a));
    // If detail drawer is open, we don't close it, just update status (handled by prop update)
  };

  const handleBulkAction = (action: string) => {
      if (action === 'resolve') {
          setAlerts(prev => prev.map(a => selectedAlerts.has(a.id) ? { ...a, status: 'Resolved' as AlertStatus } : a));
          toast.success(`${selectedAlerts.size} alerts marked as Resolved`);
          setSelectedAlerts(new Set());
      } else if (action === 'snooze') {
          setAlerts(prev => prev.map(a => selectedAlerts.has(a.id) ? { ...a, status: 'Snoozed' as AlertStatus } : a));
          toast.success(`${selectedAlerts.size} alerts snoozed`);
          setSelectedAlerts(new Set());
      } else if (action === 'clear') {
          setSelectedAlerts(new Set());
      }
  };

  const handleSelect = (id: string, checked: boolean) => {
      const newSet = new Set(selectedAlerts);
      if (checked) newSet.add(id);
      else newSet.delete(id);
      setSelectedAlerts(newSet);
  };

  const handleTileAction = (action: string, alert: Alert) => {
      switch (action) {
          case 'resolve_pricing':
              setPricingAlert(alert);
              break;
          case 'view_campaigns':
              toast.info("Navigating to Campaigns", { description: `Filtering for ${alert.linkedEntities.skus?.join(', ')}` });
              break;
          case 'allocate_stock':
              setStockAlert(alert);
              break;
          case 'pause_campaign':
              setPauseAlert(alert);
              break;
          case 'view_report':
              toast.info("Navigating to Analytics", { description: `Opening report for ${alert.linkedEntities.campaigns?.[0]?.name}` });
              break;
          case 'dismiss':
              setAlerts(prev => prev.map(a => a.id === alert.id ? { ...a, status: 'Dismissed' as AlertStatus } : a));
              toast.success("Alert Dismissed");
              break;
      }
  };

  const handleClearResolved = () => {
      setAlerts(prev => prev.filter(a => a.status !== 'Resolved'));
      toast.success("Resolved alerts cleared from view");
      setIsClearConfirmOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Merch Alerts"
        subtitle="Inventory and pricing notifications"
        actions={
          <button 
            onClick={() => toast.info('Mark all as read')}
            className="px-4 py-2 bg-white border border-[#E0E0E0] text-[#212121] font-medium rounded-lg hover:bg-[#F5F5F5] flex items-center gap-2"
          >
            <CheckCircle size={16} />
            Mark All Read
          </button>
        }
      />
      {/* Filter Bar */}
      <div className="shrink-0">
          <AlertsFilterBar 
            filters={filters} 
            setFilters={setFilters} 
            onBulkAction={handleBulkAction}
            selectedCount={selectedAlerts.size}
          />
      </div>

      {/* Alerts List */}
      <div className="flex-1 min-h-0 overflow-y-auto space-y-4 pb-10">
          {filteredAlerts.length > 0 ? (
              filteredAlerts.map(alert => (
                  <AlertTile 
                    key={alert.id} 
                    alert={alert} 
                    isSelected={selectedAlerts.has(alert.id)}
                    onSelect={(checked) => handleSelect(alert.id, checked)}
                    onClick={() => setDetailAlert(alert)}
                    onAction={handleTileAction}
                  />
              ))
          ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                  <div className="h-16 w-16 bg-green-50 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle2 className="h-8 w-8 text-green-500" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">You're all caught up</h3>
                  <p className="text-gray-500 max-w-sm mt-1">No active alerts match your filters. New conflicts and exceptions will appear here automatically.</p>
                  {(filters.status !== 'active' || filters.type !== 'all') && (
                      <Button variant="link" onClick={() => setFilters({ ...filters, status: 'active', type: 'all', severity: 'all', search: '' })}>
                          Clear Filters
                      </Button>
                  )}
              </div>
          )}
      </div>

      {/* Dialogs & Drawers */}
      <AlertDetailDrawer 
        alert={detailAlert} 
        onClose={() => setDetailAlert(null)} 
        onResolve={() => detailAlert && handleResolve(detailAlert.id)}
      />

      {pricingAlert && (
          <PricingConflictDialog 
            isOpen={!!pricingAlert} 
            onClose={() => setPricingAlert(null)}
            alert={pricingAlert}
            onResolve={() => handleResolve(pricingAlert.id)}
          />
      )}

      {stockAlert && (
          <StockAllocationModal 
            isOpen={!!stockAlert} 
            onClose={() => setStockAlert(null)}
            alert={stockAlert}
            onResolve={() => handleResolve(stockAlert.id)}
          />
      )}

      {pauseAlert && (
          <PauseCampaignDialog 
             isOpen={!!pauseAlert}
             onClose={() => setPauseAlert(null)}
             alert={pauseAlert}
             onResolve={() => handleResolve(pauseAlert.id)}
          />
      )}

      <AlertDialog open={isClearConfirmOpen} onOpenChange={setIsClearConfirmOpen}>
        <AlertDialogContent>
            <AlertDialogHeader>
            <AlertDialogTitle>Clear Resolved Alerts?</AlertDialogTitle>
            <AlertDialogDescription>
                This will remove all resolved alerts from your main view. You can still access them in the Audit History.
            </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleClearResolved}>Clear Alerts</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </div>
  );
}