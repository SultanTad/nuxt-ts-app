import type { IEventAddress } from '~/interfaces';

export interface IEventAddresses {
    data: IEventAddress[];
    meta: {
        current_page: string;
        per_page: string;
        last_page: string;
    };
}
