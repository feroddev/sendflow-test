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
    <FormControl
      size="small"
      sx={{
        minWidth: 180,
        '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.75)' },
        '& .MuiInputLabel-root.Mui-focused': { color: '#fff' },
        '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.35)' },
        '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
          borderColor: 'rgba(255,255,255,0.6)',
        },
        '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderColor: '#fff',
        },
        '& .MuiSelect-select': { color: '#fff', py: 1 },
        '& .MuiSvgIcon-root': { color: 'rgba(255,255,255,0.85)' },
      }}
    >
      <InputLabel id="client-switcher-label">Cliente</InputLabel>
      <Select
        labelId="client-switcher-label"
        value={activeClientId ?? ''}
        label="Cliente"
        onChange={handleChange}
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
