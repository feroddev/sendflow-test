import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import FormLabel from '@mui/material/FormLabel';
import TextField from '@mui/material/TextField';
import { useEffect, useState, type FormEvent } from 'react';
import {
  createMessage,
  updateMessage,
} from '@/features/messages/services/messageService';
import type { Contact } from '@/features/contacts/types/contact.types';
import type { Message } from '@/features/messages/types/message.types';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useClient } from '@/features/client/hooks/useClient';

type MessageFormDialogProps = {
  open: boolean;
  connectionId: string;
  contacts: Contact[];
  message?: Message | null;
  onClose: () => void;
};

const toDateTimeLocalValue = (date: Date) => {
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60_000);
  return local.toISOString().slice(0, 16);
};

export function MessageFormDialog({
  open,
  connectionId,
  contacts,
  message,
  onClose,
}: MessageFormDialogProps) {
  const { user } = useAuth();
  const { activeClientId } = useClient();
  const [content, setContent] = useState('');
  const [selectedContactIds, setSelectedContactIds] = useState<string[]>([]);
  const [scheduleEnabled, setScheduleEnabled] = useState(false);
  const [scheduledAt, setScheduledAt] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditing = Boolean(message);

  useEffect(() => {
    if (!open) return;

    setContent(message?.content ?? '');
    setSelectedContactIds(message?.contactIds ?? []);
    setScheduleEnabled(Boolean(message?.scheduledAt));
    setScheduledAt(
      message?.scheduledAt ? toDateTimeLocalValue(message.scheduledAt) : '',
    );
    setError(null);
  }, [open, message]);

  function toggleContact(contactId: string) {
    setSelectedContactIds((current) =>
      current.includes(contactId)
        ? current.filter((id) => id !== contactId)
        : [...current, contactId],
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!activeClientId || !user) return;

    if (!selectedContactIds.length) {
      setError('Select at least one contact.');
      return;
    }

    const scheduledDate =
      scheduleEnabled && scheduledAt ? new Date(scheduledAt) : null;

    if (scheduleEnabled && (!scheduledDate || Number.isNaN(scheduledDate.getTime()))) {
      setError('Provide a valid schedule date.');
      return;
    }

    setIsSubmitting(true);
    try {
      if (message) {
        await updateMessage(message.id, {
          content,
          contactIds: selectedContactIds,
          scheduledAt: scheduledDate,
        });
      } else {
        await createMessage(activeClientId, connectionId, user.uid, {
          content,
          contactIds: selectedContactIds,
          scheduledAt: scheduledDate,
        });
      }
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <form onSubmit={handleSubmit}>
        <DialogTitle>
          {isEditing ? 'Edit message' : 'Send message (fake dispatch)'}
        </DialogTitle>
        <DialogContent className="flex flex-col gap-4 pt-2">
          {error && <Alert severity="error">{error}</Alert>}

          <FormControl component="fieldset" variant="standard">
            <FormLabel component="legend">Recipients</FormLabel>
            <FormGroup>
              {contacts.map((contact) => (
                <FormControlLabel
                  key={contact.id}
                  control={
                    <Checkbox
                      checked={selectedContactIds.includes(contact.id)}
                      onChange={() => toggleContact(contact.id)}
                    />
                  }
                  label={`${contact.name} (${contact.phone})`}
                />
              ))}
            </FormGroup>
          </FormControl>

          {!contacts.length && (
            <Alert severity="info">Add contacts before sending messages.</Alert>
          )}

          <TextField
            label="Message"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            required
            fullWidth
            multiline
            minRows={3}
          />

          <FormControlLabel
            control={
              <Checkbox
                checked={scheduleEnabled}
                onChange={(event) => setScheduleEnabled(event.target.checked)}
              />
            }
            label="Schedule for later"
          />

          {scheduleEnabled && (
            <TextField
              label="Scheduled at"
              type="datetime-local"
              value={scheduledAt}
              onChange={(event) => setScheduledAt(event.target.value)}
              required
              fullWidth
              InputLabelProps={{ shrink: true }}
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting || !contacts.length}
          >
            {isSubmitting ? 'Saving...' : isEditing ? 'Save' : 'Send'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
