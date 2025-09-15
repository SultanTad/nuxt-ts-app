export interface IBannerProps {
    title: string;
    description?: string;
    backgroundImage?: string;
    action: IBannerAction[];
}

export interface IBannerAction {
    icon: Component;
    label: string;
    value?: string;
    callback?: (value: string) => void;
}
