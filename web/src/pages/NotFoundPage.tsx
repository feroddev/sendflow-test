import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/core/config/routes';

export function NotFoundPage() {
  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      sx={{
        minHeight: '100vh',
        p: 2,
        background:
          'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(30, 58, 95, 0.12), transparent), #f1f5f9',
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: 4,
          maxWidth: 400,
          width: '100%',
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
          404
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Página não encontrada.
        </Typography>
        <Button component={Link} to={ROUTES.connections} variant="contained">
          Ir para conexões
        </Button>
      </Paper>
    </Stack>
  );
}
