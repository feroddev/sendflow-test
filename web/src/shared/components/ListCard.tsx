import Paper from '@mui/material/Paper';
import type { ReactNode } from 'react';

type ListCardProps = {
  children: ReactNode;
};

export function ListCard({ children }: ListCardProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 3 },
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: '0 1px 3px rgba(15, 23, 42, 0.06)',
      }}
    >
      {children}
    </Paper>
  );
}
