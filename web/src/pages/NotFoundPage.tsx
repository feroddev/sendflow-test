import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/core/config/routes';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Paper className="flex flex-col items-start gap-4 p-6">
        <Typography variant="h4">404</Typography>
        <Typography color="text.secondary">Page not found.</Typography>
        <Button component={Link} to={ROUTES.connections} variant="contained">
          Go to connections
        </Button>
      </Paper>
    </div>
  );
}
