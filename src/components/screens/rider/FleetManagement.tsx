import React from 'react';
import { PageHeader } from '../../ui/page-header';
import { toast } from 'sonner@2.0.3';
import { Plus } from 'lucide-react';

export function FleetManagement() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Fleet Management"
        subtitle="Vehicle tracking and maintenance"
        actions={
          <button 
            onClick={() => toast.info('Add vehicle')}
            className="px-4 py-2 bg-[#16A34A] text-white font-medium rounded-lg hover:bg-[#15803D] flex items-center gap-2"
          >
            <Plus size={16} />
            Add Vehicle
          </button>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm">
             <h3 className="font-bold text-[#212121] mb-2 flex items-center gap-2">
                 <Bike size={18} className="text-[#F97316]" /> Total Fleet
             </h3>
             <div className="flex items-end gap-2">
                 <span className="text-3xl font-bold text-[#212121]">85</span>
                 <span className="text-xs text-[#757575] mb-1">vehicles</span>
             </div>
          </div>
          <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm">
             <h3 className="font-bold text-[#212121] mb-2 flex items-center gap-2">
                 <AlertTriangle size={18} className="text-[#EF4444]" /> Maintenance
             </h3>
             <div className="flex items-end gap-2">
                 <span className="text-3xl font-bold text-[#EF4444]">4</span>
                 <span className="text-xs text-[#757575] mb-1">in service</span>
             </div>
          </div>
          <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm">
             <h3 className="font-bold text-[#212121] mb-2 flex items-center gap-2">
                 <Fuel size={18} className="text-[#10B981]" /> EV Usage
             </h3>
             <div className="flex items-end gap-2">
                 <span className="text-3xl font-bold text-[#212121]">65%</span>
                 <span className="text-xs text-[#757575] mb-1">of fleet</span>
             </div>
          </div>
          <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm">
             <h3 className="font-bold text-[#212121] mb-2 flex items-center gap-2">
                 <Wrench size={18} className="text-[#3B82F6]" /> Scheduled
             </h3>
             <div className="flex items-end gap-2">
                 <span className="text-3xl font-bold text-[#212121]">12</span>
                 <span className="text-xs text-[#757575] mb-1">next week</span>
             </div>
          </div>
      </div>

      <div className="bg-white border border-[#E0E0E0] rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA]">
            <h3 className="font-bold text-[#212121]">Vehicle Status</h3>
        </div>
        <table className="w-full text-sm text-left">
            <thead className="bg-[#F5F7FA] text-[#757575] font-medium border-b border-[#E0E0E0]">
              <tr>
                <th className="px-6 py-3">Vehicle ID</th>
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3">Assigned Rider</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Condition</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0E0E0]">
              <tr className="hover:bg-[#FAFAFA]">
                <td className="px-6 py-4 font-medium text-[#212121]">EV-SCOOT-012</td>
                <td className="px-6 py-4 text-[#616161]">Electric Scooter</td>
                <td className="px-6 py-4">John Doe</td>
                <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#DCFCE7] text-[#166534]">
                       Active
                    </span>
                </td>
                <td className="px-6 py-4">Good (85%)</td>
                <td className="px-6 py-4 text-right">
                    <button className="text-[#F97316] hover:text-[#EA580C] font-medium text-xs">Details</button>
                </td>
              </tr>
               <tr className="hover:bg-[#FAFAFA]">
                <td className="px-6 py-4 font-medium text-[#212121]">MOTO-GAS-055</td>
                <td className="px-6 py-4 text-[#616161]">Motorbike (Gas)</td>
                <td className="px-6 py-4 text-[#9E9E9E] italic">Unassigned</td>
                <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#FEE2E2] text-[#991B1B]">
                       Maintenance
                    </span>
                </td>
                <td className="px-6 py-4">Needs Service</td>
                <td className="px-6 py-4 text-right">
                    <button className="text-[#F97316] hover:text-[#EA580C] font-medium text-xs">Manage</button>
                </td>
              </tr>
            </tbody>
        </table>
      </div>
    </div>
  );
}