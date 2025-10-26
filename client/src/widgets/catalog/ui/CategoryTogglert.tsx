import { FC } from "react"
import { Category } from "../../../features/catalog/models/types/category"


interface ICategoryTogglerProps {
    setCategory: React.Dispatch<React.SetStateAction<string | null>>,
    categories: Category[],
    selectedCategory: string,
}

export const CategoryToggler: FC<ICategoryTogglerProps> = ({ categories, setCategory, selectedCategory }) => {
    return (
        <div className="categories-container">
            <div className="categories-grid">
                {categories.map((category: Category) => (
                    <div
                        key={category.id}
                        className={`category-card ${selectedCategory === category.id ? 'selected' : ''}`}

                        onClick={() => setCategory(category.id)}
                    >
                        <h3>{category.name}</h3>
                    </div>
                ))}
            </div>
        </div>
    )
}