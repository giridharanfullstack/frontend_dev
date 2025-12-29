import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Bike, 
  MapPin, 
  AlertTriangle, 
  BarChart3, 
  CalendarClock, 
  MessageSquare, 
  Activity, 
  ClipboardCheck,
  ChevronDown,
  LogOut,
  Store
} from 'lucide-react';
import { cn } from "../../lib/utils";
import { ROUTES } from "../../config/routes";

interface RiderSidebarProps {
  onLogout?: () => void;
}

export function RiderSidebar({ onLogout }: RiderSidebarProps) {
  const location = useLocation();
  
  const navItems = [
    { id: 'overview', label: 'Rider Overview', icon: LayoutDashboard, path: ROUTES.RIDER.OVERVIEW },
    { id: 'hr', label: 'Rider HR & Docs', icon: Users, path: ROUTES.RIDER.HR },
    { id: 'dispatch', label: 'Dispatch Operations', icon: MapPin, path: ROUTES.RIDER.DISPATCH },
    { id: 'fleet', label: 'Fleet & Vehicle', icon: Bike, path: ROUTES.RIDER.FLEET },
    { id: 'alerts', label: 'Alerts & Exceptions', icon: AlertTriangle, path: ROUTES.RIDER.ALERTS },
    { id: 'analytics', label: 'Analytics & Reports', icon: BarChart3, path: ROUTES.RIDER.ANALYTICS },
    { id: 'shifts', label: 'Staff & Shifts', icon: CalendarClock, path: ROUTES.RIDER.SHIFTS },
    { id: 'communication', label: 'Communication Hub', icon: MessageSquare, path: ROUTES.RIDER.COMMUNICATION },
    { id: 'health', label: 'System Health', icon: Activity, path: ROUTES.RIDER.HEALTH },
    { id: 'approvals', label: 'Task Approvals', icon: ClipboardCheck, path: ROUTES.RIDER.APPROVALS },
  ];

  return (
    <div className="w-[220px] h-screen bg-[#111827] text-[#E6E6E6] flex flex-col fixed left-0 top-0 z-50 shadow-xl border-r border-[#1F2937]">
      {/* Region Selector */}
      <div className="p-4 border-b border-[#1F2937]">
        <div className="flex items-center gap-2 mb-2 text-[#9E9E9E] text-[10px] uppercase font-bold tracking-wider">
          <Store size={12} />
          <span>Current Hub</span>
        </div>
        <details className="relative group">
          <summary className="list-none [&::-webkit-details-marker]:hidden w-full bg-[#1F2937] hover:bg-[#2A3647] transition-colors p-2.5 rounded-lg flex items-center justify-between cursor-pointer border border-transparent hover:border-[#F97316] outline-none">
            <div className="flex flex-col items-start">
              <span className="font-bold text-sm text-white">Downtown Hub</span>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
                <span className="text-[10px] text-[#F97316]">Active</span>
              </div>
            </div>
            <ChevronDown size={14} className="text-[#666666] group-hover:text-white transition-transform group-open:rotate-180" />
          </summary>
          
          <div className="absolute top-full left-0 right-0 mt-2 bg-[#1F2937] border border-[#F97316] rounded-lg shadow-xl overflow-hidden z-50">
            <div className="p-2.5 hover:bg-[#2A3647] cursor-pointer flex items-center justify-between border-b border-[#F97316]/50 transition-colors">
               <div className="flex flex-col items-start">
                 <span className="font-bold text-sm text-[#E6E6E6]">Westside Hub</span>
                 <div className="flex items-center gap-1.5 mt-1">
                   <span className="w-2 h-2 rounded-full bg-[#F97316]" />
                   <span className="text-[10px] text-[#F97316]">Active</span>
                 </div>
               </div>
            </div>
          </div>
        </details>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 space-y-0.5 px-2">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          // Only mark as active if path matches AND it's the first item with this path (primary item)
          const isPathMatch = location.pathname === item.path;
          const isFirstWithPath = navItems.findIndex(n => n.path === item.path) === index;
          const isActive = isPathMatch && isFirstWithPath;
          return (
            <Link
              key={item.id}
              to={item.path}
              className={cn(
                "w-full h-11 px-3 flex items-center gap-3 transition-all rounded-lg relative group",
                isActive 
                  ? "bg-[#F97316] text-white shadow-[0_2px_4px_rgba(0,0,0,0.2)]" 
                  : "text-[#B3B3B3] hover:bg-[#1F2937] hover:text-white"
              )}
            >
              <Icon size={18} className={cn(isActive ? "text-white" : "text-[#808080] group-hover:text-white")} />
              <span className="text-sm font-medium truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-[#1F2937] bg-[#111827]">
        <div className="flex items-center gap-3 hover:bg-[#1F2937] p-2 rounded-lg cursor-pointer transition-colors">
          <div className="w-8 h-8 rounded-full bg-[#F97316] flex items-center justify-center border border-[#C2410C] text-white font-bold text-xs">
            OM
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium text-white truncate">Ops Manager</p>
            <p className="text-xs text-[#808080] truncate">Fleet Lead</p>
          </div>
          <button onClick={onLogout}>
            <LogOut size={16} className="text-[#666666] hover:text-[#F87171]" />
          </button>
        </div>
      </div>
    </div>
  );
}
