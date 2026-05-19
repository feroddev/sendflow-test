export const ROUTES = {
  home: '/',
  login: '/login',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
