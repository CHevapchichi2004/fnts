import { useEffect, useState } from "react";
import { GenderEnum } from "../types/gender.enum";
import { useCategories, useProductsPaginated } from "../../api/query";


export const useCatalog = () => {
    const [gender, setGender] = useState<GenderEnum>(GenderEnum.MALE);
    const [category, setCategory] = useState<string | null>(null);

    const { data: categories, ...categoriesInfo } = useCategories(gender);
    const { data: products, ...productsInfo } = useProductsPaginated(category, 1, 1);

    useEffect(() => {
        if (categories && categoriesInfo.isSuccess && categories.length > 0) {
            setCategory(categories[0].id);
        }
    }, [categories, categoriesInfo.isSuccess]);

    return {
        gender,
        setGender,
        category,
        setCategory,
        categories: categories || [],
        products: products?.pages.flatMap(page => page.data) || [],
        productsInfo,
        categoriesInfo
    };
};