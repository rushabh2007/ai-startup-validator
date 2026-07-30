export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  VALIDATE: '/validate',
  ARCHIVE: '/archive',
  ARCHITECTURE: '/architecture',
  NOT_FOUND: '*',
} as const;

export type AppRoute = typeof ROUTES[keyof typeof ROUTES];
