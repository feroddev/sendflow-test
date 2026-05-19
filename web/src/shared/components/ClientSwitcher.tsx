import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import type { SelectChangeEvent } from '@mui/material/Select';
import { useClient } from '@/features/client/hooks/useClient';

export function ClientSwitcher() {
  const { memberships, activeClientId, setActiveClientId } = useClient();

  const handleChange = (event: SelectChangeEvent<string>) => {
    setActiveClientId(event.target.value);
  };

  if (memberships.length <= 1) {
    return null;
  }

  return (
    <FormControl size="small" className="min-w-48">
      <InputLabel id="client-switcher-label" className="text-white">
        Client
      </InputLabel>
      <Select
        labelId="client-switcher-label"
        value={activeClientId ?? ''}
        label="Client"
        onChange={handleChange}
        className="bg-white/10 text-white"
      >
        {memberships.map((membership) => (
          <MenuItem key={membership.clientId} value={membership.clientId}>
            {membership.clientName}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
