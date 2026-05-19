import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SendIcon from '@mui/icons-material/Send';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ROUTES } from '@/core/config/routes';
import { ContactPanel } from '@/features/contacts/components/ContactPanel';
import { getConnectionById } from '@/features/connections/services/connectionService';
import { useClient } from '@/features/client/hooks/useClient';
import type { Connection } from '@/features/connections/types/connection.types';
import { PageLoader } from '@/shared/components/PageLoader';

export function ConnectionDetailPage() {
  const { connectionId } = useParams<{ connectionId: string }>();
  const { activeClientId } = useClient();
  const [connection, setConnection] = useState<Connection | null>(null);
  const [isLoadingConnection, setIsLoadingConnection] = useState(true);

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
          <IconButton component={Link} to={ROUTES.connections} aria-label="Back">
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h5" className="font-semibold">
            {connection.name}
          </Typography>
        </Box>
        <Button
          component={Link}
          to={ROUTES.connectionMessages(connection.id)}
          variant="contained"
          startIcon={<SendIcon />}
        >
          Messages
        </Button>
      </Box>

      <ContactPanel connectionId={connection.id} />
    </Box>
  );
}
