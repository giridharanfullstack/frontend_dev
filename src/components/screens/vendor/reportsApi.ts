// --- Type Definitions ---

export interface SalesOverview {
  totalRevenue: number;
  revenueGrowth: number;
  totalOrders: number;
  ordersGrowth: number;
  avgOrderValue: number;
  avgOrderGrowth: number;
  totalProducts: number;
  productsGrowth: number;
}

export interface SalesData {
  date: string;
  revenue: number;
  orders: number;
  customers: number;
}

export interface ProductPerformance {
  id: string;
  name: string;
  category: string;
  unitsSold: number;
  revenue: number;
  stock: number;
  trend: 'up' | 'down' | 'stable';
  growthRate: number;
}

export interface OrderAnalytics {
  status: string;
  count: number;
  percentage: number;
  color: string;
}

export interface CustomerInsight {
  metric: string;
  value: number;
  change: number;
  trend: 'up' | 'down';
}

export interface RevenueByCategory {
  category: string;
  revenue: number;
  percentage: number;
  color: string;
}

export interface TopCustomer {
  id: string;
  name: string;
  email: string;
  orders: number;
  totalSpent: number;
  avgOrderValue: number;
}

export interface FinancialSummary {
  grossRevenue: number;
  platformFee: number;
  deliveryCharges: number;
  refunds: number;
  netRevenue: number;
  profitMargin: number;
}

export interface HourlySales {
  hour: string;
  orders: number;
  revenue: number;
}

// --- Mock Data ---

const MOCK_SALES_OVERVIEW: SalesOverview = {
  totalRevenue: 456789,
  revenueGrowth: 15.4,
  totalOrders: 1847,
  ordersGrowth: 12.8,
  avgOrderValue: 247,
  avgOrderGrowth: 2.3,
  totalProducts: 156,
  productsGrowth: 8.5,
};

const MOCK_SALES_DATA: SalesData[] = [
  { date: '2024-12-14', revenue: 45678, orders: 189, customers: 156 },
  { date: '2024-12-15', revenue: 52341, orders: 215, customers: 178 },
  { date: '2024-12-16', revenue: 48923, orders: 198, customers: 165 },
  { date: '2024-12-17', revenue: 61234, orders: 247, customers: 201 },
  { date: '2024-12-18', revenue: 58456, orders: 234, customers: 189 },
  { date: '2024-12-19', revenue: 67890, orders: 276, customers: 223 },
  { date: '2024-12-20', revenue: 72145, orders: 298, customers: 241 },
];

const MOCK_PRODUCT_PERFORMANCE: ProductPerformance[] = [
  {
    id: 'PRD-001',
    name: 'Organic Tomatoes (500g)',
    category: 'Vegetables',
    unitsSold: 847,
    revenue: 25410,
    stock: 234,
    trend: 'up',
    growthRate: 18.5,
  },
  {
    id: 'PRD-002',
    name: 'Fresh Milk (1L)',
    category: 'Dairy',
    unitsSold: 623,
    revenue: 31150,
    stock: 156,
    trend: 'up',
    growthRate: 12.3,
  },
  {
    id: 'PRD-003',
    name: 'Brown Bread (400g)',
    category: 'Bakery',
    unitsSold: 512,
    revenue: 15360,
    stock: 89,
    trend: 'stable',
    growthRate: 0.8,
  },
  {
    id: 'PRD-004',
    name: 'Basmati Rice (5kg)',
    category: 'Grains',
    unitsSold: 398,
    revenue: 79600,
    stock: 45,
    trend: 'up',
    growthRate: 22.7,
  },
  {
    id: 'PRD-005',
    name: 'Fresh Eggs (12 pcs)',
    category: 'Dairy',
    unitsSold: 756,
    revenue: 37800,
    stock: 198,
    trend: 'down',
    growthRate: -5.2,
  },
  {
    id: 'PRD-006',
    name: 'Potato Chips (100g)',
    category: 'Snacks',
    unitsSold: 289,
    revenue: 5780,
    stock: 312,
    trend: 'down',
    growthRate: -8.9,
  },
];

const MOCK_ORDER_ANALYTICS: OrderAnalytics[] = [
  { status: 'Completed', count: 1456, percentage: 78.8, color: '#10b981' },
  { status: 'Processing', count: 234, percentage: 12.7, color: '#f59e0b' },
  { status: 'Cancelled', count: 98, percentage: 5.3, color: '#ef4444' },
  { status: 'Returned', count: 59, percentage: 3.2, color: '#6b7280' },
];

const MOCK_CUSTOMER_INSIGHTS: CustomerInsight[] = [
  { metric: 'New Customers', value: 423, change: 18.5, trend: 'up' },
  { metric: 'Returning Customers', value: 1124, change: 8.2, trend: 'up' },
  { metric: 'Avg Orders per Customer', value: 3.4, change: -2.1, trend: 'down' },
  { metric: 'Customer Retention Rate', value: 72.6, change: 4.8, trend: 'up' },
];

const MOCK_REVENUE_BY_CATEGORY: RevenueByCategory[] = [
  { category: 'Vegetables', revenue: 125678, percentage: 27.5, color: '#10b981' },
  { category: 'Dairy', revenue: 98456, percentage: 21.5, color: '#3b82f6' },
  { category: 'Grains', revenue: 87234, percentage: 19.1, color: '#f59e0b' },
  { category: 'Snacks', revenue: 76543, percentage: 16.8, color: '#8b5cf6' },
  { category: 'Bakery', revenue: 68878, percentage: 15.1, color: '#ec4899' },
];

const MOCK_TOP_CUSTOMERS: TopCustomer[] = [
  {
    id: 'CUST-001',
    name: 'Rajesh Kumar',
    email: 'rajesh.k@example.com',
    orders: 47,
    totalSpent: 12456,
    avgOrderValue: 265,
  },
  {
    id: 'CUST-002',
    name: 'Priya Sharma',
    email: 'priya.s@example.com',
    orders: 38,
    totalSpent: 9876,
    avgOrderValue: 260,
  },
  {
    id: 'CUST-003',
    name: 'Amit Patel',
    email: 'amit.p@example.com',
    orders: 35,
    totalSpent: 8945,
    avgOrderValue: 255,
  },
  {
    id: 'CUST-004',
    name: 'Sneha Reddy',
    email: 'sneha.r@example.com',
    orders: 32,
    totalSpent: 8234,
    avgOrderValue: 257,
  },
  {
    id: 'CUST-005',
    name: 'Vikram Singh',
    email: 'vikram.s@example.com',
    orders: 29,
    totalSpent: 7456,
    avgOrderValue: 257,
  },
];

const MOCK_FINANCIAL_SUMMARY: FinancialSummary = {
  grossRevenue: 456789,
  platformFee: 45678,
  deliveryCharges: 23456,
  refunds: 12345,
  netRevenue: 375310,
  profitMargin: 82.2,
};

const MOCK_HOURLY_SALES: HourlySales[] = [
  { hour: '06:00', orders: 12, revenue: 2456 },
  { hour: '07:00', orders: 28, revenue: 5678 },
  { hour: '08:00', orders: 45, revenue: 9234 },
  { hour: '09:00', orders: 67, revenue: 14567 },
  { hour: '10:00', orders: 89, revenue: 18945 },
  { hour: '11:00', orders: 102, revenue: 21234 },
  { hour: '12:00', orders: 124, revenue: 26789 },
  { hour: '13:00', orders: 98, revenue: 20456 },
  { hour: '14:00', orders: 87, revenue: 18234 },
  { hour: '15:00', orders: 76, revenue: 16789 },
  { hour: '16:00', orders: 92, revenue: 19456 },
  { hour: '17:00', orders: 108, revenue: 23145 },
  { hour: '18:00', orders: 134, revenue: 28678 },
  { hour: '19:00', orders: 156, revenue: 32456 },
  { hour: '20:00', orders: 142, revenue: 29234 },
  { hour: '21:00', orders: 98, revenue: 20145 },
  { hour: '22:00', orders: 67, revenue: 14678 },
  { hour: '23:00', orders: 34, revenue: 7456 },
];

// --- API Functions ---

export async function fetchSalesOverview(dateRange?: string): Promise<SalesOverview> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return { ...MOCK_SALES_OVERVIEW };
}

export async function fetchSalesData(dateRange?: string): Promise<SalesData[]> {
  await new Promise(resolve => setTimeout(resolve, 400));
  return [...MOCK_SALES_DATA];
}

export async function fetchProductPerformance(sortBy?: string): Promise<ProductPerformance[]> {
  await new Promise(resolve => setTimeout(resolve, 300));
  let products = [...MOCK_PRODUCT_PERFORMANCE];
  
  if (sortBy === 'revenue') {
    products.sort((a, b) => b.revenue - a.revenue);
  } else if (sortBy === 'units') {
    products.sort((a, b) => b.unitsSold - a.unitsSold);
  } else if (sortBy === 'growth') {
    products.sort((a, b) => b.growthRate - a.growthRate);
  }
  
  return products;
}

export async function fetchOrderAnalytics(): Promise<OrderAnalytics[]> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return [...MOCK_ORDER_ANALYTICS];
}

export async function fetchCustomerInsights(): Promise<CustomerInsight[]> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return [...MOCK_CUSTOMER_INSIGHTS];
}

export async function fetchRevenueByCategory(): Promise<RevenueByCategory[]> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return [...MOCK_REVENUE_BY_CATEGORY];
}

export async function fetchTopCustomers(limit?: number): Promise<TopCustomer[]> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return MOCK_TOP_CUSTOMERS.slice(0, limit || 5);
}

export async function fetchFinancialSummary(): Promise<FinancialSummary> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return { ...MOCK_FINANCIAL_SUMMARY };
}

export async function fetchHourlySales(): Promise<HourlySales[]> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return [...MOCK_HOURLY_SALES];
}

export async function exportReport(reportType: string, format: 'csv' | 'pdf'): Promise<{ url: string }> {
  await new Promise(resolve => setTimeout(resolve, 1500));
  return { url: `https://example.com/reports/${reportType}-export.${format}` };
}
