import type { IEvent } from './IEvent';

export interface MyEvent {
    id: number | string;
    title: string;
    status: string;
    dates: string[];
    event: IEvent;
}
