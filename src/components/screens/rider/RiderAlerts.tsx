import React from 'react';
import { PageHeader } from '../../ui/page-header';
import { toast } from 'sonner@2.0.3';
import { CheckCircle } from 'lucide-react';

export function RiderAlerts() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Rider Alerts"
        subtitle="Delivery incidents and notifications"
        actions={
          <button 
            onClick={() => toast.info('Mark all as read')}
            className="px-4 py-2 bg-white border border-[#E0E0E0] text-[#212121] font-medium rounded-lg hover:bg-[#F5F5F5] flex items-center gap-2"
          >
            <CheckCircle size={16} />
            Mark All Read
          </button>
        }
      />

      <div className="space-y-4">
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex gap-4 items-start">
              <div className="p-2 bg-white rounded-full text-[#EF4444] shadow-sm">
                  <Clock size={24} />
              </div>
              <div className="flex-1">
                  <div className="flex justify-between items-start">
                      <h3 className="font-bold text-[#991B1B]">SLA Breach: Order #9921</h3>
                      <span className="text-xs font-bold text-[#991B1B]">5 mins ago</span>
                  </div>
                  <p className="text-sm text-[#7F1D1D] mt-1">Order delayed by 15 mins. Rider stuck in traffic zone B.</p>
                  <div className="flex gap-3 mt-3">
                      <button className="px-3 py-1.5 bg-[#EF4444] text-white text-xs font-bold rounded hover:bg-[#DC2626]">Notify Customer</button>
                      <button className="px-3 py-1.5 bg-white border border-red-200 text-[#991B1B] text-xs font-bold rounded hover:bg-red-50">Re-assign</button>
                  </div>
              </div>
          </div>

          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl flex gap-4 items-start">
              <div className="p-2 bg-white rounded-full text-[#F59E0B] shadow-sm">
                  <UserX size={24} />
              </div>
              <div className="flex-1">
                  <div className="flex justify-between items-start">
                      <h3 className="font-bold text-[#92400E]">Rider No-Show</h3>
                      <span className="text-xs font-bold text-[#92400E]">30 mins ago</span>
                  </div>
                  <p className="text-sm text-[#92400E] mt-1">Rider Michael C. marked 'Available' but unresponsive for 2 assignments.</p>
                  <div className="flex gap-3 mt-3">
                      <button className="px-3 py-1.5 bg-[#F59E0B] text-white text-xs font-bold rounded hover:bg-[#D97706]">Call Rider</button>
                      <button className="px-3 py-1.5 bg-white border border-yellow-200 text-[#92400E] text-xs font-bold rounded hover:bg-yellow-50">Mark Offline</button>
                  </div>
              </div>
          </div>

          <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl flex gap-4 items-start">
              <div className="p-2 bg-white rounded-full text-[#F97316] shadow-sm">
                  <MapPin size={24} />
              </div>
              <div className="flex-1">
                  <div className="flex justify-between items-start">
                      <h3 className="font-bold text-[#9A3412]">Zone Deviation</h3>
                      <span className="text-xs font-bold text-[#9A3412]">10 mins ago</span>
                  </div>
                  <p className="text-sm text-[#9A3412] mt-1">Vehicle EV-012 detected outside serviceable area (Zone A).</p>
                  <div className="flex gap-3 mt-3">
                      <button className="px-3 py-1.5 bg-white border border-orange-200 text-[#9A3412] text-xs font-bold rounded hover:bg-orange-50">View Location</button>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
}