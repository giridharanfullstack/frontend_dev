import React, { useState, useEffect } from 'react';
import { PageHeader } from '../../ui/page-header';
import { toast } from 'sonner@2.0.3';
import { 
  fetchFinanceSummary, 
  fetchPaymentMethodSplit, 
  FinanceSummary, 
  PaymentMethodSplitItem,
  LiveTransaction 
} from './financeApi';
import { FinanceSummaryCards } from './FinanceSummaryCards';
import { PaymentMethodSplitCard } from './PaymentMethodSplitCard';
import { LiveTransactionsTable } from './LiveTransactionsTable';
import { TransactionDetailsDrawer } from './TransactionDetailsDrawer';
import { ExportFinanceReportModal } from './ExportFinanceReportModal';
import { Download, TrendingUp, RefreshCcw, DollarSign, CreditCard, AlertCircle, TrendingDown, ArrowUpRight, ArrowDownRight, Activity, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { exportToCSV } from '../../../utils/csvExport';

interface DailyMetrics {
  date: string;
  revenue: number;
  refunds: number;
  netRevenue: number;
  transactions: number;
  avgTicket: number;
}

interface GatewayStatus {
  id: string;
  name: string;
  status: 'online' | 'degraded' | 'offline';
  uptime: number;
  lastCheck: string;
  responseTime: number;
}

interface RevenueByHour {
  hour: string;
  amount: number;
  transactions: number;
}

export function FinanceOverview() {
  const [activeTab, setActiveTab] = useState<'overview' | 'daily-metrics' | 'gateway-status' | 'hourly-trends'>('overview');
  const [summary, setSummary] = useState<FinanceSummary | null>(null);
  const [split, setSplit] = useState<PaymentMethodSplitItem[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Interaction State
  const [selectedTxn, setSelectedTxn] = useState<LiveTransaction | null>(null);
  const [filterMethod, setFilterMethod] = useState<string | null>(null);
  const [isExportOpen, setIsExportOpen] = useState(false);

  // New state for enhanced features
  const [dailyMetrics, setDailyMetrics] = useState<DailyMetrics[]>([
    { date: '2024-12-23', revenue: 45680, refunds: 1200, netRevenue: 44480, transactions: 342, avgTicket: 133.57 },
    { date: '2024-12-22', revenue: 42350, refunds: 980, netRevenue: 41370, transactions: 318, avgTicket: 133.18 },
    { date: '2024-12-21', revenue: 38920, refunds: 1450, netRevenue: 37470, transactions: 295, avgTicket: 131.93 },
    { date: '2024-12-20', revenue: 51230, refunds: 2100, netRevenue: 49130, transactions: 385, avgTicket: 133.06 },
    { date: '2024-12-19', revenue: 47850, refunds: 1680, netRevenue: 46170, transactions: 358, avgTicket: 133.66 },
  ]);

  const [gatewayStatuses, setGatewayStatuses] = useState<GatewayStatus[]>([
    { id: '1', name: 'Stripe', status: 'online', uptime: 99.98, lastCheck: '2 mins ago', responseTime: 145 },
    { id: '2', name: 'Razorpay', status: 'online', uptime: 99.95, lastCheck: '3 mins ago', responseTime: 178 },
    { id: '3', name: 'PayPal', status: 'degraded', uptime: 98.20, lastCheck: '1 min ago', responseTime: 892 },
    { id: '4', name: 'Square', status: 'online', uptime: 99.99, lastCheck: '4 mins ago', responseTime: 132 },
  ]);

  const [hourlyRevenue, setHourlyRevenue] = useState<RevenueByHour[]>([
    { hour: '00:00', amount: 1240, transactions: 8 },
    { hour: '01:00', amount: 890, transactions: 6 },
    { hour: '02:00', amount: 650, transactions: 4 },
    { hour: '03:00', amount: 520, transactions: 3 },
    { hour: '04:00', amount: 780, transactions: 5 },
    { hour: '05:00', amount: 1100, transactions: 7 },
    { hour: '06:00', amount: 2340, transactions: 15 },
    { hour: '07:00', amount: 3450, transactions: 22 },
    { hour: '08:00', amount: 4560, transactions: 29 },
    { hour: '09:00', amount: 5870, transactions: 38 },
    { hour: '10:00', amount: 6340, transactions: 41 },
    { hour: '11:00', amount: 5920, transactions: 38 },
    { hour: '12:00', amount: 7120, transactions: 46 },
    { hour: '13:00', amount: 6540, transactions: 42 },
    { hour: '14:00', amount: 5890, transactions: 38 },
    { hour: '15:00', amount: 6230, transactions: 40 },
    { hour: '16:00', amount: 5670, transactions: 37 },
    { hour: '17:00', amount: 5120, transactions: 33 },
    { hour: '18:00', amount: 6780, transactions: 44 },
    { hour: '19:00', amount: 7890, transactions: 51 },
    { hour: '20:00', amount: 6450, transactions: 42 },
    { hour: '21:00', amount: 4560, transactions: 29 },
    { hour: '22:00', amount: 3240, transactions: 21 },
    { hour: '23:00', amount: 2180, transactions: 14 },
  ]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [summaryData, splitData] = await Promise.all([
        fetchFinanceSummary("default", new Date().toISOString()),
        fetchPaymentMethodSplit("default", new Date().toISOString())
      ]);
      setSummary(summaryData);
      setSplit(splitData);
    } catch (e) {
      toast.error("Failed to load finance overview");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleMethodClick = (method: string) => {
    setFilterMethod(prev => prev === method ? null : method);
  };

  const handleCashFlowNav = () => {
    toast.info("Navigating to Cash Flow Analysis", { description: "This feature is coming soon." });
  };

  const refreshGatewayStatus = (id: string) => {
    setGatewayStatuses(gatewayStatuses.map(g => 
      g.id === id ? { ...g, lastCheck: 'Just now', responseTime: Math.floor(Math.random() * 300) + 100 } : g
    ));
    toast.success(`${gatewayStatuses.find(g => g.id === id)?.name} status refreshed`);
  };

  const peakHour = hourlyRevenue.reduce((max, current) => 
    current.amount > max.amount ? current : max
  );

  const todayMetrics = dailyMetrics[0];
  const yesterdayMetrics = dailyMetrics[1];
  const revenueChange = ((todayMetrics.revenue - yesterdayMetrics.revenue) / yesterdayMetrics.revenue) * 100;

  const handleExport = () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
      
      const csvData: (string | number)[][] = [
        ['Finance Overview Report', `Date: ${today}`, `Time: ${timestamp}`],
        [''],
        ['Summary'],
        ['Metric', 'Value'],
        ...(summary ? [
          ['Total Revenue', summary.totalRevenue || 0],
          ['Total Transactions', summary.totalTransactions || 0],
          ['Refunds', summary.refunds || 0],
          ['Net Revenue', summary.netRevenue || 0],
          ['Average Ticket', summary.avgTicket || 0],
        ] : []),
        [''],
        ['Payment Method Split'],
        ['Method', 'Amount', 'Percentage', 'Transactions'],
        ...(split.map(s => [
          s.method || 'N/A',
          s.amount || 0,
          `${s.percentage || 0}%`,
          s.transactions || 0
        ])),
        [''],
        ['Daily Metrics'],
        ['Date', 'Revenue', 'Refunds', 'Net Revenue', 'Transactions', 'Avg Ticket'],
        ...(dailyMetrics.map(d => [
          d.date,
          d.revenue,
          d.refunds,
          d.netRevenue,
          d.transactions,
          d.avgTicket
        ])),
        [''],
        ['Gateway Status'],
        ['Gateway', 'Status', 'Uptime %', 'Response Time (ms)', 'Last Check'],
        ...(gatewayStatuses.map(g => [
          g.name,
          g.status,
          g.uptime,
          g.responseTime,
          g.lastCheck
        ])),
        [''],
        ['Hourly Revenue Trends'],
        ['Hour', 'Amount', 'Transactions'],
        ...(hourlyRevenue.map(h => [
          h.hour,
          h.amount,
          h.transactions
        ])),
      ];

      exportToCSV(csvData, `finance-overview-${today}-${timestamp.replace(/:/g, '-')}`);
      toast.success('Report exported successfully');
    } catch (error) {
      toast.error('Failed to export report');
      console.error('Export error:', error);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Finance Overview"
        subtitle="Transaction monitoring and payment gateway status"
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
      {/* Summary Cards */}
      <FinanceSummaryCards data={summary} loading={loading} />

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#E0E0E0]">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'overview' ? 'border-[#14B8A6] text-[#14B8A6]' : 'border-transparent text-[#757575] hover:text-[#212121]'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('daily-metrics')}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'daily-metrics' ? 'border-[#14B8A6] text-[#14B8A6]' : 'border-transparent text-[#757575] hover:text-[#212121]'
          }`}
        >
          Daily Metrics
        </button>
        <button
          onClick={() => setActiveTab('gateway-status')}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'gateway-status' ? 'border-[#14B8A6] text-[#14B8A6]' : 'border-transparent text-[#757575] hover:text-[#212121]'
          }`}
        >
          Gateway Status
        </button>
        <button
          onClick={() => setActiveTab('hourly-trends')}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'hourly-trends' ? 'border-[#14B8A6] text-[#14B8A6]' : 'border-transparent text-[#757575] hover:text-[#212121]'
          }`}
        >
          Hourly Trends
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[500px]">
           {/* Payment Methods */}
           <div className="lg:col-span-1 h-full">
              <PaymentMethodSplitCard 
                data={split} 
                loading={loading} 
                onMethodClick={handleMethodClick} 
              />
           </div>

           {/* Live Transactions */}
           <div className="lg:col-span-2 h-full">
              <LiveTransactionsTable 
                 entityId="default" 
                 onTransactionClick={setSelectedTxn}
                 filterMethod={filterMethod}
              />
           </div>
        </div>
      )}

      {/* Daily Metrics Tab */}
      {activeTab === 'daily-metrics' && (
        <div className="space-y-4">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#757575]">Today's Revenue</span>
                {revenueChange >= 0 ? (
                  <ArrowUpRight className="text-green-600" size={16} />
                ) : (
                  <ArrowDownRight className="text-red-600" size={16} />
                )}
              </div>
              <p className="text-2xl font-bold text-[#212121]">${todayMetrics.revenue.toLocaleString()}</p>
              <p className={`text-xs ${revenueChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {revenueChange >= 0 ? '+' : ''}{revenueChange.toFixed(2)}% vs yesterday
              </p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#757575]">Transactions</span>
                <Activity className="text-blue-600" size={16} />
              </div>
              <p className="text-2xl font-bold text-[#212121]">{todayMetrics.transactions}</p>
              <p className="text-xs text-[#757575]">orders processed</p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#757575]">Avg Ticket</span>
                <DollarSign className="text-purple-600" size={16} />
              </div>
              <p className="text-2xl font-bold text-[#212121]">${todayMetrics.avgTicket.toFixed(2)}</p>
              <p className="text-xs text-[#757575]">per transaction</p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#757575]">Net Revenue</span>
                <CheckCircle className="text-green-600" size={16} />
              </div>
              <p className="text-2xl font-bold text-[#212121]">${todayMetrics.netRevenue.toLocaleString()}</p>
              <p className="text-xs text-[#757575]">after refunds</p>
            </div>
          </div>

          {/* Daily Breakdown Table */}
          <div className="bg-white border border-[#E0E0E0] rounded-xl overflow-hidden shadow-sm">
            <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA]">
              <h3 className="font-bold text-[#212121]">Last 5 Days Performance</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#FAFAFA] text-[#757575] font-medium border-b border-[#E0E0E0]">
                  <tr>
                    <th className="px-6 py-3 text-left">Date</th>
                    <th className="px-6 py-3 text-right">Revenue</th>
                    <th className="px-6 py-3 text-right">Refunds</th>
                    <th className="px-6 py-3 text-right">Net Revenue</th>
                    <th className="px-6 py-3 text-right">Transactions</th>
                    <th className="px-6 py-3 text-right">Avg Ticket</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E0E0E0]">
                  {dailyMetrics.map((metric, idx) => (
                    <tr key={metric.date} className="hover:bg-[#FAFAFA]">
                      <td className="px-6 py-4 font-medium text-[#212121]">
                        {new Date(metric.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        {idx === 0 && <Badge className="ml-2 bg-[#14B8A6] text-white text-xs">Today</Badge>}
                      </td>
                      <td className="px-6 py-4 text-right font-medium text-[#212121]">${metric.revenue.toLocaleString()}</td>
                      <td className="px-6 py-4 text-right text-red-600">-${metric.refunds.toLocaleString()}</td>
                      <td className="px-6 py-4 text-right font-bold text-green-600">${metric.netRevenue.toLocaleString()}</td>
                      <td className="px-6 py-4 text-right text-[#757575]">{metric.transactions}</td>
                      <td className="px-6 py-4 text-right text-[#757575]">${metric.avgTicket.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Gateway Status Tab */}
      {activeTab === 'gateway-status' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {gatewayStatuses.map(gateway => (
              <div key={gateway.id} className={`bg-white border rounded-xl p-6 shadow-sm ${
                gateway.status === 'online' ? 'border-green-300 ring-2 ring-green-100' :
                gateway.status === 'degraded' ? 'border-amber-300 ring-2 ring-amber-100' :
                'border-red-300 ring-2 ring-red-100'
              }`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      gateway.status === 'online' ? 'bg-green-100 text-green-600' :
                      gateway.status === 'degraded' ? 'bg-amber-100 text-amber-600' :
                      'bg-red-100 text-red-600'
                    }`}>
                      <CreditCard size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#212121]">{gateway.name}</h3>
                      <p className="text-xs text-[#757575]">Payment Gateway</p>
                    </div>
                  </div>
                  <Badge className={`${
                    gateway.status === 'online' ? 'bg-green-100 text-green-700' :
                    gateway.status === 'degraded' ? 'bg-amber-100 text-amber-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {gateway.status.charAt(0).toUpperCase() + gateway.status.slice(1)}
                  </Badge>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#757575]">Uptime</span>
                    <span className="font-bold text-[#212121]">{gateway.uptime}%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#757575]">Response Time</span>
                    <span className={`font-bold ${gateway.responseTime > 500 ? 'text-red-600' : 'text-green-600'}`}>
                      {gateway.responseTime}ms
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#757575]">Last Checked</span>
                    <span className="font-medium text-[#212121]">{gateway.lastCheck}</span>
                  </div>

                  <div className="pt-3 border-t border-[#E0E0E0]">
                    <Button 
                      onClick={() => refreshGatewayStatus(gateway.id)}
                      size="sm" 
                      variant="outline" 
                      className="w-full"
                    >
                      <RefreshCcw size={14} className="mr-2" />
                      Refresh Status
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* System Health */}
          <div className="bg-white border border-[#E0E0E0] rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-[#212121] mb-4">System Health Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">
                  {gatewayStatuses.filter(g => g.status === 'online').length}/{gatewayStatuses.length}
                </div>
                <p className="text-sm text-[#757575] mt-1">Gateways Online</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#212121]">
                  {(gatewayStatuses.reduce((sum, g) => sum + g.uptime, 0) / gatewayStatuses.length).toFixed(2)}%
                </div>
                <p className="text-sm text-[#757575] mt-1">Avg Uptime</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#212121]">
                  {Math.round(gatewayStatuses.reduce((sum, g) => sum + g.responseTime, 0) / gatewayStatuses.length)}ms
                </div>
                <p className="text-sm text-[#757575] mt-1">Avg Response</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-600">
                  {gatewayStatuses.filter(g => g.status === 'degraded').length}
                </div>
                <p className="text-sm text-[#757575] mt-1">Warnings</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hourly Trends Tab */}
      {activeTab === 'hourly-trends' && (
        <div className="space-y-4">
          {/* Peak Hour Card */}
          <div className="bg-gradient-to-r from-[#14B8A6] to-[#0D9488] text-white p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold mb-2">Peak Hour Today</h3>
                <p className="text-3xl font-bold">{peakHour.hour}</p>
                <p className="text-sm opacity-90 mt-1">${peakHour.amount.toLocaleString()} revenue • {peakHour.transactions} transactions</p>
              </div>
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <TrendingUp size={32} />
              </div>
            </div>
          </div>

          {/* Hourly Breakdown */}
          <div className="bg-white border border-[#E0E0E0] rounded-xl overflow-hidden shadow-sm">
            <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA]">
              <h3 className="font-bold text-[#212121]">Revenue by Hour (Last 24 Hours)</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#FAFAFA] text-[#757575] font-medium border-b border-[#E0E0E0]">
                  <tr>
                    <th className="px-6 py-3 text-left">Hour</th>
                    <th className="px-6 py-3 text-right">Revenue</th>
                    <th className="px-6 py-3 text-right">Transactions</th>
                    <th className="px-6 py-3 text-right">Avg per Txn</th>
                    <th className="px-6 py-3 text-left">Activity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E0E0E0]">
                  {hourlyRevenue.map((hour) => {
                    const avgPerTxn = hour.transactions > 0 ? hour.amount / hour.transactions : 0;
                    const maxAmount = Math.max(...hourlyRevenue.map(h => h.amount));
                    const widthPercent = (hour.amount / maxAmount) * 100;
                    
                    return (
                      <tr key={hour.hour} className="hover:bg-[#FAFAFA]">
                        <td className="px-6 py-4 font-medium text-[#212121]">
                          {hour.hour}
                          {hour.hour === peakHour.hour && (
                            <Badge className="ml-2 bg-[#14B8A6] text-white text-xs">Peak</Badge>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right font-medium text-[#212121]">
                          ${hour.amount.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 text-right text-[#757575]">{hour.transactions}</td>
                        <td className="px-6 py-4 text-right text-[#757575]">${avgPerTxn.toFixed(2)}</td>
                        <td className="px-6 py-4">
                          <div className="w-full bg-[#E0E0E0] rounded-full h-2">
                            <div 
                              className="bg-[#14B8A6] h-2 rounded-full transition-all"
                              style={{ width: `${widthPercent}%` }}
                            ></div>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Modals & Drawers */}
      <ExportFinanceReportModal 
        isOpen={isExportOpen} 
        onClose={() => setIsExportOpen(false)} 
      />

      <TransactionDetailsDrawer 
        transaction={selectedTxn} 
        onClose={() => setSelectedTxn(null)} 
      />
    </div>
  );
}