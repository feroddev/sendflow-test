export const ROUTES = {
  login: '/login',
  register: '/register',
  connections: '/connections',
  connectionDetail: (connectionId: string) =>
    `/connections/${connectionId}` as const,
  connectionMessages: (connectionId: string) =>
    `/connections/${connectionId}/messages` as const,
} as const;
