import type { IDateRange } from '~/interfaces';
import dayjs from 'dayjs';

/**
 * Возвращает интервал времени в формате "HH:mm - HH:mm"
 * @param date Диапазон с ISO-датами
 * @returns строка с временем начала и конца
 */
export function getEventTimes(dateStart: string, dateEnd: string): string {
    if (!dateStart || !dateEnd) {
        // throw new Error('Неверный формат входных данных: должны быть указаны обе даты (start и end).');
        return 'Нет информации';
    }

    const startTime = dayjs(dateStart);
    const endTime = dayjs(dateEnd);

    if (!startTime.isValid() || !endTime.isValid()) {
        throw new Error(
            'Неверный формат времени. Убедитесь, что даты start и end в формате ISO.',
        );
    }

    const formattedStartTime = startTime.format('HH:mm');
    const formattedEndTime = endTime.format('HH:mm');

    return `${formattedStartTime} - ${formattedEndTime}`;
}
