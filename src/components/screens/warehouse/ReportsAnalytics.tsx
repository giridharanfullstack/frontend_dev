import React, { useState } from 'react';
import { BarChart3, TrendingUp, Download, PieChart, Activity, Calendar, FileText } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart as RePieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { PageHeader } from '../../ui/page-header';
import { EmptyState } from '../../ui/ux-components';
import { toast } from 'sonner@2.0.3';

const weeklyData = [
  { day: 'Mon', inbound: 240, outbound: 320, productivity: 95 },
  { day: 'Tue', inbound: 180, outbound: 280, productivity: 92 },
  { day: 'Wed', inbound: 220, outbound: 310, productivity: 97 },
  { day: 'Thu', inbound: 260, outbound: 340, productivity: 94 },
  { day: 'Fri', inbound: 200, outbound: 290, productivity: 91 },
  { day: 'Sat', inbound: 150, outbound: 220, productivity: 88 },
  { day: 'Sun', inbound: 100, outbound: 160, productivity: 85 },
];

const storageData = [
  { name: 'Occupied', value: 85, color: '#0891b2' },
  { name: 'Empty', value: 12, color: '#64748B' },
  { name: 'Restricted', value: 3, color: '#EF4444' },
];

const inventoryData = [
  { category: 'Fresh Produce', value: 4200 },
  { category: 'Frozen', value: 2800 },
  { category: 'Dry Goods', value: 3600 },
  { category: 'Beverages', value: 1900 },
  { category: 'Dairy', value: 1500 },
];

export function ReportsAnalytics() {
  const [dateRange, setDateRange] = useState('week');
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  const exportDailyReport = () => {
    const today = new Date().toISOString().split('T')[0];
    const csvData = [
      ['Warehouse Daily Operations Report', `Date: ${today}`],
      [''],
      ['=== OPERATIONAL SLAs ==='],
      ['Inbound Turnaround', '98%'],
      ['Outbound On-Time', '95%'],
      ['Picking Speed (UPH)', '95'],
      [''],
      ['=== INVENTORY HEALTH ==='],
      ['Accuracy', '99.1%'],
      ['Shrinkage', '0.2%'],
      ['Turnover Rate', '12.5 days'],
      [''],
      ['=== STAFF PRODUCTIVITY ==='],
      ['Avg UPH', '95'],
      ['Error Rate', '-12%'],
      ['Attendance', '96%'],
      [''],
      ['=== WEEKLY OUTPUT ==='],
      ['Day', 'Inbound', 'Outbound', 'Productivity'],
      ...weeklyData.map(d => [d.day, d.inbound.toString(), d.outbound.toString(), d.productivity.toString()]),
      [''],
      ['=== STORAGE UTILIZATION ==='],
      ['Status', 'Percentage'],
      ...storageData.map(s => [s.name, `${s.value}%`]),
    ];
    
    const csv = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `warehouse-daily-report-${today}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const exportCustomReport = (reportType: string) => {
    const today = new Date().toISOString().split('T')[0];
    let csvData: any[] = [];

    if (reportType === 'sla') {
      csvData = [
        ['Operational SLAs Report', `Date: ${today}`],
        ['Metric', 'Target', 'Actual', 'Status'],
        ['Inbound Turnaround Time', '95%', '98%', '✓ Pass'],
        ['Outbound Dispatch Time', '95%', '95%', '✓ Pass'],
        ['Picking Speed (UPH)', '90', '95', '✓ Pass'],
        ['Order Accuracy', '99%', '99.1%', '✓ Pass'],
      ];
    } else if (reportType === 'inventory') {
      csvData = [
        ['Inventory Health Report', `Date: ${today}`],
        ['Metric', 'Value'],
        ['Total SKUs', '8,542'],
        ['Inventory Accuracy', '99.1%'],
        ['Shrinkage Rate', '0.2%'],
        ['Turnover Rate', '12.5 days'],
        ['Expiring Soon (7 days)', '124 items'],
        ['Stockouts', '12'],
        [''],
        ['By Category', 'SKU Count'],
        ...inventoryData.map(i => [i.category, i.value.toString()]),
      ];
    } else if (reportType === 'productivity') {
      csvData = [
        ['Staff Productivity Report', `Date: ${today}`],
        ['Metric', 'Value'],
        ['Average UPH', '95'],
        ['Error Rate Change', '-12%'],
        ['Attendance Rate', '96%'],
        ['Active Staff', '42'],
        ['Total Staff', '45'],
      ];
    }

    const csv = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${reportType}-report-${today}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Analytics"
        subtitle="Operational KPIs, inventory aging, and staff productivity"
        actions={
          <>
            <select 
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
            </select>
            <button 
              onClick={exportDailyReport}
              className="px-4 py-2 bg-[#1E293B] text-white font-medium rounded-lg hover:bg-[#334155] flex items-center gap-2"
            >
              <Download size={16} />
              Export Daily Report
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          onClick={() => setSelectedReport('sla')}
          className="bg-white p-6 rounded-xl border border-[#E2E8F0] shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
        >
          <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center text-[#0891b2] mb-4 group-hover:scale-110 transition-transform">
            <Activity size={24} />
          </div>
          <h3 className="font-bold text-[#1E293B] mb-2">Operational SLAs</h3>
          <p className="text-sm text-[#64748B] mb-4">Inbound turnaround time, picking speed, and dispatch timeliness.</p>
          <div className="flex items-center gap-2 text-xs font-bold text-[#0891b2]">
            <span>Inbound: 98%</span>
            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
            <span>Outbound: 95%</span>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              exportCustomReport('sla');
            }}
            className="mt-4 text-xs text-[#0891b2] hover:underline font-medium flex items-center gap-1"
          >
            <Download size={12} /> Export Report
          </button>
        </div>

        <div 
          onClick={() => setSelectedReport('inventory')}
          className="bg-white p-6 rounded-xl border border-[#E2E8F0] shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
        >
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 mb-4 group-hover:scale-110 transition-transform">
            <BarChart3 size={24} />
          </div>
          <h3 className="font-bold text-[#1E293B] mb-2">Inventory Health</h3>
          <p className="text-sm text-[#64748B] mb-4">Stock aging, expiry risk, and inventory turnover rates.</p>
          <div className="flex items-center gap-2 text-xs font-bold text-green-600">
            <span>Accuracy: 99.1%</span>
            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
            <span>Shrinkage: 0.2%</span>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              exportCustomReport('inventory');
            }}
            className="mt-4 text-xs text-green-600 hover:underline font-medium flex items-center gap-1"
          >
            <Download size={12} /> Export Report
          </button>
        </div>

        <div 
          onClick={() => setSelectedReport('productivity')}
          className="bg-white p-6 rounded-xl border border-[#E2E8F0] shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
        >
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mb-4 group-hover:scale-110 transition-transform">
            <TrendingUp size={24} />
          </div>
          <h3 className="font-bold text-[#1E293B] mb-2">Staff Productivity</h3>
          <p className="text-sm text-[#64748B] mb-4">Units per hour (UPH), error rates, and attendance trends.</p>
          <div className="flex items-center gap-2 text-xs font-bold text-purple-600">
            <span>Avg UPH: 95</span>
            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
            <span>Errors: -12%</span>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              exportCustomReport('productivity');
            }}
            className="mt-4 text-xs text-purple-600 hover:underline font-medium flex items-center gap-1"
          >
            <Download size={12} /> Export Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Storage Utilization Chart */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <h3 className="font-bold text-[#1E293B] flex items-center gap-2">
              <PieChart size={18} className="text-[#0891b2]" />
              Storage Utilization
            </h3>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={250}>
              <RePieChart>
                <Pie
                  data={storageData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {storageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-3 gap-4 text-center">
              {storageData.map((item, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }}></div>
                    <span className="text-xs font-bold text-[#64748B]">{item.name}</span>
                  </div>
                  <p className="text-lg font-bold text-[#1E293B]">{item.value}%</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weekly Output Trends */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <h3 className="font-bold text-[#1E293B] flex items-center gap-2">
              <BarChart3 size={18} className="text-[#0891b2]" />
              Weekly Output Trends
            </h3>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="inbound" fill="#0891b2" name="Inbound" />
                <Bar dataKey="outbound" fill="#06b6d4" name="Outbound" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Inventory by Category */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <h3 className="font-bold text-[#1E293B] flex items-center gap-2">
              <FileText size={18} className="text-[#0891b2]" />
              Inventory by Category
            </h3>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={inventoryData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="category" type="category" width={100} />
                <Tooltip />
                <Bar dataKey="value" fill="#10b981" name="SKU Count" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Productivity Trend */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <h3 className="font-bold text-[#1E293B] flex items-center gap-2">
              <TrendingUp size={18} className="text-[#0891b2]" />
              Productivity Trend (UPH)
            </h3>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="productivity" stroke="#8b5cf6" strokeWidth={2} name="UPH" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}