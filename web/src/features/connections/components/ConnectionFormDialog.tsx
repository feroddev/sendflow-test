import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';
import { useEffect, useState, type FormEvent } from 'react';
import {
  createConnection,
  updateConnection,
} from '@/features/connections/services/connectionService';
import type { Connection } from '@/features/connections/types/connection.types';
import { useClient } from '@/features/client/hooks/useClient';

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
  const isEditing = Boolean(connection);

  useEffect(() => {
    if (open) {
      setName(connection?.name ?? '');
    }
  }, [open, connection]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activeClientId) return;

    setIsSubmitting(true);
    try {
      if (connection) {
        await updateConnection(connection.id, { name });
      } else {
        await createConnection(activeClientId, { name });
      }
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle>{isEditing ? 'Edit connection' : 'New connection'}</DialogTitle>
        <DialogContent className="pt-2">
          <TextField
            label="Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            fullWidth
            autoFocus
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : isEditing ? 'Save' : 'Create'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
