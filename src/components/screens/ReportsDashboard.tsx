import React, { useState } from 'react';
import { 
  BarChart2, TrendingUp, TrendingDown, Calendar, 
  Download, FileSpreadsheet, FileText, ChevronDown,
  PieChart, Users, PackageX, Activity
} from 'lucide-react';
import { cn } from "../../lib/utils";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line, AreaChart, Area } from 'recharts';
import { PageHeader } from '../ui/page-header';
import { toast } from 'sonner';
import { exportToCSV } from '../../utils/csvExport';

export function ReportsDashboard() {
  const [activeTab, setActiveTab] = useState<'store' | 'inventory' | 'staff'>('store');
  const [dateRange, setDateRange] = useState('Today');

  const handleExport = () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
      
      const csvData: (string | number)[][] = [
        ['Reports & Analytics Dashboard', `Date: ${today}`, `Time: ${timestamp}`, `Date Range: ${dateRange}`],
        [''],
        ['Active Tab', activeTab],
        [''],
        ['Note: This export includes summary data. For detailed reports, please use the specific tab exports.'],
        [''],
        ['Report Type', 'Description'],
        ['Store KPIs', 'Store performance metrics and KPIs'],
        ['Inventory KPIs', 'Inventory health and metrics'],
        ['Staff Analytics', 'Staff performance and analytics'],
      ];

      exportToCSV(csvData, `reports-dashboard-${activeTab}-${today}-${timestamp.replace(/:/g, '-')}`);
      toast.success('Report exported successfully');
    } catch (error) {
      toast.error('Failed to export report');
      console.error('Export error:', error);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Analytics"
        subtitle="Deep dive into store performance, inventory health, and staff metrics"
        actions={
          <button 
            onClick={handleExport}
            className="px-4 py-2 bg-white border border-[#E0E0E0] text-[#212121] font-medium rounded-lg hover:bg-[#F5F5F5] flex items-center gap-2"
          >
            <Download size={16} />
            Export Report
          </button>
        }
      />

      {/* Tabs Navigation */}
      <div className="flex items-center gap-1 border-b border-[#E0E0E0] mb-6 overflow-x-auto">
        <TabButton id="store" label="Store KPIs" icon={BarChart2} active={activeTab} onClick={setActiveTab} />
        <TabButton id="inventory" label="Inventory KPIs" icon={PackageX} active={activeTab} onClick={setActiveTab} />
        <TabButton id="staff" label="Staff Analytics" icon={Users} active={activeTab} onClick={setActiveTab} />
      </div>

      {/* Main Content Area */}
      <div className="min-h-[500px]">
        {activeTab === 'store' && <StoreKPIs />}
        {activeTab === 'inventory' && <InventoryKPIs />}
        {activeTab === 'staff' && <StaffAnalytics />}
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

// --- Store KPIs Tab ---

function StoreKPIs() {
   const data = [
      { time: '08:00', orders: 45, sla: 98 },
      { time: '10:00', orders: 88, sla: 96 },
      { time: '12:00', orders: 120, sla: 92 },
      { time: '14:00', orders: 95, sla: 95 },
      { time: '16:00', orders: 150, sla: 88 }, // Dip in SLA
      { time: '18:00', orders: 110, sla: 94 },
   ];

   return (
      <div className="space-y-6">
         {/* High Level Cards */}
         <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <KPICard title="Orders Processed" value="1,240" trend="+12%" trendUp={true} />
            <KPICard title="SLA Adherence" value="94.2%" trend="-1.5%" trendUp={false} alert={true} />
            <KPICard title="Picking Speed" value="112 UPH" trend="+5%" trendUp={true} />
            <KPICard title="Packing Speed" value="145 UPH" trend="+2%" trendUp={true} />
            <KPICard title="UTR Rate" value="0.8%" sub="Unable to Replace" trend="-0.2%" trendUp={true} />
            <KPICard title="OOS Rate" value="2.1%" sub="Out of Stock" trend="+0.5%" trendUp={false} />
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Orders vs SLA Chart */}
            <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm">
               <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-[#212121]">Order Volume vs SLA</h3>
                  <div className="flex items-center gap-4 text-xs font-bold">
                     <span className="flex items-center gap-1 text-[#1677FF]"><span className="w-2 h-2 rounded-full bg-[#1677FF]"/> Orders</span>
                     <span className="flex items-center gap-1 text-[#F59E0B]"><span className="w-2 h-2 rounded-full bg-[#F59E0B]"/> SLA %</span>
                  </div>
               </div>
               <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                     <AreaChart data={data}>
                        <defs>
                           <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#1677FF" stopOpacity={0.1}/>
                              <stop offset="95%" stopColor="#1677FF" stopOpacity={0}/>
                           </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F0F0" />
                        <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#757575'}} />
                        <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#757575'}} />
                        <YAxis yAxisId="right" orientation="right" domain={[80, 100]} axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#757575'}} />
                        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                        <Area yAxisId="left" type="monotone" dataKey="orders" stroke="#1677FF" strokeWidth={3} fillOpacity={1} fill="url(#colorOrders)" />
                        <Line yAxisId="right" type="monotone" dataKey="sla" stroke="#F59E0B" strokeWidth={3} dot={{r: 4, strokeWidth: 2, fill: '#fff'}} />
                     </AreaChart>
                  </ResponsiveContainer>
               </div>
            </div>

            {/* Picking Speed Distribution */}
            <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm">
               <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-[#212121]">Hourly Speed (UPH)</h3>
               </div>
               <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                     <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F0F0" />
                        <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#757575'}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#757575'}} />
                        <Tooltip cursor={{fill: '#F9FAFB'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                        <Bar dataKey="orders" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={40} />
                     </BarChart>
                  </ResponsiveContainer>
               </div>
            </div>
         </div>
      </div>
   )
}

// --- Inventory KPIs Tab ---

function InventoryKPIs() {
   return (
      <div className="space-y-6">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col justify-between h-40">
                <div className="flex justify-between items-start">
                   <div>
                      <h4 className="text-[#757575] font-bold uppercase text-xs">Shrinkage Value</h4>
                      <p className="text-3xl font-bold text-[#EF4444] mt-2">₹420.50</p>
                   </div>
                   <div className="p-2 bg-[#FEE2E2] rounded-lg text-[#EF4444]">
                      <TrendingDown size={20} />
                   </div>
                </div>
                <div className="text-xs text-[#7F1D1D] bg-[#FEF2F2] px-2 py-1 rounded inline-block w-fit font-bold">
                   +0.4% from last week
                </div>
             </div>

             <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col justify-between h-40">
                <div className="flex justify-between items-start">
                   <div>
                      <h4 className="text-[#757575] font-bold uppercase text-xs">Damage Write-offs</h4>
                      <p className="text-3xl font-bold text-[#F59E0B] mt-2">15 Items</p>
                   </div>
                   <div className="p-2 bg-[#FFF7ED] rounded-lg text-[#F59E0B]">
                      <PackageX size={20} />
                   </div>
                </div>
                <div className="text-xs text-[#757575]">
                   Most damaged: <span className="font-bold text-[#212121]">Eggs (6pk)</span>
                </div>
             </div>

             <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col justify-between h-40">
                <div className="flex justify-between items-start">
                   <div>
                      <h4 className="text-[#757575] font-bold uppercase text-xs">Cycle Count Accuracy</h4>
                      <p className="text-3xl font-bold text-[#16A34A] mt-2">99.2%</p>
                   </div>
                   <div className="p-2 bg-[#F0FDF4] rounded-lg text-[#16A34A]">
                      <Activity size={20} />
                   </div>
                </div>
                <div className="text-xs text-[#166534] bg-[#DCFCE7] px-2 py-1 rounded inline-block w-fit font-bold">
                   Audit Passed
                </div>
             </div>
         </div>

         {/* Detailed Table */}
         <div className="bg-white rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col overflow-hidden">
             <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA] flex justify-between items-center">
                <h3 className="font-bold text-[#212121]">Discrepancy Log (Shrinkage & Damage)</h3>
                <button className="text-[#1677FF] text-xs font-bold hover:underline">View Full Log</button>
             </div>
             <table className="w-full text-left text-sm">
                <thead className="bg-[#FAFAFA] text-[#757575] border-b border-[#E0E0E0]">
                   <tr>
                      <th className="px-6 py-3 font-medium">SKU</th>
                      <th className="px-6 py-3 font-medium">Product</th>
                      <th className="px-6 py-3 font-medium">Type</th>
                      <th className="px-6 py-3 font-medium">Quantity</th>
                      <th className="px-6 py-3 font-medium">Value</th>
                      <th className="px-6 py-3 font-medium">Reason</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-[#F0F0F0]">
                   {[
                      { sku: 'SKU-992', prod: 'Avocados (3pk)', type: 'Damage', qty: 2, val: '₹12.00', reason: 'Bruised / Overripe' },
                      { sku: 'SKU-102', prod: 'Milk 1L', type: 'Spillage', qty: 1, val: '₹2.50', reason: 'Dropped during stocking' },
                      { sku: 'SKU-552', prod: 'Chocolates', type: 'Shrink', qty: 1, val: '₹5.00', reason: 'Missing from bin' },
                   ].map((row, i) => (
                      <tr key={i} className="hover:bg-[#F9FAFB]">
                         <td className="px-6 py-3 text-[#616161] font-mono text-xs">{row.sku}</td>
                         <td className="px-6 py-3 font-medium text-[#212121]">{row.prod}</td>
                         <td className="px-6 py-3">
                            <span className={cn(
                               "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                               row.type === 'Shrink' ? "bg-[#FEE2E2] text-[#EF4444]" : "bg-[#FFF7ED] text-[#F59E0B]"
                            )}>{row.type}</span>
                         </td>
                         <td className="px-6 py-3 font-bold text-[#212121]">{row.qty}</td>
                         <td className="px-6 py-3 text-[#616161]">{row.val}</td>
                         <td className="px-6 py-3 text-[#616161] text-xs">{row.reason}</td>
                      </tr>
                   ))}
                </tbody>
             </table>
         </div>
      </div>
   )
}

// --- Staff Analytics Tab ---

function StaffAnalytics() {
   return (
      <div className="space-y-6">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm">
                <h3 className="font-bold text-[#212121] mb-4">Attendance Rate</h3>
                <div className="flex items-center gap-4">
                   <div className="relative w-24 h-24 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                         <circle cx="48" cy="48" r="36" fill="none" stroke="#F5F5F5" strokeWidth="8" />
                         <circle cx="48" cy="48" r="36" fill="none" stroke="#16A34A" strokeWidth="8" strokeDasharray="226" strokeDashoffset="22" />
                      </svg>
                      <span className="absolute text-xl font-bold text-[#212121]">92%</span>
                   </div>
                   <div>
                      <div className="text-xs text-[#757575]">Present</div>
                      <div className="font-bold text-[#212121] text-lg">22 Staff</div>
                      <div className="text-xs text-[#EF4444] mt-1 font-bold">2 Absent</div>
                   </div>
                </div>
             </div>

             <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm">
                <h3 className="font-bold text-[#212121] mb-4">Error Contribution</h3>
                <div className="space-y-3">
                   {[
                      { type: 'Picking Errors', val: 65, color: 'bg-[#EF4444]' },
                      { type: 'Packing Errors', val: 25, color: 'bg-[#F59E0B]' },
                      { type: 'Labeling', val: 10, color: 'bg-[#1677FF]' },
                   ].map((item, i) => (
                      <div key={i}>
                         <div className="flex justify-between text-xs mb-1 font-bold text-[#616161]">
                            <span>{item.type}</span>
                            <span>{item.val}%</span>
                         </div>
                         <div className="w-full bg-[#F5F5F5] rounded-full h-2 overflow-hidden">
                            <div className={cn("h-full rounded-full", item.color)} style={{ width: `${item.val}%` }} />
                         </div>
                      </div>
                   ))}
                </div>
             </div>

             <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col justify-center items-center text-center">
                <div className="p-3 bg-[#E6F7FF] rounded-full text-[#1677FF] mb-3">
                   <FileSpreadsheet size={24} />
                </div>
                <h3 className="font-bold text-[#212121]">Weekly Performance Report</h3>
                <p className="text-xs text-[#757575] mt-1 mb-4 max-w-[200px]">
                   Comprehensive breakdown of individual staff performance, UPH, and error rates.
                </p>
                <button className="px-4 py-2 bg-[#1677FF] text-white rounded-lg font-bold text-sm hover:bg-[#409EFF] w-full">
                   Download PDF
                </button>
             </div>
         </div>
      </div>
   )
}

function KPICard({ title, value, sub, trend, trendUp, alert }: any) {
   return (
      <div className={cn(
         "p-4 rounded-xl border shadow-sm flex flex-col justify-between h-32 transition-colors",
         alert ? "bg-[#FEF2F2] border-[#FECACA]" : "bg-white border-[#E0E0E0]"
      )}>
         <h4 className={cn("text-xs font-bold uppercase", alert ? "text-[#991B1B]" : "text-[#757575]")}>
            {title}
         </h4>
         <div>
            <div className={cn("text-2xl font-bold", alert ? "text-[#EF4444]" : "text-[#212121]")}>
               {value}
            </div>
            {sub && <div className="text-[10px] text-[#757575] leading-tight">{sub}</div>}
         </div>
         <div className="flex items-center gap-1">
            {trendUp ? <TrendingUp size={14} className="text-[#16A34A]"/> : <TrendingDown size={14} className={alert ? "text-[#EF4444]" : "text-[#EF4444]"} />}
            <span className={cn(
               "text-xs font-bold", 
               trendUp ? "text-[#16A34A]" : "text-[#EF4444]"
            )}>
               {trend}
            </span>
         </div>
      </div>
   )
}