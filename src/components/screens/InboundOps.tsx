import React, { useState } from 'react';
import { 
  Truck, ClipboardCheck, ArrowDownToLine, AlertTriangle, CheckCircle2, 
  FileText, Search, Filter, ChevronRight, X, Package, ArrowRight,
  Map, BarChart2, Clock, ShieldAlert, History
} from 'lucide-react';
import { cn } from "../../lib/utils";
import { PageHeader } from '../ui/page-header';
import { EmptyState, LoadingState, InlineNotification } from '../ui/ux-components';
import { DeleteConfirmation, StatusChangeConfirmation } from '../ui/confirmation-dialog';

export function InboundOps() {
  const [activeTab, setActiveTab] = useState<'grn' | 'putaway' | 'transfers'>('grn');

  return (
    <div className="space-y-6">
      {/* Page Header with Breadcrumbs */}
      <PageHeader
        title="Inbound Operations"
        subtitle="Manage GRN processing, putaway tasks, and inter-store transfers."
        actions={
          <div className="flex gap-4">
            <div className="bg-white px-4 py-2 rounded-lg border border-[#E0E0E0] shadow-sm flex items-center gap-3">
              <div className="p-2 bg-[#E6F7FF] text-[#1677FF] rounded-lg">
                <Truck size={20} />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-[#757575]">Inbound Today</div>
                <div className="font-bold text-[#212121]">14 Trucks</div>
              </div>
            </div>
            <div className="bg-white px-4 py-2 rounded-lg border border-[#E0E0E0] shadow-sm flex items-center gap-3">
              <div className="p-2 bg-[#FFF7E6] text-[#D46B08] rounded-lg">
                <ClipboardCheck size={20} />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-[#757575]">Pending GRN</div>
                <div className="font-bold text-[#212121]">3 Orders</div>
              </div>
            </div>
          </div>
        }
      />

      {/* Tabs Navigation */}
      <div className="flex items-center gap-1 border-b border-[#E0E0E0] mb-6 overflow-x-auto">
        <TabButton id="grn" label="GRN Processing" icon={ClipboardCheck} active={activeTab} onClick={setActiveTab} />
        <TabButton id="putaway" label="Putaway Manager" icon={ArrowDownToLine} active={activeTab} onClick={setActiveTab} />
        <TabButton id="transfers" label="Inter-Store Transfers" icon={Truck} active={activeTab} onClick={setActiveTab} />
      </div>

      {/* Main Content Area */}
      <div className="min-h-[500px]">
        {activeTab === 'grn' && <GRNTab />}
        {activeTab === 'putaway' && <PutawayTab />}
        {activeTab === 'transfers' && <TransfersTab />}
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

// --- GRN Processing Tab ---

function GRNTab() {
  const [selectedGRN, setSelectedGRN] = useState<string | null>(null);

  const grnList = [
    { id: 'GRN-2024-001', vendor: 'Fresh Farms Ltd', items: 124, status: 'pending', time: '08:30 AM', truck: 'TRK-992' },
    { id: 'GRN-2024-002', vendor: 'Dairy Best Co', items: 450, status: 'receiving', time: '09:15 AM', truck: 'TRK-104', progress: 65 },
    { id: 'GRN-2024-003', vendor: 'Global Bev Inc', items: 85, status: 'discrepancy', time: '10:00 AM', truck: 'TRK-331' },
    { id: 'GRN-2024-004', vendor: 'Bakery Supplies', items: 210, status: 'completed', time: 'Yesterday', truck: 'TRK-002' },
  ];

  return (
    <div className="grid grid-cols-12 gap-6 h-[600px]">
       {/* List of GRNs */}
       <div className="col-span-12 md:col-span-4 bg-white rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA] flex justify-between items-center">
             <h3 className="font-bold text-[#212121]">Incoming Shipments</h3>
             <div className="flex gap-2">
                <button className="p-1.5 hover:bg-[#E0E0E0] rounded text-[#616161]"><Search size={16} /></button>
                <button className="p-1.5 hover:bg-[#E0E0E0] rounded text-[#616161]"><Filter size={16} /></button>
             </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
             {grnList.map(grn => (
                <div 
                  key={grn.id}
                  onClick={() => setSelectedGRN(grn.id)}
                  className={cn(
                    "p-3 rounded-lg border cursor-pointer transition-all hover:shadow-sm",
                    selectedGRN === grn.id ? "bg-[#F0F7FF] border-[#1677FF] ring-1 ring-[#1677FF]" : "bg-white border-[#E0E0E0]"
                  )}
                >
                   <div className="flex justify-between items-start mb-2">
                      <div>
                         <div className="font-bold text-[#212121] text-sm">{grn.vendor}</div>
                         <div className="text-xs text-[#757575]">{grn.id}</div>
                      </div>
                      <span className={cn(
                        "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                        grn.status === 'pending' ? "bg-[#FFF7E6] text-[#D46B08]" :
                        grn.status === 'receiving' ? "bg-[#E6F7FF] text-[#1677FF]" :
                        grn.status === 'discrepancy' ? "bg-[#FEE2E2] text-[#EF4444]" : "bg-[#F0FDF4] text-[#16A34A]"
                      )}>
                         {grn.status}
                      </span>
                   </div>
                   
                   {grn.status === 'receiving' && (
                      <div className="mb-2">
                         <div className="flex justify-between text-[10px] mb-1">
                            <span>Unloading...</span>
                            <span className="font-bold">{grn.progress}%</span>
                         </div>
                         <div className="w-full bg-[#E0E0E0] h-1 rounded-full overflow-hidden">
                            <div className="bg-[#1677FF] h-full rounded-full" style={{ width: `${grn.progress}%` }} />
                         </div>
                      </div>
                   )}

                   <div className="flex items-center justify-between text-xs text-[#616161] mt-2 pt-2 border-t border-[#F5F5F5]">
                      <span className="flex items-center gap-1"><Truck size={12}/> {grn.truck}</span>
                      <span className="flex items-center gap-1"><Package size={12}/> {grn.items} Items</span>
                      <span className="flex items-center gap-1"><Clock size={12}/> {grn.time}</span>
                   </div>
                </div>
             ))}
          </div>
       </div>

       {/* Detail View */}
       <div className="col-span-12 md:col-span-8 flex flex-col gap-6">
          {selectedGRN ? (
             <>
               {/* Context Header */}
               <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm flex justify-between items-center">
                  <div>
                     <h2 className="text-xl font-bold text-[#212121]">{selectedGRN}</h2>
                     <p className="text-sm text-[#757575]">Vendor: <span className="font-bold text-[#212121]">Fresh Farms Ltd</span> • Truck: <span className="font-bold text-[#212121]">TRK-992</span></p>
                  </div>
                  <div className="flex gap-3">
                     <button className="px-4 py-2 bg-[#FEE2E2] text-[#B91C1C] rounded-lg font-bold text-sm hover:bg-[#FECACA] border border-[#FCA5A5] flex items-center gap-2">
                        <AlertTriangle size={16} /> Report Issue
                     </button>
                     <button className="px-4 py-2 bg-[#212121] text-white rounded-lg font-bold text-sm hover:bg-black flex items-center gap-2">
                        <CheckCircle2 size={16} /> Approve GRN
                     </button>
                  </div>
               </div>

               {/* Line Items Table */}
               <div className="bg-white rounded-xl border border-[#E0E0E0] shadow-sm flex-1 flex flex-col overflow-hidden">
                  <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA] flex justify-between items-center">
                     <h3 className="font-bold text-[#212121]">Line Items Verification</h3>
                     <div className="text-xs font-bold text-[#757575] uppercase">
                        Scanned: <span className="text-[#212121]">0/124</span>
                     </div>
                  </div>
                  <div className="flex-1 overflow-y-auto">
                     <table className="w-full text-left text-sm">
                        <thead className="bg-[#FAFAFA] text-[#757575] border-b border-[#E0E0E0]">
                           <tr>
                              <th className="px-4 py-3 font-medium">SKU</th>
                              <th className="px-4 py-3 font-medium">Product Name</th>
                              <th className="px-4 py-3 font-medium">Expected</th>
                              <th className="px-4 py-3 font-medium">Received</th>
                              <th className="px-4 py-3 font-medium">Status</th>
                              <th className="px-4 py-3 font-medium">Actions</th>
                           </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F0F0F0]">
                           {[
                              { sku: 'SKU-8821', name: 'Organic Spinach Bundle', exp: 50, rec: 0, status: 'pending' },
                              { sku: 'SKU-8822', name: 'Red Apples (Kg)', exp: 100, rec: 98, status: 'discrepancy' },
                              { sku: 'SKU-8823', name: 'Carrots (Bag)', exp: 40, rec: 40, status: 'matched' },
                              { sku: 'SKU-8824', name: 'Potatoes (5kg Sack)', exp: 20, rec: 0, status: 'pending' },
                              { sku: 'SKU-8825', name: 'Fresh Mint Bunches', exp: 30, rec: 5, status: 'damaged' },
                           ].map((item, i) => (
                              <tr key={i} className={cn("hover:bg-[#F9FAFB]", item.status === 'discrepancy' ? "bg-[#FFF7E6]" : item.status === 'damaged' ? "bg-[#FEF2F2]" : "")}>
                                 <td className="px-4 py-3 font-mono text-xs">{item.sku}</td>
                                 <td className="px-4 py-3 font-medium">{item.name}</td>
                                 <td className="px-4 py-3 text-[#616161]">{item.exp}</td>
                                 <td className="px-4 py-3 font-bold">{item.rec}</td>
                                 <td className="px-4 py-3">
                                    <span className={cn(
                                       "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                                       item.status === 'matched' ? "bg-[#F0FDF4] text-[#16A34A]" :
                                       item.status === 'discrepancy' ? "bg-[#FFF7E6] text-[#D46B08]" :
                                       item.status === 'damaged' ? "bg-[#FEE2E2] text-[#EF4444]" : "bg-[#F5F5F5] text-[#757575]"
                                    )}>
                                       {item.status}
                                    </span>
                                 </td>
                                 <td className="px-4 py-3">
                                    <button className="text-[#1677FF] font-bold text-xs hover:underline">Verify</button>
                                 </td>
                              </tr>
                           ))}
                        </tbody>
                     </table>
                  </div>
               </div>
             </>
          ) : (
             <div className="flex-1 flex flex-col items-center justify-center bg-white rounded-xl border border-[#E0E0E0] text-[#9E9E9E]">
                <ClipboardCheck size={48} className="mb-4 opacity-20" />
                <h3 className="text-lg font-bold text-[#212121]">Select a GRN</h3>
                <p>Choose a shipment from the list to start receiving items.</p>
             </div>
          )}
       </div>
    </div>
  );
}

// --- Putaway Manager Tab ---

function PutawayTab() {
  return (
    <div className="space-y-6">
       {/* Overview Cards */}
       <div className="grid grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm">
             <div className="text-xs font-bold text-[#757575] uppercase tracking-wider mb-1">Putaway Queue</div>
             <div className="text-2xl font-bold text-[#212121]">342 Items</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm">
             <div className="text-xs font-bold text-[#757575] uppercase tracking-wider mb-1">Avg Putaway Time</div>
             <div className="text-2xl font-bold text-[#212121]">45s / Item</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm">
             <div className="text-xs font-bold text-[#757575] uppercase tracking-wider mb-1">Active Staff</div>
             <div className="text-2xl font-bold text-[#1677FF]">4 Pickers</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm">
             <div className="text-xs font-bold text-[#757575] uppercase tracking-wider mb-1">Accuracy</div>
             <div className="text-2xl font-bold text-[#22C55E]">99.2%</div>
          </div>
       </div>

       <div className="grid grid-cols-12 gap-6 h-[500px]">
          {/* Active Putaway Task */}
          <div className="col-span-8 flex flex-col gap-6">
             <div className="bg-[#212121] text-white p-6 rounded-xl shadow-lg flex items-center justify-between">
                <div>
                   <div className="flex items-center gap-2 mb-2">
                      <span className="bg-[#1677FF] px-2 py-0.5 rounded text-[10px] font-bold uppercase">Next Task</span>
                      <span className="text-[#9E9E9E] text-sm">Task ID: PTW-9921</span>
                   </div>
                   <h2 className="text-3xl font-bold mb-1">Organic Spinach Bundle</h2>
                   <p className="text-[#9E9E9E]">Qty: <span className="text-white font-bold">50 Units</span> • SKU: <span className="text-white font-bold">SKU-8821</span></p>
                </div>
                <div className="text-right">
                   <div className="text-sm text-[#9E9E9E] uppercase font-bold mb-1">Target Location</div>
                   <div className="text-4xl font-mono font-bold text-[#4ADE80]">A-12-04</div>
                   <div className="text-xs text-[#9E9E9E] mt-1">Zone A • Aisle 12 • Shelf 04</div>
                </div>
             </div>

             {/* Shelf Map Visualization */}
             <div className="bg-white rounded-xl border border-[#E0E0E0] shadow-sm flex-1 p-6 relative overflow-hidden">
                <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur p-2 rounded border border-[#E0E0E0] shadow-sm">
                   <h4 className="font-bold text-[#212121] text-sm flex items-center gap-2"><Map size={14}/> Routing Guide</h4>
                   <p className="text-xs text-[#616161]">Follow the highlighted path to the target shelf.</p>
                </div>
                
                {/* Simplified Map Grid */}
                <div className="w-full h-full bg-[#F5F5F5] rounded-lg border border-[#E0E0E0] relative flex items-center justify-center opacity-75">
                   <div className="grid grid-cols-5 gap-8 w-3/4 h-3/4">
                      {[...Array(10)].map((_, i) => (
                         <div key={i} className={cn(
                           "bg-white border-2 rounded flex items-center justify-center text-xs font-bold text-[#E0E0E0]",
                           i === 7 ? "border-[#4ADE80] bg-[#F0FDF4] text-[#16A34A] ring-4 ring-[#4ADE80]/20 scale-110 shadow-lg z-10" : "border-[#E0E0E0]"
                         )}>
                            {i === 7 ? 'TARGET' : ''}
                         </div>
                      ))}
                   </div>
                   {/* Path Line */}
                   <svg className="absolute inset-0 w-full h-full pointer-events-none">
                      <path d="M100,400 Q300,400 350,250 T600,150" fill="none" stroke="#1677FF" strokeWidth="4" strokeDasharray="8 4" className="animate-pulse" />
                   </svg>
                </div>
             </div>
          </div>

          {/* Queue List */}
          <div className="col-span-4 bg-white rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col overflow-hidden">
             <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA]">
                <h3 className="font-bold text-[#212121]">Up Next</h3>
             </div>
             <div className="flex-1 overflow-y-auto p-2 space-y-2">
                {[
                   { name: 'Red Apples', qty: 98, loc: 'B-04-01' },
                   { name: 'Carrots', qty: 40, loc: 'A-14-02' },
                   { name: 'Potatoes', qty: 20, loc: 'A-15-01' },
                   { name: 'Fresh Mint', qty: 5, loc: 'C-02-05' },
                   { name: 'Orange Juice', qty: 120, loc: 'D-01-01' },
                   { name: 'Greek Yogurt', qty: 45, loc: 'D-05-03' },
                ].map((item, i) => (
                   <div key={i} className="p-3 bg-white border border-[#E0E0E0] rounded-lg hover:bg-[#F9FAFB] cursor-pointer">
                      <div className="flex justify-between items-start mb-1">
                         <span className="font-bold text-[#212121] text-sm">{item.name}</span>
                         <span className="text-xs font-mono font-bold bg-[#F5F5F5] px-1.5 py-0.5 rounded text-[#616161]">{item.loc}</span>
                      </div>
                      <div className="text-xs text-[#757575]">{item.qty} Units waiting</div>
                   </div>
                ))}
             </div>
          </div>
       </div>
    </div>
  );
}

// --- Inter-Store Transfers Tab ---

function TransfersTab() {
  return (
    <div className="space-y-6">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[600px]">
          {/* Incoming Transfers List */}
          <div className="bg-white rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col overflow-hidden">
             <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA] flex justify-between items-center">
                <h3 className="font-bold text-[#212121]">Scheduled Transfers</h3>
                <button className="text-[#1677FF] text-xs font-bold hover:underline">Sync Data</button>
             </div>
             <div className="flex-1 overflow-y-auto">
                <table className="w-full text-left text-sm">
                   <thead className="bg-[#FAFAFA] text-[#757575] border-b border-[#E0E0E0]">
                      <tr>
                         <th className="px-4 py-3 font-medium">Transfer ID</th>
                         <th className="px-4 py-3 font-medium">Origin Store</th>
                         <th className="px-4 py-3 font-medium">ETA</th>
                         <th className="px-4 py-3 font-medium">Status</th>
                         <th className="px-4 py-3 font-medium">Action</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-[#F0F0F0]">
                      {[
                         { id: 'TRF-1001', origin: 'Downtown Hub', eta: '10:45 AM', status: 'In Transit' },
                         { id: 'TRF-1002', origin: 'North Warehouse', eta: '02:00 PM', status: 'Scheduled' },
                         { id: 'TRF-1003', origin: 'West Outlet', eta: 'Arrived', status: 'Docked' },
                         { id: 'TRF-1004', origin: 'Central Depot', eta: 'Tomorrow', status: 'Pending' },
                      ].map((trf, i) => (
                         <tr key={i} className="hover:bg-[#F9FAFB]">
                            <td className="px-4 py-3 font-medium text-[#212121]">{trf.id}</td>
                            <td className="px-4 py-3 text-[#616161]">{trf.origin}</td>
                            <td className="px-4 py-3 text-[#616161]">{trf.eta}</td>
                            <td className="px-4 py-3">
                               <span className={cn(
                                 "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                                 trf.status === 'In Transit' ? "bg-[#E6F7FF] text-[#1677FF]" :
                                 trf.status === 'Docked' ? "bg-[#F0FDF4] text-[#16A34A]" : "bg-[#F5F5F5] text-[#757575]"
                               )}>
                                  {trf.status}
                               </span>
                            </td>
                            <td className="px-4 py-3">
                               <button className="p-1 hover:bg-[#E0E0E0] rounded text-[#616161]">
                                  <ChevronRight size={16} />
                               </button>
                            </td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </div>

          {/* Active Transfer Detail / Tracking */}
          <div className="flex flex-col gap-6">
             <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm flex-1">
                <h3 className="font-bold text-[#212121] mb-4 flex items-center gap-2">
                   <Truck size={18} /> Live Transit Tracking
                </h3>
                <div className="bg-[#FAFAFA] rounded-lg border border-[#E0E0E0] p-4 h-64 flex items-center justify-center relative mb-4">
                   {/* Mock Map View */}
                   <div className="absolute inset-0 p-4">
                      <div className="w-full h-full border-2 border-dashed border-[#E0E0E0] rounded flex items-center justify-center text-[#E0E0E0]">
                         Map Visualization
                      </div>
                      <div className="absolute top-1/2 left-1/4 w-3 h-3 bg-[#1677FF] rounded-full shadow ring-4 ring-[#1677FF]/20" />
                      <div className="absolute top-1/2 left-3/4 w-3 h-3 bg-[#212121] rounded-full" />
                      <div className="absolute top-1/2 left-1/4 right-1/4 h-0.5 bg-[#1677FF] border-t border-dashed" />
                   </div>
                   <div className="z-10 bg-white shadow-lg rounded-lg p-3 text-sm">
                      <div className="font-bold text-[#212121]">Transfer #TRF-1001</div>
                      <div className="text-[#1677FF] font-bold">15 mins away</div>
                      <div className="text-xs text-[#757575]">Driver: John D.</div>
                   </div>
                </div>

                <div className="space-y-4">
                   <div className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg border border-[#E0E0E0]">
                      <div>
                         <div className="text-xs font-bold text-[#757575] uppercase">Total Items</div>
                         <div className="font-bold text-[#212121]">450 Units</div>
                      </div>
                      <div className="h-8 w-px bg-[#E0E0E0]" />
                      <div>
                         <div className="text-xs font-bold text-[#757575] uppercase">Discrepancy Check</div>
                         <div className="font-bold text-[#1677FF]">Pending</div>
                      </div>
                      <div className="h-8 w-px bg-[#E0E0E0]" />
                      <div>
                         <div className="text-xs font-bold text-[#757575] uppercase">Condition</div>
                         <div className="font-bold text-[#22C55E]">Good</div>
                      </div>
                   </div>
                   
                   <button className="w-full py-3 bg-[#212121] text-white rounded-lg font-bold hover:bg-black transition-colors flex items-center justify-center gap-2">
                      <ShieldAlert size={16} /> Log Inbound Damage
                   </button>
                </div>
             </div>
             
             {/* Reconciliation Quick Log */}
             <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm">
                <h4 className="font-bold text-[#212121] mb-3">Reconciliation Log</h4>
                <div className="space-y-2 text-sm">
                   <div className="flex justify-between items-center text-[#616161]">
                      <span>TRF-0992: Missing 2x Crates</span>
                      <span className="text-[#EF4444] text-xs font-bold">UNRESOLVED</span>
                   </div>
                   <div className="flex justify-between items-center text-[#616161]">
                      <span>TRF-0985: Damaged Pallet</span>
                      <span className="text-[#22C55E] text-xs font-bold">RESOLVED</span>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
}