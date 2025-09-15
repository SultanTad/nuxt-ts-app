<script setup lang="ts">
import { APPS_BANNER } from '~/utils/mock-content/appsBanner';
import HomeSwiper from '~/components/Banner/HomeSwiper.vue';
import FilterTabs from '~/components/Entity/Event/FilterTabs.vue';
import { useEventStore } from '~/store/useEventsStore';

const { fetchEvents, fetchCategories } = useEventStore();
const { events, eventFilters } = storeToRefs(useEventStore());

onMounted(async () => {
    await fetchCategories();
    await fetchEvents();
});

definePageMeta({
    layout: 'landing',
});
</script>

<template>
    <main class="main">
        <div class="landing container">
            <BannerHome />

            <section class="container--medium">
                <HomeSwiper />
            </section>

            <section class="section events container--medium">
                <h2 class="title section__title events__title">
                    Выберите, как хотите помочь
                </h2>

                <FilterTabs
                    v-if="eventFilters?.data"
                    :options="eventFilters?.data.categories"
                />

                <ul
                    class="events__list"
                    v-if="events?.data"
                >
                    <li
                        v-for="event in events.data.slice(0, 7)"
                        :key="event.id"
                        class="event__item"
                    >
                        <EntityEventLandingCard
                            :data="event"
                            :total-events-count="events.data.length"
                        />
                    </li>
                    <RouterLink
                        class="card card--link"
                        to="/events"
                    >
                        <p>
                            Смотреть все
                            <span v-if="events.meta.total"
                                >({{ events.meta.total }})</span
                            >
                        </p>
                    </RouterLink>
                </ul>
            </section>

            <BannerBenefits />

            <section class="container--medium">
                <BannerApps
                    :data="APPS_BANNER"
                    large
                />
            </section>
        </div>
    </main>
</template>

<style scoped lang="scss">
.landing {
    display: flex;
    flex-direction: column;
    gap: 96px;
    padding-top: 60px;
}

.footer {
    :deep(.footer__content .container) {
        padding: 0;
    }
}

.events {
    display: flex;
    flex-direction: column;
    gap: 40px;

    &__list {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 32px;
    }
}

.card {
    @include defaultBackgroundColorWithShadow(16px 16px 24px 16px);
    border-radius: 24px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    gap: 8px;
    max-width: 372px;
    width: 100%;
    height: 100%;
    &--link {
        background-image: url('/assets/images/clipboard.png');
        background-repeat: no-repeat;
        background-size: 300px;
        background-position: 100% 100%;

        p {
            font-size: 24px;
            font-weight: 500;
            line-height: 133.333%;
        }
    }
}
</style>
