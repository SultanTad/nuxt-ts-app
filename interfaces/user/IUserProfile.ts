import type { IPassportInfo } from './IPassportInfo';

export interface ApiResponse<T> {
    data: T;
    message?: string;
}

export interface IUserProfile {
    id?: number;
    avatar_url?: string;
    thumbnail_url?: string;
    first_name: string; // Имя
    last_name: string; // Фамилия
    patronymic_name?: string; // Отчество (опционально)
    full_name?: string;
    date_of_birth: string; // Дата рождения (формат: DD.MM.YYYY)
    phone: string; // Телефон (опционально)

    passport?: IPassportInfo; // Паспортные данные
}
