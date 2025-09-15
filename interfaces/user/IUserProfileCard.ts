import type { IUserProfile } from '~/interfaces';

// Вытаскиваем только те поля, что нужны для компонента
export type IUserProfileCard = Pick<
    IUserProfile,
    'lastName' | 'firstName' | 'middleName' | 'phone' | 'photo'
>;
