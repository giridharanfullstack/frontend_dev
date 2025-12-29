/**
 * Routing utility functions
 */

import { ROUTES } from '../config/routes';

/**
 * Check if a route is active
 */
export function isActiveRoute(currentPath: string, routePath: string): boolean {
  return currentPath === routePath || currentPath.startsWith(routePath + '/');
}

/**
 * Get route path for a dashboard and screen
 */
export function getRoutePath(dashboard: string, screen: string): string {
  const basePath = `/${dashboard}`;
  const screenPath = screen === 'overview' ? '' : `/${screen}`;
  return `${basePath}${screenPath}`;
}

/**
 * Validate if a route exists
 */
export function isValidRoute(path: string): boolean {
  // Check all routes
  const allRoutes = [
    ROUTES.LOGIN,
    ...Object.values(ROUTES.ADMIN),
    ...Object.values(ROUTES.DARKSTORE),
    ...Object.values(ROUTES.FINANCE),
    ...Object.values(ROUTES.VENDOR),
    ...Object.values(ROUTES.WAREHOUSE),
    ...Object.values(ROUTES.RIDER),
    ...Object.values(ROUTES.MERCH),
    ...Object.values(ROUTES.PRODUCTION),
  ];
  
  return allRoutes.includes(path as any);
}

