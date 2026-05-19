import AddIcon from '@mui/icons-material/Add';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useState } from 'react';
import type { Connection } from '@/features/connections/types/connection.types';
import { ConnectionFormDialog } from '@/features/connections/components/ConnectionFormDialog';
import { ConnectionList } from '@/features/connections/components/ConnectionList';
import { useConnections } from '@/features/connections/hooks/useConnections';
import { useClient } from '@/features/client/hooks/useClient';
import { ListCard } from '@/shared/components/ListCard';
import { PageHeader } from '@/shared/components/PageHeader';
import { getFirestoreErrorMessage } from '@/shared/utils/firestoreError';

export function ConnectionsPage() {
  const { activeMembership } = useClient();
  const { data: connections, isLoading, error } = useConnections();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingConnection, setEditingConnection] = useState<Connection | null>(
    null,
  );

  function handleCloseDialog() {
    setIsDialogOpen(false);
    setEditingConnection(null);
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <PageHeader
        title="Conexões"
        subtitle={`Cliente: ${activeMembership?.clientName ?? '—'}`}
        actions={
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setIsDialogOpen(true)}
          >
            Nova conexão
          </Button>
        }
      />

      {error && (
        <Alert severity="error">{getFirestoreErrorMessage(error)}</Alert>
      )}

      <ListCard>
        <ConnectionList
          connections={connections}
          isLoading={isLoading}
          onEdit={(connection) => {
            setEditingConnection(connection);
            setIsDialogOpen(true);
          }}
          onCreate={() => setIsDialogOpen(true)}
        />
      </ListCard>

      <ConnectionFormDialog
        open={isDialogOpen}
        connection={editingConnection}
        onClose={handleCloseDialog}
      />
    </Box>
  );
}
