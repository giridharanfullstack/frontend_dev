import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, AlertCircle, Package, User, BarChart3, TrendingUp, AlertTriangle, Users, ClipboardList, Bike, RotateCcw, XCircle, CheckCircle2, Clock } from 'lucide-react';
import { cn } from "../../lib/utils";
import { PageHeader } from '../ui/page-header';
import { ROUTES } from '../../config/routes';

export function DashboardHome() {
  const navigate = useNavigate();
  
  const handleNavigate = (path: string) => {
    navigate(path);
  };
  const [orderTab, setOrderTab] = useState('new');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  // Real-time simulated data
  const [stats, setStats] = useState({
    queue: 24,
    newOrders: 8,
    slaThreat: 12,
    capacity: 84,
    riderWait: '4m 12s'
  });

  // Clock effect
  React.useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate live data updates
  React.useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        queue: Math.max(0, prev.queue + Math.floor(Math.random() * 3) - 1),
        newOrders: Math.max(0, prev.newOrders + Math.floor(Math.random() * 2) - 0.5 > 0 ? 1 : -1),
        capacity: Math.min(100, Math.max(50, prev.capacity + Math.floor(Math.random() * 5) - 2)),
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setStats(prev => ({
        ...prev,
        queue: prev.queue + 2,
        newOrders: prev.newOrders + 1
      }));
      setIsRefreshing(false);
    }, 1000);
  };

  const orderTabs = [
    { id: 'new', label: 'New Orders', count: stats.newOrders, color: 'text-[#1677FF]', bg: 'bg-[#E6F7FF]' },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header with Breadcrumbs */}
      <PageHeader
        title="Store Overview"
        subtitle="Live operational metrics and active queues."
        actions={
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-[#E6F7FF] text-[#1677FF] rounded-full text-xs font-bold uppercase tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[#1677FF] animate-pulse"></span>
              Live Updates
            </span>
            <div className="flex items-center gap-2 text-sm text-[#9E9E9E] bg-white px-3 py-1.5 rounded-lg border border-[#E0E0E0]">
              <span>Last sync: {currentTime.toLocaleTimeString()}</span>
              <button 
                onClick={handleManualRefresh}
                className={cn("p-1 hover:bg-gray-100 rounded-full transition-all", isRefreshing && "animate-spin")}
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>
        }
      />

      {/* Row 1: Key Operational Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {/* Order Queue */}
         <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col justify-between h-full">
            <div className="flex justify-between items-start">
               <div>
                 <p className="text-[#757575] text-xs font-bold uppercase tracking-wider">Order Queue</p>
                 <div className="flex items-baseline gap-2 mt-1">
                   <h3 className="text-3xl font-bold text-[#212121] transition-all duration-300 ease-out">
                     {stats.queue}
                   </h3>
                   <span className="text-xs font-bold text-[#22C55E] bg-[#DCFCE7] px-1.5 py-0.5 rounded">+{stats.newOrders} new</span>
                 </div>
               </div>
               <div className="p-2 bg-[#E6F7FF] text-[#1677FF] rounded-lg">
                 <ClipboardList size={20} />
               </div>
            </div>
            <div className="mt-4 flex gap-1 h-1.5 w-full bg-[#F5F5F5] rounded-full overflow-hidden">
               <div className="bg-[#1677FF] transition-all duration-500" style={{ width: `${(stats.queue / 40) * 100}%` }} />
               <div className="bg-[#FACC15] w-[30%]" />
               <div className="bg-[#EF4444] w-[20%]" />
            </div>
            <div className="flex justify-between mt-2 text-[10px] font-medium text-[#757575]">
              <span>{Math.floor(stats.queue * 0.5)} Normal</span>
              <span>{Math.floor(stats.queue * 0.3)} Priority</span>
              <span>{Math.ceil(stats.queue * 0.2)} Express</span>
            </div>
         </div>

         {/* SLA Threat Meter */}
         <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#EF4444]" />
            <div className="flex justify-between items-start pl-2">
               <div>
                 <p className="text-[#757575] text-xs font-bold uppercase tracking-wider">SLA Threat Meter</p>
                 <h3 className="text-3xl font-bold text-[#EF4444] mt-1">{stats.slaThreat}%</h3>
               </div>
               <div className="p-2 bg-[#FEE2E2] text-[#EF4444] rounded-lg">
                 <AlertTriangle size={20} />
               </div>
            </div>
            <div className="pl-2 mt-4">
              <div className="w-full bg-[#F5F5F5] h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-[#22C55E] via-[#FACC15] to-[#EF4444] h-full rounded-full transition-all duration-500" 
                  style={{ width: `${stats.slaThreat}%` }}
                />
              </div>
              <p className="text-xs text-[#757575] mt-2">
                <span className="font-bold text-[#EF4444]">3 orders</span> &lt; 5 mins to breach
              </p>
            </div>
         </div>

         {/* Store Capacity */}
         <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm">
            <div className="flex justify-between items-start">
               <div>
                 <p className="text-[#757575] text-xs font-bold uppercase tracking-wider">Store Capacity</p>
                 <h3 className="text-3xl font-bold text-[#212121] mt-1">{stats.capacity}%</h3>
               </div>
               <div className="p-2 bg-[#F3E8FF] text-[#9333EA] rounded-lg">
                 <BarChart3 size={20} />
               </div>
            </div>
            <div className="mt-4 w-full bg-[#F5F5F5] h-2 rounded-full overflow-hidden">
               <div 
                 className="bg-[#9333EA] h-full rounded-full transition-all duration-500" 
                 style={{ width: `${stats.capacity}%` }}
               />
            </div>
            <p className="text-xs text-[#757575] mt-2">High load expected at 4:00 PM</p>
         </div>

         {/* Rider Wait Times */}
         <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm">
            <div className="flex justify-between items-start">
               <div>
                 <p className="text-[#757575] text-xs font-bold uppercase tracking-wider">Rider Wait Times</p>
                 <h3 className="text-3xl font-bold text-[#212121] mt-1">4m 12s</h3>
               </div>
               <div className="p-2 bg-[#DCFCE7] text-[#16A34A] rounded-lg">
                 <Bike size={20} />
               </div>
            </div>
            <div className="flex items-end gap-1 mt-4 h-8 w-full">
               {[40, 60, 45, 75, 30, 55, 65, 80, 50].map((h, i) => (
                 <div key={i} className="flex-1 bg-[#BBF7D0] rounded-t-sm" style={{ height: `${h}%` }} />
               ))}
            </div>
            <p className="text-xs text-[#757575] mt-2">Avg wait time (last hour)</p>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Alerts & Staff Load */}
        <div className="space-y-6">
           {/* Picker & Packer Load */}
           <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm">
             <h3 className="font-bold text-[#212121] mb-4 flex items-center gap-2">
               <Users size={18} className="text-[#1677FF]" />
               Picker & Packer Load
             </h3>
             <div className="space-y-4">
                <div>
                   <div className="flex justify-between text-sm mb-1">
                      <span className="text-[#616161]">Pickers (8/8 Active)</span>
                      <span className="font-bold text-[#212121]">100% Load</span>
                   </div>
                   <div className="w-full bg-[#F5F5F5] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#1677FF] w-full h-full rounded-full" />
                   </div>
                </div>
                <div>
                   <div className="flex justify-between text-sm mb-1">
                      <span className="text-[#616161]">Packers (3/4 Active)</span>
                      <span className="font-bold text-[#212121]">75% Load</span>
                   </div>
                   <div className="w-full bg-[#F5F5F5] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#3B82F6] w-[75%] h-full rounded-full" />
                   </div>
                </div>
             </div>
           </div>

           {/* Stock-Out Alerts */}
           <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm">
             <h3 className="font-bold text-[#212121] mb-4 flex items-center gap-2">
               <AlertCircle size={18} className="text-[#F97316]" />
               Stock-Out Alerts
             </h3>
             <div className="space-y-3">
               {[
                 { item: 'Avocados (Large)', sku: '8839201', count: 0 },
                 { item: 'Whole Milk 1L', sku: '2231122', count: 2 },
               ].map((alert, i) => (
                 <div key={i} className="flex items-center justify-between p-3 bg-[#FFF7E6] border border-[#FFD591] rounded-lg">
                   <div>
                     <p className="text-sm font-bold text-[#D46B08]">{alert.item}</p>
                     <p className="text-xs text-[#FA8C16]">{alert.sku}</p>
                   </div>
                   <div className="text-right">
                     <p className="text-xs font-bold text-[#D46B08]">{alert.count} left</p>
                     <button className="text-[10px] font-bold text-[#D46B08] underline mt-1">Restock</button>
                   </div>
                 </div>
               ))}
             </div>
           </div>

           {/* RTO Risk Alerts */}
           <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm">
             <h3 className="font-bold text-[#212121] mb-4 flex items-center gap-2">
               <RotateCcw size={18} className="text-[#EF4444]" />
               RTO Risk Alerts
             </h3>
             <div className="space-y-3">
                <div className="p-3 bg-[#FEE2E2] border border-[#FECACA] rounded-lg flex items-start gap-3">
                   <AlertTriangle size={16} className="text-[#EF4444] mt-0.5" />
                   <div>
                      <p className="text-sm font-bold text-[#991B1B]">Order #9921 Address Issue</p>
                      <p className="text-xs text-[#B91C1C] mt-1">Rider unable to locate. Customer unreachable.</p>
                      <div className="flex gap-2 mt-2">
                        <button className="px-2 py-1 bg-white border border-[#FECACA] rounded text-[10px] font-bold text-[#991B1B]">Call Cust.</button>
                        <button className="px-2 py-1 bg-[#EF4444] text-white rounded text-[10px] font-bold">Mark RTO</button>
                      </div>
                   </div>
                </div>
             </div>
           </div>
        </div>

        {/* Right Column: Live Order Board */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-[#E0E0E0] flex flex-col h-full">
           <div className="p-4 border-b border-[#E0E0E0]">
              <div className="flex items-center justify-between mb-4">
                 <h2 className="text-lg font-bold text-[#212121]">Live Order Board</h2>
                 <button 
                   onClick={() => handleNavigate(ROUTES.DARKSTORE.LIVEORDERS)}
                   className="text-sm font-medium text-[#1677FF] hover:underline flex items-center gap-1"
                 >
                   View All <ArrowRight size={14} />
                 </button>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                 {orderTabs.map(tab => (
                   <button
                     key={tab.id}
                     onClick={() => setOrderTab(tab.id)}
                     className={cn(
                       "px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors flex items-center gap-2 border",
                       orderTab === tab.id 
                         ? `${tab.bg} ${tab.color} border-current` 
                         : "bg-white text-[#757575] border-[#E0E0E0] hover:bg-[#F5F5F5]"
                     )}
                   >
                     {tab.label}
                     <span className={cn(
                       "px-1.5 py-0.5 rounded-full text-[10px]",
                       orderTab === tab.id ? "bg-white/50" : "bg-[#F5F5F5] text-[#9E9E9E]"
                     )}>{tab.count}</span>
                   </button>
                 ))}
              </div>
           </div>

           <div className="flex-1 overflow-y-auto p-0">
             <table className="w-full text-left text-sm">
               <thead className="bg-[#FAFAFA] text-[#757575] border-b border-[#E0E0E0] sticky top-0">
                 <tr>
                   <th className="px-6 py-3 font-medium">Order ID</th>
                   <th className="px-6 py-3 font-medium">Items</th>
                   <th className="px-6 py-3 font-medium">SLA Timer</th>
                   <th className="px-6 py-3 font-medium">Assignee</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-[#F0F0F0]">
                 {/* Mock Data based on active tab */}
                 {[1, 2, 3, 4, 5].map((item) => (
                   <tr key={item} className="hover:bg-[#FAFAFA] group cursor-pointer">
                     <td className="px-6 py-4">
                       <div className="flex flex-col">
                         <span className="font-bold text-[#212121]">ORD-992{item}</span>
                         <span className="text-[10px] text-[#9E9E9E] uppercase tracking-wider">Premium</span>
                       </div>
                     </td>
                     <td className="px-6 py-4">
                       <div className="flex items-center gap-2 text-[#616161]">
                         <Package size={16} />
                         <span>{item * 3 + 2} items</span>
                       </div>
                     </td>
                     <td className="px-6 py-4">
                       <div className="flex items-center gap-2">
                         <Clock size={16} className={item === 1 ? "text-[#EF4444]" : "text-[#212121]"} />
                         <span className={cn(
                           "font-mono font-bold",
                           item === 1 ? "text-[#EF4444]" : "text-[#212121]"
                         )}>
                           {item === 1 ? '01:12' : '14:30'}
                         </span>
                       </div>
                     </td>
                     <td className="px-6 py-4">
                       <div className="flex items-center gap-2">
                         <div className="w-6 h-6 rounded-full bg-[#E0E7FF] text-[#4F46E5] flex items-center justify-center text-[10px] font-bold">
                           SC
                         </div>
                         <span className="text-[#616161]">Sarah C.</span>
                       </div>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
             
             {/* Empty State for Returns/Cancelled if needed */}
             {/* <div className="flex flex-col items-center justify-center h-48 text-[#9E9E9E]">
               <CheckCircle2 size={32} className="mb-2 opacity-20" />
               <p>No active orders in this queue</p>
             </div> */}
           </div>
        </div>
      </div>
    </div>
  );
}