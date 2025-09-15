import { EventRequestStatuses } from '~/interfaces';
import type { IEventVacancy } from '~/interfaces';
import IconEventPhone from '~/assets/icons/IconEventPhone.vue';
import IconEventEmail from '~/assets/icons/IconEventEmail.vue';

export interface IEvent {
    id: number | string;
    image_url: string;
    title: string;
    address: string;
    contact_person: {
        bio: string;
        contacts: {
            type: string;
            value: string;
            icon: typeof IconEventPhone | typeof IconEventEmail;
        }[];
        name: string;
    };
    start_date: string;
    end_date: string;
    start_time: string;
    end_time: string;
    description?: string;
    fullDescription?: string;
    thumbnail_url: string;
    is_bookmarked: boolean;
    categories: {
        id: string;
        icon_url: string;
    }[];
    vacancies: IEventVacancy[];
    status: keyof typeof EventRequestStatuses;
    venue: string;
    isFavorite: boolean;
}
