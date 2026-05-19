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
    <Box className="flex min-h-screen flex-col bg-slate-50">
      <AppBar position="static" elevation={0} className="bg-slate-900">
        <Toolbar className="flex flex-wrap gap-3">
          <Typography variant="h6" className="grow font-semibold tracking-wide">
            Broadcast
          </Typography>
          <ClientSwitcher />
          <UserMenu />
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" className="flex-1 py-6">
        {children}
      </Container>
    </Box>
  );
}
