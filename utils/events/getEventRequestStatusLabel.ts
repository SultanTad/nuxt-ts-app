import {
    type EventRequestStatus,
    EventRequestStatusOptions,
} from '~/interfaces';

/**
 * Получение читаемой метки статуса по его значению.
 *
 * @param status - значение статуса (например, 'approved')
 * @returns метка для отображения (например, 'Одобрено') или 'Неизвестно'
 */
export const getEventRequestStatusLabel = (
    status?: EventRequestStatus,
): string => {
    const match = EventRequestStatusOptions.find(
        option => option.value === status,
    );
    return match?.label ?? 'Неизвестно';
};
