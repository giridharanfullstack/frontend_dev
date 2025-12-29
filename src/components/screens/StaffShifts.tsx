import React, { useState } from 'react';
import { 
  Users, Clock, Zap, Calendar, UserCheck, AlertCircle, 
  Search, Filter, ChevronRight, BarChart2, Briefcase, 
  TrendingUp, AlertTriangle, Star, Shield, MapPin
} from 'lucide-react';
import { cn } from "../../lib/utils";
import { PageHeader } from '../ui/page-header';
import { EmptyState, LoadingState, FilterChip, InlineNotification } from '../ui/ux-components';

export function StaffShifts() {
  const [activeTab, setActiveTab] = useState<'roster' | 'planner' | 'performance'>('roster');

  return (
    <div className="space-y-6">
      {/* Page Header with Breadcrumbs */}
      <PageHeader
        title="Staff & Shift Management"
        subtitle="Manage roster, plan shifts, and track team performance metrics."
        actions={
          <div className="flex gap-4">
            <div className="bg-white px-4 py-2 rounded-lg border border-[#E0E0E0] shadow-sm flex items-center gap-3">
              <div className="p-2 bg-[#E6F7FF] text-[#1677FF] rounded-lg">
                <UserCheck size={20} />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-[#757575]">Active Staff</div>
                <div className="font-bold text-[#212121]">24 Online</div>
              </div>
            </div>
            <div className="bg-white px-4 py-2 rounded-lg border border-[#E0E0E0] shadow-sm flex items-center gap-3">
              <div className="p-2 bg-[#FFF7E6] text-[#D46B08] rounded-lg">
                <AlertTriangle size={20} />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-[#757575]">Absences</div>
                <div className="font-bold text-[#212121]">2 Today</div>
              </div>
            </div>
          </div>
        }
      />

      {/* Tabs Navigation */}
      <div className="flex items-center gap-1 border-b border-[#E0E0E0] mb-6 overflow-x-auto">
        <TabButton id="roster" label="Staff Roster" icon={Users} active={activeTab} onClick={setActiveTab} />
        <TabButton id="planner" label="Shift Planner" icon={Calendar} active={activeTab} onClick={setActiveTab} />
        <TabButton id="performance" label="Performance & KPIs" icon={TrendingUp} active={activeTab} onClick={setActiveTab} />
      </div>

      {/* Main Content Area */}
      <div className="min-h-[500px]">
        {activeTab === 'roster' && <RosterTab />}
        {activeTab === 'planner' && <ShiftPlannerTab />}
        {activeTab === 'performance' && <PerformanceTab />}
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

// --- Roster Tab ---

function RosterTab() {
  const staffList = [
    { id: 'S-101', name: 'Sarah Connor', role: 'Picker', zone: 'Zone A', status: 'Active', shift: '08:00 - 16:00', task: 'Picking #ORD-9921' },
    { id: 'S-102', name: 'Kyle Reese', role: 'Packer', zone: 'Station 2', status: 'Active', shift: '08:00 - 16:00', task: 'Packing #ORD-9918' },
    { id: 'S-103', name: 'John Doe', role: 'Rider', zone: 'Fleet', status: 'Break', shift: '09:00 - 17:00', task: '-' },
    { id: 'S-104', name: 'Jane Smith', role: 'Loader', zone: 'Bay 1', status: 'Active', shift: '10:00 - 18:00', task: 'Loading Truck 4' },
    { id: 'S-105', name: 'Mike Ross', role: 'Supervisor', zone: 'Floor', status: 'Meeting', shift: '07:00 - 15:00', task: 'Morning Huddle' },
    { id: 'S-106', name: 'Linda H.', role: 'Picker', zone: 'Zone B', status: 'Offline', shift: '16:00 - 00:00', task: '-' },
  ];

  return (
    <div className="space-y-6">
       <div className="flex flex-wrap items-center gap-4 bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm">
          <div className="relative flex-1 min-w-[200px]">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9E9E9E]" size={16} />
             <input 
               type="text" 
               placeholder="Search Staff Name or ID..." 
               className="w-full pl-9 pr-4 py-2 text-sm border border-[#E0E0E0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1677FF]" 
             />
          </div>
          <div className="flex gap-2">
             <select className="px-3 py-2 text-sm border border-[#E0E0E0] rounded-lg bg-[#F9FAFB] font-medium text-[#616161]">
                <option>All Roles</option>
                <option>Pickers</option>
                <option>Packers</option>
                <option>Loaders</option>
                <option>Supervisors</option>
             </select>
             <select className="px-3 py-2 text-sm border border-[#E0E0E0] rounded-lg bg-[#F9FAFB] font-medium text-[#616161]">
                <option>All Statuses</option>
                <option>Active</option>
                <option>Break</option>
                <option>Offline</option>
             </select>
          </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {staffList.map((person, i) => (
             <div key={i} className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
                <div className={cn(
                   "absolute top-0 left-0 w-1 h-full",
                   person.status === 'Active' ? "bg-[#22C55E]" : 
                   person.status === 'Break' ? "bg-[#F59E0B]" : 
                   person.status === 'Meeting' ? "bg-[#9333EA]" : "bg-[#9E9E9E]"
                )} />
                
                <div className="pl-3">
                   <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 bg-[#F5F5F5] rounded-full flex items-center justify-center text-[#616161] font-bold">
                            {person.name.charAt(0)}
                         </div>
                         <div>
                            <div className="font-bold text-[#212121]">{person.name}</div>
                            <div className="text-xs text-[#757575]">{person.role} • {person.id}</div>
                         </div>
                      </div>
                      <span className={cn(
                         "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                         person.status === 'Active' ? "bg-[#DCFCE7] text-[#16A34A]" : 
                         person.status === 'Break' ? "bg-[#FEF3C7] text-[#D97706]" : 
                         person.status === 'Meeting' ? "bg-[#F3E8FF] text-[#9333EA]" : "bg-[#F5F5F5] text-[#757575]"
                      )}>
                         {person.status}
                      </span>
                   </div>
                   
                   <div className="grid grid-cols-2 gap-2 mt-4 text-xs">
                      <div className="bg-[#FAFAFA] p-2 rounded border border-[#E0E0E0]">
                         <div className="text-[#9E9E9E] font-bold uppercase text-[10px]">Current Shift</div>
                         <div className="text-[#212121] font-medium">{person.shift}</div>
                      </div>
                      <div className="bg-[#FAFAFA] p-2 rounded border border-[#E0E0E0]">
                         <div className="text-[#9E9E9E] font-bold uppercase text-[10px]">Zone / Station</div>
                         <div className="text-[#212121] font-medium">{person.zone}</div>
                      </div>
                   </div>

                   {person.status === 'Active' && (
                      <div className="mt-3 flex items-center gap-2 text-xs text-[#1677FF] font-medium bg-[#E6F7FF] p-2 rounded">
                         <Briefcase size={12} />
                         Working on: {person.task}
                      </div>
                   )}
                </div>
             </div>
          ))}
       </div>
    </div>
  );
}

// --- Shift Planner Tab ---

function ShiftPlannerTab() {
  return (
    <div className="grid grid-cols-12 gap-6 h-[600px]">
       {/* Left: Planning Tools */}
       <div className="col-span-12 md:col-span-4 flex flex-col gap-6">
          <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm">
             <h3 className="font-bold text-[#212121] mb-4">Daily Reinforcements</h3>
             
             {/* Peak Hour Alert */}
             <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-lg p-3 mb-4">
                <div className="flex items-center gap-2 text-[#B91C1C] font-bold text-sm mb-1">
                   <TrendingUp size={16} /> Peak Hour Alert
                </div>
                <p className="text-xs text-[#7F1D1D] mb-2">Predicted surge at 18:00 - 20:00. 4 extra pickers recommended.</p>
                <button className="w-full py-1.5 bg-white border border-[#FECACA] text-[#B91C1C] text-xs font-bold rounded hover:bg-[#FFF7ED]">
                   Auto-Assign OT Shifts
                </button>
             </div>

             <div className="space-y-3">
                <div className="text-xs font-bold text-[#616161] uppercase">Shift Coverage (Today)</div>
                {[
                   { shift: 'Morning (06-14)', current: 12, target: 12, status: 'ok' },
                   { shift: 'Afternoon (14-22)', current: 14, target: 18, status: 'low' },
                   { shift: 'Night (22-06)', current: 6, target: 6, status: 'ok' },
                ].map((s, i) => (
                   <div key={i} className="flex items-center justify-between p-2 rounded bg-[#FAFAFA] border border-[#E0E0E0]">
                      <span className="text-sm text-[#212121] font-medium">{s.shift}</span>
                      <div className="flex items-center gap-2">
                         <span className={cn(
                            "text-xs font-bold",
                            s.status === 'low' ? "text-[#EF4444]" : "text-[#22C55E]"
                         )}>
                            {s.current}/{s.target} Staff
                         </span>
                         {s.status === 'low' && <AlertCircle size={14} className="text-[#EF4444]" />}
                      </div>
                   </div>
                ))}
             </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm flex-1">
             <h3 className="font-bold text-[#212121] mb-4">Absence Tracker</h3>
             <div className="space-y-3">
                {[
                   { name: 'Tom Hardy', role: 'Packer', reason: 'Sick Leave', type: 'Unplanned' },
                   { name: 'Emily Blunt', role: 'Picker', reason: 'Vacation', type: 'Planned' },
                ].map((ab, i) => (
                   <div key={i} className="flex justify-between items-start p-3 bg-[#F9FAFB] rounded-lg border border-[#E0E0E0]">
                      <div>
                         <div className="font-bold text-[#212121] text-sm">{ab.name}</div>
                         <div className="text-xs text-[#757575]">{ab.role} • {ab.reason}</div>
                      </div>
                      <span className={cn(
                         "text-[10px] font-bold px-1.5 py-0.5 rounded uppercase",
                         ab.type === 'Unplanned' ? "bg-[#FEE2E2] text-[#EF4444]" : "bg-[#E0F2FE] text-[#0284C7]"
                      )}>
                         {ab.type}
                      </span>
                   </div>
                ))}
             </div>
             <button className="w-full mt-4 py-2 border border-[#E0E0E0] rounded-lg text-sm font-bold text-[#616161] hover:bg-[#F5F5F5]">
                + Log Absence
             </button>
          </div>
       </div>

       {/* Right: Weekly Roster View */}
       <div className="col-span-12 md:col-span-8 bg-white rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA] flex justify-between items-center">
             <h3 className="font-bold text-[#212121]">Weekly Roster (Week 42)</h3>
             <div className="flex gap-2">
                <button className="px-3 py-1.5 bg-[#212121] text-white rounded text-xs font-bold hover:bg-black">Publish Roster</button>
             </div>
          </div>
          <div className="flex-1 overflow-auto">
             <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-[#FAFAFA] text-[#757575]">
                   <tr>
                      <th className="p-3 font-medium border-b border-r border-[#E0E0E0] bg-[#F5F5F5] w-48 sticky left-0 z-10">Employee</th>
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                         <th key={day} className="p-3 font-medium border-b border-[#E0E0E0] min-w-[100px] text-center">{day}</th>
                      ))}
                   </tr>
                </thead>
                <tbody className="divide-y divide-[#E0E0E0]">
                   {[
                      { name: 'Sarah Connor', role: 'Picker', shifts: ['M', 'M', 'M', 'O', 'M', 'M', 'O'] },
                      { name: 'Kyle Reese', role: 'Packer', shifts: ['A', 'A', 'A', 'A', 'A', 'O', 'O'] },
                      { name: 'John Doe', role: 'Rider', shifts: ['N', 'N', 'O', 'O', 'N', 'N', 'N'] },
                      { name: 'Jane Smith', role: 'Loader', shifts: ['O', 'M', 'M', 'M', 'M', 'O', 'O'] },
                   ].map((row, i) => (
                      <tr key={i}>
                         <td className="p-3 border-r border-[#E0E0E0] bg-white sticky left-0 font-medium text-[#212121]">
                            {row.name}
                            <div className="text-[10px] text-[#757575] font-normal">{row.role}</div>
                         </td>
                         {row.shifts.map((s, j) => (
                            <td key={j} className="p-2 border-r border-[#E0E0E0] last:border-r-0 text-center">
                               {s !== 'O' ? (
                                  <div className={cn(
                                     "w-full py-1 rounded text-xs font-bold",
                                     s === 'M' ? "bg-[#E0F2FE] text-[#0284C7]" : // Morning
                                     s === 'A' ? "bg-[#FEF3C7] text-[#D97706]" : // Afternoon
                                     "bg-[#F3E8FF] text-[#7E22CE]" // Night
                                  )}>
                                     {s === 'M' ? '06-14' : s === 'A' ? '14-22' : '22-06'}
                                  </div>
                               ) : (
                                  <span className="text-[#E0E0E0] text-xs font-bold">OFF</span>
                               )}
                            </td>
                         ))}
                      </tr>
                   ))}
                </tbody>
             </table>
          </div>
       </div>
    </div>
  );
}

// --- Performance Tab ---

function PerformanceTab() {
  return (
    <div className="space-y-6">
       <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm">
             <div className="text-xs font-bold text-[#757575] uppercase tracking-wider mb-1">Avg Productivity</div>
             <div className="text-2xl font-bold text-[#212121]">112 <span className="text-sm font-medium text-[#757575]">orders/hr</span></div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm">
             <div className="text-xs font-bold text-[#757575] uppercase tracking-wider mb-1">Team Error Rate</div>
             <div className="text-2xl font-bold text-[#22C55E]">0.4%</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm">
             <div className="text-xs font-bold text-[#757575] uppercase tracking-wider mb-1">SLA Breach Impact</div>
             <div className="text-2xl font-bold text-[#F59E0B]">Low</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm">
             <div className="text-xs font-bold text-[#757575] uppercase tracking-wider mb-1">Incentives Paid</div>
             <div className="text-2xl font-bold text-[#1677FF]">₹1,240</div>
          </div>
       </div>

       <div className="grid grid-cols-12 gap-6 h-[500px]">
          {/* Leaderboard */}
          <div className="col-span-12 md:col-span-8 bg-white rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col overflow-hidden">
             <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA] flex justify-between items-center">
                <h3 className="font-bold text-[#212121]">Staff Performance Metrics</h3>
                <div className="flex gap-2 text-sm text-[#757575]">
                   <span>Sort by:</span>
                   <span className="font-bold text-[#212121] cursor-pointer">Productivity</span>
                </div>
             </div>
             <div className="flex-1 overflow-auto">
                <table className="w-full text-left text-sm">
                   <thead className="bg-[#FAFAFA] text-[#757575] border-b border-[#E0E0E0]">
                      <tr>
                         <th className="px-4 py-3 font-medium">Rank</th>
                         <th className="px-4 py-3 font-medium">Employee</th>
                         <th className="px-4 py-3 font-medium">Role</th>
                         <th className="px-4 py-3 font-medium">Productivity</th>
                         <th className="px-4 py-3 font-medium">Error Rate</th>
                         <th className="px-4 py-3 font-medium">SLA Impact</th>
                         <th className="px-4 py-3 font-medium">Incentive</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-[#F0F0F0]">
                      {[
                         { rank: 1, name: 'Kyle Reese', role: 'Packer', prod: '145/hr', error: '0.0%', sla: '99%', inc: 'Eligible', score: 98 },
                         { rank: 2, name: 'Sarah Connor', role: 'Picker', prod: '132/hr', error: '0.1%', sla: '98%', inc: 'Eligible', score: 95 },
                         { rank: 3, name: 'John Doe', role: 'Rider', prod: '22 del/hr', error: '0.0%', sla: '95%', inc: 'Eligible', score: 92 },
                         { rank: 4, name: 'Jane Smith', role: 'Picker', prod: '98/hr', error: '1.2%', sla: '90%', inc: 'At Risk', score: 80 },
                      ].map((row, i) => (
                         <tr key={i} className="hover:bg-[#F9FAFB]">
                            <td className="px-4 py-3 font-bold text-[#212121] w-12">#{row.rank}</td>
                            <td className="px-4 py-3 font-medium text-[#212121]">{row.name}</td>
                            <td className="px-4 py-3 text-[#616161]">{row.role}</td>
                            <td className="px-4 py-3 font-bold">{row.prod}</td>
                            <td className={cn("px-4 py-3 font-bold", parseFloat(row.error) > 1 ? "text-[#EF4444]" : "text-[#22C55E]")}>{row.error}</td>
                            <td className="px-4 py-3 text-[#616161]">{row.sla}</td>
                            <td className="px-4 py-3">
                               <span className={cn(
                                  "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                                  row.inc === 'Eligible' ? "bg-[#DCFCE7] text-[#16A34A]" : "bg-[#FEF3C7] text-[#D97706]"
                               )}>
                                  {row.inc}
                               </span>
                            </td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </div>

          {/* Top Performer Card */}
          <div className="col-span-12 md:col-span-4 flex flex-col gap-6">
             <div className="bg-gradient-to-br from-[#212121] to-[#424242] p-6 rounded-xl shadow-lg text-white">
                <div className="flex items-center gap-2 mb-4">
                   <div className="p-2 bg-[#F59E0B] rounded-lg text-white">
                      <Star size={20} fill="currentColor" />
                   </div>
                   <div>
                      <h3 className="font-bold text-lg">Employee of the Week</h3>
                      <p className="text-white/60 text-xs uppercase font-bold tracking-wider">Week 42</p>
                   </div>
                </div>
                
                <div className="flex items-center gap-4 mb-6">
                   <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-2xl font-bold">
                      KR
                   </div>
                   <div>
                      <div className="text-xl font-bold">Kyle Reese</div>
                      <div className="text-white/60 text-sm">Senior Packer</div>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="bg-white/10 p-3 rounded-lg">
                      <div className="text-white/60 text-xs font-bold uppercase">Productivity</div>
                      <div className="text-2xl font-bold text-[#4ADE80]">145%</div>
                   </div>
                   <div className="bg-white/10 p-3 rounded-lg">
                      <div className="text-white/60 text-xs font-bold uppercase">Accuracy</div>
                      <div className="text-2xl font-bold text-[#4ADE80]">100%</div>
                   </div>
                </div>
             </div>

             <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm flex-1">
                <h3 className="font-bold text-[#212121] mb-4">Incentive Criteria</h3>
                <ul className="space-y-3 text-sm">
                   <li className="flex items-center justify-between">
                      <span className="text-[#616161]">0 Errors / Shift</span>
                      <span className="font-bold text-[#22C55E]">+ ₹15</span>
                   </li>
                   <li className="text-sm flex items-center justify-between py-2 px-3 hover:bg-[#F5F5F5] rounded">
                      <span className="text-[#616161]">Productivity {'>'} 120%</span>
                      <span className="font-bold text-[#22C55E]">+ ₹25</span>
                   </li>
                   <li className="text-sm flex items-center justify-between py-2 px-3 hover:bg-[#F5F5F5] rounded">
                      <span className="text-[#616161]">Perfect Attendance</span>
                      <span className="font-bold text-[#22C55E]">+ ₹50/wk</span>
                   </li>
                </ul>
             </div>
          </div>
       </div>
    </div>
  );
}