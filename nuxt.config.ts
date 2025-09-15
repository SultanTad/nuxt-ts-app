// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2024-11-01',
    devtools: { enabled: false },
    imports: { dirs: ['./store', './types'] },
    modules: ['@nuxt/image', '@pinia/nuxt', 'nuxt-swiper'],
    plugins: ['~/plugins/vue-the-mask'],

    runtimeConfig: {
        public: {
            apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:3000',
        },
    },
    build: {
        transpile: ['@vuepic/vue-datepicker'],
    },
    css: ['~/assets/styles/main.scss'],
    app: {
        head: {
            link: [
                {
                    rel: 'stylesheet',
                    href: 'https://fonts.googleapis.com/css?family=Material+Icons',
                },
                {
                    rel: 'stylesheet',
                    href: 'https://fonts.googleapis.com/css?family=Material+Icons+Outlined',
                },
                {
                    rel: 'stylesheet',
                    href: 'https://fonts.googleapis.com/css?family=Material+Icons+Round',
                },
                {
                    rel: 'stylesheet',
                    href: 'https://fonts.googleapis.com/css?family=Material+Icons+Sharp',
                },
            ],
        },
    },
    vite: {
        css: {
            preprocessorOptions: {
                scss: {
                    additionalData: [
                        '@use "~/assets/styles/variables" as *;',
                        '@use "~/assets/styles/mixins" as *;',
                    ].join('\n'),
                },
            },
        },
    },
});
