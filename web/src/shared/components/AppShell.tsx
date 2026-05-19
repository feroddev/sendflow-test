import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';
import { ClientSwitcher } from '@/shared/components/ClientSwitcher';
import { UserMenu } from '@/shared/components/UserMenu';

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: 'column' }}>
      <AppBar position="static" elevation={0}>
        <Toolbar sx={{ flexWrap: 'wrap', gap: 2, py: 1 }}>
          <Typography
            variant="h6"
            component="span"
            sx={{ flexGrow: 1, fontWeight: 700, letterSpacing: '-0.02em' }}
          >
            Broadcast
          </Typography>
          <ClientSwitcher />
          <UserMenu />
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ flex: 1, py: { xs: 3, sm: 4 } }}>
        {children}
      </Container>
    </Box>
  );
}
