import React, { useState } from 'react';
import { 
  ShieldCheck, AlertTriangle, Scale, Thermometer, 
  FileText, CheckCircle2, XCircle, Search, Filter, 
  History, Eye, AlertOctagon, Leaf, BadgeAlert, X
} from 'lucide-react';
import { cn } from "../../lib/utils";
import { PageHeader } from '../ui/page-header';
import { EmptyState, LoadingState, InlineNotification } from '../ui/ux-components';

export function QualityControl() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'compliance'>('dashboard');

  return (
    <div className="space-y-6">
      {/* Page Header with Breadcrumbs */}
      <PageHeader
        title="QC & Compliance"
        subtitle="Monitor quality checks, freshness scores, and regulatory compliance logs."
        actions={
          <div className="flex gap-4">
            <div className="bg-white px-4 py-2 rounded-lg border border-[#E0E0E0] shadow-sm flex items-center gap-3">
              <div className="p-2 bg-[#F0FDF4] text-[#16A34A] rounded-lg">
                <ShieldCheck size={20} />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-[#757575]">QC Pass Rate</div>
                <div className="font-bold text-[#212121]">98.2%</div>
              </div>
            </div>
            <div className="bg-white px-4 py-2 rounded-lg border border-[#E0E0E0] shadow-sm flex items-center gap-3">
              <div className="p-2 bg-[#FEF2F2] text-[#EF4444] rounded-lg">
                <BadgeAlert size={20} />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-[#757575]">Critical Failures</div>
                <div className="font-bold text-[#212121]">3 Today</div>
              </div>
            </div>
          </div>
        }
      />

      {/* Tabs Navigation */}
      <div className="flex items-center gap-1 border-b border-[#E0E0E0] mb-6 overflow-x-auto">
        <TabButton id="dashboard" label="QC Dashboard" icon={ShieldCheck} active={activeTab} onClick={setActiveTab} />
        <TabButton id="compliance" label="Compliance Logs" icon={FileText} active={activeTab} onClick={setActiveTab} />
      </div>

      {/* Main Content Area */}
      <div className="min-h-[500px]">
        {activeTab === 'dashboard' && <QCDashboard />}
        {activeTab === 'compliance' && <ComplianceLogs />}
      </div>
    </div>
  );
}

function TabButton({ id, label, icon: Icon, active, onClick }: any) {
  return (
    <button
      onClick={() => onClick(id)}
      className={cn(
        "flex items-center gap-2 px-5 py-3 text-sm font-bold transition-all border-b-2 whitespace-nowrap",
        active === id 
          ? "border-[#1677FF] text-[#1677FF] bg-[#F0F7FF]" 
          : "border-transparent text-[#616161] hover:text-[#212121] hover:bg-[#F5F5F5]"
      )}
    >
      <Icon size={16} />
      {label}
    </button>
  );
}

// --- QC Dashboard Tab ---

function QCDashboard() {
  const [watchItems, setWatchItems] = useState([
    { sku: 'SKU-5521', name: 'Raw Chicken Breast', reason: 'Temp Sensitive', check: 'Every 2h' },
    { sku: 'SKU-1102', name: 'Fresh Berries', reason: 'High Spoilage', check: 'Every 4h' },
    { sku: 'SKU-8822', name: 'Glass Bottles', reason: 'Fragile', check: 'Visual' },
  ]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    productName: '',
    sku: '',
    reason: '',
    reqCheck: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.productName && formData.sku && formData.reqCheck) {
      setWatchItems([...watchItems, {
        sku: formData.sku,
        name: formData.productName,
        reason: formData.reason || 'Manual Watch',
        check: formData.reqCheck
      }]);
      setFormData({ productName: '', sku: '', reason: '', reqCheck: '' });
      setIsDialogOpen(false);
    }
  };

  return (
    <div className="space-y-6">
       {/* High Level Metrics Grid */}
       <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col justify-between">
             <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-[#FEE2E2] text-[#EF4444] rounded-lg">
                   <AlertTriangle size={18} />
                </div>
                <span className="text-xs font-bold bg-[#FEE2E2] text-[#EF4444] px-2 py-1 rounded-full">+2 from yesterday</span>
             </div>
             <div>
                <h4 className="text-[#757575] text-xs font-bold uppercase">Auto QC Failures</h4>
                <p className="text-2xl font-bold text-[#212121]">12</p>
             </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col justify-between">
             <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-[#E6F7FF] text-[#1677FF] rounded-lg">
                   <Eye size={18} />
                </div>
             </div>
             <div>
                <h4 className="text-[#757575] text-xs font-bold uppercase">Manual Checks</h4>
                <p className="text-2xl font-bold text-[#212121]">45</p>
             </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col justify-between">
             <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-[#FFF7E6] text-[#D46B08] rounded-lg">
                   <Scale size={18} />
                </div>
                <span className="text-xs font-bold bg-[#F0FDF4] text-[#16A34A] px-2 py-1 rounded-full">Within Limit</span>
             </div>
             <div>
                <h4 className="text-[#757575] text-xs font-bold uppercase">Weight Variance</h4>
                <p className="text-2xl font-bold text-[#212121]">0.4%</p>
             </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col justify-between">
             <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-[#F0FDF4] text-[#16A34A] rounded-lg">
                   <Leaf size={18} />
                </div>
             </div>
             <div>
                <h4 className="text-[#757575] text-xs font-bold uppercase">Freshness Score</h4>
                <p className="text-2xl font-bold text-[#212121]">9.4/10</p>
             </div>
          </div>
       </div>

       <div className="grid grid-cols-12 gap-6 h-[500px]">
          {/* Recent QC Failures List */}
          <div className="col-span-12 md:col-span-8 bg-white rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col overflow-hidden">
             <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA] flex justify-between items-center">
                <h3 className="font-bold text-[#212121]">Recent QC Failures</h3>
                <div className="flex gap-2">
                   <button className="text-[#1677FF] text-xs font-bold hover:underline">View All</button>
                </div>
             </div>
             <div className="flex-1 overflow-y-auto">
                <table className="w-full text-left text-sm">
                   <thead className="bg-[#FAFAFA] text-[#757575] border-b border-[#E0E0E0]">
                      <tr>
                         <th className="px-4 py-3 font-medium">Order ID</th>
                         <th className="px-4 py-3 font-medium">Product</th>
                         <th className="px-4 py-3 font-medium">Issue</th>
                         <th className="px-4 py-3 font-medium">Detected By</th>
                         <th className="px-4 py-3 font-medium">Action</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-[#F0F0F0]">
                      {[
                         { id: '#ORD-9921', product: 'Avocados (3pk)', issue: 'Bruised/Damaged', source: 'Manual Check', severity: 'medium' },
                         { id: '#ORD-9925', product: 'Whole Milk 1L', issue: 'Expired', source: 'Scanner', severity: 'high' },
                         { id: '#ORD-9932', product: 'Frozen Peas', issue: 'Weight Variance (+15g)', source: 'Auto-Scale', severity: 'low' },
                         { id: '#ORD-9940', product: 'Tomatoes', issue: 'Mold Detected', source: 'Manual Check', severity: 'high' },
                         { id: '#ORD-9945', product: 'Eggs (12pk)', issue: 'Broken Item', source: 'Packer Report', severity: 'medium' },
                      ].map((item, i) => (
                         <tr key={i} className="hover:bg-[#F9FAFB]">
                            <td className="px-4 py-3 font-mono text-xs text-[#616161]">{item.id}</td>
                            <td className="px-4 py-3 font-medium text-[#212121]">{item.product}</td>
                            <td className="px-4 py-3">
                               <div className="flex items-center gap-2">
                                  <span className={cn(
                                    "w-2 h-2 rounded-full",
                                    item.severity === 'high' ? "bg-[#EF4444]" : item.severity === 'medium' ? "bg-[#F59E0B]" : "bg-[#1677FF]"
                                  )} />
                                  {item.issue}
                               </div>
                            </td>
                            <td className="px-4 py-3 text-[#616161]">{item.source}</td>
                            <td className="px-4 py-3">
                               <button className="text-[#1677FF] font-bold text-xs hover:underline">Resolve</button>
                            </td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </div>

          {/* High Risk Watchlist */}
          <div className="col-span-12 md:col-span-4 flex flex-col gap-6">
             <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm flex-1 flex flex-col">
                <h3 className="font-bold text-[#212121] mb-4 flex items-center gap-2">
                   <AlertOctagon size={18} className="text-[#EF4444]" /> High-Risk Watchlist
                </h3>
                <div className="flex-1 overflow-y-auto space-y-3">
                   {watchItems.map((item, i) => (
                      <div key={i} className="p-3 bg-[#FEF2F2] border border-[#FECACA] rounded-lg">
                         <div className="flex justify-between items-start mb-1">
                            <span className="font-bold text-[#B91C1C] text-sm">{item.name}</span>
                            <span className="text-[10px] bg-white/50 px-1.5 py-0.5 rounded text-[#B91C1C] font-bold border border-[#FECACA]">{item.sku}</span>
                         </div>
                         <div className="text-xs text-[#7F1D1D] mb-2">Risk: {item.reason}</div>
                         <div className="flex justify-between items-center text-xs text-[#7F1D1D]/80 border-t border-[#FECACA] pt-2">
                            <span>Req Check: {item.check}</span>
                            <button className="underline font-bold hover:text-[#B91C1C]">Log Check</button>
                         </div>
                      </div>
                   ))}
                </div>
                <button 
                   onClick={() => setIsDialogOpen(true)}
                   className="w-full mt-4 py-2 border border-[#E0E0E0] rounded-lg text-sm font-bold text-[#616161] hover:bg-[#F5F5F5]"
                 >
                    + Add Watch Item
                 </button>
             </div>
          </div>
       </div>

        {/* Add Watch Item Dialog */}
        {isDialogOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setIsDialogOpen(false)}>
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 m-4" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-[#212121] text-lg">Add Watch Item</h3>
                <button 
                  onClick={() => setIsDialogOpen(false)}
                  className="text-[#616161] hover:text-[#212121] p-1 hover:bg-[#F5F5F5] rounded"
                >
                  <X size={20} />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-[#212121] mb-2">
                    Product Name <span className="text-[#EF4444]">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.productName}
                    onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                    placeholder="Enter product name"
                    className="w-full px-3 py-2 border border-[#E0E0E0] rounded-lg text-sm focus:outline-none focus:border-[#1677FF] focus:ring-1 focus:ring-[#1677FF]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#212121] mb-2">
                    SKU <span className="text-[#EF4444]">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    placeholder="Enter SKU (e.g., SKU-1234)"
                    className="w-full px-3 py-2 border border-[#E0E0E0] rounded-lg text-sm focus:outline-none focus:border-[#1677FF] focus:ring-1 focus:ring-[#1677FF]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#212121] mb-2">
                    Risk Reason
                  </label>
                  <input
                    type="text"
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    placeholder="e.g., Temp Sensitive, Fragile"
                    className="w-full px-3 py-2 border border-[#E0E0E0] rounded-lg text-sm focus:outline-none focus:border-[#1677FF] focus:ring-1 focus:ring-[#1677FF]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#212121] mb-2">
                    Required Check <span className="text-[#EF4444]">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.reqCheck}
                    onChange={(e) => setFormData({ ...formData, reqCheck: e.target.value })}
                    placeholder="e.g., Every 2h, Visual, Daily"
                    className="w-full px-3 py-2 border border-[#E0E0E0] rounded-lg text-sm focus:outline-none focus:border-[#1677FF] focus:ring-1 focus:ring-[#1677FF]"
                    required
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsDialogOpen(false)}
                    className="flex-1 px-4 py-2 border border-[#E0E0E0] rounded-lg text-sm font-bold text-[#616161] hover:bg-[#F5F5F5] transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-[#1677FF] text-white rounded-lg text-sm font-bold hover:bg-[#0958D9] transition-colors"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
     </div>
  );
}

// --- Compliance Logs Tab ---

function ComplianceLogs() {
  return (
    <div className="grid grid-cols-12 gap-6 h-[600px]">
       {/* Log Categories */}
       <div className="col-span-12 md:col-span-3 space-y-4">
          <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm">
             <h3 className="font-bold text-[#212121] mb-4 text-sm uppercase tracking-wider">Log Categories</h3>
             <div className="space-y-1">
                <button className="w-full flex items-center justify-between p-2 rounded-lg bg-[#E6F7FF] text-[#1677FF] font-bold text-sm">
                   <span className="flex items-center gap-2"><Thermometer size={16}/> Temp Logs</span>
                   <ChevronRight size={16} />
                </button>
                <button className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-[#F5F5F5] text-[#616161] font-medium text-sm transition-colors">
                   <span className="flex items-center gap-2"><ShieldCheck size={16}/> Food Safety</span>
                </button>
                <button className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-[#F5F5F5] text-[#616161] font-medium text-sm transition-colors">
                   <span className="flex items-center gap-2"><FileText size={16}/> FSSAI Docs</span>
                </button>
                <button className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-[#F5F5F5] text-[#616161] font-medium text-sm transition-colors">
                   <span className="flex items-center gap-2"><Package size={16}/> Storage Cond.</span>
                </button>
             </div>
          </div>

          <div className="bg-[#F0FDF4] p-4 rounded-xl border border-[#86EFAC] shadow-sm">
             <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-[#DCFCE7] text-[#16A34A] rounded-full">
                   <CheckCircle2 size={20} />
                </div>
                <div>
                   <div className="text-sm font-bold text-[#14532D]">Audit Status</div>
                   <div className="text-xs text-[#166534]">Last Passed: Today</div>
                </div>
             </div>
             <p className="text-xs text-[#166534]">All critical compliance checks are up to date.</p>
          </div>
       </div>

       {/* Detailed Log View */}
       <div className="col-span-12 md:col-span-9 bg-white rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA] flex justify-between items-center">
             <div className="flex items-center gap-3">
                <h3 className="font-bold text-[#212121]">Temperature Control Log</h3>
                <span className="bg-[#E6F7FF] text-[#1677FF] px-2 py-0.5 rounded text-xs font-bold">Freezer Zone A</span>
             </div>
             <div className="flex gap-2">
                 <button className="flex items-center gap-2 px-3 py-1.5 bg-[#212121] text-white rounded text-xs font-bold hover:bg-black">
                    <History size={14} /> Add Reading
                 </button>
                 <button className="p-1.5 border border-[#E0E0E0] rounded hover:bg-[#F5F5F5] text-[#616161]">
                    <Filter size={16} />
                 </button>
             </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
             <table className="w-full text-left text-sm">
                <thead className="bg-[#FAFAFA] text-[#757575] border-b border-[#E0E0E0]">
                   <tr>
                      <th className="px-4 py-3 font-medium">Time</th>
                      <th className="px-4 py-3 font-medium">Zone / Unit</th>
                      <th className="px-4 py-3 font-medium">Reading</th>
                      <th className="px-4 py-3 font-medium">Threshold</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                      <th className="px-4 py-3 font-medium">Logged By</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-[#F0F0F0]">
                   {[
                      { time: '10:00 AM', zone: 'Walk-in Freezer 1', read: '-18°C', limit: '-15°C', status: 'ok', user: 'Auto Sensor' },
                      { time: '09:00 AM', zone: 'Walk-in Freezer 1', read: '-19°C', limit: '-15°C', status: 'ok', user: 'Auto Sensor' },
                      { time: '08:45 AM', zone: 'Dairy Chiller', read: '4°C', limit: '5°C', status: 'ok', user: 'Mike R.' },
                      { time: '08:00 AM', zone: 'Walk-in Freezer 1', read: '-12°C', limit: '-15°C', status: 'warning', user: 'Auto Sensor' },
                      { time: '07:30 AM', zone: 'Meat Section', read: '2°C', limit: '4°C', status: 'ok', user: 'Sarah L.' },
                   ].map((log, i) => (
                      <tr key={i} className={cn("hover:bg-[#F9FAFB]", log.status === 'warning' ? "bg-[#FFF7ED]" : "")}>
                         <td className="px-4 py-3 text-[#616161]">{log.time}</td>
                         <td className="px-4 py-3 font-medium text-[#212121]">{log.zone}</td>
                         <td className="px-4 py-3 font-bold">{log.read}</td>
                         <td className="px-4 py-3 text-[#757575] text-xs">{log.limit}</td>
                         <td className="px-4 py-3">
                            <span className={cn(
                               "flex items-center gap-1 text-xs font-bold uppercase",
                               log.status === 'warning' ? "text-[#D97706]" : "text-[#16A34A]"
                            )}>
                               {log.status === 'warning' ? <AlertTriangle size={14}/> : <CheckCircle2 size={14}/>}
                               {log.status === 'warning' ? 'Warning' : 'Normal'}
                            </span>
                         </td>
                         <td className="px-4 py-3 text-[#616161] text-xs">{log.user}</td>
                      </tr>
                   ))}
                </tbody>
             </table>
          </div>
       </div>
    </div>
  );
}

function ChevronRight({ size }: { size: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}

function Package({ size }: { size: number }) {
  return (
     <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22v-9"/></svg>
  )
}