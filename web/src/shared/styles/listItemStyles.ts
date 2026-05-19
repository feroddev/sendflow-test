import type { SxProps, Theme } from '@mui/material/styles';

export const interactiveListItemSx: SxProps<Theme> = {
  mb: 1.5,
  borderRadius: 2,
  border: '1px solid',
  borderColor: 'divider',
  bgcolor: 'background.paper',
  transition: 'border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease',
  '&:hover': {
    borderColor: 'primary.light',
    bgcolor: 'grey.50',
    boxShadow: '0 2px 8px rgba(15, 23, 42, 0.06)',
  },
  '&:last-child': {
    mb: 0,
  },
};
