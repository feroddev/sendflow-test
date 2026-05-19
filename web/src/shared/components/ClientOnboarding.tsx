import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useState, type FormEvent } from 'react';
import { isFirebaseConfigured } from '@/core/config/env';
import { useClient } from '@/features/client/hooks/useClient';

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
      setError('Could not create client. Try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Box className="flex min-h-screen items-center justify-center p-4">
      <Paper className="w-full max-w-md p-6 shadow-lg">
        <Typography variant="h5" gutterBottom>
          Create your workspace
        </Typography>
        <Typography variant="body2" color="text.secondary" className="mb-4">
          Each client (tenant) has isolated connections, contacts and messages.
        </Typography>

        {!isFirebaseConfigured && (
          <Alert severity="warning" className="mb-4">
            Configure Firebase in <code>web/.env</code> before continuing.
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <TextField
            label="Client name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            disabled={!isFirebaseConfigured || isSubmitting}
            fullWidth
          />
          {error && <Alert severity="error">{error}</Alert>}
          <Button
            type="submit"
            variant="contained"
            disabled={!isFirebaseConfigured || isSubmitting}
          >
            {isSubmitting ? 'Creating...' : 'Create client'}
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
