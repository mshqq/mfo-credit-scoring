export interface ILoginRequest {
  email: string;
  password: string;
}

export interface ITokenResponse {
  access_token: string;
  token_type: 'bearer';
}

export interface IUser {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  middle_name: string;
  is_active: boolean;
  created_at: string;
}

export interface IAuthContext {
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (data: ILoginRequest) => Promise<void>;
  logout: () => void;
}
