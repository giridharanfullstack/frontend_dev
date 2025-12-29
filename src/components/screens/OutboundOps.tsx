import React, { useState } from 'react';
import { 
  Bike, Truck, Clock, AlertTriangle, CheckCircle2, 
  MapPin, User, ArrowRight, Package, Search, Filter,
  Share2, ClipboardList, Timer, Navigation
} from 'lucide-react';
import { cn } from "../../lib/utils";
import { PageHeader } from '../ui/page-header';
import { EmptyState, LoadingState } from '../ui/ux-components';

export function OutboundOps() {
  const [activeTab, setActiveTab] = useState<'dispatch' | 'transfers'>('dispatch');

  return (
    <div className="space-y-6">
      {/* Page Header with Breadcrumbs */}
      <PageHeader
        title="Outbound Operations"
        subtitle="Manage rider dispatch, fleet coordination, and store-to-store transfers."
        actions={
          <div className="flex gap-4">
            <div className="bg-white px-4 py-2 rounded-lg border border-[#E0E0E0] shadow-sm flex items-center gap-3">
              <div className="p-2 bg-[#E6F7FF] text-[#1677FF] rounded-lg">
                <Bike size={20} />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-[#757575]">Active Riders</div>
                <div className="font-bold text-[#212121]">18 Online</div>
              </div>
            </div>
            <div className="bg-white px-4 py-2 rounded-lg border border-[#E0E0E0] shadow-sm flex items-center gap-3">
              <div className="p-2 bg-[#FFF7E6] text-[#D46B08] rounded-lg">
                <Share2 size={20} />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-[#757575]">Transfer Reqs</div>
                <div className="font-bold text-[#212121]">5 Pending</div>
              </div>
            </div>
          </div>
        }
      />

      {/* Tabs Navigation */}
      <div className="flex items-center gap-1 border-b border-[#E0E0E0] mb-6 overflow-x-auto">
        <TabButton id="dispatch" label="Dispatch Queue" icon={Navigation} active={activeTab} onClick={setActiveTab} />
        <TabButton id="transfers" label="Inter-Store Transfers" icon={Truck} active={activeTab} onClick={setActiveTab} />
      </div>

      {/* Main Content Area */}
      <div className="min-h-[500px]">
        {activeTab === 'dispatch' && <DispatchTab />}
        {activeTab === 'transfers' && <OutboundTransfersTab />}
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

// --- Dispatch Queue Tab ---

function DispatchTab() {
  const dispatchQueue = [
    { id: 'DSP-8821', rider: 'Ahmed K.', status: 'assigned', orders: 2, eta: '5m', type: 'Batch' },
    { id: 'DSP-8822', rider: 'Waiting...', status: 'waiting', orders: 1, eta: '-', type: 'Single' },
    { id: 'DSP-8823', rider: 'Sarah M.', status: 'delayed', orders: 1, eta: '12m', type: 'Single' },
    { id: 'DSP-8824', rider: 'Mike L.', status: 'assigned', orders: 3, eta: '2m', type: 'Batch' },
  ];

  return (
    <div className="grid grid-cols-12 gap-6 h-[600px]">
       {/* Left: Dispatch Lists */}
       <div className="col-span-12 md:col-span-8 bg-white rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA] flex justify-between items-center">
             <h3 className="font-bold text-[#212121]">Ready for Dispatch</h3>
             <div className="flex gap-2">
                <span className="text-xs font-bold text-[#1677FF] bg-[#E6F7FF] px-2 py-1 rounded">Auto-Dispatch ON</span>
             </div>
          </div>
          
          {/* Rider Status Bar */}
          <div className="grid grid-cols-3 gap-1 p-4 bg-[#F5F5F5] border-b border-[#E0E0E0]">
             <div className="bg-white p-3 rounded-lg border border-[#E0E0E0] flex items-center justify-between">
                <span className="text-xs font-bold text-[#757575]">Waiting Riders</span>
                <span className="text-lg font-bold text-[#212121]">5</span>
             </div>
             <div className="bg-white p-3 rounded-lg border border-[#E0E0E0] flex items-center justify-between">
                <span className="text-xs font-bold text-[#757575]">In Transit</span>
                <span className="text-lg font-bold text-[#1677FF]">12</span>
             </div>
             <div className="bg-white p-3 rounded-lg border border-[#E0E0E0] flex items-center justify-between">
                <span className="text-xs font-bold text-[#757575]">Store Delays</span>
                <span className="text-lg font-bold text-[#EF4444]">2</span>
             </div>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-2">
             {dispatchQueue.map(item => (
                <div key={item.id} className="p-4 bg-white border border-[#E0E0E0] rounded-lg hover:shadow-sm transition-shadow">
                   <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                         <div className={cn(
                           "w-10 h-10 rounded-full flex items-center justify-center text-white",
                           item.status === 'assigned' ? "bg-[#212121]" :
                           item.status === 'waiting' ? "bg-[#F59E0B]" : "bg-[#EF4444]"
                         )}>
                            <Bike size={20} />
                         </div>
                         <div>
                            <div className="font-bold text-[#212121]">{item.id}</div>
                            <div className={cn(
                              "text-xs font-bold",
                              item.status === 'waiting' ? "text-[#D97706] animate-pulse" : "text-[#616161]"
                            )}>
                               {item.rider}
                            </div>
                         </div>
                      </div>
                      <div className="text-right">
                         <span className={cn(
                           "px-2 py-1 rounded text-[10px] font-bold uppercase block mb-1",
                           item.status === 'assigned' ? "bg-[#E6F7FF] text-[#1677FF]" :
                           item.status === 'waiting' ? "bg-[#FFF7E6] text-[#D46B08]" : "bg-[#FEE2E2] text-[#EF4444]"
                         )}>
                            {item.status}
                         </span>
                         <span className="text-xs text-[#757575]">ETA: {item.eta}</span>
                      </div>
                   </div>

                   <div className="flex items-center gap-4 text-xs text-[#616161] bg-[#FAFAFA] p-2 rounded">
                      <div className="flex items-center gap-1">
                         <Package size={14} /> {item.orders} Orders
                      </div>
                      <div className="flex items-center gap-1">
                         <Share2 size={14} /> {item.type}
                      </div>
                      {item.status === 'delayed' && (
                         <div className="flex items-center gap-1 text-[#EF4444] font-bold">
                            <AlertTriangle size={14} /> Store Delay (&gt;5m)
                         </div>
                      )}
                   </div>
                </div>
             ))}
          </div>
       </div>

       {/* Right: Map & Actions */}
       <div className="col-span-12 md:col-span-4 flex flex-col gap-6">
          <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm flex-1 flex flex-col">
             <h3 className="font-bold text-[#212121] mb-4 flex items-center gap-2">
                <MapPin size={18} /> Rider Map
             </h3>
             <div className="bg-[#F5F5F5] rounded-lg border border-[#E0E0E0] flex-1 relative flex items-center justify-center overflow-hidden mb-4">
                {/* Mock Map */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#212121_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                   <div className="w-6 h-6 bg-[#1677FF] rounded-full border-4 border-white shadow-lg animate-pulse" />
                </div>
                {/* Rider Markers */}
                <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-[#212121] rounded-full border-2 border-white shadow" />
                <div className="absolute bottom-1/4 right-1/3 w-4 h-4 bg-[#212121] rounded-full border-2 border-white shadow" />
                <div className="absolute top-1/3 right-1/4 w-4 h-4 bg-[#F59E0B] rounded-full border-2 border-white shadow" />
             </div>
             
             <div className="space-y-3">
                <button className="w-full py-3 bg-[#212121] text-white rounded-lg font-bold hover:bg-black transition-colors flex items-center justify-center gap-2 shadow-md">
                   <Navigation size={16} /> Batch Dispatch (3)
                </button>
                <button className="w-full py-3 bg-white border border-[#E0E0E0] text-[#212121] rounded-lg font-bold hover:bg-[#F5F5F5] transition-colors flex items-center justify-center gap-2">
                   <User size={16} /> Manually Assign Rider
                </button>
             </div>
          </div>
       </div>
    </div>
  );
}

// --- Outbound Transfers Tab ---

function OutboundTransfersTab() {
  return (
    <div className="space-y-6">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[600px]">
          {/* Requests Queue */}
          <div className="bg-white rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col overflow-hidden">
             <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA] flex justify-between items-center">
                <h3 className="font-bold text-[#212121]">Stock Requests</h3>
                <span className="bg-[#E6F7FF] text-[#1677FF] text-xs font-bold px-2 py-0.5 rounded-full">5 New</span>
             </div>
             <div className="flex-1 overflow-y-auto p-2 space-y-2">
                {[
                   { id: 'REQ-101', store: 'Downtown Hub', items: 24, priority: 'High', sla: '2h remaining' },
                   { id: 'REQ-102', store: 'West Outlet', items: 150, priority: 'Normal', sla: '4h remaining' },
                   { id: 'REQ-103', store: 'North Warehouse', items: 12, priority: 'Critical', sla: '30m remaining' },
                ].map((req, i) => (
                   <div key={i} className="p-4 bg-white border border-[#E0E0E0] rounded-lg hover:shadow-md transition-shadow group cursor-pointer">
                      <div className="flex justify-between items-start mb-3">
                         <div>
                            <div className="font-bold text-[#212121] text-sm">{req.store}</div>
                            <div className="text-xs text-[#757575]">{req.id}</div>
                         </div>
                         <span className={cn(
                           "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                           req.priority === 'Critical' ? "bg-[#FEE2E2] text-[#EF4444]" :
                           req.priority === 'High' ? "bg-[#FFF7E6] text-[#D46B08]" : "bg-[#F0FDF4] text-[#16A34A]"
                         )}>
                            {req.priority}
                         </span>
                      </div>
                      
                      <div className="flex items-center gap-4 text-xs text-[#616161] mb-3">
                         <div className="flex items-center gap-1"><Package size={14}/> {req.items} items</div>
                         <div className="flex items-center gap-1 font-bold text-[#212121]"><Timer size={14}/> {req.sla}</div>
                      </div>

                      <div className="flex gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                         <button className="flex-1 py-1.5 bg-[#212121] text-white rounded text-xs font-bold hover:bg-black">Approve</button>
                         <button className="flex-1 py-1.5 bg-white border border-[#E0E0E0] text-[#616161] rounded text-xs font-bold hover:bg-[#F5F5F5]">Reject</button>
                      </div>
                   </div>
                ))}
             </div>
          </div>

          {/* Transfer Fulfillment Tracker */}
          <div className="flex flex-col gap-6">
             <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm flex-1">
                <h3 className="font-bold text-[#212121] mb-6 flex items-center gap-2">
                   <ClipboardList size={18} /> Pick & Pack for Transfer
                </h3>
                
                {/* Active Transfer */}
                <div className="bg-[#FAFAFA] border border-[#E0E0E0] rounded-lg p-5 mb-6 relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-2 bg-[#E6F7FF] rounded-bl-lg text-[#1677FF] font-bold text-[10px] uppercase">
                      In Progress
                   </div>
                   <div className="mb-4">
                      <div className="text-xs font-bold text-[#757575] uppercase">Processing</div>
                      <div className="text-xl font-bold text-[#212121]">REQ-103 (North Warehouse)</div>
                   </div>
                   
                   <div className="space-y-4">
                      <div>
                         <div className="flex justify-between text-xs mb-1">
                            <span>Picking Items</span>
                            <span className="font-bold">8/12 Picked</span>
                         </div>
                         <div className="w-full bg-[#E0E0E0] h-2 rounded-full overflow-hidden">
                            <div className="bg-[#1677FF] w-[66%] h-full rounded-full" />
                         </div>
                      </div>
                      
                      <div className="flex gap-3">
                         <div className="flex-1 p-2 bg-white rounded border border-[#E0E0E0] text-center">
                            <div className="text-[10px] text-[#757575]">Picker</div>
                            <div className="font-bold text-[#212121]">Sarah L.</div>
                         </div>
                         <div className="flex-1 p-2 bg-white rounded border border-[#E0E0E0] text-center">
                            <div className="text-[10px] text-[#757575]">Vehicle</div>
                            <div className="font-bold text-[#212121]">Van-04</div>
                         </div>
                      </div>
                   </div>
                </div>

                {/* SLA Summary */}
                <div className="bg-white rounded-lg border border-[#E0E0E0] p-4">
                   <h4 className="font-bold text-[#212121] text-sm mb-3">Today's Transfer SLA</h4>
                   <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-[#616161]">On-Time Dispatch</span>
                      <span className="text-xs font-bold text-[#22C55E]">94%</span>
                   </div>
                   <div className="flex items-center justify-between">
                      <span className="text-xs text-[#616161]">Avg Prep Time</span>
                      <span className="text-xs font-bold text-[#212121]">18m</span>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
}