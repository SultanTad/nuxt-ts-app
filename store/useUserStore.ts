import dayjs from 'dayjs';
import { defineStore } from 'pinia';
import { ref } from 'vue';
import type {
    IUserCredentials,
    IUserProfile,
    IPassportInfo,
    IUserCode,
} from '~/interfaces';
import { AuthService, UserService } from '~/services';

export const useUserStore = defineStore('user', () => {
    const config = useRuntimeConfig();
    const authService = new AuthService(config.public.apiBaseUrl);
    const userService = new UserService(config.public.apiBaseUrl);
    const myApplication = ref();
    const user = ref<IUserProfile | null>();
    const code = ref<IUserCode>({ code: '' });
    const status = ref<'idle' | 'loading' | 'success' | 'error'>('idle');
    const statusCode = ref<'idle' | 'loading' | 'success' | 'error'>('idle');
    const form = ref<IUserCredentials>({
        phone: '',
    });
    const dateFrom = ref<string>('');
    const dateTo = ref<string>('');
    const searchApplicationValue = ref<string>('');
    const statusValue = ref<string>('');
    const userProfile = ref<IUserProfile>({
        last_name: '',
        first_name: '',
        patronymic_name: '',
        date_of_birth: '',
        phone: '',
    });

    const userPassport = ref<Required<IPassportInfo>>({
        series: '',
        number: '',
        issued_by: '',
        issue_date: '',
        department_code: '',
        residence_address: '',
        registration_address: '',
    });

    async function login({ phone }: IUserCredentials) {
        try {
            user.value = (await authService.login({
                phone,
            })) as IUserProfile;
        } catch (err) {
            throw new Error(`[useUserStore - login]: ${err}`);
        }
    }

    async function register(data: Partial<IUserCredentials>) {
        status.value = 'loading';
        try {
            user.value = (await authService.register(data)) as IUserProfile;
            status.value = 'success';
        } catch (err) {
            throw new Error(`[useUserStore - register]: ${err}`);
        }
    }

    async function verifyCode(
        data: Partial<IUserCode>,
        phone: IUserCredentials,
    ) {
        statusCode.value = 'loading';
        try {
            code.value = (await authService.verifyCode(
                data,
                phone,
            )) as IUserCode;
            statusCode.value = 'success';
        } catch (err) {
            throw new Error(`[useUserStore - verify]: ${err}`);
        }
    }

    async function logout() {
        try {
            await authService.logout();
            user.value = null;
        } catch (err) {
            throw new Error(`[useUserStore - logout]: ${err}`);
        } finally {
            return navigateTo('/');
        }
    }

    async function fetchUserData() {
        try {
            user.value = await userService.getProfile();
        } catch (err) {
            throw new Error(`[useUserStore - fetchUserData]: ${err}`);
        }
    }

    async function updateProfile(data: FormData) {
        try {
            user.value = await userService.updateProfile(data);
        } catch (err) {
            throw new Error(`[useUserStore - updateProfile]: ${err}`);
        }
    }

    async function getEventApplications() {
        const params: Record<string, any> = {
            query: searchApplicationValue.value,
            status: statusValue.value,
        };
        if (dateFrom.value) params.date_from = dateFrom.value;
        if (dateTo.value) params.date_to = dateTo.value;
        try {
            myApplication.value =
                await userService.getEventApplications(params);
        } catch (err) {
            throw new Error(`[useUserStore - getEventApplications]: ${err}`);
        }
    }

    return {
        user,
        status,
        statusCode,
        form,
        code,
        userProfile,
        userPassport,
        myApplication,
        dateFrom,
        dateTo,
        searchApplicationValue,
        statusValue,
        login,
        register,
        verifyCode,
        logout,
        fetchUserData,
        updateProfile,
        getEventApplications,
    };
});
