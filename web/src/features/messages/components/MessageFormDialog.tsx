import Alert from '@mui/material/Alert';
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import FormLabel from '@mui/material/FormLabel';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useEffect, useState, type FormEvent } from 'react';
import {
  createMessage,
  updateMessage,
} from '@/features/messages/services/messageService';
import type { Contact } from '@/features/contacts/types/contact.types';
import type { Message } from '@/features/messages/types/message.types';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useClient } from '@/features/client/hooks/useClient';
import { FormDialog } from '@/shared/components/FormDialog';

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
      setError('Selecione pelo menos um contato.');
      return;
    }

    const scheduledDate =
      scheduleEnabled && scheduledAt ? new Date(scheduledAt) : null;

    if (scheduleEnabled && (!scheduledDate || Number.isNaN(scheduledDate.getTime()))) {
      setError('Informe uma data de agendamento válida.');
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
    <FormDialog
      open={open}
      onClose={onClose}
      onSubmit={handleSubmit}
      title={isEditing ? 'Editar mensagem' : 'Enviar mensagem (envio simulado)'}
      submitLabel={isEditing ? 'Salvar' : 'Enviar'}
      isSubmitting={isSubmitting}
      isSubmitDisabled={!contacts.length}
      maxWidth="md"
      scroll="paper"
    >
      {error && <Alert severity="error">{error}</Alert>}

      <FormControl component="fieldset" variant="standard" fullWidth>
        <FormLabel component="legend" sx={{ fontWeight: 600, mb: 1 }}>
          Destinatários
        </FormLabel>
        <Paper
          variant="outlined"
          sx={{
            p: 1.5,
            maxHeight: 200,
            overflow: 'auto',
            borderRadius: 2,
            bgcolor: 'grey.50',
          }}
        >
          {!contacts.length ? (
            <Typography variant="body2" color="text.secondary">
              Adicione contatos antes de enviar mensagens.
            </Typography>
          ) : (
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
          )}
        </Paper>
      </FormControl>

      <TextField
        label="Mensagem"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        required
        fullWidth
        multiline
        minRows={4}
        placeholder="Digite o texto da mensagem..."
      />

      <FormControlLabel
        control={
          <Checkbox
            checked={scheduleEnabled}
            onChange={(event) => setScheduleEnabled(event.target.checked)}
          />
        }
        label="Agendar para depois"
      />

      {scheduleEnabled && (
        <TextField
          label="Agendada para"
          type="datetime-local"
          value={scheduledAt}
          onChange={(event) => setScheduledAt(event.target.value)}
          required
          fullWidth
          InputLabelProps={{ shrink: true }}
        />
      )}
    </FormDialog>
  );
}
