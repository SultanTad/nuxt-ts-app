import { defineStore } from 'pinia';
import { ref } from 'vue';
import type {
    IEventsResponse,
    IEventsFilters,
    IEventFiltersResponse,
    IEventAddresses,
    IEventResponse,
    IEventVacancy,
} from '~/interfaces';
import { EventService } from '~/services';

interface Condition {
    label: string;
    value: string;
    isChecked: boolean;
}

export const useEventStore = defineStore('event', () => {
    const config = useRuntimeConfig();
    const eventService = new EventService(config.public.apiBaseUrl);
    const searchInputValue = ref<string>('');
    const searchLocationForm = ref<string>('');
    const events = ref<IEventsResponse | null>(null);
    const categoryIdsArr = ref<number[]>([]);
    const benefitsIdsArr = ref<string[]>([]);
    const sortBy = ref<string>('');
    const currentPage = ref<number>(1);
    const eventFilters = ref<IEventFiltersResponse | null>(null);
    const conditions = ref<Condition[]>([]);
    const addresses = ref<IEventAddresses | null>(null);
    const fiasId = ref<string>('');
    const addressValue = ref<string>('');
    const dateFrom = ref<string>('');
    const dateTo = ref<string>('');
    const favorites = ref<IEventsResponse | null>(null);
    const favoriteEvent = ref<IEventResponse>();
    const defaultVacancy: IEventVacancy = {
        id: 0,
        description: '',
        title: '',
        is_registration_opened: false,
        is_age_restricted: false,
        benefits: [],
        dates: [],
        start_date: '',
        end_date: '',
    };
    const currentVacancyView = ref<IEventVacancy>(
        favoriteEvent?.value?.data?.vacancies[0] ?? defaultVacancy,
    );

    async function fetchEvents() {
        try {
            const params: Record<string, any> = {
                category_ids: categoryIdsArr.value,
                page: currentPage.value,
                query: searchInputValue.value,
                benefit_ids: benefitsIdsArr.value,
                sort_by: sortBy.value,
                fias_id: fiasId.value,
            };

            if (dateFrom.value) params.date_from = dateFrom.value;
            if (dateTo.value) params.date_to = dateTo.value;

            const res = await eventService.getEvents(params);

            if (currentPage.value === 1) {
                events.value = res;
            } else {
                events.value = {
                    ...res,
                    data: [...(events.value?.data ?? []), ...res.data],
                };
            }
        } catch (err: any) {
            throw new Error(`[fetchEvents] Error fetching events: ${err}`);
        }
    }

    async function fetchEvent(eventid: string) {
        try {
            favoriteEvent.value = await eventService.getEvent(eventid);
        } catch (error) {
            console.log(error);
        }
    }

    async function fetchCategories() {
        try {
            eventFilters.value = await eventService.getEventFilters();

            // мапим benefits в conditions
            if (eventFilters.value?.data?.benefits) {
                conditions.value = eventFilters.value.data.benefits.map(b => ({
                    label: b.title,
                    value: String(b.id), // можно хранить id как value
                    isChecked: false,
                }));
            }
        } catch (error) {
            console.error(error);
        }
    }

    async function fetchAddresses() {
        try {
            addresses.value = await eventService.getAddresses({
                query: searchLocationForm.value,
            });
        } catch (error) {
            console.error(error);
        }
    }

    async function fetchAddFavorites(eventId: string) {
        try {
            await eventService.addToFavorites(eventId);
        } catch (error) {
            console.log(error);
        }
    }

    async function fetchDeleteFromFavorites(eventId: string) {
        try {
            await eventService.deleteFromFavorites(eventId);
        } catch (error) {
            console.log(error);
        }
    }

    async function fetchGetFavorites(query: string) {
        try {
            favorites.value = await eventService.getFavorites(query);
        } catch (error) {
            console.log(error);
        }
    }

    async function fetchVacancyRegister(eventId: string, dateIds: number[]) {
        try {
            return await eventService.eventVacancyRegister(eventId, dateIds);
        } catch (error) {
            console.log(error);
        }
    }

    return {
        events,
        eventFilters,
        categoryIdsArr,
        currentPage,
        searchInputValue,
        conditions,
        benefitsIdsArr,
        sortBy,
        addresses,
        searchLocationForm,
        fiasId,
        addressValue,
        dateFrom,
        dateTo,
        favorites,
        favoriteEvent,
        currentVacancyView,
        fetchEvents,
        fetchCategories,
        fetchAddresses,
        fetchAddFavorites,
        fetchDeleteFromFavorites,
        fetchGetFavorites,
        fetchEvent,
        fetchVacancyRegister,
    };
});
