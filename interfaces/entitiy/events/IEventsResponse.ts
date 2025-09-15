import type { IEvent } from '~/interfaces';

export interface IEventsResponse {
    data: IEvent[];
    meta: {
        total: number;
        page: number;
        per_page: number;
    };
}
