import { useState } from 'react';
import type { IClientCreate } from '../types/client';
import { createClient } from '../api/clients';

export function useCreateClient() {
  const [isLoading, setIsLoading] = useState(false);
  const create = async (client: IClientCreate) => {
    setIsLoading(true);
    try {
      return await createClient(client);
    } finally {
      setIsLoading(false);
    }
  };
  return { create, isLoading };
}
