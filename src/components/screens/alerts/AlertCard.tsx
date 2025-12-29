import React from "react";
import { Alert, AlertActionPayload } from "./alertsApi";
import { 
  AlertTriangle, 
  Clock, 
  MapPin, 
  Phone, 
  UserX, 
  Truck, 
  PackageX, 
  MoreHorizontal,
  CheckCircle2,
  MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";

interface AlertCardProps {
  alert: Alert;
  onAction: (id: string, payload: AlertActionPayload) => void;
}

export function AlertCard({ alert, onAction }: AlertCardProps) {
  
  // Define styles based on priority
  const priorityStyles = {
    critical: "bg-red-50 border-l-4 border-l-red-500",
    high: "bg-orange-50 border-l-4 border-l-orange-500",
    medium: "bg-yellow-50 border-l-4 border-l-yellow-400",
    low: "bg-blue-50 border-l-4 border-l-blue-400",
  };

  const getIcon = () => {
    switch (alert.type) {
      case "sla_breach": return <Clock className="text-red-600" />;
      case "rider_no_show": return <UserX className="text-orange-600" />;
      case "delayed_delivery": return <Truck className="text-yellow-600" />;
      case "zone_deviation": return <MapPin className="text-blue-600" />;
      case "vehicle_breakdown": return <AlertTriangle className="text-red-600" />;
      case "rto_return": return <PackageX className="text-purple-600" />;
      default: return <AlertTriangle className="text-gray-600" />;
    }
  };

  const renderActionButtons = () => {
    return alert.actionsSuggested.map((action) => {
      switch (action) {
        case "notify_customer":
          return (
            <Button 
              key={action} 
              size="sm" 
              variant="outline" 
              className="bg-white border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800"
              onClick={() => onAction(alert.id, { actionType: "notify_customer" })}
            >
              Notify Customer
            </Button>
          );
        case "reassign_rider":
          return (
            <Button 
              key={action} 
              size="sm" 
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={() => onAction(alert.id, { actionType: "reassign_rider" })}
            >
              Re-assign
            </Button>
          );
        case "call_rider":
          return (
            <Button 
              key={action} 
              size="sm" 
              variant="outline"
              className="bg-white border-orange-200 text-orange-700 hover:bg-orange-50"
              onClick={() => onAction(alert.id, { actionType: "call_rider" })}
            >
              <Phone size={14} className="mr-1" /> Call Rider
            </Button>
          );
        case "view_location":
          return (
            <Button 
              key={action} 
              size="sm" 
              variant="outline"
              className="bg-white border-blue-200 text-blue-700 hover:bg-blue-50"
              onClick={() => onAction(alert.id, { actionType: "view_location" })}
            >
              <MapPin size={14} className="mr-1" /> Location
            </Button>
          );
         case "mark_offline":
          return (
            <Button 
               key={action}
               size="sm"
               variant="secondary"
               onClick={() => onAction(alert.id, { actionType: "mark_offline" })}
            >
              Mark Offline
            </Button>
          );
        default:
          return null;
      }
    });
  };

  return (
    <div className={cn("p-4 rounded-lg shadow-sm border border-gray-100 flex gap-4 transition-all hover:shadow-md", priorityStyles[alert.priority])}>
      <div className="flex-shrink-0 mt-1">
        {getIcon()}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-bold text-gray-900 text-sm md:text-base">{alert.title}</h3>
              <Badge variant="outline" className="bg-white/50 border-gray-300 text-xs font-normal">
                {alert.status.replace("_", " ").toUpperCase()}
              </Badge>
              {alert.priority === 'critical' && <Badge className="bg-red-600 hover:bg-red-600">CRITICAL</Badge>}
            </div>
            <p className="text-sm text-gray-700 mb-2">{alert.description}</p>
            
            <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
              <span className="flex items-center gap-1">
                 <Clock size={12} /> {formatDistanceToNow(new Date(alert.createdAt), { addSuffix: true })}
              </span>
              {alert.source.riderName && <span>Rider: <strong>{alert.source.riderName}</strong></span>}
              {alert.source.orderId && <span>Order: <strong>#{alert.source.orderId}</strong></span>}
              {alert.source.vehicleId && <span>Vehicle: <strong>{alert.source.vehicleId}</strong></span>}
            </div>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 -mt-2 -mr-2">
                <MoreHorizontal size={16} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onAction(alert.id, { actionType: "acknowledge" })}>
                Acknowledge
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onAction(alert.id, { actionType: "add_note" })}>
                Add Note
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                 className="text-green-600 focus:text-green-700"
                 onClick={() => onAction(alert.id, { actionType: "resolve" })}
              >
                <CheckCircle2 className="mr-2 h-4 w-4" /> Mark Resolved
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2 mt-2">
          {renderActionButtons()}
        </div>

        {/* Timeline Preview (Most recent) */}
        {alert.timeline.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-200/50 text-xs text-gray-500 flex items-center gap-2">
             <MessageSquare size={12} />
             <span className="italic truncate max-w-[400px]">
               Latest update: {alert.timeline[alert.timeline.length-1].note || `Status changed to ${alert.timeline[alert.timeline.length-1].status}`}
             </span>
          </div>
        )}
      </div>
    </div>
  );
}
