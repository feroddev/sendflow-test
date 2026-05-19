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
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import { ContactFormDialog } from '@/features/contacts/components/ContactFormDialog';
import { useContacts } from '@/features/contacts/hooks/useContacts';
import { deleteContact } from '@/features/contacts/services/contactService';
import type { Contact } from '@/features/contacts/types/contact.types';
import { ConfirmDialog } from '@/shared/components/ConfirmDialog';
import { EmptyState } from '@/shared/components/EmptyState';
import { ListCard } from '@/shared/components/ListCard';
import { interactiveListItemSx } from '@/shared/styles/listItemStyles';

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
    <ListCard>
      <Box
        sx={{
          mb: 3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          flexWrap: 'wrap',
        }}
      >
        <Typography variant="h6" component="h2">
          Contatos
        </Typography>
        <Button
          variant="outlined"
          size="small"
          startIcon={<AddIcon />}
          onClick={() => setIsDialogOpen(true)}
        >
          Adicionar contato
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error.message}</Alert>}

      {isLoading && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Skeleton variant="rounded" height={56} />
          <Skeleton variant="rounded" height={56} />
        </Box>
      )}

      {!isLoading && !contacts.length && (
        <EmptyState
          title="Nenhum contato nesta conexão"
          description="Adicione contatos para poder enviar mensagens."
          action={
            <Button
              variant="contained"
              size="small"
              startIcon={<AddIcon />}
              onClick={() => setIsDialogOpen(true)}
            >
              Adicionar contato
            </Button>
          }
        />
      )}

      <List disablePadding>
        {contacts.map((contact) => (
          <ListItem
            key={contact.id}
            sx={interactiveListItemSx}
            secondaryAction={
              <Box>
                <IconButton
                  aria-label="Editar contato"
                  onClick={() => {
                    setEditingContact(contact);
                    setIsDialogOpen(true);
                  }}
                  size="small"
                >
                  <EditIcon fontSize="small" />
                </IconButton>
                <IconButton
                  aria-label="Excluir contato"
                  onClick={() => setContactToDelete(contact)}
                  size="small"
                  color="error"
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Box>
            }
          >
            <ListItemText
              primary={contact.name}
              secondary={contact.phone}
              primaryTypographyProps={{ fontWeight: 600 }}
            />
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
        title="Excluir contato"
        description="Este contato será removido permanentemente."
        onClose={() => setContactToDelete(null)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
      />
    </ListCard>
  );
}
