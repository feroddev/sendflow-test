import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useState, type FormEvent } from 'react';
import { Link as RouterLink, Navigate } from 'react-router-dom';
import { ROUTES } from '@/core/config/routes';
import { isFirebaseConfigured } from '@/core/config/env';
import { useAuth } from '@/features/auth/hooks/useAuth';

export function LoginPage() {
  const { user, signIn, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isLoading && user) {
    return <Navigate to={ROUTES.connections} replace />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await signIn(email, password);
    } catch {
      setError('Invalid credentials or authentication unavailable.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Box className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <Paper className="w-full max-w-md p-6 shadow-lg">
        <Typography variant="h5" gutterBottom>
          Sign in to Broadcast
        </Typography>

        {!isFirebaseConfigured && (
          <Alert severity="warning" className="mb-4">
            Configure <code>web/.env</code> with your Firebase credentials.
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="email"
            disabled={!isFirebaseConfigured || isSubmitting}
            fullWidth
          />
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            autoComplete="current-password"
            disabled={!isFirebaseConfigured || isSubmitting}
            fullWidth
          />
          {error && <Alert severity="error">{error}</Alert>}
          <Button
            type="submit"
            variant="contained"
            disabled={!isFirebaseConfigured || isSubmitting}
          >
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </Button>
        </form>

        <Typography variant="body2" className="mt-4 text-center">
          No account yet?{' '}
          <Link component={RouterLink} to={ROUTES.register}>
            Create account
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}
