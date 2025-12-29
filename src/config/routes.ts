/**
 * Route Configuration
 * Maps all screens to their URL paths
 */

export const ROUTES = {
  // Root
  LOGIN: '/login',
  
  // Admin routes
  ADMIN: {
    BASE: '/admin',
    CITYWIDE_CONTROL: '/admin/citywide-control',
    MASTER_DATA: '/admin/master-data',
    USERS: '/admin/users',
    CATALOG: '/admin/catalog',
    PRICING: '/admin/pricing',
    STORE_CONFIG: '/admin/store-config',
    SYSTEM_CONFIG: '/admin/system-config',
    FINANCE: '/admin/finance',
    SUPPORT: '/admin/support',
    FRAUD: '/admin/fraud',
    ANALYTICS: '/admin/analytics',
    NOTIFICATIONS: '/admin/notifications',
    GEOFENCE: '/admin/geofence',
    INTEGRATIONS: '/admin/integrations',
    COMPLIANCE: '/admin/compliance',
    AUDIT: '/admin/audit',
    SYSTEM_TOOLS: '/admin/system-tools',
    APP_CMS: '/admin/app-cms',
  },
  
  // Darkstore routes
  DARKSTORE: {
    BASE: '/darkstore',
    OVERVIEW: '/darkstore/overview',
    LIVEORDERS: '/darkstore/liveorders',
    PICKPACK: '/darkstore/pickpack',
    INVENTORY: '/darkstore/inventory',
    INBOUND: '/darkstore/inbound',
    OUTBOUND: '/darkstore/outbound',
    QC: '/darkstore/qc',
    STAFF: '/darkstore/staff',
    HEALTH: '/darkstore/health',
    ALERTS: '/darkstore/alerts',
    REPORTS: '/darkstore/reports',
    HSD: '/darkstore/hsd',
    UTILITIES: '/darkstore/utilities',
  },
  
  // Finance routes
  FINANCE: {
    BASE: '/finance',
    OVERVIEW: '/finance/overview',
    REVENUE: '/finance/revenue',
    PAYMENTS: '/finance/payments',
    CUSTOMER_PAYMENTS: '/finance/customer-payments',
    VENDOR_PAYOUTS: '/finance/vendor-payouts',
    SETTLEMENTS: '/finance/settlements',
    RECONCILIATION: '/finance/reconciliation',
    REFUNDS: '/finance/refunds',
    LEDGER: '/finance/ledger',
    BILLING: '/finance/billing',
    GST: '/finance/gst',
    CHARGEBACKS: '/finance/chargebacks',
    COD: '/finance/cod',
    REPORTS: '/finance/reports',
    ALERTS: '/finance/alerts',
    TASKS: '/finance/tasks',
    ANALYTICS: '/finance/analytics',
    MONITORING: '/finance/monitoring',
    COMMUNICATION: '/finance/communication',
    UTILITIES: '/finance/utilities',
  },
  
  // Vendor routes
  VENDOR: {
    BASE: '/vendor',
    OVERVIEW: '/vendor/overview',
    VENDOR_LIST: '/vendor/vendor-list',
    ONBOARDING: '/vendor/onboarding',
    ORDERS: '/vendor/po', // Note: route path is 'po' in VendorManagement
    PERFORMANCE: '/vendor/performance',
    COMPLIANCE: '/vendor/compliance',
    FINANCE: '/vendor/finance',
    PRODUCTS: '/vendor/inventory',
    CONTRACTS: '/vendor/contracts',
    REPORTS: '/vendor/reports',
    ALERTS: '/vendor/alerts',
    INBOUND: '/vendor/inbound',
    QC: '/vendor/qc',
    ANALYTICS: '/vendor/analytics',
    APPROVALS: '/vendor/approvals',
    COMMUNICATION: '/vendor/communication',
    SYSTEM: '/vendor/system',
    UTILITIES: '/vendor/utilities',
  },
  
  // Warehouse routes
  WAREHOUSE: {
    BASE: '/warehouse',
    OVERVIEW: '/warehouse/overview',
    INVENTORY: '/warehouse/inventory',
    INBOUND: '/warehouse/inbound',
    OUTBOUND: '/warehouse/outbound',
    TRANSFERS: '/warehouse/transfers',
    QC: '/warehouse/qc',
    EQUIPMENT: '/warehouse/equipment',
    EXCEPTIONS: '/warehouse/exceptions',
    REPORTS: '/warehouse/analytics', // Note: route path is 'analytics' in WarehouseManagement
    WORKFORCE: '/warehouse/workforce',
    UTILITIES: '/warehouse/utilities',
  },
  
  // Rider routes
  RIDER: {
    BASE: '/rider',
    OVERVIEW: '/rider/overview',
    HR: '/rider/hr',
    DISPATCH: '/rider/dispatch',
    FLEET: '/rider/fleet',
    ALERTS: '/rider/alerts',
    ANALYTICS: '/rider/analytics',
    SHIFTS: '/rider/shifts',
    COMMUNICATION: '/rider/communication',
    HEALTH: '/rider/health',
    APPROVALS: '/rider/approvals',
  },
  
  // Merch routes
  MERCH: {
    BASE: '/merch',
    OVERVIEW: '/merch/overview',
    CATALOG: '/merch/catalog',
    PRICING: '/merch/pricing',
    CAMPAIGNS: '/merch/promotions', // Note: route path is 'promotions' in MerchManagement
    ALLOCATION: '/merch/allocation',
    GEOFENCE: '/merch/geofence',
    ANALYTICS: '/merch/analytics',
    ALERTS: '/merch/alerts',
    COMPLIANCE: '/merch/compliance',
  },
  
  // Production routes
  PRODUCTION: {
    BASE: '/production',
    OVERVIEW: '/production/overview',
    PLANNING: '/production/planning',
    WORK_ORDERS: '/production/work-orders',
    QC: '/production/qc',
    WORKFORCE: '/production/workforce',
    RAW_MATERIALS: '/production/raw-materials',
    MAINTENANCE: '/production/maintenance',
    ALERTS: '/production/alerts',
    REPORTS: '/production/reports',
    UTILITIES: '/production/utilities',
  },
} as const;

/**
 * Get default route for a dashboard
 */
export function getDefaultRoute(dashboard: string): string {
  const defaults: Record<string, string> = {
    admin: ROUTES.ADMIN.CITYWIDE_CONTROL,
    darkstore: ROUTES.DARKSTORE.OVERVIEW,
    finance: ROUTES.FINANCE.OVERVIEW,
    vendor: ROUTES.VENDOR.OVERVIEW,
    warehouse: ROUTES.WAREHOUSE.OVERVIEW,
    rider: ROUTES.RIDER.OVERVIEW,
    merch: ROUTES.MERCH.OVERVIEW,
    production: ROUTES.PRODUCTION.OVERVIEW,
  };
  
  return defaults[dashboard] || ROUTES.LOGIN;
}

/**
 * Get dashboard from route path
 */
export function getDashboardFromPath(path: string): string | null {
  if (path.startsWith('/admin')) return 'admin';
  if (path.startsWith('/darkstore')) return 'darkstore';
  if (path.startsWith('/finance')) return 'finance';
  if (path.startsWith('/vendor')) return 'vendor';
  if (path.startsWith('/warehouse')) return 'warehouse';
  if (path.startsWith('/rider')) return 'rider';
  if (path.startsWith('/merch')) return 'merch';
  if (path.startsWith('/production')) return 'production';
  return null;
}

