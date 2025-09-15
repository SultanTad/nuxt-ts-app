<script setup lang="ts">
import FilterTabs from '~/components/Entity/Event/FilterTabs.vue';
import DropSelect from '~/components/UI/DropSelect.vue';
import type { IOptionItem } from '~/interfaces';
import SortMenu from '~/components/UI/SortMenu.vue';
import ErrorMessage from '~/components/UI/ErrorMessage.vue';
import IconFormBlank from 'assets/icons/IconFormBlank.vue';
import { useEventStore } from '~/store/useEventsStore';
import debounce from 'debounce';
import IconLocation from '~/assets/icons/entity/eventFilter/IconLocation.vue';
import IconCalendar from 'assets/icons/IconCalendar.vue';
import { useUIStore } from '~/store/useUIStore';
import { FormLocation } from '#components';
import { UIDatePicker } from '#components';
import dayjs from 'dayjs';

const { fetchEvents, fetchCategories, fetchAddresses } = useEventStore();
const {
    events,
    eventFilters,
    searchInputValue,
    conditions,
    fiasId,
    addressValue,
    dateFrom,
    dateTo,
} = storeToRefs(useEventStore());
const { toggleModalCenter, setActiveModalCenterComponent } = useUIStore();

const sortOptions: IOptionItem[] = [
    { label: 'Популярности', value: 'popular' },
    { label: 'Сначала новые', value: 'latest' },
    { label: 'Сначала старые', value: 'oldest' },
];

const debounceSearch = debounce(() => fetchEvents(), 2000);

function openLocationModal() {
    setActiveModalCenterComponent(FormLocation);
    toggleModalCenter();
    fetchAddresses();
}

function openDateModal() {
    setActiveModalCenterComponent(UIDatePicker);
    toggleModalCenter();
}

watch(searchInputValue, newVal => {
    searchInputValue.value = newVal;
    debounceSearch();
});

const showCurrentDate = computed(() => {
    return dayjs(dateFrom.value).get('month') ===
        dayjs(dateTo.value).get('month')
        ? `${dayjs(dateFrom.value).format('DD')} - ${dayjs(dateTo.value).format(
              'DD MMMM',
          )}`
        : `${dayjs(dateFrom.value).format('DD MMMM')} - ${dayjs(
              dateTo.value,
          ).format('DD MMMM')}`;
});

onMounted(async () => {
    await fetchCategories();
    await fetchEvents();
});
</script>

<template>
    <div class="page events-page">
        <div class="header__filters">
            <EntityEventMetaFilter
                :icon="IconLocation"
                title="Местоположение"
                placeholder="В каком месте"
                v-if="!fiasId"
                @click="openLocationModal"
            />
            <EntityEventMetaFilter
                :icon="IconLocation"
                title="Местоположение"
                :placeholder="addressValue"
                v-if="fiasId"
                @click="openLocationModal"
            />
            <EntityEventMetaFilter
                :icon="IconCalendar"
                title="Дата мероприятия"
                placeholder="Когда проводится"
                v-if="!dateFrom"
                @click="openDateModal"
            />
            <EntityEventMetaFilter
                :icon="IconCalendar"
                title="Дата мероприятия"
                :placeholder="showCurrentDate"
                v-if="dateFrom"
                @click="openDateModal"
            />
        </div>
        <div class="container container--medium">
            <FilterTabs
                v-if="eventFilters?.data"
                :options="eventFilters?.data.categories"
            />
        </div>

        <div class="container">
            <div class="content">
                <aside class="content__aside">
                    <UIInputSearch
                        :model-value="searchInputValue"
                        placeholder="Поиск мероприятий"
                        @update:model-value="
                            (value: any) => (searchInputValue = value)
                        "
                    />

                    <DropSelect
                        v-if="eventFilters?.data"
                        :conditions="conditions"
                        @updated-conditions="
                            updatedConditions =>
                                (conditions = updatedConditions)
                        "
                    />
                </aside>

                <section class="content__section">
                    <div class="content__heading">
                        <h2
                            v-if="events?.meta.total"
                            class="page__title"
                        >
                            Найдено {{ events.meta.total }} результат
                        </h2>
                        <h2
                            v-else
                            class="page__title"
                        >
                            Ничего не найдено
                        </h2>

                        <SortMenu
                            :items="sortOptions"
                            :active="sortOptions[0]"
                        />
                    </div>

                    <ul
                        v-if="events?.data.length"
                        class="content__list"
                    >
                        <li
                            v-for="event in events.data"
                            :key="event.id"
                            class="content__item"
                        >
                            <EntityEventLandingCard
                                :data="event"
                                :total-events-count="events.data.length"
                            />
                        </li>
                    </ul>

                    <ErrorMessage
                        v-if="!events?.data.length"
                        :icon="IconFormBlank"
                        text="По вашему запросу ничего не найдено"
                    />
                </section>
            </div>
        </div>

        <UIButton />
    </div>
</template>

<style scoped lang="scss">
.events-page {
    padding: 60px 0 68px;
    align-items: center;
}

.header__filters {
    display: flex;
    align-items: center;
    gap: 0 40px;
    margin-bottom: 16px;
}

.content {
    display: flex;
    margin: 60px 0;
    gap: 40px;

    &__heading {
        margin-bottom: 40px;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    &__aside {
        flex-basis: 27%;

        display: flex;
        flex-direction: column;
        gap: 24px;
    }

    &__section {
        display: flex;
        flex-direction: column;
        width: 100%;
    }

    &__list {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 32px;
    }

    &__item {
        width: 100%;
    }

    .message {
        margin: auto;
    }
}
</style>
