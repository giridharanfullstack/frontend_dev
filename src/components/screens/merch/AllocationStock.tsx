import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { PageHeader } from '../../ui/page-header';
import { toast } from 'sonner@2.0.3';
import { Button } from "@/components/ui/button";
import { SKUAllocationPanel } from './allocation/SKUAllocationPanel';
import { ReplenishmentAlertsPanel } from './allocation/ReplenishmentAlertsPanel';
import { AutoRebalanceWizard } from './allocation/AutoRebalanceWizard';

export function AllocationStock() {
  const [isAutoRebalanceOpen, setIsAutoRebalanceOpen] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Stock Allocation"
        subtitle="Inventory distribution across warehouses"
        actions={
          <button 
            onClick={() => setIsAutoRebalanceOpen(true)}
            className="px-4 py-2 bg-[#16A34A] text-white font-medium rounded-lg hover:bg-[#15803D] flex items-center gap-2"
          >
            <RefreshCw size={16} />
            Auto Rebalance
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-180px)]">
         {/* Allocation Map / List */}
         <SKUAllocationPanel />

         {/* Replenishment Alerts */}
         <ReplenishmentAlertsPanel />
      </div>

      <AutoRebalanceWizard 
        open={isAutoRebalanceOpen} 
        onOpenChange={setIsAutoRebalanceOpen} 
      />
    </div>
  );
}