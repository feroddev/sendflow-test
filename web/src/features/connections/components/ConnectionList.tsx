import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/core/config/routes';
import type { Connection } from '@/features/connections/types/connection.types';

type ConnectionListProps = {
  connections: Connection[];
  isLoading: boolean;
};

export function ConnectionList({ connections, isLoading }: ConnectionListProps) {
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
    <List disablePadding>
      {connections.map((connection) => (
        <ListItemButton
          key={connection.id}
          component={Link}
          to={ROUTES.connectionDetail(connection.id)}
          className="mb-2 rounded-lg border border-slate-200"
        >
          <ListItemText
            primary={connection.name}
            secondary={connection.description ?? 'No description'}
          />
          <ChevronRightIcon className="text-slate-400" />
        </ListItemButton>
      ))}
    </List>
  );
}
