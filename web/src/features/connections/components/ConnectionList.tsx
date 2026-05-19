import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/core/config/routes';
import { deleteConnection } from '@/features/connections/services/connectionService';
import type { Connection } from '@/features/connections/types/connection.types';
import { ConfirmDialog } from '@/shared/components/ConfirmDialog';

type ConnectionListProps = {
  connections: Connection[];
  isLoading: boolean;
  onEdit: (connection: Connection) => void;
};

export function ConnectionList({
  connections,
  isLoading,
  onEdit,
}: ConnectionListProps) {
  const [connectionToDelete, setConnectionToDelete] = useState<Connection | null>(
    null,
  );
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (!connectionToDelete) return;
    setIsDeleting(true);
    try {
      await deleteConnection(connectionToDelete.id);
      setConnectionToDelete(null);
    } finally {
      setIsDeleting(false);
    }
  }

  if (isLoading) {
    return (
      <Box className="flex flex-col gap-2">
        <Skeleton variant="rounded" height={56} />
        <Skeleton variant="rounded" height={56} />
      </Box>
    );
  }

  if (!connections.length) {
    return (
      <Typography color="text.secondary">
        No connections yet. Create your first connection.
      </Typography>
    );
  }

  return (
    <>
      <List disablePadding>
        {connections.map((connection) => (
          <ListItem
            key={connection.id}
            className="mb-2 rounded-lg border border-slate-200 pr-2"
            secondaryAction={
              <Box className="flex items-center">
                <IconButton
                  aria-label="Edit connection"
                  onClick={() => onEdit(connection)}
                >
                  <EditIcon fontSize="small" />
                </IconButton>
                <IconButton
                  aria-label="Delete connection"
                  onClick={() => setConnectionToDelete(connection)}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
                <IconButton
                  component={Link}
                  to={ROUTES.connectionDetail(connection.id)}
                  aria-label="Open connection"
                >
                  <ChevronRightIcon />
                </IconButton>
              </Box>
            }
          >
            <ListItemText primary={connection.name} />
          </ListItem>
        ))}
      </List>

      <ConfirmDialog
        open={Boolean(connectionToDelete)}
        title="Delete connection"
        description="This will remove the connection. Contacts and messages are not deleted automatically."
        onClose={() => setConnectionToDelete(null)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
      />
    </>
  );
}
