import Button from '@mui/material/Button';
import { useAuth } from '@/features/auth/hooks/useAuth';

export function UserMenu() {
  const { user, signOut } = useAuth();

  return (
    <div className="flex items-center gap-3">
      <span className="hidden text-sm text-slate-200 sm:inline">
        {user?.email}
      </span>
      <Button
        variant="outlined"
        size="small"
        className="border-white/40 text-white"
        onClick={() => signOut()}
      >
        Sign out
      </Button>
    </div>
  );
}
