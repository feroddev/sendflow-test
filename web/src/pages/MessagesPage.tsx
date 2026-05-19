import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ROUTES } from '@/core/config/routes';
import { getConnectionById } from '@/features/connections/services/connectionService';
import type { Connection } from '@/features/connections/types/connection.types';
import { useContacts } from '@/features/contacts/hooks/useContacts';
import { MessageFormDialog } from '@/features/messages/components/MessageFormDialog';
import { MessageList } from '@/features/messages/components/MessageList';
import { useMessages } from '@/features/messages/hooks/useMessages';
import { deleteMessage } from '@/features/messages/services/messageService';
import type { Message, MessageStatusFilter } from '@/features/messages/types/message.types';
import { useClient } from '@/features/client/hooks/useClient';
import { ConfirmDialog } from '@/shared/components/ConfirmDialog';
import { PageLoader } from '@/shared/components/PageLoader';

const FILTER_TABS: { label: string; value: MessageStatusFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Sent', value: 'sent' },
  { label: 'Scheduled', value: 'scheduled' },
];

export function MessagesPage() {
  const { connectionId } = useParams<{ connectionId: string }>();
  const { activeClientId } = useClient();
  const [connection, setConnection] = useState<Connection | null>(null);
  const [isLoadingConnection, setIsLoadingConnection] = useState(true);
  const [statusFilter, setStatusFilter] = useState<MessageStatusFilter>('all');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingMessage, setEditingMessage] = useState<Message | null>(null);
  const [messageToDelete, setMessageToDelete] = useState<Message | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { data: contacts } = useContacts(connectionId);
  const { data: messages, isLoading, error } = useMessages(connectionId, statusFilter);

  useEffect(() => {
    if (!connectionId) return;

    let isMounted = true;
    setIsLoadingConnection(true);

    getConnectionById(connectionId)
      .then((result) => {
        if (isMounted) setConnection(result);
      })
      .finally(() => {
        if (isMounted) setIsLoadingConnection(false);
      });

    return () => {
      isMounted = false;
    };
  }, [connectionId]);

  function handleCloseForm() {
    setIsFormOpen(false);
    setEditingMessage(null);
  }

  async function handleDelete() {
    if (!messageToDelete) return;
    setIsDeleting(true);
    try {
      await deleteMessage(messageToDelete.id);
      setMessageToDelete(null);
    } finally {
      setIsDeleting(false);
    }
  }

  if (isLoadingConnection) {
    return <PageLoader label="Loading connection..." />;
  }

  if (!connection || connection.clientId !== activeClientId) {
    return <Alert severity="error">Connection not found or access denied.</Alert>;
  }

  return (
    <Box className="flex flex-col gap-4">
      <Box className="flex flex-wrap items-center justify-between gap-3">
        <Box className="flex items-center gap-2">
          <IconButton
            component={Link}
            to={ROUTES.connectionDetail(connection.id)}
            aria-label="Back"
          >
            <ArrowBackIcon />
          </IconButton>
          <div>
            <Typography variant="h5" className="font-semibold">
              Messages
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {connection.name} · fake dispatch
            </Typography>
          </div>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setIsFormOpen(true)}
          disabled={!contacts.length}
        >
          New message
        </Button>
      </Box>

      <Tabs
        value={statusFilter}
        onChange={(_, value: MessageStatusFilter) => setStatusFilter(value)}
      >
        {FILTER_TABS.map((tab) => (
          <Tab key={tab.value} label={tab.label} value={tab.value} />
        ))}
      </Tabs>

      <Paper className="p-4 shadow-sm">
        <MessageList
          messages={messages}
          contacts={contacts}
          isLoading={isLoading}
          error={error}
          onEdit={(message) => {
            setEditingMessage(message);
            setIsFormOpen(true);
          }}
          onDelete={setMessageToDelete}
        />
      </Paper>

      <MessageFormDialog
        open={isFormOpen}
        connectionId={connection.id}
        contacts={contacts}
        message={editingMessage}
        onClose={handleCloseForm}
      />

      <ConfirmDialog
        open={Boolean(messageToDelete)}
        title="Delete message"
        description="This message will be permanently removed."
        onClose={() => setMessageToDelete(null)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
      />
    </Box>
  );
}
