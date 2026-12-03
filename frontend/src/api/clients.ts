import axios from 'axios';
import { apiClient } from './client';
import type { IClientRead } from '../types/client';

export async function getClients(): Promise<IClientRead[]> {
  try {
    const response = await apiClient.get<IClientRead[]>('/clients/');
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('Ошибка запроса клиентов: ', error.response?.status);
    }

    throw error;
  }
}

export async function getClient(id: number): Promise<IClientRead> {
  try {
    const response = await apiClient.get<IClientRead>(`/clients/${id}`);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('Ошибка запроса клиента: ', error.response?.status);
    }

    throw error;
  }
}
