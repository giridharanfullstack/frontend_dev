import React, { useState } from 'react';
import { PageHeader } from '../../ui/page-header';
import { toast } from 'sonner@2.0.3';
import { Plus, TrendingUp, ChevronRight, AlertCircle, History, Edit2, BarChart3, Filter } from 'lucide-react';
import { PriceRuleWizard } from './pricing/PriceRuleWizard';
import { SurgePricingDrawer } from './pricing/SurgePricingDrawer';
import { MarginRiskView } from './pricing/MarginRiskView';
import { PendingUpdatesView } from './pricing/PendingUpdatesView';
import { SKUPriceDetailDrawer } from './pricing/SKUPriceDetailDrawer';
import { BulkPriceEditModal } from './pricing/BulkPriceEditModal';

export function PricingEngine() {
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [isSurgeOpen, setIsSurgeOpen] = useState(false);
  const [isMarginOpen, setIsMarginOpen] = useState(false);
  const [isPendingOpen, setIsPendingOpen] = useState(false);
  const [isBulkOpen, setIsBulkOpen] = useState(false);
  const [selectedSku, setSelectedSku] = useState<any | null>(null);

  // Mock data for the table
  const skus = [
    { id: '1', name: 'Premium Coffee Beans 500g', code: 'BEV-COF-500', base: 12.50, sell: 14.99, competitor: 15.20, margin: 16.6, marginStatus: 'healthy' },
    { id: '2', name: 'Almond Milk 1L', code: 'DAI-MIL-001', base: 3.80, sell: 4.50, competitor: 4.25, margin: 15.5, marginStatus: 'warning' },
    { id: '3', name: 'Sourdough Bread', code: 'BAK-BRE-005', base: 4.00, sell: 4.50, competitor: 4.40, margin: 6.6, marginStatus: 'critical' },
    { id: '4', name: 'Sparkling Water 6pk', code: 'BEV-H2O-006', base: 5.50, sell: 7.00, competitor: 6.50, margin: 21.4, marginStatus: 'healthy' },
  ];

  const handleEditSku = (sku: any) => {
    setSelectedSku(sku);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dynamic Pricing Engine"
        subtitle="AI-powered pricing and margin optimization"
        actions={
          <button 
            onClick={() => setIsWizardOpen(true)}
            className="px-4 py-2 bg-[#16A34A] text-white font-medium rounded-lg hover:bg-[#15803D] flex items-center gap-2"
          >
            <Plus size={16} />
            Create Rule
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div 
            onClick={() => setIsSurgeOpen(true)}
            className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
          >
             <div className="flex justify-between items-start">
                 <h3 className="font-bold text-[#212121] mb-2 flex items-center gap-2">
                     <TrendingUp size={18} className="text-[#7C3AED]" /> Surge Pricing
                 </h3>
                 <ChevronRight className="text-gray-300 group-hover:text-[#7C3AED] transition-colors" size={20} />
             </div>
             <div className="flex items-end gap-2">
                 <span className="text-4xl font-bold text-[#212121]">Active</span>
                 <span className="text-sm text-[#757575] mb-1">in 3 zones</span>
             </div>
             <p className="text-xs text-[#757575] mt-2 group-hover:text-[#7C3AED] transition-colors">Multiplier: 1.1x - 1.25x</p>
          </div>

           <div 
            onClick={() => setIsMarginOpen(true)}
            className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
           >
             <div className="flex justify-between items-start">
                <h3 className="font-bold text-[#212121] mb-2 flex items-center gap-2">
                    <AlertCircle size={18} className="text-[#EF4444]" /> Margin Alert
                </h3>
                <ChevronRight className="text-gray-300 group-hover:text-[#EF4444] transition-colors" size={20} />
             </div>
             <div className="flex items-end gap-2">
                 <span className="text-4xl font-bold text-[#EF4444]">12</span>
                 <span className="text-sm text-[#757575] mb-1">SKUs</span>
             </div>
             <p className="text-xs text-[#757575] mt-2 group-hover:text-[#EF4444] transition-colors">Below min. margin threshold</p>
          </div>

           <div 
             onClick={() => setIsPendingOpen(true)}
             className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
           >
             <div className="flex justify-between items-start">
                <h3 className="font-bold text-[#212121] mb-2 flex items-center gap-2">
                    <History size={18} className="text-[#3B82F6]" /> Pending Updates
                </h3>
                <ChevronRight className="text-gray-300 group-hover:text-[#3B82F6] transition-colors" size={20} />
             </div>
             <div className="flex items-end gap-2">
                 <span className="text-4xl font-bold text-[#212121]">8</span>
                 <span className="text-sm text-[#757575] mb-1">Requests</span>
             </div>
             <p className="text-xs text-[#757575] mt-2 group-hover:text-[#3B82F6] transition-colors">Waiting for approval</p>
          </div>
      </div>

      <div className="bg-white border border-[#E0E0E0] rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA] flex justify-between items-center">
             <div className="flex items-center gap-2">
                <BarChart3 className="text-[#757575]" size={20} />
                <h3 className="font-bold text-[#212121]">SKU Price Management</h3>
             </div>
             <div className="flex gap-2">
                 <button className="p-2 text-[#757575] hover:text-[#212121] hover:bg-white rounded-lg border border-transparent hover:border-[#E0E0E0] transition-all">
                    <Filter size={16} />
                 </button>
                 <button 
                    onClick={() => setIsBulkOpen(true)}
                    className="px-3 py-1.5 text-xs font-bold bg-white border border-[#E0E0E0] rounded text-[#212121] hover:bg-gray-50 transition-colors"
                 >
                    Bulk Edit
                 </button>
             </div>
          </div>
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F5F7FA] text-[#757575] font-medium border-b border-[#E0E0E0]">
              <tr>
                <th className="px-6 py-3">SKU Name</th>
                <th className="px-6 py-3">Base Price</th>
                <th className="px-6 py-3">Current Selling</th>
                <th className="px-6 py-3">Competitor Avg</th>
                <th className="px-6 py-3">Margin</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0E0E0]">
              {skus.map((sku) => (
                <tr key={sku.id} className="hover:bg-[#FAFAFA] transition-colors group">
                    <td className="px-6 py-4">
                        <button 
                            onClick={() => handleEditSku(sku)}
                            className="text-left hover:text-[#7C3AED] transition-colors"
                        >
                            <p className="font-medium text-[#212121] group-hover:text-[#7C3AED]">{sku.name}</p>
                            <p className="text-xs text-[#757575]">{sku.code}</p>
                        </button>
                    </td>
                    <td className="px-6 py-4 text-[#616161]">${sku.base.toFixed(2)}</td>
                    <td className="px-6 py-4 font-bold text-[#212121]">${sku.sell.toFixed(2)}</td>
                    <td className="px-6 py-4 text-[#616161]">${sku.competitor.toFixed(2)}</td>
                    <td className={`px-6 py-4 font-medium ${
                        sku.marginStatus === 'healthy' ? 'text-[#16A34A]' :
                        sku.marginStatus === 'warning' ? 'text-[#EAB308]' : 'text-[#EF4444]'
                    }`}>
                        {sku.margin}%
                    </td>
                    <td className="px-6 py-4 text-right">
                    <button 
                        onClick={() => handleEditSku(sku)}
                        className="text-[#7C3AED] hover:text-[#6D28D9] font-medium text-xs flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        <Edit2 size={12} /> Edit
                    </button>
                    </td>
                </tr>
              ))}
            </tbody>
          </table>
      </div>

      {/* Interactive Components */}
      <PriceRuleWizard open={isWizardOpen} onOpenChange={setIsWizardOpen} />
      <SurgePricingDrawer open={isSurgeOpen} onOpenChange={setIsSurgeOpen} />
      <MarginRiskView open={isMarginOpen} onOpenChange={setIsMarginOpen} />
      <PendingUpdatesView open={isPendingOpen} onOpenChange={setIsPendingOpen} />
      <SKUPriceDetailDrawer sku={selectedSku} open={!!selectedSku} onOpenChange={(open) => !open && setSelectedSku(null)} />
      <BulkPriceEditModal open={isBulkOpen} onOpenChange={setIsBulkOpen} />
    </div>
  );
}