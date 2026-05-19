import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import { ContactFormDialog } from '@/features/contacts/components/ContactFormDialog';
import { useContacts } from '@/features/contacts/hooks/useContacts';
import { deleteContact } from '@/features/contacts/services/contactService';
import type { Contact } from '@/features/contacts/types/contact.types';
import { ConfirmDialog } from '@/shared/components/ConfirmDialog';

type ContactPanelProps = {
  connectionId: string;
};

export function ContactPanel({ connectionId }: ContactPanelProps) {
  const { data: contacts, isLoading, error } = useContacts(connectionId);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [contactToDelete, setContactToDelete] = useState<Contact | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  function handleCloseDialog() {
    setIsDialogOpen(false);
    setEditingContact(null);
  }

  async function handleDelete() {
    if (!contactToDelete) return;
    setIsDeleting(true);
    try {
      await deleteContact(contactToDelete.id);
      setContactToDelete(null);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <Paper className="p-4 shadow-sm">
      <Box className="mb-4 flex items-center justify-between gap-3">
        <Typography variant="h6">Contacts</Typography>
        <Button
          size="small"
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={() => setIsDialogOpen(true)}
        >
          Add contact
        </Button>
      </Box>

      {error && <Alert severity="error">{error.message}</Alert>}

      {isLoading && (
        <Box className="flex flex-col gap-2">
          <Skeleton variant="rounded" height={48} />
          <Skeleton variant="rounded" height={48} />
        </Box>
      )}

      {!isLoading && !contacts.length && (
        <Typography color="text.secondary">No contacts for this connection.</Typography>
      )}

      <List disablePadding>
        {contacts.map((contact) => (
          <ListItem
            key={contact.id}
            className="mb-2 rounded-lg border border-slate-200"
            secondaryAction={
              <Box>
                <IconButton
                  aria-label="Edit contact"
                  onClick={() => {
                    setEditingContact(contact);
                    setIsDialogOpen(true);
                  }}
                >
                  <EditIcon fontSize="small" />
                </IconButton>
                <IconButton
                  aria-label="Delete contact"
                  onClick={() => setContactToDelete(contact)}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Box>
            }
          >
            <ListItemText primary={contact.name} secondary={contact.phone} />
          </ListItem>
        ))}
      </List>

      <ContactFormDialog
        open={isDialogOpen}
        connectionId={connectionId}
        contact={editingContact}
        onClose={handleCloseDialog}
      />

      <ConfirmDialog
        open={Boolean(contactToDelete)}
        title="Delete contact"
        description="This contact will be permanently removed."
        onClose={() => setContactToDelete(null)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
      />
    </Paper>
  );
}
