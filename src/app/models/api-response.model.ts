export interface ApiResponse<T> {
    success: boolean;
    message?: string;
    statusCode?: number;
    count?: number;
    data?: T;
}