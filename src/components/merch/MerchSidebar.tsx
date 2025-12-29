import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingBag,
  Tag,
  Megaphone,
  Boxes,
  Map,
  BarChart3,
  AlertTriangle,
  ShieldCheck,
  ChevronDown,
  LogOut,
  Store,
} from "lucide-react";
import { cn } from "../../lib/utils";
import { ROUTES } from "../../config/routes";

interface MerchSidebarProps {
  onLogout?: () => void;
}

export function MerchSidebar({
  onLogout,
}: MerchSidebarProps) {
  const location = useLocation();
  
  const navItems = [
    {
      id: "overview",
      label: "Merchandising Overview",
      icon: LayoutDashboard,
      path: ROUTES.MERCH.OVERVIEW,
    },
    {
      id: "catalog",
      label: "Catalog Merchandising",
      icon: ShoppingBag,
      path: ROUTES.MERCH.CATALOG,
    },
    { id: "pricing", label: "Pricing Engine", icon: Tag, path: ROUTES.MERCH.PRICING },
    {
      id: "promotions",
      label: "Promotion Campaigns",
      icon: Megaphone,
      path: ROUTES.MERCH.CAMPAIGNS,
    },
    {
      id: "allocation",
      label: "Allocation & Stock",
      icon: Boxes,
      path: ROUTES.MERCH.ALLOCATION,
    },
    {
      id: "geofence",
      label: "Geofence & Targeting",
      icon: Map,
      path: ROUTES.MERCH.GEOFENCE,
    },
    {
      id: "analytics",
      label: "Analytics & Insights",
      icon: BarChart3,
      path: ROUTES.MERCH.ANALYTICS,
    },
    {
      id: "alerts",
      label: "Alerts & Exceptions",
      icon: AlertTriangle,
      path: ROUTES.MERCH.ALERTS,
    },
    {
      id: "compliance",
      label: "Compliance & Approvals",
      icon: ShieldCheck,
      path: ROUTES.MERCH.COMPLIANCE,
    },
  ];

  return (
    <div className="w-[220px] h-screen bg-[#111827] text-[#E6E6E6] flex flex-col fixed left-0 top-0 z-50 shadow-xl border-r border-[#1F2937]">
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
                  ? "bg-[#7C3AED] text-white shadow-[0_2px_4px_rgba(0,0,0,0.2)]"
                  : "text-[#B3B3B3] hover:bg-[#1F2937] hover:text-white",
              )}
            >
              <Icon
                size={18}
                className={cn(
                  isActive
                    ? "text-white"
                    : "text-[#808080] group-hover:text-white",
                )}
              />
              <span className="text-sm font-medium truncate">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-[#1F2937] bg-[#111827]">
        <div className="flex items-center gap-3 hover:bg-[#1F2937] p-2 rounded-lg cursor-pointer transition-colors">
          <div className="w-8 h-8 rounded-full bg-[#7C3AED] flex items-center justify-center border border-[#5B21B6] text-white font-bold text-xs">
            AL
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium text-white truncate">
              Alice L.
            </p>
            <p className="text-xs text-[#808080] truncate">
              Head of Merch
            </p>
          </div>
          <button onClick={onLogout}>
            <LogOut
              size={16}
              className="text-[#666666] hover:text-[#F87171]"
            />
          </button>
        </div>
      </div>
    </div>
  );
}