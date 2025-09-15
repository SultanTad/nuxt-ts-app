import type { IContactPerson, IEventVacancy } from '~/interfaces';

export interface IEventCard {
    id: number;
    title: string;
    location: string;
    dateRange: { start: string; end: string };

    preview?: string;
    description?: string;
    fullDescription?: string;
    contactPerson?: IContactPerson;

    vacancies?: IEventVacancy[];
}
