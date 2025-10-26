import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { productApi } from "./api"

export const useProduct = (id: string) => {
    return useQuery({
        queryKey: ['product', id],
        queryFn: () => productApi.getProduct(id),
        enabled: !!id,
    })
}