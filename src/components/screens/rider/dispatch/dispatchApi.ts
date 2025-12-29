import { DispatchOrder, DispatchRider, AutoAssignRule, Priority, RiderStatus } from "./types";

// Mock Data
const MOCK_ORDERS: DispatchOrder[] = Array.from({ length: 25 }).map((_, i) => {
  const priority: Priority = Math.random() > 0.7 ? "high" : Math.random() > 0.4 ? "medium" : "low";
  const zones = ["Zone A", "Zone B", "Zone C"];
  const isAssigned = i < 10;
  
  return {
    id: `ORD-${9950 + i}`,
    priority,
    distanceKm: parseFloat((Math.random() * 5 + 0.5).toFixed(1)),
    etaMinutes: Math.floor(Math.random() * 20) + 5,
    zone: zones[i % 3],
    status: isAssigned ? (Math.random() > 0.5 ? "in_transit" : "assigned") : "unassigned",
    pickupLocation: { lat: 40.7128 + (Math.random() - 0.5) * 0.05, lng: -74.0060 + (Math.random() - 0.5) * 0.05, address: "Pickup St " + i },
    dropLocation: { lat: 40.7128 + (Math.random() - 0.5) * 0.05, lng: -74.0060 + (Math.random() - 0.5) * 0.05, address: "Drop St " + i },
    riderId: isAssigned ? `r-${(i % 5) + 1}` : undefined,
    slaDeadline: new Date(Date.now() + 1000 * 60 * (30 + Math.random() * 60)).toISOString(),
    createdAt: new Date().toISOString(),
  };
});

const MOCK_RIDERS: DispatchRider[] = Array.from({ length: 15 }).map((_, i) => {
  const status: RiderStatus = Math.random() > 0.8 ? "offline" : Math.random() > 0.3 ? "online" : "busy";
  return {
    id: `r-${i + 1}`,
    name: `Rider ${i + 1}`,
    status,
    currentLocation: { lat: 40.7128 + (Math.random() - 0.5) * 0.1, lng: -74.0060 + (Math.random() - 0.5) * 0.1 },
    activeOrdersCount: status === "busy" ? Math.floor(Math.random() * 3) + 1 : 0,
    maxCapacity: 4,
    zone: ["Zone A", "Zone B", "Zone C"][i % 3],
    avgEtaMinutes: 12,
  };
});

let MOCK_RULES: AutoAssignRule[] = [
  {
    id: "rule-1",
    name: "Standard Optimization",
    isActive: true,
    criteria: {
      maxRadiusKm: 5,
      maxOrdersPerRider: 3,
      preferSameZone: true,
      priorityWeight: 8,
      distanceWeight: 6,
      etaWeight: 7,
    },
    createdBy: "Admin",
    updatedAt: new Date().toISOString(),
  }
];

// Helper to simulate delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function fetchUnassignedOrders(): Promise<DispatchOrder[]> {
  await delay(500);
  return MOCK_ORDERS.filter(o => o.status === "unassigned");
}

export async function fetchAllOrders(): Promise<DispatchOrder[]> {
  await delay(500);
  return [...MOCK_ORDERS];
}

export async function fetchOnlineRiders(): Promise<DispatchRider[]> {
  await delay(500);
  return MOCK_RIDERS; // Return all for map visibility, but filtering can happen in UI
}

export async function assignOrder(orderId: string, riderId: string, overrideSla?: boolean): Promise<void> {
  await delay(800);
  const order = MOCK_ORDERS.find(o => o.id === orderId);
  const rider = MOCK_RIDERS.find(r => r.id === riderId);
  
  if (order && rider) {
    order.status = "assigned";
    order.riderId = riderId;
    rider.activeOrdersCount += 1;
    if (rider.status === "online") rider.status = "busy";
  }
}

export async function autoAssignOrders(orderIds: string[]): Promise<{ assigned: number, failed: number }> {
  await delay(1500);
  let assignedCount = 0;
  
  orderIds.forEach(id => {
    const order = MOCK_ORDERS.find(o => o.id === id);
    if (order && order.status === "unassigned") {
      // Find best rider (mock logic)
      const bestRider = MOCK_RIDERS.find(r => r.status !== "offline" && r.activeOrdersCount < r.maxCapacity);
      if (bestRider) {
        order.status = "assigned";
        order.riderId = bestRider.id;
        bestRider.activeOrdersCount++;
        assignedCount++;
      }
    }
  });
  
  return { assigned: assignedCount, failed: orderIds.length - assignedCount };
}

export async function fetchAutoAssignRules(): Promise<AutoAssignRule[]> {
  await delay(400);
  return [...MOCK_RULES];
}

export async function updateAutoAssignRule(rule: AutoAssignRule): Promise<void> {
  await delay(600);
  const index = MOCK_RULES.findIndex(r => r.id === rule.id);
  if (index >= 0) {
    MOCK_RULES[index] = rule;
  }
}

export async function batchCreateAssignment(orderIds: string[], riderId: string): Promise<void> {
  await delay(1000);
  const rider = MOCK_RIDERS.find(r => r.id === riderId);
  if (!rider) throw new Error("Rider not found");
  
  orderIds.forEach(id => {
    const order = MOCK_ORDERS.find(o => o.id === id);
    if (order) {
      order.status = "assigned";
      order.riderId = riderId;
      rider.activeOrdersCount++;
    }
  });
}
