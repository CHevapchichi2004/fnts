export interface PaginatedApiResponse<T> {
    data: T[],
    meta: {
        page: number,
        limit: number,
        total: number,
        totalPage: number,
        hasNext: boolean,
        hasPrev: boolean
    }
}