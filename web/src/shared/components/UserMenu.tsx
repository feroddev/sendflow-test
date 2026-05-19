import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useAuth } from '@/features/auth/hooks/useAuth';

export function UserMenu() {
  const { user, signOut } = useAuth();

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
      <Typography
        variant="body2"
        sx={{
          display: { xs: 'none', sm: 'block' },
          color: 'rgba(255,255,255,0.85)',
          maxWidth: 200,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {user?.email}
      </Typography>
      <Button
        variant="outlined"
        size="small"
        onClick={() => signOut()}
        sx={{
          color: '#fff',
          borderColor: 'rgba(255,255,255,0.4)',
          '&:hover': {
            borderColor: '#fff',
            bgcolor: 'rgba(255,255,255,0.08)',
          },
        }}
      >
        Sair
      </Button>
    </Box>
  );
}
