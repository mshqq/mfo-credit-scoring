import { useEffect, useState } from 'react';
import type { IClientRead } from '../types/client';
import { getClient } from '../api/clients';

export function useClient(id: number) {
  const [client, setClient] = useState<IClientRead | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const fetchClient = async () => {
      setIsLoading(false);
      setIsError(false);
      setClient(null);
      try {
        const data = await getClient(id);
        setClient(data);
      } catch (error) {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };
    fetchClient();
  }, [id]);

  return { client, isLoading, isError };
}
