import { keepPreviousData, useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { GenderEnum } from "../models/types/gender.enum";
import { CatalogApi } from "./api";

export const useCategories = (gender: GenderEnum) => {
    return useQuery({
        queryKey: ['catalog', 'categories', gender],
        queryFn: () => CatalogApi.getCategories(gender),
        enabled: !!gender,
        placeholderData: keepPreviousData,

    })
}

export const useProductsPaginated = (categoryId: string | null, page: number, limit: number) => {
    return useInfiniteQuery({
        queryKey: ['catalog', 'products', categoryId],
        queryFn: ({ pageParam }) => CatalogApi.getProducts(categoryId!, pageParam, limit),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => lastPage.meta.hasNext ? lastPage.meta.page + 1 : null,
        enabled: !!categoryId,
        // placeholderData: keepPreviousData
    })
}