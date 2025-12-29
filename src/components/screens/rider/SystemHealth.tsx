import React from 'react';
import { PageHeader } from '../../ui/page-header';
import { toast } from 'sonner@2.0.3';
import { Activity, Smartphone, Signal, RefreshCw } from 'lucide-react';

export function SystemHealth() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="System Health"
        subtitle="Platform monitoring and diagnostics"
        actions={
          <button 
            onClick={() => toast.info('Running diagnostics...')}
            className="px-4 py-2 bg-white border border-[#E0E0E0] text-[#212121] font-medium rounded-lg hover:bg-[#F5F5F5] flex items-center gap-2"
          >
            <Activity size={16} />
            Run Diagnostics
          </button>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm flex items-center gap-4">
              <div className="p-3 bg-green-100 text-green-700 rounded-lg">
                  <Activity size={24} />
              </div>
              <div>
                  <p className="text-[#757575] text-sm font-medium">System Uptime</p>
                  <h3 className="text-2xl font-bold text-[#212121]">99.98%</h3>
              </div>
          </div>
           <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm flex items-center gap-4">
              <div className="p-3 bg-blue-100 text-blue-700 rounded-lg">
                  <Smartphone size={24} />
              </div>
              <div>
                  <p className="text-[#757575] text-sm font-medium">Active Devices</p>
                  <h3 className="text-2xl font-bold text-[#212121]">48 / 50</h3>
              </div>
          </div>
           <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm flex items-center gap-4">
              <div className="p-3 bg-red-100 text-red-700 rounded-lg">
                  <Signal size={24} />
              </div>
              <div>
                  <p className="text-[#757575] text-sm font-medium">Connectivity Issues</p>
                  <h3 className="text-2xl font-bold text-[#212121]">2</h3>
              </div>
          </div>
      </div>

      <div className="bg-white border border-[#E0E0E0] rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA]">
            <h3 className="font-bold text-[#212121]">Device Health Logs</h3>
        </div>
        <table className="w-full text-sm text-left">
            <thead className="bg-[#F5F7FA] text-[#757575] font-medium border-b border-[#E0E0E0]">
              <tr>
                <th className="px-6 py-3">Device ID</th>
                <th className="px-6 py-3">Rider</th>
                <th className="px-6 py-3">App Version</th>
                <th className="px-6 py-3">Battery</th>
                <th className="px-6 py-3">Signal</th>
                <th className="px-6 py-3">Last Sync</th>
                <th className="px-6 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0E0E0]">
              <tr className="hover:bg-[#FAFAFA]">
                <td className="px-6 py-4 font-mono text-[#616161]">DEV-001</td>
                <td className="px-6 py-4 font-medium text-[#212121]">John Doe</td>
                <td className="px-6 py-4 text-[#616161]">v2.4.1</td>
                <td className="px-6 py-4 text-[#16A34A] font-bold">85%</td>
                <td className="px-6 py-4 text-[#16A34A] font-bold">Strong</td>
                <td className="px-6 py-4 text-[#616161]">Just now</td>
                <td className="px-6 py-4 text-right">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#DCFCE7] text-[#166534]">Healthy</span>
                </td>
              </tr>
              <tr className="hover:bg-[#FAFAFA]">
                <td className="px-6 py-4 font-mono text-[#616161]">DEV-014</td>
                <td className="px-6 py-4 font-medium text-[#212121]">Mike Ross</td>
                <td className="px-6 py-4 text-[#616161]">v2.4.0 <span className="text-xs text-red-500">(Old)</span></td>
                <td className="px-6 py-4 text-[#EAB308] font-bold">12%</td>
                <td className="px-6 py-4 text-[#EF4444] font-bold">Weak</td>
                <td className="px-6 py-4 text-[#616161]">15m ago</td>
                <td className="px-6 py-4 text-right">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#FEE2E2] text-[#991B1B]">Attention</span>
                </td>
              </tr>
            </tbody>
        </table>
      </div>
    </div>
  );
}