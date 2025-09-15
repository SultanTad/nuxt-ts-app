import type { IDateRange } from '~/interfaces';
import dayjs from 'dayjs';

/**
 * Возвращает интервал дат в формате "D MMM YYYY - D MMM YYYY"
 * например: "18 дек. 2024 - 1 июн. 2025"
 * @param date Диапазон с ISO-датами
 * @returns строка с датой начала и конца
 */
export function getEventDate(dateStart: string, dateEnd: string): string {
    if (!dateStart || !dateEnd) {
        // throw new Error('Неверный формат входных данных: должны быть указаны обе даты (start и end).');
        return 'Нет информации';
    }

    const startDate = dayjs(dateStart);
    const endDate = dayjs(dateEnd);

    if (!startDate.isValid() || !endDate.isValid()) {
        throw new Error(
            'Неверный формат даты. Убедитесь, что даты start и end в формате ISO.',
        );
    }

    const formattedStartDate = startDate.format('D MMM YYYY');
    const formattedEndDate = endDate.format('D MMM YYYY');

    return `${formattedStartDate} - ${formattedEndDate}`;
}
