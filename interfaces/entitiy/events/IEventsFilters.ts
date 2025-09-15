import { EventRequestStatuses, type IDateRange } from '~/interfaces';

export interface IEventsFilters {
    status: keyof typeof EventRequestStatuses | null;
}
