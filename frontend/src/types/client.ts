export enum EGender {
  MALE = 'male',
  FEMALE = 'female',
}

export interface IClientBase {
  first_name: string;
  last_name: string;
  middle_name?: string | null;

  phone: string;
  gender: EGender;
  birth_date: string;

  passport: string;
  registration_address: string;
  snils: string;
  inn: string;
}

export interface IClientCreate extends IClientBase {}

export interface IClientRead extends IClientBase {
  id: number;
  created_at: string;
  middle_name: string | null;
}
