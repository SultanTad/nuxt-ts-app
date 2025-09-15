interface Benefit {
    id: number;
    title: string;
}

interface VacancyDate {
    id: number;
    date: string; // можно заменить на Date, если данные парсятся
    start_time: string; // можно объединить в DateTime, если нужно
    end_time: string;
}

export interface IEventVacancy {
    id: number;
    description: string;
    title: string;
    is_registration_opened: boolean;
    is_age_restricted: boolean;
    benefits: Benefit[];
    dates: VacancyDate[];
    start_date: string;
    end_date: string;
}
