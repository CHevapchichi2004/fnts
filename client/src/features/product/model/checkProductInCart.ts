import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getCart } from "../../../shared/api/sharedApi";
import { SizeEnum } from "../../../shared/models/types/sizeEnum";


export const useIsProductInCart = (productId: string, size: SizeEnum) => {
    const { data: cart } = useQuery<any>({
        queryKey: ['cart', productId, size],
        queryFn: getCart,
        placeholderData: keepPreviousData
    });

    const isInCart = cart?.items.some(
        (item: any) => item.id === productId && item.size === size
    );


    return {
        inInCart: isInCart,
        isLoading: !cart,
    };
};