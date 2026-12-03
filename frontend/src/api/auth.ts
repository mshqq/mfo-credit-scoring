import axios from 'axios';
import { apiClient } from './client';
import type { ILoginRequest, ITokenResponse, IUser } from '../types/auth';

export async function login(data: ILoginRequest): Promise<ITokenResponse> {
  try {
    const response = await apiClient.post<ITokenResponse>('/auth/login', data);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('Ошибка запроса: ', error.response?.status);
    }

    throw error;
  }
}

export async function getMe(): Promise<IUser> {
  try {
    const response = await apiClient.get<IUser>('/auth/me');
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('Ошибка запроса: ', error.response?.status);
    }

    throw error;
  }
}
