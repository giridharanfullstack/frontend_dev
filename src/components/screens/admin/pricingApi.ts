import { v4 as uuidv4 } from 'uuid';

// --- Type Definitions ---

export interface BasePrice {
  id: string;
  productSku: string;
  productName: string;
  category: string;
  basePrice: number;
  costPrice: number;
  margin: number;
  marginPercent: number;
  effectiveFrom: string;
  effectiveTo: string | null;
  status: 'active' | 'scheduled' | 'expired';
  createdAt: string;
  updatedAt: string;
}

export interface SurgeRule {
  id: string;
  name: string;
  description: string;
  type: 'time_based' | 'demand_based' | 'zone_based' | 'event_based';
  multiplier: number;
  conditions: {
    timeSlots?: { start: string; end: string; days: string[] }[];
    zones?: string[];
    demandThreshold?: number;
    eventType?: string;
  };
  applicableCategories: string[];
  applicableProducts: string[];
  priority: number;
  status: 'active' | 'inactive' | 'scheduled';
  startDate: string;
  endDate: string | null;
  createdAt: string;
}

export interface DiscountCampaign {
  id: string;
  name: string;
  description: string;
  discountType: 'percentage' | 'flat' | 'buy_x_get_y';
  discountValue: number;
  minOrderValue: number;
  maxDiscount: number | null;
  applicableCategories: string[];
  applicableProducts: string[];
  startDate: string;
  endDate: string;
  usageLimit: number | null;
  usageCount: number;
  stackable: boolean;
  status: 'active' | 'scheduled' | 'expired' | 'paused';
  createdAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  name: string;
  discountType: 'percentage' | 'flat' | 'free_delivery';
  discountValue: number;
  minOrderValue: number;
  maxDiscount: number | null;
  usageLimit: number | null;
  usagePerUser: number;
  usageCount: number;
  applicableCategories: string[];
  applicableProducts: string[];
  userSegments: string[];
  startDate: string;
  endDate: string;
  status: 'active' | 'expired' | 'paused';
  createdAt: string;
}

export interface FlashSale {
  id: string;
  name: string;
  description: string;
  products: {
    sku: string;
    name: string;
    originalPrice: number;
    salePrice: number;
    discount: number;
    stockLimit: number;
    soldCount: number;
  }[];
  startDate: string;
  endDate: string;
  status: 'upcoming' | 'active' | 'ended';
  visibility: 'public' | 'members_only';
  createdAt: string;
}

export interface Bundle {
  id: string;
  name: string;
  description: string;
  products: {
    sku: string;
    name: string;
    quantity: number;
    price: number;
  }[];
  totalOriginalPrice: number;
  bundlePrice: number;
  savings: number;
  savingsPercent: number;
  imageUrl: string;
  stockLimit: number | null;
  soldCount: number;
  status: 'active' | 'inactive';
  featured: boolean;
  startDate: string;
  endDate: string | null;
  createdAt: string;
}

export interface PricingStats {
  totalRevenue: number;
  discountedRevenue: number;
  totalDiscount: number;
  avgOrderValue: number;
  activeDiscounts: number;
  activeCoupons: number;
  couponRedemptionRate: number;
}

// --- Mock Data ---

let MOCK_BASE_PRICES: BasePrice[] = [
  { id: 'bp-1', productSku: 'FRT-APL-001', productName: 'Red Apples (Shimla)', category: 'Fresh Produce', basePrice: 180, costPrice: 120, margin: 60, marginPercent: 33.33, effectiveFrom: '2024-11-01T00:00:00Z', effectiveTo: null, status: 'active', createdAt: '2024-11-01T10:00:00Z', updatedAt: '2024-12-10T08:00:00Z' },
  { id: 'bp-2', productSku: 'FRT-BAN-001', productName: 'Bananas (Robusta)', category: 'Fresh Produce', basePrice: 50, costPrice: 30, margin: 20, marginPercent: 40, effectiveFrom: '2024-11-01T00:00:00Z', effectiveTo: null, status: 'active', createdAt: '2024-11-01T10:00:00Z', updatedAt: '2024-12-10T08:00:00Z' },
  { id: 'bp-3', productSku: 'DRY-MLK-001', productName: 'Amul Taaza Toned Milk', category: 'Dairy & Eggs', basePrice: 56, costPrice: 48, margin: 8, marginPercent: 14.29, effectiveFrom: '2024-11-01T00:00:00Z', effectiveTo: null, status: 'active', createdAt: '2024-11-01T10:00:00Z', updatedAt: '2024-12-10T08:00:00Z' },
  { id: 'bp-4', productSku: 'BEV-COK-001', productName: 'Coca-Cola (Can)', category: 'Beverages', basePrice: 40, costPrice: 32, margin: 8, marginPercent: 20, effectiveFrom: '2024-11-01T00:00:00Z', effectiveTo: null, status: 'active', createdAt: '2024-11-01T10:00:00Z', updatedAt: '2024-12-10T08:00:00Z' },
  { id: 'bp-5', productSku: 'SNK-LAY-001', productName: "Lay's Classic Salted", category: 'Snacks', basePrice: 20, costPrice: 15, margin: 5, marginPercent: 25, effectiveFrom: '2024-11-01T00:00:00Z', effectiveTo: null, status: 'active', createdAt: '2024-11-01T10:00:00Z', updatedAt: '2024-12-10T08:00:00Z' },
];

let MOCK_SURGE_RULES: SurgeRule[] = [
  {
    id: 'surge-1',
    name: 'Evening Rush Hour Surge',
    description: 'Higher prices during peak evening hours (6 PM - 9 PM)',
    type: 'time_based',
    multiplier: 1.3,
    conditions: {
      timeSlots: [
        { start: '18:00', end: '21:00', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] }
      ]
    },
    applicableCategories: ['Fresh Produce', 'Dairy & Eggs'],
    applicableProducts: [],
    priority: 1,
    status: 'active',
    startDate: '2024-12-01T00:00:00Z',
    endDate: null,
    createdAt: '2024-12-01T10:00:00Z',
  },
  {
    id: 'surge-2',
    name: 'Weekend Premium',
    description: 'Weekend surge for high-demand items',
    type: 'time_based',
    multiplier: 1.2,
    conditions: {
      timeSlots: [
        { start: '08:00', end: '22:00', days: ['Saturday', 'Sunday'] }
      ]
    },
    applicableCategories: ['Snacks', 'Beverages'],
    applicableProducts: [],
    priority: 2,
    status: 'active',
    startDate: '2024-12-01T00:00:00Z',
    endDate: null,
    createdAt: '2024-12-01T10:00:00Z',
  },
  {
    id: 'surge-3',
    name: 'High Demand Zone - Downtown',
    description: 'Premium pricing for downtown delivery area',
    type: 'zone_based',
    multiplier: 1.5,
    conditions: {
      zones: ['Downtown', 'Business District', 'Tech Park']
    },
    applicableCategories: ['All'],
    applicableProducts: [],
    priority: 3,
    status: 'active',
    startDate: '2024-12-01T00:00:00Z',
    endDate: null,
    createdAt: '2024-12-01T10:00:00Z',
  },
  {
    id: 'surge-4',
    name: 'Festive Season Surge',
    description: 'Holiday season premium pricing',
    type: 'event_based',
    multiplier: 1.4,
    conditions: {
      eventType: 'Festival'
    },
    applicableCategories: ['All'],
    applicableProducts: [],
    priority: 1,
    status: 'scheduled',
    startDate: '2024-12-24T00:00:00Z',
    endDate: '2024-12-26T23:59:59Z',
    createdAt: '2024-12-15T10:00:00Z',
  },
];

let MOCK_DISCOUNTS: DiscountCampaign[] = [
  {
    id: 'disc-1',
    name: 'First Order Mega Discount',
    description: 'Get 30% off on your first order above ₹500',
    discountType: 'percentage',
    discountValue: 30,
    minOrderValue: 500,
    maxDiscount: 150,
    applicableCategories: ['All'],
    applicableProducts: [],
    startDate: '2024-12-01T00:00:00Z',
    endDate: '2024-12-31T23:59:59Z',
    usageLimit: null,
    usageCount: 1247,
    stackable: false,
    status: 'active',
    createdAt: '2024-12-01T08:00:00Z',
  },
  {
    id: 'disc-2',
    name: 'Fresh Produce Friday',
    description: 'Flat ₹100 off on fresh fruits and vegetables',
    discountType: 'flat',
    discountValue: 100,
    minOrderValue: 300,
    maxDiscount: null,
    applicableCategories: ['Fresh Produce'],
    applicableProducts: [],
    startDate: '2024-12-01T00:00:00Z',
    endDate: '2024-12-31T23:59:59Z',
    usageLimit: 5000,
    usageCount: 3842,
    stackable: true,
    status: 'active',
    createdAt: '2024-12-01T08:00:00Z',
  },
  {
    id: 'disc-3',
    name: 'Dairy Delight - 20% Off',
    description: '20% off on all dairy products',
    discountType: 'percentage',
    discountValue: 20,
    minOrderValue: 200,
    maxDiscount: 80,
    applicableCategories: ['Dairy & Eggs'],
    applicableProducts: [],
    startDate: '2024-12-10T00:00:00Z',
    endDate: '2024-12-20T23:59:59Z',
    usageLimit: 2000,
    usageCount: 856,
    stackable: true,
    status: 'active',
    createdAt: '2024-12-10T08:00:00Z',
  },
  {
    id: 'disc-4',
    name: 'Buy 2 Get 1 Free - Snacks',
    description: 'Buy any 2 snack items and get 1 free',
    discountType: 'buy_x_get_y',
    discountValue: 100,
    minOrderValue: 0,
    maxDiscount: null,
    applicableCategories: ['Snacks'],
    applicableProducts: [],
    startDate: '2024-12-15T00:00:00Z',
    endDate: '2024-12-25T23:59:59Z',
    usageLimit: 1000,
    usageCount: 234,
    stackable: false,
    status: 'active',
    createdAt: '2024-12-15T08:00:00Z',
  },
  {
    id: 'disc-5',
    name: 'Weekend Super Saver',
    description: '25% off on orders above ₹1000',
    discountType: 'percentage',
    discountValue: 25,
    minOrderValue: 1000,
    maxDiscount: 300,
    applicableCategories: ['All'],
    applicableProducts: [],
    startDate: '2024-12-21T00:00:00Z',
    endDate: '2024-12-22T23:59:59Z',
    usageLimit: 500,
    usageCount: 0,
    stackable: false,
    status: 'scheduled',
    createdAt: '2024-12-18T08:00:00Z',
  },
];

let MOCK_COUPONS: Coupon[] = [
  {
    id: 'cpn-1',
    code: 'WELCOME50',
    name: 'Welcome Bonus',
    discountType: 'flat',
    discountValue: 50,
    minOrderValue: 300,
    maxDiscount: null,
    usageLimit: 10000,
    usagePerUser: 1,
    usageCount: 6843,
    applicableCategories: ['All'],
    applicableProducts: [],
    userSegments: ['new_users'],
    startDate: '2024-12-01T00:00:00Z',
    endDate: '2024-12-31T23:59:59Z',
    status: 'active',
    createdAt: '2024-12-01T08:00:00Z',
  },
  {
    id: 'cpn-2',
    code: 'FRESH20',
    name: 'Fresh Produce Special',
    discountType: 'percentage',
    discountValue: 20,
    minOrderValue: 200,
    maxDiscount: 100,
    usageLimit: null,
    usagePerUser: 5,
    usageCount: 4521,
    applicableCategories: ['Fresh Produce'],
    applicableProducts: [],
    userSegments: ['all'],
    startDate: '2024-12-01T00:00:00Z',
    endDate: '2024-12-31T23:59:59Z',
    status: 'active',
    createdAt: '2024-12-01T08:00:00Z',
  },
  {
    id: 'cpn-3',
    code: 'FREEDEL',
    name: 'Free Delivery',
    discountType: 'free_delivery',
    discountValue: 0,
    minOrderValue: 500,
    maxDiscount: null,
    usageLimit: null,
    usagePerUser: 10,
    usageCount: 8934,
    applicableCategories: ['All'],
    applicableProducts: [],
    userSegments: ['all'],
    startDate: '2024-12-01T00:00:00Z',
    endDate: '2024-12-31T23:59:59Z',
    status: 'active',
    createdAt: '2024-12-01T08:00:00Z',
  },
  {
    id: 'cpn-4',
    code: 'MEGA100',
    name: 'Mega Discount',
    discountType: 'flat',
    discountValue: 100,
    minOrderValue: 800,
    maxDiscount: null,
    usageLimit: 5000,
    usagePerUser: 2,
    usageCount: 2143,
    applicableCategories: ['All'],
    applicableProducts: [],
    userSegments: ['premium'],
    startDate: '2024-12-01T00:00:00Z',
    endDate: '2024-12-31T23:59:59Z',
    status: 'active',
    createdAt: '2024-12-01T08:00:00Z',
  },
  {
    id: 'cpn-5',
    code: 'XMAS2024',
    name: 'Christmas Special',
    discountType: 'percentage',
    discountValue: 35,
    minOrderValue: 1000,
    maxDiscount: 500,
    usageLimit: 2000,
    usagePerUser: 1,
    usageCount: 0,
    applicableCategories: ['All'],
    applicableProducts: [],
    userSegments: ['all'],
    startDate: '2024-12-24T00:00:00Z',
    endDate: '2024-12-26T23:59:59Z',
    status: 'active',
    createdAt: '2024-12-18T08:00:00Z',
  },
];

let MOCK_FLASH_SALES: FlashSale[] = [
  {
    id: 'flash-1',
    name: '⚡ Midnight Mega Sale',
    description: 'Unbelievable discounts on top products - Valid for 3 hours only!',
    products: [
      { sku: 'FRT-APL-001', name: 'Red Apples (Shimla)', originalPrice: 180, salePrice: 99, discount: 45, stockLimit: 500, soldCount: 387 },
      { sku: 'DRY-MLK-001', name: 'Amul Taaza Toned Milk', originalPrice: 56, salePrice: 39, discount: 30, stockLimit: 1000, soldCount: 842 },
      { sku: 'BEV-COK-001', name: 'Coca-Cola (Can)', originalPrice: 40, salePrice: 25, discount: 38, stockLimit: 800, soldCount: 756 },
    ],
    startDate: '2024-12-20T00:00:00Z',
    endDate: '2024-12-20T03:00:00Z',
    status: 'ended',
    visibility: 'public',
    createdAt: '2024-12-19T10:00:00Z',
  },
  {
    id: 'flash-2',
    name: '⚡ Weekend Flash Deals',
    description: 'Limited stock at crazy prices - Hurry up!',
    products: [
      { sku: 'SNK-LAY-001', name: "Lay's Classic Salted", originalPrice: 20, salePrice: 12, discount: 40, stockLimit: 2000, soldCount: 1245 },
      { sku: 'FRT-STR-001', name: 'Strawberries', originalPrice: 280, salePrice: 199, discount: 29, stockLimit: 200, soldCount: 178 },
      { sku: 'SNK-ORE-001', name: 'Oreo Original Cookies', originalPrice: 35, salePrice: 22, discount: 37, stockLimit: 1500, soldCount: 892 },
    ],
    startDate: '2024-12-21T10:00:00Z',
    endDate: '2024-12-21T22:00:00Z',
    status: 'active',
    visibility: 'public',
    createdAt: '2024-12-20T08:00:00Z',
  },
  {
    id: 'flash-3',
    name: '⚡ Christmas Eve Special',
    description: 'Premium products at lowest prices ever',
    products: [
      { sku: 'FRT-GRP-001', name: 'Green Grapes', originalPrice: 200, salePrice: 139, discount: 31, stockLimit: 300, soldCount: 0 },
      { sku: 'DRY-BUT-001', name: 'Amul Butter (Salted)', originalPrice: 56, salePrice: 42, discount: 25, stockLimit: 500, soldCount: 0 },
    ],
    startDate: '2024-12-24T18:00:00Z',
    endDate: '2024-12-24T23:59:59Z',
    status: 'upcoming',
    visibility: 'members_only',
    createdAt: '2024-12-20T08:00:00Z',
  },
];

let MOCK_BUNDLES: Bundle[] = [
  {
    id: 'bundle-1',
    name: 'Breakfast Essentials',
    description: 'Start your day right with milk, eggs, and bread',
    products: [
      { sku: 'DRY-MLK-001', name: 'Amul Taaza Toned Milk', quantity: 2, price: 56 },
      { sku: 'DRY-EGG-001', name: 'Country Eggs (Brown)', quantity: 1, price: 90 },
      { sku: 'DRY-BUT-001', name: 'Amul Butter (Salted)', quantity: 1, price: 56 },
    ],
    totalOriginalPrice: 258,
    bundlePrice: 199,
    savings: 59,
    savingsPercent: 22.87,
    imageUrl: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=400',
    stockLimit: null,
    soldCount: 456,
    status: 'active',
    featured: true,
    startDate: '2024-12-01T00:00:00Z',
    endDate: null,
    createdAt: '2024-12-01T08:00:00Z',
  },
  {
    id: 'bundle-2',
    name: 'Fresh Fruit Basket',
    description: 'Assorted fresh fruits for the whole family',
    products: [
      { sku: 'FRT-APL-001', name: 'Red Apples (Shimla)', quantity: 1, price: 180 },
      { sku: 'FRT-BAN-001', name: 'Bananas (Robusta)', quantity: 1, price: 50 },
      { sku: 'FRT-ORA-001', name: 'Oranges (Nagpur)', quantity: 1, price: 120 },
      { sku: 'FRT-GRP-001', name: 'Green Grapes', quantity: 1, price: 200 },
    ],
    totalOriginalPrice: 550,
    bundlePrice: 449,
    savings: 101,
    savingsPercent: 18.36,
    imageUrl: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400',
    stockLimit: 100,
    soldCount: 67,
    status: 'active',
    featured: true,
    startDate: '2024-12-01T00:00:00Z',
    endDate: '2024-12-31T23:59:59Z',
    createdAt: '2024-12-01T08:00:00Z',
  },
  {
    id: 'bundle-3',
    name: 'Party Pack',
    description: 'Snacks and beverages for your party',
    products: [
      { sku: 'BEV-COK-001', name: 'Coca-Cola (Can)', quantity: 6, price: 40 },
      { sku: 'SNK-LAY-001', name: "Lay's Classic Salted", quantity: 5, price: 20 },
      { sku: 'SNK-ORE-001', name: 'Oreo Original Cookies', quantity: 3, price: 35 },
    ],
    totalOriginalPrice: 445,
    bundlePrice: 349,
    savings: 96,
    savingsPercent: 21.57,
    imageUrl: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400',
    stockLimit: 50,
    soldCount: 34,
    status: 'active',
    featured: false,
    startDate: '2024-12-15T00:00:00Z',
    endDate: '2024-12-25T23:59:59Z',
    createdAt: '2024-12-15T08:00:00Z',
  },
  {
    id: 'bundle-4',
    name: 'Healthy Living Kit',
    description: 'Fresh produce and dairy for a healthy lifestyle',
    products: [
      { sku: 'FRT-STR-001', name: 'Strawberries', quantity: 1, price: 280 },
      { sku: 'VEG-CAR-001', name: 'Carrots (Orange)', quantity: 2, price: 60 },
      { sku: 'DRY-YOG-001', name: 'Nestle A+ Dahi', quantity: 2, price: 35 },
    ],
    totalOriginalPrice: 470,
    bundlePrice: 379,
    savings: 91,
    savingsPercent: 19.36,
    imageUrl: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=400',
    stockLimit: 75,
    soldCount: 23,
    status: 'active',
    featured: false,
    startDate: '2024-12-10T00:00:00Z',
    endDate: null,
    createdAt: '2024-12-10T08:00:00Z',
  },
];

// --- API Functions ---

export async function fetchBasePrices(): Promise<BasePrice[]> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return [...MOCK_BASE_PRICES];
}

export async function fetchSurgeRules(): Promise<SurgeRule[]> {
  await new Promise(resolve => setTimeout(resolve, 250));
  return [...MOCK_SURGE_RULES];
}

export async function fetchDiscountCampaigns(): Promise<DiscountCampaign[]> {
  await new Promise(resolve => setTimeout(resolve, 280));
  return [...MOCK_DISCOUNTS];
}

export async function fetchCoupons(): Promise<Coupon[]> {
  await new Promise(resolve => setTimeout(resolve, 260));
  return [...MOCK_COUPONS];
}

export async function fetchFlashSales(): Promise<FlashSale[]> {
  await new Promise(resolve => setTimeout(resolve, 240));
  return [...MOCK_FLASH_SALES];
}

export async function fetchBundles(): Promise<Bundle[]> {
  await new Promise(resolve => setTimeout(resolve, 270));
  return [...MOCK_BUNDLES];
}

export async function fetchPricingStats(): Promise<PricingStats> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return {
    totalRevenue: 2847650,
    discountedRevenue: 456890,
    totalDiscount: 189430,
    avgOrderValue: 485,
    activeDiscounts: MOCK_DISCOUNTS.filter(d => d.status === 'active').length,
    activeCoupons: MOCK_COUPONS.filter(c => c.status === 'active').length,
    couponRedemptionRate: 24.5,
  };
}

export async function createSurgeRule(data: Partial<SurgeRule>): Promise<SurgeRule> {
  await new Promise(resolve => setTimeout(resolve, 400));
  
  const newRule: SurgeRule = {
    id: uuidv4(),
    name: data.name || 'New Surge Rule',
    description: data.description || '',
    type: data.type || 'time_based',
    multiplier: data.multiplier || 1.2,
    conditions: data.conditions || {},
    applicableCategories: data.applicableCategories || [],
    applicableProducts: data.applicableProducts || [],
    priority: data.priority || 5,
    status: data.status || 'active',
    startDate: data.startDate || new Date().toISOString(),
    endDate: data.endDate || null,
    createdAt: new Date().toISOString(),
  };
  
  MOCK_SURGE_RULES.unshift(newRule);
  return newRule;
}

export async function updateSurgeRule(id: string, data: Partial<SurgeRule>): Promise<SurgeRule> {
  await new Promise(resolve => setTimeout(resolve, 400));
  
  const index = MOCK_SURGE_RULES.findIndex(r => r.id === id);
  if (index === -1) throw new Error('Rule not found');
  
  MOCK_SURGE_RULES[index] = { ...MOCK_SURGE_RULES[index], ...data };
  return MOCK_SURGE_RULES[index];
}

export async function deleteSurgeRule(id: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 300));
  MOCK_SURGE_RULES = MOCK_SURGE_RULES.filter(r => r.id !== id);
}

export async function createDiscount(data: Partial<DiscountCampaign>): Promise<DiscountCampaign> {
  await new Promise(resolve => setTimeout(resolve, 400));
  
  const newDiscount: DiscountCampaign = {
    id: uuidv4(),
    name: data.name || 'New Discount',
    description: data.description || '',
    discountType: data.discountType || 'percentage',
    discountValue: data.discountValue || 10,
    minOrderValue: data.minOrderValue || 0,
    maxDiscount: data.maxDiscount || null,
    applicableCategories: data.applicableCategories || [],
    applicableProducts: data.applicableProducts || [],
    startDate: data.startDate || new Date().toISOString(),
    endDate: data.endDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    usageLimit: data.usageLimit || null,
    usageCount: 0,
    stackable: data.stackable || false,
    status: 'active',
    createdAt: new Date().toISOString(),
  };
  
  MOCK_DISCOUNTS.unshift(newDiscount);
  return newDiscount;
}

export async function createCoupon(data: Partial<Coupon>): Promise<Coupon> {
  await new Promise(resolve => setTimeout(resolve, 400));
  
  const newCoupon: Coupon = {
    id: uuidv4(),
    code: data.code || `COUPON${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
    name: data.name || 'New Coupon',
    discountType: data.discountType || 'percentage',
    discountValue: data.discountValue || 10,
    minOrderValue: data.minOrderValue || 0,
    maxDiscount: data.maxDiscount || null,
    usageLimit: data.usageLimit || null,
    usagePerUser: data.usagePerUser || 1,
    usageCount: 0,
    applicableCategories: data.applicableCategories || [],
    applicableProducts: data.applicableProducts || [],
    userSegments: data.userSegments || ['all'],
    startDate: data.startDate || new Date().toISOString(),
    endDate: data.endDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    createdAt: new Date().toISOString(),
  };
  
  MOCK_COUPONS.unshift(newCoupon);
  return newCoupon;
}

export async function createFlashSale(data: Partial<FlashSale>): Promise<FlashSale> {
  await new Promise(resolve => setTimeout(resolve, 400));
  
  const newSale: FlashSale = {
    id: uuidv4(),
    name: data.name || 'New Flash Sale',
    description: data.description || '',
    products: data.products || [],
    startDate: data.startDate || new Date().toISOString(),
    endDate: data.endDate || new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
    status: 'upcoming',
    visibility: data.visibility || 'public',
    createdAt: new Date().toISOString(),
  };
  
  MOCK_FLASH_SALES.unshift(newSale);
  return newSale;
}

export async function createBundle(data: Partial<Bundle>): Promise<Bundle> {
  await new Promise(resolve => setTimeout(resolve, 400));
  
  const totalOriginal = (data.products || []).reduce((sum, p) => sum + (p.price * p.quantity), 0);
  const bundlePrice = data.bundlePrice || totalOriginal * 0.8;
  const savings = totalOriginal - bundlePrice;
  
  const newBundle: Bundle = {
    id: uuidv4(),
    name: data.name || 'New Bundle',
    description: data.description || '',
    products: data.products || [],
    totalOriginalPrice: totalOriginal,
    bundlePrice: bundlePrice,
    savings: savings,
    savingsPercent: (savings / totalOriginal) * 100,
    imageUrl: data.imageUrl || '',
    stockLimit: data.stockLimit || null,
    soldCount: 0,
    status: 'active',
    featured: data.featured || false,
    startDate: data.startDate || new Date().toISOString(),
    endDate: data.endDate || null,
    createdAt: new Date().toISOString(),
  };
  
  MOCK_BUNDLES.unshift(newBundle);
  return newBundle;
}

export async function deleteCoupon(id: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 300));
  MOCK_COUPONS = MOCK_COUPONS.filter(c => c.id !== id);
}

export async function updateCouponStatus(id: string, status: 'active' | 'paused' | 'expired'): Promise<Coupon> {
  await new Promise(resolve => setTimeout(resolve, 300));
  const index = MOCK_COUPONS.findIndex(c => c.id === id);
  if (index === -1) throw new Error('Coupon not found');
  MOCK_COUPONS[index].status = status;
  return MOCK_COUPONS[index];
}

export async function generateCouponCode(): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return `AUTO${Math.random().toString(36).substr(2, 8).toUpperCase()}`;
}
