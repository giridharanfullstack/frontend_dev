import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  List,
  PackageSearch, 
  Warehouse, 
  ArrowDownToLine, 
  Send, 
  ClipboardCheck, 
  Users, 
  Activity, 
  Bell, 
  FileBarChart, 
  Smartphone, 
  Settings,
  Store,
  ChevronDown,
  LogOut,
  User
} from 'lucide-react';
import { cn } from "../lib/utils";
import { ROUTES } from "../config/routes";

interface SidebarProps {
  onLogout?: () => void;
}

export function Sidebar({ onLogout }: SidebarProps) {
  const location = useLocation();
  
  const navItems = [
    { id: 'overview', label: 'Store Overview', icon: LayoutDashboard, path: ROUTES.DARKSTORE.OVERVIEW },
    { id: 'liveorders', label: 'Live Orders', icon: List, path: ROUTES.DARKSTORE.LIVEORDERS },
    { id: 'pickpack', label: 'Pick & Pack Ops', icon: PackageSearch, path: ROUTES.DARKSTORE.PICKPACK },
    { id: 'inventory', label: 'Inventory Mgmt', icon: Warehouse, path: ROUTES.DARKSTORE.INVENTORY },
    { id: 'inbound', label: 'Inbound Ops', icon: ArrowDownToLine, path: ROUTES.DARKSTORE.INBOUND },
    { id: 'outbound', label: 'Outbound Ops', icon: Send, path: ROUTES.DARKSTORE.OUTBOUND },
    { id: 'qc', label: 'QC & Compliance', icon: ClipboardCheck, path: ROUTES.DARKSTORE.QC },
    { id: 'staff', label: 'Staff & Shifts', icon: Users, path: ROUTES.DARKSTORE.STAFF },
    { id: 'health', label: 'Store Health', icon: Activity, path: ROUTES.DARKSTORE.HEALTH },
    { id: 'alerts', label: 'Alerts', icon: Bell, path: ROUTES.DARKSTORE.ALERTS },
    { id: 'reports', label: 'Reports', icon: FileBarChart, path: ROUTES.DARKSTORE.REPORTS },
    { id: 'hsd', label: 'HSD Devices', icon: Smartphone, path: ROUTES.DARKSTORE.HSD },
    { id: 'utilities', label: 'Utilities', icon: Settings, path: ROUTES.DARKSTORE.UTILITIES },
  ];

  return (
    <div className="w-[220px] h-screen bg-[#111827] text-[#E6E6E6] flex flex-col fixed left-0 top-0 z-50 shadow-xl border-r border-[#1F2937]">
      {/* Store Selector */}
      <div className="p-4 border-b border-[#1F2937]">
        <div className="flex items-center gap-2 mb-2 text-[#9E9E9E] text-[10px] uppercase font-bold tracking-wider">
          <Store size={12} />
          <span>Current Store</span>
        </div>
        <details className="relative group">
          <summary className="list-none [&::-webkit-details-marker]:hidden w-full bg-[#1F2937] hover:bg-[#2A3647] transition-colors p-2.5 rounded-lg flex items-center justify-between cursor-pointer border border-transparent hover:border-[#32537A] outline-none">
            <div className="flex flex-col items-start">
              <span className="font-bold text-sm text-white">DS-Brooklyn-04</span>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
                <span className="text-[10px] text-[#4ADE80]">Online</span>
              </div>
            </div>
            <ChevronDown size={14} className="text-[#666666] group-hover:text-white transition-transform group-open:rotate-180" />
          </summary>
          
          <div className="absolute top-full left-0 right-0 mt-2 bg-[#1F2937] border border-[#32537A] rounded-lg shadow-xl overflow-hidden z-50">
            <div className="p-2.5 hover:bg-[#2A3647] cursor-pointer flex items-center justify-between border-b border-[#32537A]/50 transition-colors">
               <div className="flex flex-col items-start">
                 <span className="font-bold text-sm text-[#E6E6E6]">DS-Manhattan-10</span>
                 <div className="flex items-center gap-1.5 mt-1">
                   <span className="w-2 h-2 rounded-full bg-[#FACC15]" />
                   <span className="text-[10px] text-[#FACC15]">Heavy Load</span>
                 </div>
               </div>
            </div>
            <div className="p-2.5 hover:bg-[#2A3647] cursor-pointer flex items-center justify-between transition-colors">
               <div className="flex flex-col items-start">
                 <span className="font-bold text-sm text-[#E6E6E6]">DS-Queens-02</span>
                 <div className="flex items-center gap-1.5 mt-1">
                   <span className="w-2 h-2 rounded-full bg-[#9E9E9E]" />
                   <span className="text-[10px] text-[#9E9E9E]">Maintenance</span>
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
                  ? "bg-[#5289CD] text-white shadow-[0_2px_4px_rgba(0,0,0,0.2)]" 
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
          <div className="w-8 h-8 rounded-full bg-[#32537A] flex items-center justify-center border border-[#3D6AA1] text-white font-bold text-xs">
            AM
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium text-white truncate">Alex M.</p>
            <p className="text-xs text-[#808080] truncate">Shift Lead</p>
          </div>
          <button onClick={onLogout}>
            <LogOut size={16} className="text-[#666666] hover:text-[#F87171]" />
          </button>
        </div>
      </div>
    </div>
  );
}
