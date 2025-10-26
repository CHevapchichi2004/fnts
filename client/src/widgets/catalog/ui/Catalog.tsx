import { GenderToggler } from "./GenderToggler";
import { CategoryToggler } from "./CategoryTogglert";
import { useCatalog } from "../../../features/catalog";
import { CategoryList } from "./CategoryList";
import { PaginationButton } from "../../../shared/ui/paginationButton/PaginationButton";

export const CatalogWidget = () => {

  const { category, setCategory, categories, gender, setGender, categoriesInfo, productsInfo, products, } = useCatalog()


  if (categoriesInfo.isPending || !category) return (
    <section className="catalog" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '370px' }}>
      <div>Загрузка...</div><p />
      <div>Чуть жди!</div>
    </section>
  )

  if (categoriesInfo.isError) return (
    <section className="catalog">
      <img src="https://images.steamusercontent.com/ugc/2504647946641738456/DF6DBB1A125B8E76AED42A78353042B207386C0F/" alt="err" />
    </section>
  )

  return (
    <section className="catalog">
      <div className="catalog-header">
        <div className="catalog-title">
          <h1>CATALOG</h1>
        </div>

        <GenderToggler setGender={setGender} gender={gender} />
      </div>
      <CategoryToggler categories={categories} setCategory={setCategory} selectedCategory={category} />
      <CategoryList products={products} productsInfo={productsInfo} />
      <PaginationButton fetchNextPage={productsInfo.fetchNextPage} hasNextPage={productsInfo.hasNextPage} isFetching={productsInfo.isFetching} />


    </section>

  );
}

