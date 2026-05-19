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
import Typography from '@mui/material/Typography';
import type { Contact } from '@/features/contacts/types/contact.types';
import type { Message } from '@/features/messages/types/message.types';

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

  return names.length ? names.join(', ') : 'No recipients';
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
      <Box className="flex flex-col gap-2">
        <Skeleton variant="rounded" height={72} />
        <Skeleton variant="rounded" height={72} />
      </Box>
    );
  }

  if (!messages.length) {
    return (
      <Typography color="text.secondary">No messages for this filter.</Typography>
    );
  }

  return (
    <List disablePadding>
      {messages.map((message) => (
        <ListItem
          key={message.id}
          className="mb-2 flex-col items-start rounded-lg border border-slate-200"
          alignItems="flex-start"
          secondaryAction={
            <Box>
              {message.status === 'scheduled' && (
                <IconButton aria-label="Edit message" onClick={() => onEdit(message)}>
                  <EditIcon fontSize="small" />
                </IconButton>
              )}
              <IconButton
                aria-label="Delete message"
                onClick={() => onDelete(message)}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Box>
          }
        >
          <Box className="mb-1 flex w-full flex-wrap items-center gap-2">
            <Chip
              size="small"
              label={message.status}
              color={message.status === 'sent' ? 'success' : 'warning'}
            />
            <Typography variant="caption" color="text.secondary">
              {message.status === 'scheduled' && message.scheduledAt
                ? `Scheduled: ${message.scheduledAt.toLocaleString()}`
                : message.sentAt
                  ? `Sent: ${message.sentAt.toLocaleString()}`
                  : `Created: ${message.createdAt.toLocaleString()}`}
            </Typography>
          </Box>
          <ListItemText
            primary={message.content}
            secondary={`To: ${formatContactNames(message.contactIds, contacts)}`}
          />
        </ListItem>
      ))}
    </List>
  );
}
