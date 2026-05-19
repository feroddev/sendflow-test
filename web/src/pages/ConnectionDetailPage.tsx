import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ROUTES } from '@/core/config/routes';
import { ContactPanel } from '@/features/contacts/components/ContactPanel';
import { MessagePanel } from '@/features/messages/components/MessagePanel';
import { getConnectionById } from '@/features/connections/services/connectionService';
import { useClient } from '@/features/client/hooks/useClient';
import type { Connection } from '@/features/connections/types/connection.types';
import { PageLoader } from '@/shared/components/PageLoader';

export function ConnectionDetailPage() {
  const { connectionId } = useParams<{ connectionId: string }>();
  const { activeClientId } = useClient();
  const [connection, setConnection] = useState<Connection | null>(null);
  const [isLoadingConnection, setIsLoadingConnection] = useState(true);
  const [tab, setTab] = useState(0);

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
      <Box className="flex items-center gap-2">
        <IconButton component={Link} to={ROUTES.connections} aria-label="Back">
          <ArrowBackIcon />
        </IconButton>
        <div>
          <Typography variant="h5" className="font-semibold">
            {connection.name}
          </Typography>
          {connection.description && (
            <Typography variant="body2" color="text.secondary">
              {connection.description}
            </Typography>
          )}
        </div>
      </Box>

      <Tabs value={tab} onChange={(_, value) => setTab(value)}>
        <Tab label="Contacts" />
        <Tab label="Messages" />
      </Tabs>

      {tab === 0 && <ContactPanel connectionId={connection.id} />}
      {tab === 1 && <MessagePanel connectionId={connection.id} />}
    </Box>
  );
}
