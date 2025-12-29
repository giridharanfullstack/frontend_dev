import React, { useState } from 'react';
import { 
  Printer, Upload, FileText, RefreshCw, Power, Settings, 
  Search, Download, AlertTriangle, CheckCircle2, History,
  Database, Server, Shield, Cloud
} from 'lucide-react';
import { cn } from "../../lib/utils";
import { PageHeader } from '../ui/page-header';
import { toast } from 'sonner';

export function Utilities() {
  const [activeTab, setActiveTab] = useState<'tools' | 'system' | 'logs'>('tools');

  return (
    <div className="space-y-6">
      <PageHeader
        title="Utilities & Settings"
        subtitle="System tools, hardware configuration, and audit trails"
        actions={
          <button 
            onClick={() => toast.info('Opening settings...')}
            className="px-4 py-2 bg-white border border-[#E0E0E0] text-[#212121] font-medium rounded-lg hover:bg-[#F5F5F5] flex items-center gap-2"
          >
            <Settings size={16} />
            Settings
          </button>
        }
      />

      {/* Tabs Navigation */}
      <div className="flex items-center gap-1 border-b border-[#E0E0E0] mb-6 overflow-x-auto">
        <TabButton id="tools" label="Operational Tools" icon={Printer} active={activeTab} onClick={setActiveTab} />
        <TabButton id="system" label="System Status" icon={Server} active={activeTab} onClick={setActiveTab} />
        <TabButton id="logs" label="Audit Logs" icon={History} active={activeTab} onClick={setActiveTab} />
      </div>

      {/* Main Content Area */}
      <div className="min-h-[500px]">
        {activeTab === 'tools' && <OperationalTools />}
        {activeTab === 'system' && <SystemStatus />}
        {activeTab === 'logs' && <AuditLogs />}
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

function StoreModeControl() {
   const [mode, setMode] = useState<'online' | 'pause' | 'maintenance'>('online');

   return (
      <div className="bg-white border border-[#E0E0E0] p-1.5 rounded-lg shadow-sm flex items-center gap-1">
         <button 
            onClick={() => setMode('online')}
            className={cn(
               "px-3 py-1.5 rounded text-xs font-bold flex items-center gap-2 transition-all",
               mode === 'online' ? "bg-[#DCFCE7] text-[#16A34A] shadow-sm" : "text-[#757575] hover:bg-[#F5F5F5]"
            )}
         >
            <div className={cn("w-2 h-2 rounded-full", mode === 'online' ? "bg-[#16A34A]" : "bg-[#E0E0E0]")} />
            Online
         </button>
         <button 
            onClick={() => setMode('pause')}
            className={cn(
               "px-3 py-1.5 rounded text-xs font-bold flex items-center gap-2 transition-all",
               mode === 'pause' ? "bg-[#FEF3C7] text-[#D97706] shadow-sm" : "text-[#757575] hover:bg-[#F5F5F5]"
            )}
         >
            <div className={cn("w-2 h-2 rounded-full", mode === 'pause' ? "bg-[#D97706]" : "bg-[#E0E0E0]")} />
            Paused
         </button>
         <button 
            onClick={() => setMode('maintenance')}
            className={cn(
               "px-3 py-1.5 rounded text-xs font-bold flex items-center gap-2 transition-all",
               mode === 'maintenance' ? "bg-[#F3F4F6] text-[#4B5563] shadow-sm" : "text-[#757575] hover:bg-[#F5F5F5]"
            )}
         >
            <div className={cn("w-2 h-2 rounded-full", mode === 'maintenance' ? "bg-[#4B5563]" : "bg-[#E0E0E0]")} />
            Maintenance
         </button>
      </div>
   )
}

// --- Operational Tools Tab ---

function OperationalTools() {
   return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         {/* Label Printing Module */}
         <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm">
            <div className="flex items-start gap-4 mb-6">
               <div className="p-3 bg-[#E6F7FF] text-[#1677FF] rounded-lg">
                  <Printer size={24} />
               </div>
               <div>
                  <h3 className="text-lg font-bold text-[#212121]">Label Manager</h3>
                  <p className="text-sm text-[#757575]">Reprint SKU barcodes and shelf tags.</p>
               </div>
            </div>
            
            <div className="space-y-4">
               <div>
                  <label className="text-xs font-bold text-[#616161] uppercase mb-1 block">Search SKU / Bin</label>
                  <div className="relative">
                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9E9E9E]" size={16} />
                     <input 
                        type="text" 
                        placeholder="e.g. SKU-9921 or Bin A-12" 
                        className="w-full pl-10 pr-4 py-2 border border-[#E0E0E0] rounded-lg text-sm focus:border-[#1677FF] focus:outline-none"
                     />
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label className="text-xs font-bold text-[#616161] uppercase mb-1 block">Label Type</label>
                     <select className="w-full px-3 py-2 border border-[#E0E0E0] rounded-lg text-sm focus:border-[#1677FF] focus:outline-none bg-white">
                        <option>Item Barcode (Standard)</option>
                        <option>Shelf Edge Label</option>
                        <option>Bin Location Tag</option>
                        <option>Pallet ID</option>
                     </select>
                  </div>
                  <div>
                     <label className="text-xs font-bold text-[#616161] uppercase mb-1 block">Quantity</label>
                     <input 
                        type="number" 
                        defaultValue={1}
                        className="w-full px-3 py-2 border border-[#E0E0E0] rounded-lg text-sm focus:border-[#1677FF] focus:outline-none"
                     />
                  </div>
               </div>

               <button className="w-full py-2.5 bg-[#212121] text-white rounded-lg font-bold text-sm hover:bg-[#424242] flex items-center justify-center gap-2">
                  <Printer size={16} /> Generate & Print
               </button>
            </div>
         </div>

         {/* Bulk SKU Upload */}
         <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm">
            <div className="flex items-start gap-4 mb-6">
               <div className="p-3 bg-[#F0FDF4] text-[#16A34A] rounded-lg">
                  <Database size={24} />
               </div>
               <div>
                  <h3 className="text-lg font-bold text-[#212121]">Bulk SKU Upload</h3>
                  <p className="text-sm text-[#757575]">Update inventory via CSV/Excel.</p>
               </div>
            </div>

            <div className="border-2 border-dashed border-[#E0E0E0] rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-[#FAFAFA] transition-colors cursor-pointer group">
               <div className="p-4 bg-[#F5F5F5] rounded-full text-[#9E9E9E] group-hover:bg-[#E6F7FF] group-hover:text-[#1677FF] transition-colors mb-3">
                  <Upload size={24} />
               </div>
               <h4 className="font-bold text-[#212121] mb-1">Click to upload or drag & drop</h4>
               <p className="text-xs text-[#757575] max-w-[200px]">
                  Supported formats: .CSV, .XLSX. Max file size: 10MB.
               </p>
            </div>

            <div className="mt-4 flex justify-between items-center">
               <button className="text-xs font-bold text-[#1677FF] flex items-center gap-1 hover:underline">
                  <Download size={12} /> Download Template
               </button>
               <span className="text-[10px] text-[#9E9E9E]">Last upload: Yesterday, 14:30</span>
            </div>
         </div>
      </div>
   )
}

// --- System Status Tab ---

function SystemStatus() {
   return (
      <div className="space-y-6">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatusCard 
               title="Inventory Sync" 
               status="Operational" 
               latency="45ms" 
               icon={Cloud} 
               color="text-[#16A34A]" 
               bg="bg-[#DCFCE7]" 
            />
            <StatusCard 
               title="Order Service" 
               status="Degraded" 
               latency="850ms" 
               icon={Server} 
               color="text-[#F59E0B]" 
               bg="bg-[#FEF3C7]" 
            />
            <StatusCard 
               title="User Auth" 
               status="Operational" 
               latency="22ms" 
               icon={Shield} 
               color="text-[#1677FF]" 
               bg="bg-[#E6F7FF]" 
            />
         </div>

         <div className="bg-white rounded-xl border border-[#E0E0E0] shadow-sm p-6">
            <h3 className="font-bold text-[#212121] mb-6">Synchronization Diagnostics</h3>
            
            <div className="space-y-6">
               <div className="flex items-center justify-between p-4 border border-[#F0F0F0] rounded-lg bg-[#FAFAFA]">
                  <div className="flex items-center gap-4">
                     <div className="p-2 bg-white border border-[#E0E0E0] rounded-lg">
                        <Database size={20} className="text-[#616161]" />
                     </div>
                     <div>
                        <div className="text-sm font-bold text-[#212121]">Main Database Re-index</div>
                        <div className="text-xs text-[#757575]">Last run: 4 hours ago</div>
                     </div>
                  </div>
                  <button className="px-3 py-1.5 border border-[#E0E0E0] bg-white text-[#212121] rounded text-xs font-bold hover:bg-[#F5F5F5]">
                     Run Check
                  </button>
               </div>

               <div className="flex items-center justify-between p-4 border border-[#F0F0F0] rounded-lg bg-[#FAFAFA]">
                  <div className="flex items-center gap-4">
                     <div className="p-2 bg-white border border-[#E0E0E0] rounded-lg">
                        <RefreshCw size={20} className="text-[#616161]" />
                     </div>
                     <div>
                        <div className="text-sm font-bold text-[#212121]">Force Global Sync</div>
                        <div className="text-xs text-[#757575]">Push all local changes to cloud</div>
                     </div>
                  </div>
                  <button className="px-3 py-1.5 bg-[#1677FF] text-white rounded text-xs font-bold hover:bg-[#409EFF]">
                     Sync Now
                  </button>
               </div>
            </div>
         </div>
      </div>
   )
}

function StatusCard({ title, status, latency, icon: Icon, color, bg }: any) {
   return (
      <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm flex items-center justify-between">
         <div>
            <h4 className="text-[#757575] text-xs font-bold uppercase tracking-wider">{title}</h4>
            <div className="flex items-center gap-2 mt-1">
               <div className={cn("w-2 h-2 rounded-full", status === 'Operational' ? "bg-[#16A34A]" : status === 'Degraded' ? "bg-[#F59E0B]" : "bg-[#EF4444]")} />
               <span className="font-bold text-[#212121]">{status}</span>
            </div>
            <p className="text-xs text-[#9E9E9E] mt-1">{latency} latency</p>
         </div>
         <div className={cn("p-3 rounded-full", bg, color)}>
            <Icon size={24} />
         </div>
      </div>
   )
}

// --- Audit Logs Tab ---

function AuditLogs() {
   return (
      <div className="bg-white rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col overflow-hidden h-[600px]">
         <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA] flex items-center justify-between">
            <h3 className="font-bold text-[#212121]">System Audit Trail</h3>
            <div className="flex gap-2">
               <button className="px-3 py-1.5 border border-[#E0E0E0] rounded text-xs font-bold bg-white text-[#212121] hover:bg-[#F5F5F5]">
                  Export CSV
               </button>
            </div>
         </div>
         <div className="flex-1 overflow-auto">
            <table className="w-full text-left text-sm">
               <thead className="bg-[#FAFAFA] text-[#757575] border-b border-[#E0E0E0]">
                  <tr>
                     <th className="px-6 py-3 font-medium">Timestamp</th>
                     <th className="px-6 py-3 font-medium">User</th>
                     <th className="px-6 py-3 font-medium">Module</th>
                     <th className="px-6 py-3 font-medium">Action</th>
                     <th className="px-6 py-3 font-medium">Details</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-[#F0F0F0]">
                  {[
                     { time: '10:45:02', user: 'Admin (System)', mod: 'Inventory', action: 'Auto-Replenish', details: 'Triggered for Zone B' },
                     { time: '10:42:12', user: 'Sarah C.', mod: 'Picking', action: 'Override Price', details: 'Approved ₹2.50 variance' },
                     { time: '10:30:55', user: 'Mike M.', mod: 'Auth', action: 'Login Failed', details: 'Invalid password attempt (3x)' },
                     { time: '10:15:00', user: 'Manager D.', mod: 'Settings', action: 'Store Mode', details: 'Changed to ONLINE' },
                     { time: '09:55:22', user: 'System', mod: 'Sync', action: 'Data Push', details: '450 records updated' },
                  ].map((log, i) => (
                     <tr key={i} className="hover:bg-[#F9FAFB]">
                        <td className="px-6 py-3 text-[#616161] font-mono text-xs">{log.time}</td>
                        <td className="px-6 py-3 font-medium text-[#212121]">{log.user}</td>
                        <td className="px-6 py-3 text-[#616161]">
                           <span className="px-2 py-0.5 bg-[#F5F5F5] rounded text-[10px] font-bold uppercase">{log.mod}</span>
                        </td>
                        <td className="px-6 py-3 font-bold text-[#212121]">{log.action}</td>
                        <td className="px-6 py-3 text-[#616161]">{log.details}</td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
   )
}