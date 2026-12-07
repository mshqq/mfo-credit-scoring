import { useCallback, useEffect, useState } from 'react';
import type { IClientRead } from '../types/client';
import { getClients } from '../api/clients';

export function useClients() {
  const [clients, setClients] = useState<IClientRead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const fetchClients = useCallback(async () => {
    try {
      const data = await getClients();
      setClients(data);
    } catch (error) {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchClients();
  }, [fetchClients]);

  return { clients, isLoading, isError, refetch: fetchClients };
}
