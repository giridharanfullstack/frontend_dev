/**
 * Breadcrumb Label Configuration
 * Maps route paths to human-readable labels for breadcrumb navigation
 */

import { ROUTES } from './routes';

export const ROUTE_LABELS: Record<string, string> = {
  // Root
  '/': 'Home',
  '/login': 'Login',
  
  // Admin routes
  '/admin': 'Admin',
  '/admin/citywide-control': 'Citywide Control',
  '/admin/master-data': 'Master Data',
  '/admin/users': 'Users & Roles',
  '/admin/catalog': 'Catalog',
  '/admin/pricing': 'Pricing & Promo',
  '/admin/store-config': 'Store & Warehouse',
  '/admin/system-config': 'System Config',
  '/admin/finance': 'Finance Rules',
  '/admin/support': 'Support Center',
  '/admin/fraud': 'Fraud & Risk',
  '/admin/analytics': 'Analytics',
  '/admin/notifications': 'Notifications',
  '/admin/geofence': 'Geofence Manager',
  '/admin/integrations': 'Integrations',
  '/admin/compliance': 'Compliance',
  '/admin/audit': 'Audit Logs',
  '/admin/system-tools': 'System Tools',
  '/admin/app-cms': 'App CMS',
  
  // Darkstore routes
  '/darkstore': 'Darkstore',
  '/darkstore/overview': 'Overview',
  '/darkstore/liveorders': 'Live Orders',
  '/darkstore/pickpack': 'Pick & Pack Ops',
  '/darkstore/inventory': 'Inventory Mgmt',
  '/darkstore/inbound': 'Inbound Ops',
  '/darkstore/outbound': 'Outbound Ops',
  '/darkstore/qc': 'QC & Compliance',
  '/darkstore/staff': 'Staff & Shifts',
  '/darkstore/health': 'Store Health',
  '/darkstore/alerts': 'Alerts',
  '/darkstore/reports': 'Reports',
  '/darkstore/hsd': 'HSD Devices',
  '/darkstore/utilities': 'Utilities',
  
  // Finance routes
  '/finance': 'Finance',
  '/finance/overview': 'Overview',
  '/finance/revenue': 'Revenue',
  '/finance/payments': 'Customer Payments',
  '/finance/settlements': 'Settlements',
  '/finance/reconciliation': 'Reconciliation',
  '/finance/vendor-payouts': 'Vendor & Suppliers',
  '/finance/gst': 'GST',
  '/finance/chargebacks': 'Chargebacks',
  '/finance/cod': 'COD',
  '/finance/reports': 'Reports',
  '/finance/alerts': 'Alerts & Exceptions',
  '/finance/tasks': 'Task Approvals',
  '/finance/analytics': 'Reports & Analytics',
  
  // Vendor routes
  '/vendor': 'Vendor',
  '/vendor/overview': 'Overview',
  '/vendor/onboarding': 'Onboarding & Approval',
  '/vendor/orders': 'Purchase Orders',
  '/vendor/performance': 'Performance',
  '/vendor/compliance': 'Compliance',
  '/vendor/finance': 'Finance Integration',
  '/vendor/products': 'Inventory Coordination',
  '/vendor/contracts': 'Contracts',
  '/vendor/reports': 'Reports',
  '/vendor/alerts': 'Alerts & Notifications',
  '/vendor/inbound': 'Inbound Operations',
  '/vendor/qc': 'QC & Compliance',
  '/vendor/analytics': 'Reports & Analytics',
  
  // Warehouse routes
  '/warehouse': 'Warehouse',
  '/warehouse/overview': 'Overview',
  '/warehouse/inventory': 'Inventory & Storage',
  '/warehouse/inbound': 'Inbound Ops',
  '/warehouse/outbound': 'Outbound Ops',
  '/warehouse/transfers': 'Transfers',
  '/warehouse/qc': 'QC & Compliance',
  '/warehouse/equipment': 'Equipment & Assets',
  '/warehouse/exceptions': 'Exceptions',
  '/warehouse/reports': 'Reports & Analytics',
  '/warehouse/workforce': 'Workforce & Shifts',
  '/warehouse/utilities': 'Utilities',
  
  // Rider routes
  '/rider': 'Rider',
  '/rider/overview': 'Overview',
  '/rider/hr': 'Rider HR & Docs',
  '/rider/dispatch': 'Dispatch Operations',
  '/rider/fleet': 'Fleet & Vehicle',
  '/rider/alerts': 'Alerts & Exceptions',
  '/rider/analytics': 'Analytics & Reports',
  '/rider/shifts': 'Staff & Shifts',
  '/rider/communication': 'Communication Hub',
  '/rider/health': 'System Health',
  '/rider/approvals': 'Task Approvals',
  
  // Merch routes
  '/merch': 'Merch',
  '/merch/overview': 'Overview',
  '/merch/catalog': 'Catalog Merchandising',
  '/merch/pricing': 'Pricing Engine',
  '/merch/campaigns': 'Promotion Campaigns',
  '/merch/allocation': 'Allocation & Stock',
  '/merch/geofence': 'Geofence & Targeting',
  '/merch/analytics': 'Analytics & Insights',
  '/merch/alerts': 'Alerts & Exceptions',
  '/merch/compliance': 'Compliance & Approvals',
  
  // Production routes
  '/production': 'Production',
  '/production/overview': 'Overview',
  '/production/planning': 'Planning & Scheduling',
  '/production/work-orders': 'Work Orders & Jobs',
  '/production/qc': 'Quality Control',
  '/production/workforce': 'Workforce & Shifts',
  '/production/raw-materials': 'Raw Material Mgmt',
  '/production/maintenance': 'Maintenance & Assets',
  '/production/alerts': 'Exceptions & Alerts',
  '/production/reports': 'Reports & Analytics',
  '/production/utilities': 'Utilities',
};

/**
 * Get label for a route path
 */
export function getRouteLabel(path: string): string {
  // Direct match
  if (ROUTE_LABELS[path]) {
    return ROUTE_LABELS[path];
  }
  
  // Try to find closest match (for nested routes)
  const segments = path.split('/').filter(Boolean);
  if (segments.length === 0) return 'Home';
  
  // Build path progressively to find match
  let currentPath = '';
  for (const segment of segments) {
    currentPath += `/${segment}`;
    if (ROUTE_LABELS[currentPath]) {
      return ROUTE_LABELS[currentPath];
    }
  }
  
  // Fallback: format path segment as label
  const lastSegment = segments[segments.length - 1];
  return formatSegmentAsLabel(lastSegment);
}

/**
 * Format URL segment as readable label
 */
function formatSegmentAsLabel(segment: string): string {
  return segment
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Get dashboard name from path
 */
export function getDashboardName(path: string): string {
  if (path.startsWith('/admin')) return 'Admin';
  if (path.startsWith('/darkstore')) return 'Darkstore';
  if (path.startsWith('/finance')) return 'Finance';
  if (path.startsWith('/vendor')) return 'Vendor';
  if (path.startsWith('/warehouse')) return 'Warehouse';
  if (path.startsWith('/rider')) return 'Rider';
  if (path.startsWith('/merch')) return 'Merch';
  if (path.startsWith('/production')) return 'Production';
  return 'Home';
}

