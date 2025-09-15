import { defineNuxtPlugin } from '#app';
import { Quasar, QDate } from 'quasar';
import ru from 'quasar/lang/ru'; // русская локаль

export default defineNuxtPlugin(nuxtApp => {
    nuxtApp.vueApp.use(Quasar, {
        components: {
            QDate,
        },
        lang: ru,
    });
});
