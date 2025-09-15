import type { IOptionItem } from '~/interfaces';

export const EventRequestStatuses = {
    approved: 'approved',
    rejected: 'rejected',
    cancelled: 'cancelled',
    in_reserve: 'in_reserve',
    pending: 'pending',
    missed: 'missed',
    attended: 'attended',
} as const;

export type EventRequestStatus =
    (typeof EventRequestStatuses)[keyof typeof EventRequestStatuses];

export const EventRequestStatusOptions: IOptionItem[] = [
    { label: 'Одобрено', value: EventRequestStatuses.approved },
    { label: 'Отменена', value: EventRequestStatuses.cancelled },
    { label: 'В резерве', value: EventRequestStatuses.in_reserve },
    { label: 'Отклонена', value: EventRequestStatuses.rejected },
    { label: 'На рассмотрении', value: EventRequestStatuses.pending },
    { label: 'Неявка', value: EventRequestStatuses.missed },
    { label: 'Участвовал', value: EventRequestStatuses.attended },
];
