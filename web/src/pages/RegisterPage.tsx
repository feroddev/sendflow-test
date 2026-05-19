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

export function RegisterPage() {
  const { user, signUp, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isLoading && user) {
    return <Navigate to={ROUTES.connections} replace />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError('As senhas não coincidem.');
      return;
    }

    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    setIsSubmitting(true);
    try {
      await signUp(email, password);
    } catch {
      setError('Não foi possível criar a conta. O e-mail pode já estar em uso.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Criar conta"
      subtitle="Comece a organizar suas conexões e campanhas de mensagens."
      footer={
        <Typography variant="body2" color="text.secondary" sx={{ mt: 3, textAlign: 'center' }}>
          Já tem uma conta?{' '}
          <Link component={RouterLink} to={ROUTES.login} fontWeight={600}>
            Entrar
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
          autoComplete="new-password"
          disabled={!isFirebaseConfigured || isSubmitting}
          fullWidth
        />
        <TextField
          label="Confirmar senha"
          type="password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          required
          autoComplete="new-password"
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
          {isSubmitting ? 'Criando conta...' : 'Cadastrar'}
        </Button>
      </Stack>
    </AuthCard>
  );
}
