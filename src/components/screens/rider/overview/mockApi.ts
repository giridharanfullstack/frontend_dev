import { Rider, Order, DashboardSummary, OrderStatus, RiderStatus } from './types';

// Native Date helpers
const addMinutes = (date: Date, minutes: number): Date => {
  return new Date(date.getTime() + minutes * 60000);
};

const subMinutes = (date: Date, minutes: number): Date => {
  return new Date(date.getTime() - minutes * 60000);
};

const formatISO = (date: Date): string => {
  return date.toISOString();
};

// Mock Data Generators
const generateRiders = (count: number): Rider[] => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `RIDER-${1000 + i}`,
    name: `Rider Name ${i + 1}`,
    avatarInitials: `R${i + 1}`,
    status: Math.random() > 0.3 ? 'online' : 'offline',
    location: { lat: 40.7128 + (Math.random() - 0.5) * 0.1, lng: -74.0060 + (Math.random() - 0.5) * 0.1 },
    capacity: { currentLoad: Math.floor(Math.random() * 3), maxLoad: 5 },
    avgEtaMins: 15 + Math.floor(Math.random() * 20),
    rating: 4.5 + Math.random() * 0.5,
  })).map(r => {
      // Refine status logic
      if (r.status === 'online') {
          const isBusy = Math.random() > 0.4;
          return { ...r, status: isBusy ? 'busy' : 'idle' as RiderStatus };
      }
      return r;
  });
};

const generateOrders = (count: number, riders: Rider[]): Order[] => {
  const statuses: OrderStatus[] = ['assigned', 'picked_up', 'in_transit', 'delivered', 'delayed', 'pending'];
  
  return Array.from({ length: count }).map((_, i) => {
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const assignedRider = status !== 'pending' ? riders.find(r => r.status !== 'offline') : undefined;
    
    return {
      id: `ORD-${9900 + i}`,
      status,
      riderId: assignedRider?.id,
      etaMinutes: status === 'delivered' ? 0 : Math.floor(Math.random() * 45),
      slaDeadline: formatISO(addMinutes(new Date(), Math.random() * 60 - 15)), // Some past deadline
      pickupLocation: `Store Location ${String.fromCharCode(65 + Math.floor(Math.random() * 5))}`,
      dropLocation: `Customer Address ${i + 1}`,
      customerName: `Customer ${i + 1}`,
      items: ['Item A', 'Item B'],
      timeline: [
          { status: 'pending', time: formatISO(subMinutes(new Date(), 60)) },
          { status: 'assigned', time: formatISO(subMinutes(new Date(), 45)) }
      ]
    };
  });
};

// In-memory store
let riders = generateRiders(20);
let orders = generateOrders(50, riders);

// Update riders with current orders
riders = riders.map(r => {
    const activeOrder = orders.find(o => o.riderId === r.id && ['assigned', 'picked_up', 'in_transit', 'delayed'].includes(o.status));
    if (activeOrder) {
        return { ...r, status: 'busy', currentOrderId: activeOrder.id };
    } else if (r.status === 'busy') {
        return { ...r, status: 'idle' };
    }
    return r;
});

// API Functions
export const api = {
  getSummary: async (): Promise<DashboardSummary> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const activeRiders = riders.filter(r => r.status === 'busy' || r.status === 'idle').length;
    const busyRiders = riders.filter(r => r.status === 'busy').length;
    const ordersInTransit = orders.filter(o => ['in_transit', 'picked_up', 'assigned', 'delayed'].includes(o.status)).length;
    const slaBreaches = orders.filter(o => o.status === 'delayed').length; // Simple logic for mock

    return {
      activeRiders,
      maxRiders: riders.length,
      activeRiderUtilizationPercent: activeRiders > 0 ? Math.round((busyRiders / activeRiders) * 100) : 0,
      ordersInTransit,
      ordersInTransitChangePercent: 12,
      avgDeliveryTimeSeconds: 18 * 60 + 32,
      avgDeliveryTimeWithinSla: true,
      slaBreaches
    };
  },

  getOrders: async (filters?: { status?: string, search?: string }): Promise<Order[]> => {
    await new Promise(resolve => setTimeout(resolve, 600));
    let filtered = [...orders];
    
    if (filters?.status && filters.status !== 'All') {
      filtered = filtered.filter(o => o.status.toLowerCase() === filters.status?.toLowerCase());
    }
    
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      filtered = filtered.filter(o => 
        o.id.toLowerCase().includes(q) || 
        o.customerName.toLowerCase().includes(q) ||
        (o.riderId && riders.find(r => r.id === o.riderId)?.name.toLowerCase().includes(q))
      );
    }
    
    return filtered.sort((a, b) => (a.etaMinutes || 999) - (b.etaMinutes || 999));
  },

  getRiders: async (): Promise<Rider[]> => {
    await new Promise(resolve => setTimeout(resolve, 400));
    return riders;
  },

  assignOrder: async (orderId: string, riderId: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    const orderIndex = orders.findIndex(o => o.id === orderId);
    if (orderIndex >= 0) {
      orders[orderIndex] = { ...orders[orderIndex], status: 'assigned', riderId, etaMinutes: 30 };
      
      const riderIndex = riders.findIndex(r => r.id === riderId);
      if (riderIndex >= 0) {
          riders[riderIndex] = { ...riders[riderIndex], status: 'busy', currentOrderId: orderId };
      }
    }
  },

  alertOrder: async (orderId: string, reason: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log(`Alert raised for ${orderId}: ${reason}`);
    // In a real app, this would trigger a backend notification
  },

  autoAssign: async (): Promise<number> => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      let assignedCount = 0;
      const unassigned = orders.filter(o => o.status === 'pending');
      const idleRiders = riders.filter(r => r.status === 'idle');
      
      unassigned.forEach((order, idx) => {
          if (idx < idleRiders.length) {
              const rider = idleRiders[idx];
              orders = orders.map(o => o.id === order.id ? { ...o, status: 'assigned', riderId: rider.id, etaMinutes: 25 } : o);
              riders = riders.map(r => r.id === rider.id ? { ...r, status: 'busy', currentOrderId: order.id } : r);
              assignedCount++;
          }
      });
      return assignedCount;
  }
};
