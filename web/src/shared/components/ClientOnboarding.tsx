import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { useState, type FormEvent } from 'react';
import { isFirebaseConfigured } from '@/core/config/env';
import { useClient } from '@/features/client/hooks/useClient';
import { AuthCard } from '@/shared/components/AuthCard';

export function ClientOnboarding() {
  const { createClient } = useClient();
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await createClient(name);
      setName('');
    } catch {
      setError('Não foi possível criar o cliente. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Crie seu workspace"
      subtitle="Cada cliente (tenant) tem conexões, contatos e mensagens isolados."
    >
      {!isFirebaseConfigured && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          Configure o Firebase em <code>web/.env</code> antes de continuar.
        </Alert>
      )}

      <Stack component="form" onSubmit={handleSubmit} spacing={2.5} noValidate>
        <TextField
          label="Nome do cliente"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
          disabled={!isFirebaseConfigured || isSubmitting}
          fullWidth
          autoFocus
          placeholder="Ex.: Minha empresa"
        />
        {error && <Alert severity="error">{error}</Alert>}
        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          disabled={!isFirebaseConfigured || isSubmitting}
        >
          {isSubmitting ? 'Criando...' : 'Criar cliente'}
        </Button>
      </Stack>
    </AuthCard>
  );
}
