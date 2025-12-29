import React from 'react';
import { PageHeader } from '../../ui/page-header';
import { toast } from 'sonner@2.0.3';
import { CheckCircle, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';

export function TaskApprovals() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Task Approvals"
        subtitle="Pending requests and validations"
        actions={
          <button 
            onClick={() => toast.info('Approve selected')}
            className="px-4 py-2 bg-[#16A34A] text-white font-medium rounded-lg hover:bg-[#15803D] flex items-center gap-2"
          >
            <CheckCircle size={16} />
            Approve Selected
          </button>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center mb-4">
                  <AlertTriangle size={32} className="text-[#F97316]" />
              </div>
              <h3 className="text-2xl font-bold text-[#212121]">8</h3>
              <p className="text-[#757575] text-sm">Pending Requests</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-4">
                  <CheckCircle2 size={32} className="text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-[#212121]">124</h3>
              <p className="text-[#757575] text-sm">Approved Today</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-4">
                  <XCircle size={32} className="text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-[#212121]">12</h3>
              <p className="text-[#757575] text-sm">Rejected Today</p>
          </div>
      </div>

      <div className="bg-white border border-[#E0E0E0] rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA]">
            <h3 className="font-bold text-[#212121]">Approval Queue</h3>
        </div>
        <table className="w-full text-sm text-left">
            <thead className="bg-[#F5F7FA] text-[#757575] font-medium border-b border-[#E0E0E0]">
              <tr>
                <th className="px-6 py-3">Request Type</th>
                <th className="px-6 py-3">Details</th>
                <th className="px-6 py-3">Requested By</th>
                <th className="px-6 py-3">Time</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0E0E0]">
              <tr className="hover:bg-[#FAFAFA]">
                <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700">Order Exception</span>
                </td>
                <td className="px-6 py-4">
                    <p className="font-medium text-[#212121]">Mark Order #9921 as Delivered</p>
                    <p className="text-xs text-[#757575]">Reason: Customer app sync issue</p>
                </td>
                <td className="px-6 py-4 text-[#616161]">John Doe (Rider)</td>
                <td className="px-6 py-4 text-[#616161]">5 mins ago</td>
                <td className="px-6 py-4 text-right flex justify-end gap-2">
                    <button className="p-1 hover:bg-green-50 text-green-600 rounded"><CheckCircle2 size={18} /></button>
                    <button className="p-1 hover:bg-red-50 text-red-600 rounded"><XCircle size={18} /></button>
                </td>
              </tr>
               <tr className="hover:bg-[#FAFAFA]">
                <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">Vehicle Request</span>
                </td>
                <td className="px-6 py-4">
                    <p className="font-medium text-[#212121]">Swap to EV-SCOOT-044</p>
                    <p className="text-xs text-[#757575]">Reason: Current bike flat tire</p>
                </td>
                <td className="px-6 py-4 text-[#616161]">Sarah Smith (Rider)</td>
                <td className="px-6 py-4 text-[#616161]">20 mins ago</td>
                <td className="px-6 py-4 text-right flex justify-end gap-2">
                    <button className="p-1 hover:bg-green-50 text-green-600 rounded"><CheckCircle2 size={18} /></button>
                    <button className="p-1 hover:bg-red-50 text-red-600 rounded"><XCircle size={18} /></button>
                </td>
              </tr>
            </tbody>
        </table>
      </div>
    </div>
  );
}