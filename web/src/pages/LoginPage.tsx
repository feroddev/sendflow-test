import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useState, type FormEvent } from 'react';
import { Link as RouterLink, Navigate } from 'react-router-dom';
import { ROUTES } from '@/core/config/routes';
import { isFirebaseConfigured } from '@/core/config/env';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { AuthCard } from '@/shared/components/AuthCard';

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
      setError('Credenciais inválidas ou autenticação indisponível.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Entrar no Broadcast"
      subtitle="Gerencie conexões, contatos e mensagens em um só lugar."
      footer={
        <Typography variant="body2" color="text.secondary" sx={{ mt: 3, textAlign: 'center' }}>
          Ainda não tem conta?{' '}
          <Link component={RouterLink} to={ROUTES.register} fontWeight={600}>
            Criar conta
          </Link>
        </Typography>
      }
    >
      {!isFirebaseConfigured && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          Configure o arquivo <code>web/.env</code> com suas credenciais do Firebase.
        </Alert>
      )}

      <Stack component="form" onSubmit={handleSubmit} spacing={2.5} noValidate>
        <TextField
          label="E-mail"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          autoComplete="email"
          disabled={!isFirebaseConfigured || isSubmitting}
          fullWidth
        />
        <TextField
          label="Senha"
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
          size="large"
          fullWidth
          disabled={!isFirebaseConfigured || isSubmitting}
        >
          {isSubmitting ? 'Entrando...' : 'Entrar'}
        </Button>
      </Stack>
    </AuthCard>
  );
}
