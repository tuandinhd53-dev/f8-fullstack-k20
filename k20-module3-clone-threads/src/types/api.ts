export type ApiRes<T> = {
    success: boolean;
    message: string;
    data: T;
};
