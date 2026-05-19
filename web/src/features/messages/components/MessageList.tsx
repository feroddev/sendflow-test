import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Skeleton from '@mui/material/Skeleton';
import type { Contact } from '@/features/contacts/types/contact.types';
import type { Message, MessageStatus } from '@/features/messages/types/message.types';
import { EmptyState } from '@/shared/components/EmptyState';
import { interactiveListItemSx } from '@/shared/styles/listItemStyles';

const MESSAGE_STATUS_LABELS: Record<MessageStatus, string> = {
  sent: 'Enviada',
  scheduled: 'Agendada',
};

type MessageListProps = {
  messages: Message[];
  contacts: Contact[];
  isLoading: boolean;
  error: Error | null;
  onEdit: (message: Message) => void;
  onDelete: (message: Message) => void;
};

const formatContactNames = (contactIds: string[], contacts: Contact[]) => {
  const names = contactIds
    .map((id) => contacts.find((contact) => contact.id === id)?.name)
    .filter(Boolean);

  return names.length ? names.join(', ') : 'Sem destinatários';
};

export function MessageList({
  messages,
  contacts,
  isLoading,
  error,
  onEdit,
  onDelete,
}: MessageListProps) {
  if (error) {
    return <Alert severity="error">{error.message}</Alert>;
  }

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <Skeleton variant="rounded" height={88} />
        <Skeleton variant="rounded" height={88} />
      </Box>
    );
  }

  if (!messages.length) {
    return (
      <EmptyState
        title="Nenhuma mensagem"
        description="Não há mensagens para o filtro selecionado."
      />
    );
  }

  return (
    <List disablePadding>
      {messages.map((message) => (
        <ListItem
          key={message.id}
          alignItems="flex-start"
          sx={{
            ...interactiveListItemSx,
            alignItems: 'flex-start',
            pr: 2,
            '& .MuiListItemSecondaryAction-root': {
              top: 12,
              transform: 'none',
              display: 'flex',
              alignItems: 'flex-start',
            },
          }}
          secondaryAction={
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}>
              {message.status === 'scheduled' && (
                <IconButton
                  aria-label="Editar mensagem"
                  onClick={() => onEdit(message)}
                  size="small"
                >
                  <EditIcon fontSize="small" />
                </IconButton>
              )}
              <IconButton
                aria-label="Excluir mensagem"
                onClick={() => onDelete(message)}
                size="small"
                color="error"
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Box>
          }
        >
          <ListItemText
            sx={{ pr: message.status === 'scheduled' ? 10 : 6, m: 0 }}
            primary={
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Box
                  sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: 1,
                  }}
                >
                  <Chip
                    size="small"
                    label={MESSAGE_STATUS_LABELS[message.status]}
                    color={message.status === 'sent' ? 'success' : 'warning'}
                  />
                  <Box
                    component="span"
                    sx={{ typography: 'caption', color: 'text.secondary' }}
                  >
                    {message.status === 'scheduled' && message.scheduledAt
                      ? `Agendada: ${message.scheduledAt.toLocaleString('pt-BR')}`
                      : message.sentAt
                        ? `Enviada: ${message.sentAt.toLocaleString('pt-BR')}`
                        : `Criada: ${message.createdAt.toLocaleString('pt-BR')}`}
                  </Box>
                </Box>
                <Box
                  component="span"
                  sx={{
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    fontWeight: 500,
                    color: 'text.primary',
                  }}
                >
                  {message.content}
                </Box>
              </Box>
            }
            secondary={`Para: ${formatContactNames(message.contactIds, contacts)}`}
          />
        </ListItem>
      ))}
    </List>
  );
}
