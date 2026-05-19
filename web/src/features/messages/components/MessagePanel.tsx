import SendIcon from '@mui/icons-material/Send';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Skeleton from '@mui/material/Skeleton';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useState, type FormEvent } from 'react';
import { createMessage } from '@/features/messages/services/messageService';
import { useMessages } from '@/features/messages/hooks/useMessages';
import { useClient } from '@/features/client/hooks/useClient';

type MessagePanelProps = {
  connectionId: string;
};

export function MessagePanel({ connectionId }: MessagePanelProps) {
  const { activeClientId } = useClient();
  const { data: messages, isLoading, error } = useMessages(connectionId);
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activeClientId || !content.trim()) return;

    setIsSubmitting(true);
    try {
      await createMessage(activeClientId, connectionId, { content });
      setContent('');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Paper className="flex flex-col gap-4 p-4 shadow-sm">
      <Typography variant="h6">Messages (real-time)</Typography>

      {error && <Alert severity="error">{error.message}</Alert>}

      {isLoading && (
        <Box className="flex flex-col gap-2">
          <Skeleton variant="rounded" height={56} />
          <Skeleton variant="rounded" height={56} />
        </Box>
      )}

      <List disablePadding className="max-h-96 overflow-y-auto">
        {messages.map((message) => (
          <ListItem
            key={message.id}
            className="mb-2 flex-col items-start rounded-lg border border-slate-200"
            alignItems="flex-start"
          >
            <Box className="mb-1 flex w-full items-center justify-between gap-2">
              <Chip
                size="small"
                label={message.direction}
                color={message.direction === 'inbound' ? 'default' : 'primary'}
              />
              <Typography variant="caption" color="text.secondary">
                {message.createdAt.toLocaleString()}
              </Typography>
            </Box>
            <ListItemText primary={message.content} />
          </ListItem>
        ))}
      </List>

      {!isLoading && !messages.length && (
        <Typography color="text.secondary">No messages yet.</Typography>
      )}

      <form onSubmit={handleSubmit} className="flex gap-2">
        <TextField
          label="Message"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          fullWidth
          multiline
          minRows={2}
        />
        <Button
          type="submit"
          variant="contained"
          endIcon={<SendIcon />}
          disabled={isSubmitting || !content.trim()}
          className="self-end"
        >
          Send
        </Button>
      </form>
    </Paper>
  );
}
