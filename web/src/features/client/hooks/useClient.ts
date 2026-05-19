import { useContext } from 'react';
import { ClientContext } from '@/features/client/context/clientContext';

export function useClient() {
  const context = useContext(ClientContext);

  if (!context) {
    throw new Error('useClient must be used within ClientProvider');
  }

  return context;
}
