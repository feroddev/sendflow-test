import { Navigate, Outlet } from 'react-router-dom';
import { ROUTES } from '@/core/config/routes';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { PageLoader } from '@/shared/components/PageLoader';

export function ProtectedRoute() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <PageLoader label="Carregando sessão..." />;
  }

  if (!user) {
    return <Navigate to={ROUTES.login} replace />;
  }

  return <Outlet />;
}
