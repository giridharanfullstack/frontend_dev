import { useLocation } from 'react-router-dom';
import { getRouteLabel, getDashboardName } from '../config/breadcrumbs';

export interface BreadcrumbItem {
  label: string;
  path: string;
}

/**
 * Hook to automatically generate breadcrumbs from current route
 */
export function useBreadcrumbs(): BreadcrumbItem[] {
  const location = useLocation();
  const pathname = location.pathname;
  
  // Split path into segments
  const segments = pathname.split('/').filter(Boolean);
  
  // If at root, return empty or home
  if (segments.length === 0) {
    return [{ label: 'Home', path: '/' }];
  }
  
  // Build breadcrumb items
  const breadcrumbs: BreadcrumbItem[] = [];
  let currentPath = '';
  
  // Add dashboard name as first item (if not at root)
  const dashboardName = getDashboardName(pathname);
  if (dashboardName !== 'Home') {
    // Find the dashboard base path
    const dashboardBase = `/${segments[0]}`;
    breadcrumbs.push({
      label: dashboardName,
      path: dashboardBase,
    });
    currentPath = dashboardBase;
  }
  
  // Add each segment as a breadcrumb item
  for (let i = 0; i < segments.length; i++) {
    // Skip first segment if we already added dashboard
    if (i === 0 && dashboardName !== 'Home') {
      continue;
    }
    
    const segment = segments[i];
    currentPath += `/${segment}`;
    
    const label = getRouteLabel(currentPath);
    
    breadcrumbs.push({
      label,
      path: currentPath,
    });
  }
  
  return breadcrumbs;
}

