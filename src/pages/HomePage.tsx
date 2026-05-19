import { useAuth } from '@/features/auth/hooks/useAuth';
import { AppLayout } from '@/shared/components/AppLayout';
import { isFirebaseConfigured } from '@/core/config/env';

export function HomePage() {
  const { user, signOut } = useAuth();

  return (
    <AppLayout>
      <section className="page-card">
        <h1>Broadcast</h1>
        <p>Practical project for scalable broadcast management.</p>

        {!isFirebaseConfigured && (
          <p className="alert alert-warning">
            Configure Firebase by copying <code>.env.example</code> to{' '}
            <code>.env</code> and linking your Firebase project.
          </p>
        )}

        {user && (
          <p className="user-info">
            Signed in as <strong>{user.email ?? user.uid}</strong>
          </p>
        )}

        <button type="button" className="btn btn-secondary" onClick={() => signOut()}>
          Sign out
        </button>
      </section>
    </AppLayout>
  );
}
