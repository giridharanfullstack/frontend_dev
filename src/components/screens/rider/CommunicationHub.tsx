import React from 'react';
import { PageHeader } from '../../ui/page-header';
import { toast } from 'sonner@2.0.3';
import { MessageSquare, BellRing, Send, AlertTriangle } from 'lucide-react';

export function CommunicationHub() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Communication Hub"
        subtitle="Rider messaging and support"
        actions={
          <button 
            onClick={() => toast.info('New broadcast')}
            className="px-4 py-2 bg-[#16A34A] text-white font-medium rounded-lg hover:bg-[#15803D] flex items-center gap-2"
          >
            <MessageSquare size={16} />
            Broadcast
          </button>
        }
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
          {/* Chat List */}
          <div className="bg-white border border-[#E0E0E0] rounded-xl overflow-hidden flex flex-col">
              <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA]">
                  <h3 className="font-bold text-[#212121]">Active Chats</h3>
              </div>
              <div className="flex-1 overflow-y-auto">
                  <div className="p-4 border-b border-[#E0E0E0] hover:bg-[#F5F5F5] cursor-pointer bg-blue-50">
                      <div className="flex justify-between mb-1">
                          <span className="font-bold text-[#212121]">John Doe (Rider)</span>
                          <span className="text-xs text-[#757575]">2m ago</span>
                      </div>
                      <p className="text-sm text-[#616161] truncate">I'm stuck at the gate, customer not answering.</p>
                  </div>
                   <div className="p-4 border-b border-[#E0E0E0] hover:bg-[#F5F5F5] cursor-pointer">
                      <div className="flex justify-between mb-1">
                          <span className="font-bold text-[#212121]">Team Lead: Sarah</span>
                          <span className="text-xs text-[#757575]">15m ago</span>
                      </div>
                      <p className="text-sm text-[#616161] truncate">Shift change updates regarding rain.</p>
                  </div>
                  <div className="p-4 border-b border-[#E0E0E0] hover:bg-[#F5F5F5] cursor-pointer">
                      <div className="flex justify-between mb-1">
                          <span className="font-bold text-[#212121]">Mike Ross (Rider)</span>
                          <span className="text-xs text-[#757575]">1h ago</span>
                      </div>
                      <p className="text-sm text-[#616161] truncate">Bike breakdown resolved. Back online.</p>
                  </div>
              </div>
          </div>

          {/* Chat Window */}
          <div className="lg:col-span-2 bg-white border border-[#E0E0E0] rounded-xl overflow-hidden flex flex-col shadow-sm">
              <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA] flex justify-between items-center">
                  <div className="flex items-center gap-2">
                       <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold">JD</div>
                       <div>
                           <h3 className="font-bold text-[#212121]">John Doe</h3>
                           <p className="text-xs text-[#16A34A]">Online • Order #9921</p>
                       </div>
                  </div>
                  <button className="text-[#EF4444] text-xs font-bold border border-[#EF4444] px-2 py-1 rounded hover:bg-red-50 flex items-center gap-1">
                      <AlertTriangle size={12} /> Flag Issue
                  </button>
              </div>
              
              <div className="flex-1 bg-gray-50 p-4 space-y-4 overflow-y-auto">
                  <div className="flex justify-start">
                      <div className="bg-white p-3 rounded-lg border border-[#E0E0E0] max-w-[80%] shadow-sm">
                          <p className="text-sm text-[#212121]">Hello Dispatch, I've arrived at the location but the gate is locked.</p>
                          <span className="text-[10px] text-[#9E9E9E] mt-1 block">10:42 AM</span>
                      </div>
                  </div>
                   <div className="flex justify-end">
                      <div className="bg-[#FFF7ED] p-3 rounded-lg border border-[#F97316]/20 max-w-[80%] shadow-sm">
                          <p className="text-sm text-[#212121]">Hi John, please try calling the customer on the app. I'll also try from here.</p>
                          <span className="text-[10px] text-[#F97316] mt-1 block">10:43 AM</span>
                      </div>
                  </div>
                   <div className="flex justify-start">
                      <div className="bg-white p-3 rounded-lg border border-[#E0E0E0] max-w-[80%] shadow-sm">
                          <p className="text-sm text-[#212121]">Customer picked up. Proceeding to door.</p>
                          <span className="text-[10px] text-[#9E9E9E] mt-1 block">10:45 AM</span>
                      </div>
                  </div>
              </div>

              <div className="p-4 border-t border-[#E0E0E0] bg-white flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Type your message..." 
                    className="flex-1 h-10 px-3 rounded-lg border border-[#E0E0E0] focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316] outline-none"
                  />
                  <button className="bg-[#F97316] text-white p-2 rounded-lg hover:bg-[#EA580C]">
                      <Send size={20} />
                  </button>
              </div>
          </div>
      </div>
    </div>
  );
}