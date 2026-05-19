export function createMemberId(userId: string, clientId: string): string {
  return `${userId}_${clientId}`;
}
