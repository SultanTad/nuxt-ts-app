<script setup lang="ts">
import { IconChevronDown, IconEventEmail, IconEventPhone } from 'assets/icons';
import IconLocations from 'assets/icons/IconLocations.vue';
import IconCalendar from 'assets/icons/IconCalendar.vue';
import IconClock from 'assets/icons/IconClock.vue';
import VacancyTabs from '~/components/Entity/Event/VacancyTabs.vue';

const router = useRouter();
const route = useRoute();
const { fetchAddFavorites, fetchDeleteFromFavorites, fetchEvent } =
    useEventStore();
const { favoriteEvent } = storeToRefs(useEventStore());

const addToFavorite = async () => {
    await fetchAddFavorites(String(route.params.id));
    await fetchEvent(String(route.params.id));
};

const deleteFromFavorite = async () => {
    await fetchDeleteFromFavorites(String(route.params.id));
    await fetchEvent(String(route.params.id));
};

const eventInfoMain: Record<string, any> = computed(() => ({
    location: {
        label: favoriteEvent.value?.data?.address,
        icon: IconLocations,
    },
    calendar: {
        label: `${favoriteEvent.value?.data?.start_date} - ${favoriteEvent.value?.data.end_date}`,
        icon: IconCalendar,
    },
    time: {
        label: `${favoriteEvent.value?.data.start_time} - ${favoriteEvent.value?.data.end_time}`,
        icon: IconClock,
    },
}));

const eventContactPerson: Record<string, any> = {};
favoriteEvent.value?.data?.contact_person.contacts?.forEach(contact => {
    eventContactPerson[contact.type] = {
        value: contact.value,
        type: contact.type,
        icon: contact.type === 'phone' ? IconEventPhone : IconEventEmail,
    };
});

onMounted(async () => {
    await fetchEvent(String(route.params.id));
});
</script>

<template>
    <div class="container container--medium">
        <div class="breadcrumbs">
            <button
                @click="router.go(-1)"
                class="button button--link"
            >
                <IconChevronDown />
                Назад
            </button>
            <svg
                width="44"
                height="44"
                viewBox="0 0 44 44"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                v-if="!favoriteEvent?.data.is_bookmarked"
                @click="addToFavorite"
            >
                <rect
                    width="44"
                    height="44"
                    rx="22"
                    fill="white"
                />
                <path
                    d="M22 31.65C21.69 31.65 21.39 31.61 21.14 31.52C17.32 30.21 11.25 25.56 11.25 18.69C11.25 15.19 14.08 12.35 17.56 12.35C19.25 12.35 20.83 13.01 22 14.19C23.17 13.01 24.75 12.35 26.44 12.35C29.92 12.35 32.75 15.2 32.75 18.69C32.75 25.57 26.68 30.21 22.86 31.52C22.61 31.61 22.31 31.65 22 31.65ZM17.56 13.85C14.91 13.85 12.75 16.02 12.75 18.69C12.75 25.52 19.32 29.32 21.63 30.11C21.81 30.17 22.2 30.17 22.38 30.11C24.68 29.32 31.26 25.53 31.26 18.69C31.26 16.02 29.1 13.85 26.45 13.85C24.93 13.85 23.52 14.56 22.61 15.79C22.33 16.17 21.69 16.17 21.41 15.79C20.48 14.55 19.08 13.85 17.56 13.85Z"
                    fill="#A4ACB9"
                />
            </svg>
            <svg
                width="44"
                height="44"
                viewBox="0 0 44 44"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                v-if="favoriteEvent?.data.is_bookmarked"
                @click="deleteFromFavorite"
            >
                <rect
                    width="44"
                    height="44"
                    rx="22"
                    fill="white"
                />
                <path
                    d="M26.44 13.1C24.63 13.1 23.01 13.98 22 15.33C20.99 13.98 19.37 13.1 17.56 13.1C14.49 13.1 12 15.6 12 18.69C12 19.88 12.19 20.98 12.52 22C14.1 27 18.97 29.99 21.38 30.81C21.72 30.93 22.28 30.93 22.62 30.81C25.03 29.99 29.9 27 31.48 22C31.81 20.98 32 19.88 32 18.69C32 15.6 29.51 13.1 26.44 13.1Z"
                    fill="#EF3D33"
                />
            </svg>
        </div>

        <div class="content-wrapper">
            <div class="content">
                <aside class="content__aside">
                    <div class="content__preview">
                        <NuxtImg
                            v-if="favoriteEvent?.data?.thumbnail_url"
                            :src="favoriteEvent.data.thumbnail_url"
                            :alt="favoriteEvent.data.title"
                        />
                    </div>

                    <button class="button button--gradient">
                        Подать заявку
                    </button>
                </aside>
                <section class="content__section">
                    <h1 class="page__title">{{ favoriteEvent?.data.title }}</h1>

                    <div class="grid">
                        <div class="grid__item">
                            <h2 class="grid__item__title">
                                Основная информация
                            </h2>

                            <div
                                class="info"
                                v-if="eventInfoMain"
                            >
                                <ul class="info__list">
                                    <li
                                        v-for="(item, idx) in eventInfoMain"
                                        :key="idx"
                                        class="info__item"
                                    >
                                        <Component
                                            v-if="item?.icon"
                                            :is="item?.icon"
                                        />
                                        <p>
                                            {{
                                                item?.label ?? 'Нет информации'
                                            }}
                                        </p>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div class="grid__item">
                            <h2 class="grid__item__title">Контактное лицо</h2>

                            <div
                                class="person"
                                v-if="favoriteEvent?.data?.contact_person"
                            >
                                <h3>
                                    {{ favoriteEvent.data.contact_person.name }}
                                </h3>
                                <p>
                                    {{ favoriteEvent.data.contact_person.bio }}
                                </p>

                                <div class="info">
                                    <ul class="info__list">
                                        <li
                                            v-for="(item, idx) in favoriteEvent
                                                .data?.contact_person.contacts"
                                            :key="idx"
                                            class="info__item"
                                        >
                                            <Component
                                                v-if="item?.icon"
                                                :is="item?.icon"
                                            />
                                            <p>
                                                {{
                                                    item?.value ??
                                                    'Нет информации'
                                                }}
                                            </p>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div
                            v-if="favoriteEvent?.data?.description"
                            class="grid__item grid__item--broad"
                        >
                            <h2 class="grid__item__title">Описание</h2>

                            <p class="grid__item__text">
                                {{ favoriteEvent.data.description }}
                            </p>
                        </div>
                    </div>
                </section>
            </div>

            <VacancyTabs />
        </div>
    </div>
</template>

<style scoped lang="scss">
.button {
    &--link {
        color: $text-link;
        font-size: 24px;
        line-height: 133.333%;
        padding: 0;
    }

    :deep(svg) {
        transform: rotate(90deg);

        path {
            fill: #007aff;
        }
    }

    &--selector {
        width: fit-content;
        align-items: flex-start;
        padding: 0;
        color: #007aff;
        line-height: 133.333%;
    }
}

.breadcrumbs {
    padding: 60px 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    svg {
        cursor: pointer;
    }
}

.content-wrapper {
    display: flex;
    flex-direction: column;
    gap: 80px;
}

.content {
    display: flex;
    justify-content: space-between;

    &__preview {
        width: 100%;
        height: 292px;
        overflow: hidden;
        border-radius: 16px;

        img {
            width: 100%;
            height: 100%;
            object-position: center;
            object-fit: cover;
        }
    }

    &__aside {
        flex-basis: 27%;
        height: fit-content;

        display: flex;
        flex-direction: column;
        gap: 24px;

        @include defaultBackgroundColorWithShadow(16px 16px 24px 16px);
    }

    &__section {
        flex-basis: 66%;
        display: flex;
        flex-direction: column;
        gap: 33px;

        .grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            grid-template-rows: repeat(2, minmax(auto, auto));
            grid-auto-rows: auto;
            gap: 24px;

            &__item {
                display: flex;
                flex-direction: column;
                gap: 24px;

                @include defaultBackgroundColorWithShadow(32px 32px 32px 32px);

                &__title {
                    font-size: 28px;
                    line-height: 114.286%;
                }

                &__text {
                    display: -webkit-box;
                    color: $text-gray;
                    -webkit-line-clamp: 6;
                    -webkit-box-orient: vertical;

                    overflow: hidden;
                    text-overflow: ellipsis;

                    font-size: 24px;
                    line-height: 133.333%;
                }

                &--broad {
                    grid-column: span 2 / span 2;
                }
            }
        }
    }
}

.info {
    &__list {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    &__item {
        display: flex;
        gap: 8px;

        p {
            color: $text-dark-gray;

            font-size: 20px;
            font-weight: 500;
            line-height: 120%;
        }
    }
}

.person {
    h3 {
        color: var(--Text-Primiary, #1a1d22);
        font-size: 24px;
        line-height: 32px;
        font-weight: 500;
    }

    p {
        color: $text-light-gray;
        font-size: 20px;
        line-height: 24px;
        font-weight: 500;
    }

    ul {
        margin-top: 16px;
    }
}
</style>
