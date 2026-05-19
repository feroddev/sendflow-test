import Alert from '@mui/material/Alert';
import TextField from '@mui/material/TextField';
import { useEffect, useState, type FormEvent } from 'react';
import {
  createConnection,
  updateConnection,
} from '@/features/connections/services/connectionService';
import type { Connection } from '@/features/connections/types/connection.types';
import { useClient } from '@/features/client/hooks/useClient';
import { FormDialog } from '@/shared/components/FormDialog';
import { getFirestoreErrorMessage } from '@/shared/utils/firestoreError';

type ConnectionFormDialogProps = {
  open: boolean;
  connection?: Connection | null;
  onClose: () => void;
};

export function ConnectionFormDialog({
  open,
  connection,
  onClose,
}: ConnectionFormDialogProps) {
  const { activeClientId } = useClient();
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isEditing = Boolean(connection);

  useEffect(() => {
    if (open) {
      setName(connection?.name ?? '');
      setError(null);
    }
  }, [open, connection]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activeClientId) {
      setError('Nenhum cliente ativo. Crie ou selecione um workspace.');
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      if (connection) {
        await updateConnection(connection.id, { name });
      } else {
        await createConnection(activeClientId, { name });
      }
      onClose();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? getFirestoreErrorMessage(submitError)
          : 'Não foi possível salvar a conexão.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <FormDialog
      open={open}
      onClose={onClose}
      onSubmit={handleSubmit}
      title={isEditing ? 'Editar conexão' : 'Nova conexão'}
      submitLabel={isEditing ? 'Salvar' : 'Criar'}
      isSubmitting={isSubmitting}
    >
      {error && <Alert severity="error">{error}</Alert>}
      <TextField
        label="Nome da conexão"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
        fullWidth
        autoFocus
        placeholder="Ex.: WhatsApp vendas"
        helperText="Identifique esta conexão no painel do cliente."
      />
    </FormDialog>
  );
}
