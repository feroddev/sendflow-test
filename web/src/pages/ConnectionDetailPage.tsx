import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SendIcon from '@mui/icons-material/Send';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ROUTES } from '@/core/config/routes';
import { ContactPanel } from '@/features/contacts/components/ContactPanel';
import { getConnectionById } from '@/features/connections/services/connectionService';
import { useClient } from '@/features/client/hooks/useClient';
import type { Connection } from '@/features/connections/types/connection.types';
import { PageHeader } from '@/shared/components/PageHeader';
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
    return <PageLoader label="Carregando conexão..." />;
  }

  if (!connection || connection.clientId !== activeClientId) {
    return <Alert severity="error">Conexão não encontrada ou acesso negado.</Alert>;
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <PageHeader
        title={connection.name}
        subtitle="Gerencie os contatos desta conexão"
        leading={
          <IconButton
            component={Link}
            to={ROUTES.connections}
            aria-label="Voltar"
            sx={{ mt: 0.5 }}
          >
            <ArrowBackIcon />
          </IconButton>
        }
        actions={
          <Button
            component={Link}
            to={ROUTES.connectionMessages(connection.id)}
            variant="contained"
            startIcon={<SendIcon />}
          >
            Mensagens
          </Button>
        }
      />

      <ContactPanel connectionId={connection.id} />
    </Box>
  );
}
