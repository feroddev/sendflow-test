import { useState, type FormEvent } from 'react';
import { Navigate } from 'react-router-dom';
import { ROUTES } from '@/core/config/routes';
import { isFirebaseConfigured } from '@/core/config/env';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { AppLayout } from '@/shared/components/AppLayout';

export function LoginPage() {
  const { user, signIn, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isLoading && user) {
    return <Navigate to={ROUTES.home} replace />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await signIn(email, password);
    } catch {
      setError('Invalid credentials or authentication is not available.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AppLayout>
      <section className="page-card page-card--narrow">
        <h1>Sign in</h1>

        {!isFirebaseConfigured && (
          <p className="alert alert-warning">
            Firebase is not configured. Add your credentials in <code>.env</code>{' '}
            before signing in.
          </p>
        )}

        <form className="form" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="email"
              disabled={!isFirebaseConfigured || isSubmitting}
            />
          </label>

          <label className="form-field">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              autoComplete="current-password"
              disabled={!isFirebaseConfigured || isSubmitting}
            />
          </label>

          {error && <p className="alert alert-error">{error}</p>}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={!isFirebaseConfigured || isSubmitting}
          >
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
      </section>
    </AppLayout>
  );
}
