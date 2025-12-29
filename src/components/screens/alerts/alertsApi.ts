export type AlertType = 
  | "sla_breach" 
  | "delayed_delivery" 
  | "rider_no_show" 
  | "zone_deviation" 
  | "vehicle_breakdown" 
  | "rto_return" 
  | "other";

export type AlertPriority = "critical" | "high" | "medium" | "low";

export type AlertStatus = "open" | "acknowledged" | "in_progress" | "resolved" | "dismissed";

export interface AlertTimelineEntry {
  at: string;
  status: string;
  note?: string;
  actor?: string;
}

export interface Alert {
  id: string;
  type: AlertType;
  title: string;
  description: string;
  priority: AlertPriority;
  createdAt: string;
  lastUpdatedAt: string;
  source: {
    orderId?: string;
    riderId?: string;
    riderName?: string;
    vehicleId?: string;
    zone?: string;
    lat?: number;
    lng?: number;
    [key: string]: any;
  };
  status: AlertStatus;
  actionsSuggested: string[];
  timeline: AlertTimelineEntry[];
}

export interface AlertActionPayload {
  actionType: "notify_customer" | "reassign_rider" | "call_rider" | "mark_offline" | "view_location" | "add_note" | "resolve" | "acknowledge";
  metadata?: any;
}

// --- MOCK DATA ---

const MOCK_ALERTS: Alert[] = [
  {
    id: "a-1",
    type: "sla_breach",
    title: "SLA Breach: Order #9921",
    description: "Order #9921 is 5 minutes past SLA deadline. Customer has not been notified.",
    priority: "critical",
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    lastUpdatedAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    source: {
      orderId: "ord-9921",
      riderId: "r-101",
      riderName: "John Doe",
    },
    status: "open",
    actionsSuggested: ["notify_customer", "reassign_rider"],
    timeline: [
      { at: new Date(Date.now() - 1000 * 60 * 5).toISOString(), status: "open", actor: "System" }
    ]
  },
  {
    id: "a-2",
    type: "rider_no_show",
    title: "Rider No-Show: Pickup #332",
    description: "Rider Mike Ross has not arrived at pickup location within 15 minutes of assignment.",
    priority: "high",
    createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    lastUpdatedAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    source: {
      orderId: "ord-8833",
      riderId: "r-102",
      riderName: "Mike Ross",
    },
    status: "open",
    actionsSuggested: ["call_rider", "mark_offline", "reassign_rider"],
    timeline: [
      { at: new Date(Date.now() - 1000 * 60 * 15).toISOString(), status: "open", actor: "System" }
    ]
  },
  {
    id: "a-3",
    type: "zone_deviation",
    title: "Zone Deviation Detected",
    description: "Vehicle EV-SCOOT-012 is 2km outside of assigned zone 'Downtown'.",
    priority: "medium",
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    lastUpdatedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    source: {
      vehicleId: "EV-SCOOT-012",
      riderId: "r-103",
      riderName: "Sarah Connor",
      lat: 40.7128,
      lng: -74.0060,
    },
    status: "acknowledged",
    actionsSuggested: ["view_location", "call_rider"],
    timeline: [
      { at: new Date(Date.now() - 1000 * 60 * 30).toISOString(), status: "open", actor: "System" },
      { at: new Date(Date.now() - 1000 * 60 * 10).toISOString(), status: "acknowledged", actor: "Dispatcher" }
    ]
  },
  {
    id: "a-4",
    type: "vehicle_breakdown",
    title: "Vehicle Breakdown Reported",
    description: "Rider reported flat tyre for Bike-99. Unable to complete delivery.",
    priority: "high",
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    lastUpdatedAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    source: {
      vehicleId: "Bike-99",
      riderId: "r-104",
      riderName: "Tom Hardy",
    },
    status: "in_progress",
    actionsSuggested: ["reassign_rider", "view_location"],
    timeline: [
      { at: new Date(Date.now() - 1000 * 60 * 45).toISOString(), status: "open", actor: "Rider App" },
      { at: new Date(Date.now() - 1000 * 60 * 5).toISOString(), status: "in_progress", actor: "Support Agent" }
    ]
  },
  {
    id: "a-5",
    type: "delayed_delivery",
    title: "Potential Delay: Order #9955",
    description: "Traffic congestion reported on route. ETA updated +10 mins.",
    priority: "medium",
    createdAt: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
    lastUpdatedAt: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
    source: {
      orderId: "ord-9955",
      riderId: "r-105",
      riderName: "Bruce Wayne",
    },
    status: "open",
    actionsSuggested: ["notify_customer", "view_location"],
    timeline: [
      { at: new Date(Date.now() - 1000 * 60 * 2).toISOString(), status: "open", actor: "System" }
    ]
  }
];

// --- API FUNCTIONS ---

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function fetchAlerts(statusFilter?: AlertStatus | "all"): Promise<Alert[]> {
  await delay(600);
  if (!statusFilter || statusFilter === "all") {
    // Return all except resolved/dismissed unless specifically asked?
    // The requirement says "Clear Resolved" removes them from view locally, but initially we might fetch all.
    // For simplicity, let's return all non-resolved by default if no filter?
    // Let's just return all and filter client side for now, or respect the filter.
    return [...MOCK_ALERTS];
  }
  return MOCK_ALERTS.filter(a => a.status === statusFilter);
}

export async function fetchAlertById(id: string): Promise<Alert | undefined> {
  await delay(300);
  return MOCK_ALERTS.find(a => a.id === id);
}

export async function performAlertAction(id: string, payload: AlertActionPayload): Promise<Alert> {
  await delay(800);
  const alertIndex = MOCK_ALERTS.findIndex(a => a.id === id);
  if (alertIndex === -1) throw new Error("Alert not found");

  const alert = MOCK_ALERTS[alertIndex];
  const updates: Partial<Alert> = { lastUpdatedAt: new Date().toISOString() };
  const newTimeline = [...alert.timeline];

  // Logic for actions
  switch (payload.actionType) {
    case "acknowledge":
      updates.status = "acknowledged";
      newTimeline.push({ at: new Date().toISOString(), status: "acknowledged", actor: "Dispatcher" });
      break;
    case "resolve":
      updates.status = "resolved";
      newTimeline.push({ at: new Date().toISOString(), status: "resolved", note: payload.metadata?.note, actor: "Dispatcher" });
      break;
    case "reassign_rider":
      updates.status = "resolved"; // Assuming reassign resolves the alert
      newTimeline.push({ at: new Date().toISOString(), status: "resolved", note: `Reassigned to ${payload.metadata?.riderName}`, actor: "Dispatcher" });
      break;
    case "add_note":
      newTimeline.push({ at: new Date().toISOString(), status: alert.status, note: payload.metadata?.note, actor: "Dispatcher" });
      break;
    case "notify_customer":
      newTimeline.push({ at: new Date().toISOString(), status: alert.status, note: "Customer notified via SMS", actor: "Dispatcher" });
      break;
     case "mark_offline":
      newTimeline.push({ at: new Date().toISOString(), status: alert.status, note: "Rider marked offline", actor: "Dispatcher" });
      break;
  }

  const updatedAlert = { ...alert, ...updates, timeline: newTimeline };
  MOCK_ALERTS[alertIndex] = updatedAlert;
  return updatedAlert;
}

export async function clearResolvedAlerts(): Promise<void> {
  await delay(500);
  // In a real API, this might archive them. Here we just mock success.
  // We'll filter them out in the client state.
}
