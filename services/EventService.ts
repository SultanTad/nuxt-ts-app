import type {
    IEventsResponse,
    IEventFiltersResponse,
    IEventAddresses,
    IEventResponse,
} from '~/interfaces';

export class EventService {
    private baseURL: string;

    constructor(apiBaseUrl: string) {
        this.baseURL = apiBaseUrl;
    }

    async getEvents(
        filters: Record<string, any> = {},
    ): Promise<IEventsResponse> {
        const query = new URLSearchParams();

        Object.entries(filters).forEach(([key, value]) => {
            if (Array.isArray(value)) {
                value.forEach(v => query.append(`${key}[]`, v.toString()));
            } else {
                query.append(key, value.toString());
            }
        });

        const url = `${this.baseURL}/v1/events?${query.toString()}`;

        return await $fetch<IEventsResponse>(url, { method: 'GET' });
    }
    async getEvent(eventId: string) {
        const { $apiFetch } = useNuxtApp();
        try {
            const data = await $apiFetch<IEventResponse>(
                `${this.baseURL}/v1/events/${eventId}`,
            );
            return data;
        } catch (error) {}
    }

    async getEventFilters() {
        try {
            const data = await $fetch<IEventFiltersResponse>(
                `${this.baseURL}/v1/events/filters`,
            );
            return data;
        } catch (error) {
            throw error;
        }
    }

    async getAddresses(filters: Record<string, any> = {}) {
        const query = new URLSearchParams();

        Object.entries(filters).forEach(([key, value]) => {
            if (Array.isArray(value)) {
                value.forEach(v => query.append(`${key}[]`, v.toString()));
            } else {
                query.append(key, value.toString());
            }
        });
        try {
            const data = await $fetch<IEventAddresses>(
                `${this.baseURL}/v1/events/addresses?${query.toString()}`,
            );
            return data;
        } catch (error) {
            throw error;
        }
    }

    async addToFavorites(eventId: string) {
        const { $apiFetch } = useNuxtApp();
        try {
            return await $apiFetch<any>(`/v1/events/${eventId}/bookmark`, {
                method: 'POST',
            });
        } catch (error) {
            console.log(error);
        }
    }

    async deleteFromFavorites(eventId: string) {
        const { $apiFetch } = useNuxtApp();
        try {
            return await $apiFetch<any>(`/v1/events/${eventId}/bookmark`, {
                method: 'DELETE',
            });
        } catch (error) {
            console.log(error);
        }
    }

    async getFavorites(query: string) {
        const { $apiFetch } = useNuxtApp();
        const path = query
            ? `/v1/user/bookmarks?query=${query}`
            : '/v1/user/bookmarks';

        try {
            const res = await $apiFetch<IEventsResponse>(path, {
                method: 'GET',
            });
            return res;
        } catch (error) {
            console.log(error);
            throw error;
        }
    }

    async eventVacancyRegister(eventId: string, dateIds: number[]) {
        const { $apiFetch } = useNuxtApp();
        try {
            const { data } = await $apiFetch<IEventResponse>(
                `/v1/event-vacancies/${eventId}/register`,
                {
                    method: 'POST',
                    body: {
                        event_vacancy_date_ids: dateIds,
                    },
                },
            );
            return data;
        } catch (error) {
            console.log(error);
            throw error;
        }
    }
}
