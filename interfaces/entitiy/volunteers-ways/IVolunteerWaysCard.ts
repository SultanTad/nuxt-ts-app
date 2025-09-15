export interface IVolunteerWaysCard {
    id: number | string;
    title: string;
    description: string;
    path: string;
    progress: number;
    tasks?: any[]; // TODO  Непонятно что за задачи, и откуда они берутся. Доработать
}
