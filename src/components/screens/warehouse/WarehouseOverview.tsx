import React from 'react';
import { ArrowDownToLine, ArrowUpFromLine, Package, AlertTriangle, Truck, Activity } from 'lucide-react';
import { PageHeader } from '../../ui/page-header';

interface MetricCardProps {
  label: string;
  value: string;
  subValue?: string;
  trend?: string;
  trendUp?: boolean;
  icon?: React.ReactNode;
  color?: string;
}

function MetricCard({ label, value, subValue, trend, trendUp, icon, color = "cyan" }: MetricCardProps) {
  return (
    <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm">
      <div className="flex justify-between items-start mb-2">
        <span className="text-[#64748B] font-medium text-xs uppercase tracking-wider">{label}</span>
        {icon && <div className={`text-${color}-600 p-1.5 bg-${color}-50 rounded-lg`}>{icon}</div>}
      </div>
      <div className="flex items-end gap-2">
        <span className="text-2xl font-bold text-[#1E293B]">{value}</span>
        {subValue && <span className="text-sm text-[#64748B] mb-1">{subValue}</span>}
      </div>
      {trend && (
        <div className={`text-xs font-medium mt-2 flex items-center gap-1 ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
          <span>{trendUp ? '↑' : '↓'}</span>
          <span>{trend}</span>
        </div>
      )}
    </div>
  );
}

export function WarehouseOverview() {
  return (
    <div className="space-y-6">
      {/* Page Header with Breadcrumbs */}
      <PageHeader
        title="Warehouse Overview"
        subtitle="Real-time capacity, inbound/outbound flow, and critical alerts"
        actions={
          <div className="flex gap-3">
          <button 
            className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#1E293B] font-medium rounded-lg hover:bg-[#F8FAFC]"
            onClick={() => {
              // Generate daily report data
              const today = new Date().toISOString().split('T')[0];
              const reportData = [
                ['Warehouse Daily Report', `Date: ${today}`],
                [''],
                ['Metric', 'Value', 'Status'],
                ['Inbound Queue', '14 Trucks Waiting', 'High Volume'],
                ['Outbound Queue', '42 Orders Pending', 'Moving Fast'],
                ['Inventory Health', '98.2% Accuracy', 'Stable'],
                ['Critical Alerts', '7', 'Action Required'],
                [''],
                ['Capacity Utilization'],
                ['Storage Bins', '73%'],
                ['Pallet Zones', '89%'],
                ['Cold Storage', '54%'],
              ];
              
              // Convert to CSV
              const csv = reportData.map(row => row.join(',')).join('\n');
              
              // Create and download file
              const blob = new Blob([csv], { type: 'text/csv' });
              const url = window.URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `warehouse-daily-report-${today}.csv`;
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              window.URL.revokeObjectURL(url);
            }}
          >
            Daily Report
          </button>
          <button className="px-4 py-2 bg-[#0891b2] text-white font-medium rounded-lg hover:bg-[#06b6d4]"
            onClick={() => {
              // Generate operations view data
              const today = new Date().toISOString().split('T')[0];
              const time = new Date().toLocaleTimeString();
              const reportData = [
                ['Warehouse Operations View', `Date: ${today}`, `Time: ${time}`],
                [''],
                ['=== ACTIVE OPERATIONS ==='],
                [''],
                ['Inbound Operations'],
                ['Truck ID', 'Arrival Time', 'Status', 'Priority'],
                ['TRK-001', '08:30 AM', 'Unloading Bay 3', 'High'],
                ['TRK-002', '09:15 AM', 'Quality Check', 'Medium'],
                ['TRK-003', '10:00 AM', 'Waiting Queue', 'Low'],
                [''],
                ['Outbound Operations'],
                ['Order ID', 'Dark Store', 'Status', 'ETA'],
                ['RPL-2024-001', 'Downtown', 'Picking (60%)', '2:30 PM'],
                ['EMG-2024-882', 'Westside', 'Dispatching (90%)', '1:15 PM'],
                ['RPL-2024-004', 'North', 'Queued (0%)', 'Pending'],
                [''],
                ['=== RESOURCE ALLOCATION ==='],
                [''],
                ['Dock Doors', '4/12 Active (33%)'],
                ['Storage Bins', '85% Utilized'],
                ['Cold Storage', '92% Utilized'],
                [''],
                ['Active Personnel', '47 Staff'],
                ['Equipment Status', '12 Forklifts, 8 Pallet Jacks'],
                [''],
                ['=== ALERTS ==='],
                ['Critical Alerts', '7 Action Required'],
                ['Alert 1', 'Cold Storage approaching capacity'],
                ['Alert 2', 'High inbound queue volume'],
              ];
              
              // Convert to CSV
              const csv = reportData.map(row => row.join(',')).join('\n');
              
              // Create and download file
              const blob = new Blob([csv], { type: 'text/csv' });
              const url = window.URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `warehouse-operations-view-${today}-${time.replace(/:/g, '-')}.csv`;
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              window.URL.revokeObjectURL(url);
            }}
          >
            Operations View
          </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard 
          label="Inbound Queue" 
          value="14" 
          subValue="Trucks Waiting"
          trend="High Volume"
          trendUp={false}
          icon={<ArrowDownToLine size={18} />}
          color="blue"
        />
        <MetricCard 
          label="Outbound Queue" 
          value="42" 
          subValue="Orders Pending"
          trend="Moving Fast"
          trendUp={true}
          icon={<ArrowUpFromLine size={18} />}
          color="green"
        />
        <MetricCard 
          label="Inventory Health" 
          value="98.2%" 
          subValue="Accuracy"
          trend="Stable"
          trendUp={true}
          icon={<Package size={18} />}
          color="cyan"
        />
        <MetricCard 
          label="Critical Alerts" 
          value="7" 
          trend="Action Required"
          trendUp={false}
          icon={<AlertTriangle size={18} />}
          color="amber"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Warehouse Capacity */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm p-6">
              <h3 className="font-bold text-[#1E293B] mb-4">Capacity Utilization</h3>
              <div className="space-y-6">
                  <div className="relative pt-1">
                      <div className="flex mb-2 items-center justify-between">
                          <div>
                              <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-cyan-600 bg-cyan-200">
                                  Storage Bins
                              </span>
                          </div>
                          <div className="text-right">
                              <span className="text-xs font-semibold inline-block text-cyan-600">
                                  85%
                              </span>
                          </div>
                      </div>
                      <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-cyan-100">
                          <div style={{ width: "85%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-[#0891b2]"></div>
                      </div>
                  </div>

                  <div className="relative pt-1">
                      <div className="flex mb-2 items-center justify-between">
                          <div>
                              <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-amber-600 bg-amber-200">
                                  Cold Storage
                              </span>
                          </div>
                          <div className="text-right">
                              <span className="text-xs font-semibold inline-block text-amber-600">
                                  92%
                              </span>
                          </div>
                      </div>
                      <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-amber-100">
                          <div style={{ width: "92%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-amber-500"></div>
                      </div>
                  </div>

                  <div className="relative pt-1">
                      <div className="flex mb-2 items-center justify-between">
                          <div>
                              <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-green-600 bg-green-200">
                                  Dock Doors
                              </span>
                          </div>
                          <div className="text-right">
                              <span className="text-xs font-semibold inline-block text-green-600">
                                  4/12 Active
                              </span>
                          </div>
                      </div>
                      <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-green-100">
                          <div style={{ width: "33%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-green-500"></div>
                      </div>
                  </div>
              </div>
          </div>

          {/* Live Order Flow */}
          <div className="lg:col-span-2 bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
            <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC] flex justify-between items-center">
              <h3 className="font-bold text-[#1E293B]">Live Order Flow (To Dark Stores)</h3>
              <div className="flex gap-2">
                 <span className="text-xs font-medium px-2 py-1 bg-[#F1F5F9] text-[#64748B] rounded flex items-center gap-1">
                    <Activity size={12} className="animate-pulse text-green-500" /> Real-time
                 </span>
              </div>
            </div>
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F8FAFC] text-[#64748B] font-medium border-b border-[#E2E8F0]">
                <tr>
                  <th className="px-6 py-3">Order ID</th>
                  <th className="px-6 py-3">Destination</th>
                  <th className="px-6 py-3">Type</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Progress</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                <tr className="hover:bg-[#F8FAFC]">
                  <td className="px-6 py-4 font-mono text-[#475569]">RPL-2024-001</td>
                  <td className="px-6 py-4 font-medium text-[#1E293B]">Dark Store: Downtown</td>
                  <td className="px-6 py-4 text-[#64748B]">Restock</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#E0F2FE] text-[#0284C7]">
                      Picking
                    </span>
                  </td>
                  <td className="px-6 py-4">
                     <div className="w-24 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-[#0284C7] w-[60%]"></div>
                     </div>
                  </td>
                </tr>
                 <tr className="hover:bg-[#F8FAFC]">
                  <td className="px-6 py-4 font-mono text-[#475569]">EMG-2024-882</td>
                  <td className="px-6 py-4 font-medium text-[#1E293B]">Dark Store: Westside</td>
                  <td className="px-6 py-4 text-[#EF4444] font-bold">Emergency</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#FFEDD5] text-[#C2410C]">
                      Dispatching
                    </span>
                  </td>
                  <td className="px-6 py-4">
                     <div className="w-24 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-[#C2410C] w-[90%]"></div>
                     </div>
                  </td>
                </tr>
                 <tr className="hover:bg-[#F8FAFC]">
                  <td className="px-6 py-4 font-mono text-[#475569]">RPL-2024-004</td>
                  <td className="px-6 py-4 font-medium text-[#1E293B]">Dark Store: North</td>
                  <td className="px-6 py-4 text-[#64748B]">Consolidated</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#F1F5F9] text-[#64748B]">
                      Queued
                    </span>
                  </td>
                  <td className="px-6 py-4">
                     <div className="w-24 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-[#64748B] w-[0%]"></div>
                     </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
      </div>
    </div>
  );
}