import type { IUserProfile, ApiResponse } from '~/interfaces';

export class UserService {
    private baseURL: string;

    constructor(apiBaseUrl: string) {
        this.baseURL = apiBaseUrl;
    }

    async getProfile(): Promise<IUserProfile> {
        const { $apiFetch } = useNuxtApp();
        try {
            const { data } = await $apiFetch<ApiResponse<IUserProfile>>(
                '/v1/user',
                {
                    method: 'GET',
                },
            );

            return data;
        } catch (err: any) {
            const errorMessage =
                err.data?.message || err.message || 'Ошибка получения профиля';
            throw new Error(errorMessage);
        }
    }

    async updateProfile(profile: FormData): Promise<IUserProfile> {
        const { $apiFetch } = useNuxtApp();

        try {
            const { data } = await $apiFetch<ApiResponse<IUserProfile>>(
                `/v1/user`,
                {
                    method: 'POST',
                    body: profile,
                },
            );

            return data;
        } catch (err: any) {
            const errorMessage =
                err.data?.message || err.message || 'Ошибка получения профиля';
            throw new Error(errorMessage);
        }
    }

    async getEventApplications(filters: Record<string, any> = {}) {
        const { $apiFetch } = useNuxtApp();

        const query = new URLSearchParams();

        Object.entries(filters).forEach(([key, value]) => {
            if (Array.isArray(value)) {
                value.forEach(v => query.append(`${key}[]`, v.toString()));
            } else {
                query.append(key, value.toString());
            }
        });

        try {
            const data = await $apiFetch<ApiResponse<IUserProfile>>(
                `/v1/user/registrations?${query.toString()}`,
                { method: 'GET' },
            );

            return data;
        } catch (err: any) {
            const errorMessage =
                err.data?.message || err.message || 'Ошибка получения заявок';
            throw new Error(errorMessage);
        }
    }
}
