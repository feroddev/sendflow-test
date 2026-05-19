import AddIcon from '@mui/icons-material/Add';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Skeleton from '@mui/material/Skeleton';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/core/config/routes';
import { deleteConnection } from '@/features/connections/services/connectionService';
import type { Connection } from '@/features/connections/types/connection.types';
import { ConfirmDialog } from '@/shared/components/ConfirmDialog';
import { EmptyState } from '@/shared/components/EmptyState';
import { interactiveListItemSx } from '@/shared/styles/listItemStyles';

type ConnectionListProps = {
  connections: Connection[];
  isLoading: boolean;
  onEdit: (connection: Connection) => void;
  onCreate?: () => void;
};

export function ConnectionList({
  connections,
  isLoading,
  onEdit,
  onCreate,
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
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <Skeleton variant="rounded" height={64} />
        <Skeleton variant="rounded" height={64} />
      </Box>
    );
  }

  if (!connections.length) {
    return (
      <EmptyState
        title="Nenhuma conexão ainda"
        description="Crie sua primeira conexão para começar a cadastrar contatos e enviar mensagens."
        action={
          onCreate ? (
            <Button variant="contained" startIcon={<AddIcon />} onClick={onCreate}>
              Nova conexão
            </Button>
          ) : undefined
        }
      />
    );
  }

  return (
    <>
      <List disablePadding>
        {connections.map((connection) => (
          <ListItem
            key={connection.id}
            sx={interactiveListItemSx}
            secondaryAction={
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <IconButton
                  aria-label="Editar conexão"
                  onClick={() => onEdit(connection)}
                  size="small"
                >
                  <EditIcon fontSize="small" />
                </IconButton>
                <IconButton
                  aria-label="Excluir conexão"
                  onClick={() => setConnectionToDelete(connection)}
                  size="small"
                  color="error"
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
                <IconButton
                  component={Link}
                  to={ROUTES.connectionDetail(connection.id)}
                  aria-label="Abrir conexão"
                  size="small"
                  color="primary"
                >
                  <ChevronRightIcon />
                </IconButton>
              </Box>
            }
          >
            <ListItemText
              primary={connection.name}
              primaryTypographyProps={{ fontWeight: 600 }}
            />
          </ListItem>
        ))}
      </List>

      <ConfirmDialog
        open={Boolean(connectionToDelete)}
        title="Excluir conexão"
        description="A conexão será removida. Contatos e mensagens não são excluídos automaticamente."
        onClose={() => setConnectionToDelete(null)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
      />
    </>
  );
}
