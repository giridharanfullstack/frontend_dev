import { v4 as uuidv4 } from 'uuid';

// --- Type Definitions ---

export type ZoneStatus = "normal" | "surge" | "warning" | "critical" | "offline";
export type IncidentSeverity = "critical" | "warning" | "stable";
export type IncidentType = "store_outage" | "payment_gateway" | "maps_api" | "warehouse" | "rider_shortage";
export type ExceptionType = "rto_risk" | "pickup_delay" | "payment_failed" | "delivery_delay" | "customer_unreachable";

export interface Zone {
  id: string;
  zoneNumber: number;
  zoneName: string;
  status: ZoneStatus;
  capacityPercent: number;
  activeOrders: number;
  activeRiders: number;
  riderStatus: "normal" | "overload" | "shortage";
  avgDeliveryTime: string; // "14m 22s"
  slaStatus: "on_track" | "warning" | "breach";
  surgeMultiplier?: number;
  stores: ZoneStore[];
}

export interface ZoneStore {
  storeId: string;
  storeName: string;
  status: "active" | "offline" | "limited";
  capacityPercent: number;
  activeOrders: number;
}

export interface LiveMetrics {
  orderFlowPerHour: number;
  orderFlowTrend: number; // percentage
  avgDeliveryTime: string;
  avgDeliverySeconds: number;
  targetDeliverySeconds: number;
  activeRiders: number;
  riderUtilizationPercent: number;
  activeIncidentsCount: number;
  lastUpdated: string;
}

export interface Incident {
  id: string;
  type: IncidentType;
  severity: IncidentSeverity;
  title: string;
  description: string;
  startTime: string;
  duration?: string;
  impact?: string;
  affectedOrders?: number;
  affectedCustomers?: number;
  status: "ongoing" | "resolved";
  resolvedAt?: string;
  timeline?: IncidentTimelineEvent[];
  actions?: IncidentAction[];
}

export interface IncidentTimelineEvent {
  timestamp: string;
  event: string;
}

export interface IncidentAction {
  id: string;
  label: string;
  type: "primary" | "secondary" | "danger";
}

export interface Exception {
  id: string;
  type: ExceptionType;
  orderId: string;
  title: string;
  description: string;
  riderName?: string;
  storeName?: string;
  timestamp: string;
  timeAgo: string;
  priority: "high" | "medium" | "low";
}

export interface SurgeInfo {
  active: boolean;
  globalMultiplier?: number;
  zonesAffected: string[];
  zoneMultipliers: { [zoneId: string]: number };
  startTime?: string;
  estimatedEnd?: string;
  reason?: string;
}

export interface DispatchEngineStatus {
  status: "running" | "paused" | "error";
  lastRestart: string;
  uptime: string;
  uptimePercent: number;
  processingOrders: number;
  avgDispatchTime: number; // seconds
  successRate: number;
  configuration: {
    algorithm: string;
    riderSelection: string;
    batchingEnabled: boolean;
    surgePricingEnabled: boolean;
  };
}

export interface AnalyticsData {
  orderFlowHistory: { time: string; orders: number }[];
  slaPerformanceByZone: { zone: string; actual: number; target: number }[];
  riderUtilization: { status: string; count: number; percent: number }[];
  storeCapacityHeatmap: { store: string; hour: string; capacity: number }[];
}

// --- Mock Data Generators ---

const zoneNames = [
  "Indiranagar", "Whitefield", "BTM Layout", "MG Road",
  "HSR Layout", "Koramangala", "Electronic City", "Marathahalli",
  "JP Nagar", "Jayanagar", "Malleswaram", "Rajajinagar"
];

const generateMockZones = (): Zone[] => {
  return zoneNames.map((name, index) => {
    const zoneNumber = index + 1;
    let status: ZoneStatus = "normal";
    let capacityPercent = Math.floor(Math.random() * 60) + 20; // 20-80%
    let riderStatus: "normal" | "overload" | "shortage" = "normal";
    let slaStatus: "on_track" | "warning" | "breach" = "on_track";
    let surgeMultiplier: number | undefined = undefined;
    
    // Make some zones stressed
    if (zoneNumber === 1) {
      status = "critical";
      capacityPercent = 98;
      riderStatus = "overload";
      slaStatus = "breach";
    } else if (zoneNumber === 5) {
      status = "warning";
      capacityPercent = 85;
      slaStatus = "warning";
    } else if (zoneNumber === 8) {
      status = "surge";
      capacityPercent = 72;
      surgeMultiplier = 1.2;
    }
    
    const activeOrders = Math.floor(capacityPercent * 5 + Math.random() * 50);
    const activeRiders = Math.floor(activeOrders / 50) + Math.floor(Math.random() * 5) + 5;
    
    const avgMinutes = slaStatus === "breach" ? 18 : slaStatus === "warning" ? 16 : 12 + Math.floor(Math.random() * 3);
    const avgSeconds = Math.floor(Math.random() * 60);
    const avgDeliveryTime = `${avgMinutes}m ${avgSeconds.toString().padStart(2, '0')}s`;
    
    // Generate stores for this zone
    const stores: ZoneStore[] = Array.from({ length: 3 }, (_, i) => ({
      storeId: `ST-${zoneNumber}${(i + 1).toString().padStart(2, '0')}`,
      storeName: `${name} ${i === 0 ? 'Main' : i === 1 ? 'Express' : 'Mini'}`,
      status: (zoneNumber === 1 && i === 1) ? "offline" : "active",
      capacityPercent: Math.floor(Math.random() * 40) + 50,
      activeOrders: Math.floor(Math.random() * 100) + 20
    }));
    
    return {
      id: `zone-${zoneNumber}`,
      zoneNumber,
      zoneName: name,
      status,
      capacityPercent,
      activeOrders,
      activeRiders,
      riderStatus,
      avgDeliveryTime,
      slaStatus,
      surgeMultiplier,
      stores
    };
  });
};

const generateMockIncidents = (): Incident[] => {
  return [
    {
      id: "INC-001",
      type: "store_outage",
      severity: "critical",
      title: "Store Outage",
      description: "ST-102 (Power Failure)",
      startTime: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
      duration: "15 mins",
      impact: "7 orders affected | 89 customers impacted",
      affectedOrders: 7,
      affectedCustomers: 89,
      status: "ongoing",
      timeline: [
        { timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(), event: "Incident detected" },
        { timestamp: new Date(Date.now() - 14 * 60 * 1000).toISOString(), event: "Alert sent to store manager" },
        { timestamp: new Date(Date.now() - 12 * 60 * 1000).toISOString(), event: "Escalation to ops team" },
        { timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(), event: "Customers notified" }
      ],
      actions: [
        { id: "action-1", label: "Call Store Manager", type: "primary" },
        { id: "action-2", label: "Send Alert", type: "secondary" },
        { id: "action-3", label: "Reassign Orders", type: "secondary" },
        { id: "action-4", label: "Mark Resolved", type: "primary" }
      ]
    },
    {
      id: "INC-002",
      type: "maps_api",
      severity: "warning",
      title: "Maps API",
      description: "Google Maps - Latency",
      startTime: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      duration: "30 mins",
      impact: "Latency: 2.3s (threshold: 1s)",
      status: "ongoing"
    },
    {
      id: "INC-003",
      type: "payment_gateway",
      severity: "stable",
      title: "Payment Gateway",
      description: "Razorpay",
      startTime: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
      impact: "Status: Stable | 99.9% uptime",
      status: "ongoing"
    }
  ];
};

const generateMockExceptions = (): Exception[] => {
  const types: ExceptionType[] = ["rto_risk", "pickup_delay", "payment_failed", "delivery_delay", "customer_unreachable"];
  const riders = ["Amit K.", "Rajesh M.", "Priya S.", "Kumar R.", "Anita P."];
  const stores = ["Indiranagar", "Whitefield", "Koramangala", "HSR Layout"];
  
  return Array.from({ length: 12 }, (_, i) => {
    const type = types[i % types.length];
    const orderId = `88${219 - i}`;
    const timestamp = new Date(Date.now() - (i + 1) * 2 * 60 * 1000);
    const minutesAgo = i * 2 + 2;
    
    let title = "";
    let description = "";
    
    switch (type) {
      case "rto_risk":
        title = "Customer unreachable";
        description = "Multiple delivery attempts failed";
        break;
      case "pickup_delay":
        title = "Warehouse pickup delayed";
        description = "Order pending for >15 mins";
        break;
      case "payment_failed":
        title = "Payment retry failed";
        description = "3 consecutive failures";
        break;
      case "delivery_delay":
        title = "Delivery time exceeded";
        description = "SLA breach imminent";
        break;
      case "customer_unreachable":
        title = "Customer not responding";
        description = "Unable to confirm delivery location";
        break;
    }
    
    return {
      id: uuidv4(),
      type,
      orderId: `#${orderId}`,
      title,
      description,
      riderName: riders[i % riders.length],
      storeName: stores[i % stores.length],
      timestamp: timestamp.toISOString(),
      timeAgo: `${minutesAgo}m ago`,
      priority: type === "rto_risk" || type === "payment_failed" ? "high" : "medium"
    };
  });
};

let MOCK_ZONES = generateMockZones();
let MOCK_INCIDENTS = generateMockIncidents();
let MOCK_EXCEPTIONS = generateMockExceptions();

let LIVE_METRICS: LiveMetrics = {
  orderFlowPerHour: 4821,
  orderFlowTrend: 12,
  avgDeliveryTime: "14m 22s",
  avgDeliverySeconds: 862,
  targetDeliverySeconds: 900,
  activeRiders: 1204,
  riderUtilizationPercent: 98,
  activeIncidentsCount: 3,
  lastUpdated: new Date().toISOString()
};

let SURGE_INFO: SurgeInfo = {
  active: true,
  globalMultiplier: 1.5,
  zonesAffected: ["zone-1", "zone-5", "zone-8"],
  zoneMultipliers: {
    "zone-1": 1.5,
    "zone-5": 1.3,
    "zone-8": 1.2
  },
  startTime: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  estimatedEnd: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
  reason: "High demand during lunch hours"
};

let DISPATCH_ENGINE: DispatchEngineStatus = {
  status: "running",
  lastRestart: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  uptime: "2 hours 15 mins",
  uptimePercent: 99.8,
  processingOrders: 523,
  avgDispatchTime: 45,
  successRate: 99.2,
  configuration: {
    algorithm: "AI-optimized",
    riderSelection: "Proximity + Rating",
    batchingEnabled: true,
    surgePricingEnabled: true
  }
};

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- API Functions ---

export const fetchLiveMetrics = async (): Promise<LiveMetrics> => {
  await delay(300);
  // Simulate real-time updates
  LIVE_METRICS = {
    ...LIVE_METRICS,
    orderFlowPerHour: LIVE_METRICS.orderFlowPerHour + Math.floor(Math.random() * 20) - 10,
    orderFlowTrend: Math.floor(Math.random() * 5) + 10,
    activeRiders: LIVE_METRICS.activeRiders + Math.floor(Math.random() * 10) - 5,
    lastUpdated: new Date().toISOString()
  };
  return { ...LIVE_METRICS };
};

export const fetchZones = async (): Promise<Zone[]> => {
  await delay(400);
  return [...MOCK_ZONES];
};

export const fetchZoneDetails = async (zoneId: string): Promise<Zone | null> => {
  await delay(300);
  return MOCK_ZONES.find(z => z.id === zoneId) || null;
};

export const fetchIncidents = async (): Promise<Incident[]> => {
  await delay(300);
  return [...MOCK_INCIDENTS];
};

export const fetchIncidentDetails = async (incidentId: string): Promise<Incident | null> => {
  await delay(300);
  return MOCK_INCIDENTS.find(i => i.id === incidentId) || null;
};

export const fetchExceptions = async (): Promise<Exception[]> => {
  await delay(300);
  return [...MOCK_EXCEPTIONS];
};

export const resolveException = async (exceptionId: string): Promise<void> => {
  await delay(500);
  MOCK_EXCEPTIONS = MOCK_EXCEPTIONS.filter(e => e.id !== exceptionId);
};

export const fetchSurgeInfo = async (): Promise<SurgeInfo> => {
  await delay(300);
  return { ...SURGE_INFO };
};

export const updateSurgeMultiplier = async (zoneId: string, multiplier: number): Promise<SurgeInfo> => {
  await delay(500);
  SURGE_INFO.zoneMultipliers[zoneId] = multiplier;
  return { ...SURGE_INFO };
};

export const updateGlobalSurge = async (multiplier: number): Promise<SurgeInfo> => {
  await delay(500);
  SURGE_INFO.globalMultiplier = multiplier;
  return { ...SURGE_INFO };
};

export const endSurge = async (): Promise<SurgeInfo> => {
  await delay(500);
  SURGE_INFO.active = false;
  return { ...SURGE_INFO };
};

export const fetchDispatchEngineStatus = async (): Promise<DispatchEngineStatus> => {
  await delay(300);
  return { ...DISPATCH_ENGINE };
};

export const restartDispatchEngine = async (): Promise<DispatchEngineStatus> => {
  await delay(1000);
  DISPATCH_ENGINE.lastRestart = new Date().toISOString();
  DISPATCH_ENGINE.uptime = "0 mins";
  return { ...DISPATCH_ENGINE };
};

export const pauseDispatchEngine = async (): Promise<DispatchEngineStatus> => {
  await delay(500);
  DISPATCH_ENGINE.status = "paused";
  return { ...DISPATCH_ENGINE };
};

export const resumeDispatchEngine = async (): Promise<DispatchEngineStatus> => {
  await delay(500);
  DISPATCH_ENGINE.status = "running";
  return { ...DISPATCH_ENGINE };
};

export const updateDispatchConfig = async (config: Partial<DispatchEngineStatus['configuration']>): Promise<DispatchEngineStatus> => {
  await delay(500);
  DISPATCH_ENGINE.configuration = {
    ...DISPATCH_ENGINE.configuration,
    ...config
  };
  return { ...DISPATCH_ENGINE };
};

export const fetchAnalyticsData = async (): Promise<AnalyticsData> => {
  await delay(600);
  
  // Generate order flow history for last 2 hours
  const orderFlowHistory = Array.from({ length: 24 }, (_, i) => {
    const time = new Date(Date.now() - (23 - i) * 5 * 60 * 1000);
    const hours = time.getHours();
    const minutes = time.getMinutes();
    return {
      time: `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`,
      orders: Math.floor(Math.random() * 300) + 800
    };
  });
  
  // SLA performance by zone
  const slaPerformanceByZone = MOCK_ZONES.slice(0, 8).map(zone => ({
    zone: zone.zoneName,
    actual: zone.slaStatus === "breach" ? 18 : zone.slaStatus === "warning" ? 16 : 12 + Math.floor(Math.random() * 3),
    target: 15
  }));
  
  // Rider utilization
  const riderUtilization = [
    { status: "Active (Dispatched)", count: 1048, percent: 87 },
    { status: "Idle (Available)", count: 120, percent: 10 },
    { status: "Offline", count: 36, percent: 3 }
  ];
  
  // Store capacity heatmap (simplified)
  const storeCapacityHeatmap = MOCK_ZONES.slice(0, 6).flatMap(zone =>
    Array.from({ length: 8 }, (_, hour) => ({
      store: zone.zoneName,
      hour: `${(hour + 8).toString().padStart(2, '0')}:00`,
      capacity: Math.floor(Math.random() * 100)
    }))
  );
  
  return {
    orderFlowHistory,
    slaPerformanceByZone,
    riderUtilization,
    storeCapacityHeatmap
  };
};

export const resolveIncident = async (incidentId: string): Promise<Incident> => {
  await delay(800);
  const index = MOCK_INCIDENTS.findIndex(i => i.id === incidentId);
  if (index === -1) throw new Error("Incident not found");
  
  MOCK_INCIDENTS[index] = {
    ...MOCK_INCIDENTS[index],
    status: "resolved",
    resolvedAt: new Date().toISOString()
  };
  
  LIVE_METRICS.activeIncidentsCount = Math.max(0, LIVE_METRICS.activeIncidentsCount - 1);
  
  return { ...MOCK_INCIDENTS[index] };
};
