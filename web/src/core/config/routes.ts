export const ROUTES = {
  login: '/login',
  connections: '/connections',
  connectionDetail: (connectionId: string) =>
    `/connections/${connectionId}` as const,
} as const;
