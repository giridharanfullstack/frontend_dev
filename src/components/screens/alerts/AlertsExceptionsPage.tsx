import React, { useState, useEffect } from "react";
import { 
  Alert, 
  AlertActionPayload, 
  fetchAlerts, 
  performAlertAction, 
  clearResolvedAlerts 
} from "./alertsApi";
import { AlertCard } from "./AlertCard";
import { ReassignRiderModal } from "./modals/ReassignRiderModal";
import { NotifyCustomerModal } from "./modals/NotifyCustomerModal";
import { LocationMapModal } from "./modals/LocationMapModal";
import { AddNoteModal } from "./modals/AddNoteModal";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { 
  CheckCircle2, 
  Filter, 
  Activity, 
  Search,
  RefreshCw,
  Trash2
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export function AlertsExceptionsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<"all" | "open" | "resolved">("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Modal States
  const [activeAlertId, setActiveAlertId] = useState<string | null>(null);
  const [modalState, setModalState] = useState<{
    reassign: boolean;
    notify: boolean;
    location: boolean;
    addNote: boolean;
    callRider: boolean; // Just a confirm dialog usually
  }>({
    reassign: false,
    notify: false,
    location: false,
    addNote: false,
    callRider: false
  });

  const loadAlerts = async () => {
    setLoading(true);
    try {
      const data = await fetchAlerts("all"); // fetch all and filter locally
      setAlerts(data);
    } catch (e) {
      toast.error("Failed to load alerts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAlerts();
    const interval = setInterval(loadAlerts, 60000); // Poll every minute
    return () => clearInterval(interval);
  }, []);

  const activeAlert = alerts.find(a => a.id === activeAlertId);

  // Computed alerts list
  const visibleAlerts = alerts
    .filter(a => {
      if (filterStatus === "open") return a.status !== "resolved" && a.status !== "dismissed";
      if (filterStatus === "resolved") return a.status === "resolved" || a.status === "dismissed";
      return true;
    })
    .filter(a => 
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      a.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.source.orderId?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.source.riderName?.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
        // Sort critical first, then by date
        const priorityScore = { critical: 3, high: 2, medium: 1, low: 0 };
        if (priorityScore[a.priority] !== priorityScore[b.priority]) {
            return priorityScore[b.priority] - priorityScore[a.priority];
        }
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  // Action Handler
  const handleAction = async (id: string, payload: AlertActionPayload) => {
    setActiveAlertId(id);
    
    // Handle modal openers
    switch (payload.actionType) {
      case "reassign_rider":
        setModalState(s => ({ ...s, reassign: true }));
        return;
      case "notify_customer":
        setModalState(s => ({ ...s, notify: true }));
        return;
      case "view_location":
        setModalState(s => ({ ...s, location: true }));
        return;
      case "add_note":
        setModalState(s => ({ ...s, addNote: true }));
        return;
      case "call_rider":
        // Simple mock call
        toast.info(`Calling Rider for alert ${id}...`);
        // We could log this action to API
        await executeAction(id, payload);
        return;
      case "mark_offline":
        if (confirm("Are you sure you want to mark this rider offline?")) {
             await executeAction(id, payload);
             toast.success("Rider marked offline");
        }
        return;
    }

    // Handle direct actions (acknowledge, resolve)
    await executeAction(id, payload);
  };

  const executeAction = async (id: string, payload: AlertActionPayload) => {
    try {
      const updatedAlert = await performAlertAction(id, payload);
      setAlerts(prev => prev.map(a => a.id === id ? updatedAlert : a));
      
      if (payload.actionType === "resolve") toast.success("Alert resolved");
      if (payload.actionType === "acknowledge") toast.success("Alert acknowledged");
    } catch (e) {
      toast.error("Action failed");
    }
  };

  const handleClearResolved = async () => {
    if (confirm("Clear all resolved alerts from this list?")) {
      await clearResolvedAlerts();
      // Locally remove resolved
      setAlerts(prev => prev.filter(a => a.status !== "resolved" && a.status !== "dismissed"));
      toast.success("Resolved alerts cleared");
    }
  };

  // --- Modal Confirm Handlers ---

  const handleReassignConfirm = async (riderId: string, riderName: string) => {
    if (activeAlertId) {
      await executeAction(activeAlertId, { 
        actionType: "reassign_rider", 
        metadata: { riderId, riderName } 
      });
      toast.success(`Reassigned to ${riderName}`);
    }
  };

  const handleNotifyConfirm = async (message: string) => {
    if (activeAlertId) {
      await executeAction(activeAlertId, { 
        actionType: "notify_customer", 
        metadata: { message } 
      });
      toast.success("Customer notified");
    }
  };

  const handleAddNoteConfirm = async (note: string) => {
    if (activeAlertId) {
      await executeAction(activeAlertId, { 
        actionType: "add_note", 
        metadata: { note } 
      });
      toast.success("Note added");
    }
  };

  const closeModal = () => {
    setModalState({
      reassign: false,
      notify: false,
      location: false,
      addNote: false,
      callRider: false
    });
    setActiveAlertId(null);
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#212121] flex items-center gap-2">
            Alerts & Exceptions
            <Badge variant="outline" className="bg-red-50 text-red-600 border-red-200 ml-2">
              {alerts.filter(a => a.priority === 'critical' && a.status === 'open').length} Critical
            </Badge>
          </h1>
          <p className="text-[#757575] text-sm">Real-time operational alerts requiring attention.</p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" onClick={loadAlerts} disabled={loading}>
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          </Button>
          <Button variant="outline" onClick={handleClearResolved} className="text-gray-600">
            <Trash2 size={16} className="mr-2" /> Clear Resolved
          </Button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm">
        <div className="flex items-center gap-2">
           <Filter size={16} className="text-gray-500" />
           <div className="flex bg-gray-100 rounded-lg p-1">
              <button 
                onClick={() => setFilterStatus("all")}
                className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${filterStatus === "all" ? "bg-white shadow text-gray-900" : "text-gray-500 hover:text-gray-700"}`}
              >
                All
              </button>
              <button 
                onClick={() => setFilterStatus("open")}
                className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${filterStatus === "open" ? "bg-white shadow text-gray-900" : "text-gray-500 hover:text-gray-700"}`}
              >
                Active
              </button>
              <button 
                onClick={() => setFilterStatus("resolved")}
                className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${filterStatus === "resolved" ? "bg-white shadow text-gray-900" : "text-gray-500 hover:text-gray-700"}`}
              >
                Resolved
              </button>
           </div>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
          <Input 
             placeholder="Search alerts..." 
             className="pl-9"
             value={searchQuery}
             onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
             <Skeleton key={i} className="h-32 w-full rounded-lg" />
          ))
        ) : visibleAlerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 bg-gray-50 rounded-xl border border-dashed border-gray-300">
             <CheckCircle2 size={48} className="text-green-500 mb-4 opacity-50" />
             <h3 className="text-lg font-medium text-gray-900">No active alerts</h3>
             <p className="text-gray-500 text-sm">Operations are running smoothly.</p>
          </div>
        ) : (
          visibleAlerts.map(alert => (
            <AlertCard 
              key={alert.id} 
              alert={alert} 
              onAction={handleAction} 
            />
          ))
        )}
      </div>

      {/* Modals */}
      <ReassignRiderModal 
        isOpen={modalState.reassign}
        onClose={closeModal}
        onConfirm={handleReassignConfirm}
      />

      <NotifyCustomerModal
        isOpen={modalState.notify}
        onClose={closeModal}
        onConfirm={handleNotifyConfirm}
      />

      <AddNoteModal
        isOpen={modalState.addNote}
        onClose={closeModal}
        onConfirm={handleAddNoteConfirm}
      />

      <LocationMapModal
        isOpen={modalState.location}
        onClose={closeModal}
        title={activeAlert ? `Location: ${activeAlert.source.riderName || activeAlert.source.vehicleId}` : undefined}
        coords={activeAlert?.source.lat ? { lat: activeAlert.source.lat, lng: activeAlert.source.lng } : undefined}
      />

    </div>
  );
}
