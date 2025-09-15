export interface IEventCategory {
    id: number;
    title: string;
    icon_url: string;
}

export interface IBenefit {
    id: number;
    title: string;
}

export interface IEventFiltersResponse {
    success: boolean;
    data: {
        benefits: IBenefit[];
        categories: IEventCategory[];
    };
}
