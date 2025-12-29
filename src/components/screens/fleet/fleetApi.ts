export type VehicleType = "Electric Scooter" | "Motorbike (Gas)" | "Bicycle" | "Car" | "Van";
export type FuelType = "EV" | "Petrol" | "Diesel" | "Other";
export type VehicleStatus = "active" | "maintenance" | "inactive";
export type PoolType = "Hub" | "Dedicated" | "Spare";
export type MaintenanceStatus = "upcoming" | "in_progress" | "completed";
export type MaintenanceType = "Scheduled Service" | "Breakdown" | "Inspection";

export interface VehicleDocuments {
  rcValidTill: string; // ISO date
  insuranceValidTill: string; // ISO date
  pucValidTill?: string; // ISO date
}

export interface Vehicle {
  id: string; // internal id
  vehicleId: string; // display id e.g. "EV-SCOOT-012"
  type: VehicleType;
  fuelType: FuelType;
  assignedRiderId?: string;
  assignedRiderName?: string;
  status: VehicleStatus;
  conditionScore: number; // 0-100
  conditionLabel: string;
  lastServiceDate: string; // ISO date
  nextServiceDueDate: string; // ISO date
  currentOdometerKm: number;
  utilizationPercent: number;
  documents: VehicleDocuments;
  pool: PoolType;
  notes?: string;
  location?: string; // e.g. "Downtown Hub"
}

export interface FleetSummary {
  totalFleet: number;
  inMaintenance: number;
  evUsagePercent: number;
  scheduledServicesNextWeek: number;
}

export interface MaintenanceTask {
  id: string;
  vehicleId: string; // Display ID
  vehicleInternalId: string; // Internal ID
  type: MaintenanceType;
  scheduledDate: string; // ISO date
  status: MaintenanceStatus;
  workshopName?: string;
  notes?: string;
  cost?: number;
}

// --- MOCK DATA ---

const MOCK_VEHICLES: Vehicle[] = Array.from({ length: 45 }).map((_, i) => {
  const isEV = Math.random() > 0.4;
  const statusRand = Math.random();
  const status: VehicleStatus = statusRand > 0.85 ? "maintenance" : statusRand > 0.75 ? "inactive" : "active";
  const conditionScore = Math.floor(Math.random() * 40) + 60; // 60-100
  
  return {
    id: `v-${i + 1}`,
    vehicleId: `${isEV ? "EV" : "ICE"}-${Math.random() > 0.5 ? "SCOOT" : "BIKE"}-${100 + i}`,
    type: isEV ? "Electric Scooter" : "Motorbike (Gas)",
    fuelType: isEV ? "EV" : "Petrol",
    assignedRiderId: status === "active" ? `r-${i + 1}` : undefined,
    assignedRiderName: status === "active" ? `Rider ${i + 1}` : undefined,
    status,
    conditionScore,
    conditionLabel: conditionScore > 90 ? "Excellent" : conditionScore > 75 ? "Good" : "Needs Service",
    lastServiceDate: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 60).toISOString(),
    nextServiceDueDate: new Date(Date.now() + Math.random() * 1000 * 60 * 60 * 24 * 30).toISOString(),
    currentOdometerKm: Math.floor(Math.random() * 20000) + 500,
    utilizationPercent: Math.floor(Math.random() * 60) + 30,
    documents: {
      rcValidTill: new Date(Date.now() + 1000 * 60 * 60 * 24 * 300).toISOString(),
      insuranceValidTill: new Date(Date.now() + 1000 * 60 * 60 * 24 * 100).toISOString(),
      pucValidTill: new Date(Date.now() + 1000 * 60 * 60 * 24 * 50).toISOString(),
    },
    pool: Math.random() > 0.7 ? "Dedicated" : Math.random() > 0.4 ? "Hub" : "Spare",
    location: "Central Hub",
  };
});

const MOCK_MAINTENANCE: MaintenanceTask[] = MOCK_VEHICLES
  .filter(v => v.status === "maintenance" || v.conditionScore < 70)
  .map((v, i) => ({
    id: `m-${i}`,
    vehicleId: v.vehicleId,
    vehicleInternalId: v.id,
    type: v.status === "maintenance" ? "Breakdown" : "Scheduled Service",
    scheduledDate: new Date(Date.now() + (Math.random() * 10 - 2) * 24 * 60 * 60 * 1000).toISOString(),
    status: v.status === "maintenance" ? "in_progress" : "upcoming",
    workshopName: "QuickFix Garage",
    notes: "Regular checkup",
  }));

// --- API FUNCTIONS ---

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function fetchFleetSummary(): Promise<FleetSummary> {
  await delay(500);
  const totalFleet = MOCK_VEHICLES.length;
  const inMaintenance = MOCK_VEHICLES.filter(v => v.status === "maintenance").length;
  const evCount = MOCK_VEHICLES.filter(v => v.fuelType === "EV").length;
  
  // Count tasks in next 7 days
  const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  const scheduledServicesNextWeek = MOCK_MAINTENANCE.filter(m => {
    const d = new Date(m.scheduledDate);
    return d > new Date() && d < nextWeek && m.status !== "completed";
  }).length;

  return {
    totalFleet,
    inMaintenance,
    evUsagePercent: Math.round((evCount / totalFleet) * 100),
    scheduledServicesNextWeek
  };
}

export async function fetchVehicles(filters?: { status?: string; type?: string; fuelType?: string }): Promise<Vehicle[]> {
  await delay(600);
  let result = [...MOCK_VEHICLES];
  if (filters?.status && filters.status !== "all") {
    result = result.filter(v => v.status === filters.status);
  }
  if (filters?.type && filters.type !== "all") {
    result = result.filter(v => v.type === filters.type);
  }
  if (filters?.fuelType && filters.fuelType !== "all") {
    result = result.filter(v => v.fuelType === filters.fuelType);
  }
  return result;
}

export async function fetchVehicleById(id: string): Promise<Vehicle | undefined> {
  await delay(300);
  return MOCK_VEHICLES.find(v => v.id === id);
}

export async function createVehicle(data: Partial<Vehicle>): Promise<Vehicle> {
  await delay(800);
  const newVehicle: Vehicle = {
    id: `v-${Date.now()}`,
    vehicleId: data.vehicleId || `NEW-${Date.now()}`,
    type: data.type || "Electric Scooter",
    fuelType: data.fuelType || "EV",
    status: "active",
    conditionScore: 100,
    conditionLabel: "New",
    lastServiceDate: new Date().toISOString(),
    nextServiceDueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    currentOdometerKm: data.currentOdometerKm || 0,
    utilizationPercent: 0,
    documents: {
      rcValidTill: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
      insuranceValidTill: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
    },
    pool: data.pool || "Spare",
    ...data
  } as Vehicle;
  
  MOCK_VEHICLES.unshift(newVehicle);
  return newVehicle;
}

export async function updateVehicle(id: string, updates: Partial<Vehicle>): Promise<Vehicle> {
  await delay(500);
  const idx = MOCK_VEHICLES.findIndex(v => v.id === id);
  if (idx === -1) throw new Error("Vehicle not found");
  
  MOCK_VEHICLES[idx] = { ...MOCK_VEHICLES[idx], ...updates };
  return MOCK_VEHICLES[idx];
}

export async function fetchMaintenanceTasks(): Promise<MaintenanceTask[]> {
  await delay(400);
  return [...MOCK_MAINTENANCE].sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime());
}

export async function createMaintenanceTask(task: Partial<MaintenanceTask>): Promise<MaintenanceTask> {
  await delay(600);
  const newTask: MaintenanceTask = {
    id: `m-${Date.now()}`,
    vehicleId: task.vehicleId || "Unknown",
    vehicleInternalId: task.vehicleInternalId || "unknown",
    type: task.type || "Scheduled Service",
    scheduledDate: task.scheduledDate || new Date().toISOString(),
    status: "upcoming",
    ...task
  } as MaintenanceTask;
  MOCK_MAINTENANCE.push(newTask);
  return newTask;
}

export async function updateMaintenanceTask(id: string, updates: Partial<MaintenanceTask>): Promise<void> {
  await delay(400);
  const idx = MOCK_MAINTENANCE.findIndex(m => m.id === id);
  if (idx !== -1) {
    MOCK_MAINTENANCE[idx] = { ...MOCK_MAINTENANCE[idx], ...updates };
  }
}
