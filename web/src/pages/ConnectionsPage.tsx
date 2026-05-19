import AddIcon from '@mui/icons-material/Add';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import type { Connection } from '@/features/connections/types/connection.types';
import { ConnectionFormDialog } from '@/features/connections/components/ConnectionFormDialog';
import { ConnectionList } from '@/features/connections/components/ConnectionList';
import { useConnections } from '@/features/connections/hooks/useConnections';
import { useClient } from '@/features/client/hooks/useClient';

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
    <Box className="flex flex-col gap-4">
      <Box className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Typography variant="h4" className="font-semibold">
            Connections
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Tenant: {activeMembership?.clientName}
          </Typography>
        </div>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setIsDialogOpen(true)}
        >
          New connection
        </Button>
      </Box>

      {error && <Alert severity="error">{error.message}</Alert>}

      <Paper className="p-4 shadow-sm">
        <ConnectionList
          connections={connections}
          isLoading={isLoading}
          onEdit={(connection) => {
            setEditingConnection(connection);
            setIsDialogOpen(true);
          }}
        />
      </Paper>

      <ConnectionFormDialog
        open={isDialogOpen}
        connection={editingConnection}
        onClose={handleCloseDialog}
      />
    </Box>
  );
}
