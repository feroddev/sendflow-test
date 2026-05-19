import { Link } from 'react-router-dom';
import { ROUTES } from '@/core/config/routes';
import { AppLayout } from '@/shared/components/AppLayout';

export function NotFoundPage() {
  return (
    <AppLayout>
      <section className="page-card">
        <h1>404</h1>
        <p>Page not found.</p>
        <Link to={ROUTES.home} className="btn btn-primary">
          Go home
        </Link>
      </section>
    </AppLayout>
  );
}
