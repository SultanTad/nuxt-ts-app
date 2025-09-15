import type { IUserCredentials, IUserCode } from '~/interfaces';

export class AuthService {
    private baseURL: string;

    constructor(apiBaseUrl: string) {
        this.baseURL = apiBaseUrl;
    }

    async login({ phone }: IUserCredentials): Promise<unknown> {
        const { data, error } = await useFetch(`${this.baseURL}/api/login`, {
            method: 'POST',
            body: { phone },
            watch: false,
        });

        if (error.value || !data.value) {
            throw new Error(error.value?.message || 'Ошибка авторизации');
        }

        return data.value;
    }

    async register(user: Partial<IUserCredentials>): Promise<unknown> {
        try {
            const data = await $fetch('/v1/request-code', {
                baseURL: this.baseURL,
                method: 'POST',
                body: user,
            });
            return data;
        } catch (err: any) {
            throw new Error(err?.data?.message || 'Ошибка регистрации');
        }
    }

    async verifyCode(
        code: Partial<IUserCode>,
        phone: Partial<IUserCredentials>,
    ): Promise<unknown> {
        const { $apiFetch } = useNuxtApp();
        try {
            const data = await $apiFetch<any>('/v1/verify-code', {
                method: 'POST',
                body: { code: code.code, phone: phone.phone },
            });

            if (data.data.token) {
                const token = useCookie('token', {
                    maxAge: 60 * 60 * 24 * 7, // 1 неделя
                });
                token.value = data.data.token;
            }

            return data;
        } catch (err: any) {
            throw new Error(err?.data?.message || 'Ошибка регистрации');
        }
    }

    async logout() {
        const { $apiFetch } = useNuxtApp();
        const token = useCookie('token');

        try {
            await $apiFetch('/v1/logout', {
                method: 'POST',
                watch: false,
            });
        } catch (err) {
            console.error('Ошибка при logout:', err);
        } finally {
            token.value = null;
        }
    }
}
