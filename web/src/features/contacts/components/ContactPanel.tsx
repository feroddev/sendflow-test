import AddIcon from '@mui/icons-material/Add';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import { ContactFormDialog } from '@/features/contacts/components/ContactFormDialog';
import { useContacts } from '@/features/contacts/hooks/useContacts';

type ContactPanelProps = {
  connectionId: string;
};

export function ContactPanel({ connectionId }: ContactPanelProps) {
  const { data: contacts, isLoading, error } = useContacts(connectionId);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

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
            disableGutters
          >
            <ListItemText
              primary={contact.name}
              secondary={[contact.phone, contact.email].filter(Boolean).join(' · ')}
            />
          </ListItem>
        ))}
      </List>

      <ContactFormDialog
        open={isDialogOpen}
        connectionId={connectionId}
        onClose={() => setIsDialogOpen(false)}
      />
    </Paper>
  );
}
