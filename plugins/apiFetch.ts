export default defineNuxtPlugin(() => {
    const config = useRuntimeConfig();
    const apiFetch = $fetch.create({
        baseURL: config.public.apiBaseUrl,
        onRequest({ options }) {
            const token = useCookie('token');
            if (token.value) {
                options.headers.set('Authorization', `Bearer ${token.value}`);
            }
        },
        onResponse({ response }) {
            if (response._data?.token) {
                const token = useCookie('token', {
                    maxAge: 60 * 60 * 24 * 7, // 1 неделя
                });
                token.value = response._data.data.token;
            }
        },
    });
    return {
        provide: {
            apiFetch,
        },
    };
});
