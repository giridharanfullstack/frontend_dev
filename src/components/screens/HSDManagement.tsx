import React, { useState } from 'react';
import { 
  Smartphone, Battery, Wifi, AlertTriangle, RefreshCw, Lock, 
  Search, Filter, Activity, ScanLine, RotateCcw, UserPlus, 
  FileText, CheckCircle2, XCircle, ChevronRight, Tablet, MapPin,
  Plus
} from 'lucide-react';
import { cn } from "../../lib/utils";
import { PageHeader } from '../ui/page-header';
import { toast } from 'sonner@2.0.3';

export function HSDManagement() {
  const [activeTab, setActiveTab] = useState<'fleet' | 'live' | 'logs' | 'issues'>('fleet');

  return (
    <div className="space-y-6">
      <PageHeader
        title="HSD Device Management"
        subtitle="Manage handheld fleet, monitor live scan sessions, and track hardware issues"
        actions={
          <button 
            onClick={() => toast.info('Registering new device...')}
            className="px-4 py-2 bg-[#16A34A] text-white font-medium rounded-lg hover:bg-[#15803D] flex items-center gap-2"
          >
            <Plus size={16} />
            Register Device
          </button>
        }
      />
      {/* Tabs Navigation */}
      <div className="flex items-center gap-1 border-b border-[#E0E0E0] mb-6 overflow-x-auto">
        <TabButton id="fleet" label="Fleet Overview" icon={Tablet} active={activeTab} onClick={setActiveTab} />
        <TabButton id="live" label="Live Sessions (Scan/QC)" icon={ScanLine} active={activeTab} onClick={setActiveTab} />
        <TabButton id="issues" label="Issue Tracker" icon={AlertTriangle} active={activeTab} onClick={setActiveTab} />
        <TabButton id="logs" label="HSD Logs" icon={FileText} active={activeTab} onClick={setActiveTab} />
      </div>

      {/* Main Content Area */}
      <div className="min-h-[500px]">
        {activeTab === 'fleet' && <FleetOverview />}
        {activeTab === 'live' && <LiveSessions />}
        {activeTab === 'issues' && <IssueTracker />}
        {activeTab === 'logs' && <HSDLogs />}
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

// --- Fleet Overview Tab ---

function FleetOverview() {
   const devices = [
    { id: 'HSD-001', user: 'Sarah C.', status: 'Online', battery: 85, signal: 'Strong', lastSync: 'Just now', type: 'Picker' },
    { id: 'HSD-002', user: 'Kyle R.', status: 'Online', battery: 42, signal: 'Good', lastSync: '1m ago', type: 'Packer' },
    { id: 'HSD-003', user: '-', status: 'Charging', battery: 98, signal: '-', lastSync: '15m ago', type: 'Spare' },
    { id: 'HSD-004', user: 'John D.', status: 'Offline', battery: 12, signal: 'Weak', lastSync: '2h ago', type: 'Rider' },
    { id: 'HSD-005', user: 'Mike M.', status: 'Error', battery: 60, signal: 'No Signal', lastSync: '5m ago', type: 'Picker' },
  ];

  return (
    <div className="space-y-6">
       <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <FleetStatCard title="Online Status" value="18/25" sub="Devices Active" icon={Wifi} color="bg-[#DCFCE7] text-[#16A34A]" />
          <FleetStatCard title="Battery Health" value="4 Low" sub="< 20% Charge" icon={Battery} color="bg-[#FFF7ED] text-[#F59E0B]" />
          <FleetStatCard title="Sync Latency" value="120ms" sub="Avg. Response" icon={RefreshCw} color="bg-[#E6F7FF] text-[#1677FF]" />
          <FleetStatCard title="Device Errors" value="2" sub="Requires Action" icon={AlertTriangle} color="bg-[#FEE2E2] text-[#EF4444]" />
       </div>

       <div className="bg-white border border-[#E0E0E0] rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA] flex justify-between items-center">
          <h3 className="font-bold text-[#212121]">Device Inventory</h3>
          <div className="flex gap-2">
             <button className="px-3 py-1.5 border border-[#E0E0E0] rounded text-xs font-bold bg-white hover:bg-[#F5F5F5] flex items-center gap-2">
                <RotateCcw size={14} /> Reset Selected
             </button>
             <button className="px-3 py-1.5 bg-[#1677FF] text-white rounded text-xs font-bold hover:bg-[#409EFF] flex items-center gap-2">
                <UserPlus size={14} /> Assign Device
             </button>
          </div>
        </div>
        
        <table className="w-full text-left text-sm">
          <thead className="bg-[#FAFAFA] text-[#757575] border-b border-[#E0E0E0]">
            <tr>
              <th className="px-6 py-3 font-medium">Device ID</th>
              <th className="px-6 py-3 font-medium">Assigned To</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium">Battery</th>
              <th className="px-6 py-3 font-medium">Signal</th>
              <th className="px-6 py-3 font-medium">Last Sync</th>
              <th className="px-6 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0F0F0]">
            {devices.map((device) => (
              <tr key={device.id} className="hover:bg-[#F9FAFB] transition-colors">
                <td className="px-6 py-4 font-mono font-medium text-[#212121]">{device.id}</td>
                <td className="px-6 py-4">
                  {device.user !== '-' ? (
                    <div className="flex items-center gap-2">
                       <span className="w-6 h-6 rounded-full bg-[#E0E7FF] text-[#4F46E5] flex items-center justify-center text-xs font-bold">
                         {device.user.charAt(0)}
                       </span>
                       <div>
                          <div className="text-[#212121] font-medium text-xs">{device.user}</div>
                          <div className="text-[10px] text-[#9E9E9E]">{device.type}</div>
                       </div>
                    </div>
                  ) : (
                    <span className="text-[#9E9E9E] italic text-xs">Unassigned</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                    device.status === 'Online' ? "bg-[#DCFCE7] text-[#16A34A]" :
                    device.status === 'Charging' ? "bg-[#E0F2FE] text-[#0284C7]" :
                    device.status === 'Error' ? "bg-[#FEE2E2] text-[#EF4444]" :
                    "bg-[#F3F4F6] text-[#4B5563]"
                  )}>
                    {device.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Battery size={16} className={cn(device.battery < 20 ? "text-[#EF4444]" : "text-[#16A34A]")} />
                    <span className="text-xs font-bold text-[#616161]">{device.battery}%</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                   <Wifi size={16} className={cn(
                      device.signal === 'Strong' ? "text-[#1677FF]" : 
                      device.signal === 'No Signal' ? "text-[#E0E0E0]" : "text-[#F59E0B]"
                   )} />
                </td>
                <td className="px-6 py-4 text-[#616161] text-xs">{device.lastSync}</td>
                <td className="px-6 py-4 text-right flex justify-end gap-2">
                  <button className="p-1.5 text-[#616161] hover:bg-[#F5F5F5] rounded border border-[#E0E0E0]" title="Lock Device">
                    <Lock size={14} />
                  </button>
                  <button className="p-1.5 text-[#616161] hover:bg-[#F5F5F5] rounded border border-[#E0E0E0]" title="Reboot">
                    <RefreshCw size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function FleetStatCard({ title, value, sub, icon: Icon, color }: any) {
   return (
      <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm flex items-center justify-between">
         <div>
            <p className="text-[#757575] text-xs font-bold uppercase tracking-wider">{title}</p>
            <p className="text-2xl font-bold text-[#212121] mt-1">{value}</p>
            <p className="text-[10px] text-[#9E9E9E] mt-0.5">{sub}</p>
         </div>
         <div className={cn("p-3 rounded-lg", color)}>
            <Icon size={20} />
         </div>
      </div>
   )
}

// --- Live Sessions Tab (Scan & Pick Simulator) ---

function LiveSessions() {
   const [selectedDevice, setSelectedDevice] = useState('HSD-001');

   return (
      <div className="grid grid-cols-12 gap-6 h-[600px]">
         {/* Sidebar: Active Sessions */}
         <div className="col-span-12 md:col-span-4 bg-white rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col overflow-hidden">
            <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA]">
               <h3 className="font-bold text-[#212121]">Active Scan Sessions</h3>
            </div>
            <div className="flex-1 overflow-y-auto">
               {[
                  { id: 'HSD-001', user: 'Sarah C.', task: 'Picking #ORD-9921', status: 'Scanning SKU', zone: 'Aisle 4' },
                  { id: 'HSD-002', user: 'Kyle R.', task: 'Packing #ORD-9918', status: 'QC Check', zone: 'Pack Stn 2' },
                  { id: 'HSD-005', user: 'Mike M.', task: 'Cycle Count', status: 'Verifying Shelf', zone: 'Freezer 1' },
               ].map((session, i) => (
                  <div 
                     key={i} 
                     onClick={() => setSelectedDevice(session.id)}
                     className={cn(
                        "p-4 border-b border-[#F0F0F0] cursor-pointer hover:bg-[#F5F5F5] transition-colors",
                        selectedDevice === session.id ? "bg-[#F0F7FF] border-l-4 border-l-[#1677FF]" : ""
                     )}
                  >
                     <div className="flex justify-between items-start mb-1">
                        <span className="font-bold text-[#212121] text-sm">{session.id}</span>
                        <span className="text-[10px] bg-[#E6F7FF] text-[#1677FF] px-1.5 py-0.5 rounded font-bold">{session.status}</span>
                     </div>
                     <div className="text-xs text-[#616161] font-medium mb-1">{session.user}</div>
                     <div className="flex items-center gap-1 text-[10px] text-[#9E9E9E]">
                        <Activity size={12} /> {session.task}
                     </div>
                  </div>
               ))}
            </div>
         </div>

         {/* Main: Device Simulator / Details */}
         <div className="col-span-12 md:col-span-8 space-y-6">
            <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm">
               <div className="flex justify-between items-center mb-6">
                  <div>
                     <h3 className="font-bold text-[#212121] text-lg">Live View: {selectedDevice}</h3>
                     <p className="text-xs text-[#757575]">Mirroring screen for user: Sarah Connor</p>
                  </div>
                  <div className="flex gap-2">
                     <span className="flex items-center gap-1 text-xs font-bold text-[#16A34A] bg-[#DCFCE7] px-2 py-1 rounded">
                        <Wifi size={12} /> Online
                     </span>
                     <span className="flex items-center gap-1 text-xs font-bold text-[#212121] bg-[#F5F5F5] px-2 py-1 rounded">
                        <Battery size={12} /> 85%
                     </span>
                  </div>
               </div>

               {/* Simulated Screen Interface */}
               <div className="bg-[#111827] rounded-xl p-4 max-w-sm mx-auto shadow-xl border-4 border-[#374151]">
                  {/* Status Bar */}
                  <div className="flex justify-between items-center text-[#9CA3AF] text-[10px] mb-4 px-2">
                     <span>09:42 AM</span>
                     <div className="flex gap-1">
                        <Wifi size={10} />
                        <Battery size={10} />
                     </div>
                  </div>

                  {/* App Content */}
                  <div className="bg-[#1F2937] rounded-lg p-4 min-h-[400px] flex flex-col text-white">
                     <div className="flex items-center justify-between mb-4">
                        <span className="text-xs text-gray-400">Order #ORD-9921</span>
                        <span className="text-xs font-bold text-[#34D399]">3/12 Items</span>
                     </div>
                     
                     <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
                        <div className="w-24 h-24 bg-white/10 rounded-lg flex items-center justify-center mb-2">
                           <ScanLine size={48} className="text-[#60A5FA] animate-pulse" />
                        </div>
                        <div>
                           <h4 className="font-bold text-lg">Scan SKU</h4>
                           <p className="text-sm text-gray-400">Avocados (3pk)</p>
                        </div>
                        <div className="bg-red-900/50 text-red-200 text-xs p-2 rounded border border-red-800 w-full">
                           <div className="font-bold mb-1">Alert: Expiry Check</div>
                           Verify expiry {'>'} 3 days
                        </div>
                     </div>

                     <div className="mt-auto space-y-2">
                        <button className="w-full py-3 bg-[#2563EB] rounded font-bold text-sm">Confirm Quantity (1)</button>
                        <button className="w-full py-3 bg-[#374151] rounded font-bold text-sm text-gray-300">Report Issue</button>
                     </div>
                  </div>
               </div>
            </div>

            {/* Recent Actions Log */}
            <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm">
               <h4 className="font-bold text-[#212121] text-sm mb-3">Recent Device Actions</h4>
               <div className="space-y-2">
                  {[
                     { time: '09:41:55', action: 'Scanned SKU-992 (Correct)', type: 'success' },
                     { time: '09:41:30', action: 'Shelf Verification: Aisle 4-B', type: 'info' },
                     { time: '09:40:12', action: 'Alert: Wrong SKU Scanned', type: 'error' },
                  ].map((log, i) => (
                     <div key={i} className="flex items-center gap-3 text-xs p-2 border-b border-[#F0F0F0] last:border-0">
                        <span className="font-mono text-[#9E9E9E]">{log.time}</span>
                        <span className={cn(
                           "w-2 h-2 rounded-full",
                           log.type === 'success' ? "bg-[#16A34A]" : 
                           log.type === 'error' ? "bg-[#EF4444]" : "bg-[#1677FF]"
                        )} />
                        <span className="text-[#212121]">{log.action}</span>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </div>
   );
}

// --- Issue Tracker Tab ---

function IssueTracker() {
   return (
      <div className="grid grid-cols-12 gap-6 h-[600px]">
         <div className="col-span-12 md:col-span-8 bg-white rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col overflow-hidden">
            <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA] flex justify-between items-center">
               <h3 className="font-bold text-[#212121]">Active Issues</h3>
               <button className="px-3 py-1.5 bg-[#EF4444] text-white rounded text-xs font-bold hover:bg-[#DC2626]">
                  Report Fault
               </button>
            </div>
            <table className="w-full text-left text-sm">
               <thead className="bg-[#FAFAFA] text-[#757575] border-b border-[#E0E0E0]">
                  <tr>
                     <th className="px-4 py-3 font-medium">Ticket ID</th>
                     <th className="px-4 py-3 font-medium">Device</th>
                     <th className="px-4 py-3 font-medium">Issue Type</th>
                     <th className="px-4 py-3 font-medium">Description</th>
                     <th className="px-4 py-3 font-medium">Status</th>
                     <th className="px-4 py-3 font-medium">Actions</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-[#F0F0F0]">
                  {[
                     { id: '#T-102', device: 'HSD-004', type: 'Hardware', desc: 'Screen unresponsive / Cracked', status: 'Open' },
                     { id: '#T-101', device: 'HSD-005', type: 'Software', desc: 'App keeps crashing on login', status: 'In Progress' },
                     { id: '#T-099', device: 'HSD-002', type: 'Connectivity', desc: 'Scan Engine not detecting', status: 'Resolved' },
                  ].map((ticket, i) => (
                     <tr key={i} className="hover:bg-[#F9FAFB]">
                        <td className="px-4 py-3 text-[#616161] font-mono text-xs">{ticket.id}</td>
                        <td className="px-4 py-3 font-bold text-[#212121]">{ticket.device}</td>
                        <td className="px-4 py-3 text-[#212121]">{ticket.type}</td>
                        <td className="px-4 py-3 text-[#616161] max-w-[200px] truncate">{ticket.desc}</td>
                        <td className="px-4 py-3">
                           <span className={cn(
                              "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                              ticket.status === 'Open' ? "bg-[#FEE2E2] text-[#EF4444]" : 
                              ticket.status === 'Resolved' ? "bg-[#DCFCE7] text-[#16A34A]" : "bg-[#FEF3C7] text-[#D97706]"
                           )}>
                              {ticket.status}
                           </span>
                        </td>
                        <td className="px-4 py-3 text-[#1677FF] text-xs font-bold cursor-pointer hover:underline">Manage</td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>

         <div className="col-span-12 md:col-span-4 space-y-6">
            <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm">
               <h3 className="font-bold text-[#212121] mb-4">Quick Troubleshooting</h3>
               <div className="space-y-2">
                  <button className="w-full flex items-center justify-between p-3 border border-[#E0E0E0] rounded-lg hover:bg-[#F5F5F5] transition-colors text-left">
                     <div>
                        <div className="text-sm font-bold text-[#212121]">Restart App Service</div>
                        <div className="text-xs text-[#757575]">Fixes most crash loops</div>
                     </div>
                     <RotateCcw size={16} className="text-[#616161]" />
                  </button>
                  <button className="w-full flex items-center justify-between p-3 border border-[#E0E0E0] rounded-lg hover:bg-[#F5F5F5] transition-colors text-left">
                     <div>
                        <div className="text-sm font-bold text-[#212121]">Clear Cache</div>
                        <div className="text-xs text-[#757575]">Free up storage space</div>
                     </div>
                     <RefreshCw size={16} className="text-[#616161]" />
                  </button>
               </div>
            </div>
            
            <div className="bg-[#FFF7ED] p-4 rounded-xl border border-[#FED7AA] shadow-sm">
               <h3 className="font-bold text-[#C2410C] text-sm flex items-center gap-2 mb-2">
                  <AlertTriangle size={16} /> Replacement Request
               </h3>
               <p className="text-xs text-[#9A3412] mb-3">
                  2 devices marked as "Damaged" need replacement units from HQ.
               </p>
               <button className="text-xs font-bold text-[#C2410C] underline hover:text-[#7C2D12]">
                  Create Requisition Order
               </button>
            </div>
         </div>
      </div>
   );
}

// --- HSD Logs Tab ---

function HSDLogs() {
   return (
      <div className="bg-white rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col overflow-hidden h-[600px]">
         <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA] flex items-center gap-4">
            <h3 className="font-bold text-[#212121]">System & Activity Logs</h3>
            <div className="flex gap-2 ml-auto">
               <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#9E9E9E]" size={14} />
                  <input type="text" placeholder="Search logs..." className="pl-8 pr-3 py-1.5 text-xs border border-[#E0E0E0] rounded focus:outline-none" />
               </div>
               <button className="p-1.5 border border-[#E0E0E0] rounded hover:bg-[#F5F5F5] text-[#616161]">
                  <Filter size={16} />
               </button>
            </div>
         </div>
         <div className="flex-1 overflow-auto">
            <table className="w-full text-left text-sm">
               <thead className="bg-[#FAFAFA] text-[#757575] border-b border-[#E0E0E0]">
                  <tr>
                     <th className="px-6 py-3 font-medium">Timestamp</th>
                     <th className="px-6 py-3 font-medium">Device / User</th>
                     <th className="px-6 py-3 font-medium">Event Type</th>
                     <th className="px-6 py-3 font-medium">Details</th>
                     <th className="px-6 py-3 font-medium">Result</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-[#F0F0F0]">
                  {[
                     { time: '10:42:12', dev: 'HSD-001 (Sarah)', type: 'Scan SKU', details: 'Scanned SKU-992 for #ORD-9921', res: 'Success' },
                     { time: '10:41:55', dev: 'HSD-002 (Kyle)', type: 'QC Check', details: 'Weight Mismatch: +15g', res: 'Warning' },
                     { time: '10:40:00', dev: 'HSD-001 (Sarah)', type: 'Shelf Verification', details: 'Scanned Bin A-42', res: 'Success' },
                     { time: '10:35:12', dev: 'HSD-004 (John)', type: 'System', details: 'Battery Critical (5%)', res: 'Alert' },
                     { time: '10:30:05', dev: 'HSD-005 (Mike)', type: 'Error', details: 'Duplicate Scan Detected', res: 'Blocked' },
                  ].map((log, i) => (
                     <tr key={i} className="hover:bg-[#F9FAFB]">
                        <td className="px-6 py-3 text-[#616161] font-mono text-xs">{log.time}</td>
                        <td className="px-6 py-3 text-[#212121] font-medium">{log.dev}</td>
                        <td className="px-6 py-3 text-[#616161]">{log.type}</td>
                        <td className="px-6 py-3 text-[#212121]">{log.details}</td>
                        <td className="px-6 py-3">
                           <span className={cn(
                              "text-xs font-bold",
                              log.res === 'Success' ? "text-[#16A34A]" : 
                              log.res === 'Warning' || log.res === 'Alert' ? "text-[#F59E0B]" : "text-[#EF4444]"
                           )}>
                              {log.res}
                           </span>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
   );
}
