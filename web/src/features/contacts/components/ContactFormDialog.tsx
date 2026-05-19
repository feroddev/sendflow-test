import TextField from '@mui/material/TextField';
import { useEffect, useState, type FormEvent } from 'react';
import {
  createContact,
  updateContact,
} from '@/features/contacts/services/contactService';
import type { Contact } from '@/features/contacts/types/contact.types';
import { useClient } from '@/features/client/hooks/useClient';
import { FormDialog } from '@/shared/components/FormDialog';

type ContactFormDialogProps = {
  open: boolean;
  connectionId: string;
  contact?: Contact | null;
  onClose: () => void;
};

export function ContactFormDialog({
  open,
  connectionId,
  contact,
  onClose,
}: ContactFormDialogProps) {
  const { activeClientId } = useClient();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditing = Boolean(contact);

  useEffect(() => {
    if (open) {
      setName(contact?.name ?? '');
      setPhone(contact?.phone ?? '');
    }
  }, [open, contact]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activeClientId) return;

    setIsSubmitting(true);
    try {
      if (contact) {
        await updateContact(contact.id, { name, phone });
      } else {
        await createContact(activeClientId, connectionId, { name, phone });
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
      title={isEditing ? 'Editar contato' : 'Novo contato'}
      submitLabel={isEditing ? 'Salvar' : 'Criar'}
      isSubmitting={isSubmitting}
    >
      <TextField
        label="Nome"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
        fullWidth
        autoFocus
      />
      <TextField
        label="Telefone"
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
        required
        fullWidth
        placeholder="+55 11 99999-9999"
        helperText="Inclua DDI e DDD quando possível."
      />
    </FormDialog>
  );
}
