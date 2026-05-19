import { Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from '@/app/router/ProtectedRoute';
import { TenantRoute } from '@/app/router/TenantRoute';
import { ROUTES } from '@/core/config/routes';
import { ConnectionDetailPage } from '@/pages/ConnectionDetailPage';
import { ConnectionsPage } from '@/pages/ConnectionsPage';
import { LoginPage } from '@/pages/LoginPage';
import { MessagesPage } from '@/pages/MessagesPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { RegisterPage } from '@/pages/RegisterPage';

export function AppRouter() {
  return (
    <Routes>
      <Route path={ROUTES.login} element={<LoginPage />} />
      <Route path={ROUTES.register} element={<RegisterPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<TenantRoute />}>
          <Route path={ROUTES.connections} element={<ConnectionsPage />} />
          <Route
            path="/connections/:connectionId"
            element={<ConnectionDetailPage />}
          />
          <Route
            path="/connections/:connectionId/messages"
            element={<MessagesPage />}
          />
          <Route
            path="/"
            element={<Navigate to={ROUTES.connections} replace />}
          />
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
