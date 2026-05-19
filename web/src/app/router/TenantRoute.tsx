import { Outlet } from 'react-router-dom';
import { useClient } from '@/features/client/hooks/useClient';
import { AppShell } from '@/shared/components/AppShell';
import { ClientOnboarding } from '@/shared/components/ClientOnboarding';
import { PageLoader } from '@/shared/components/PageLoader';

export function TenantRoute() {
  const { memberships, isLoading, activeClientId } = useClient();

  if (isLoading) {
    return <PageLoader label="Carregando cliente..." />;
  }

  if (!memberships.length || !activeClientId) {
    return <ClientOnboarding />;
  }

  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}
