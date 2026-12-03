import { useEffect, useState } from 'react';
import type { IClientRead } from '../types/client';
import { getClients } from '../api/clients';

export function useClients() {
  const [clients, setClients] = useState<IClientRead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const data = await getClients();
        setClients(data);
      } catch (error) {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };
    fetchClients();
  }, []);

  return { clients, isLoading, isError };
}
