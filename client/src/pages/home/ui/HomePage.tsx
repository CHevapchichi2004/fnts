import { CatalogWidget } from "../../../widgets/catalog/ui/Catalog"
import AboutUse from "../../../widgets/home/ui/AboutUse"
import Intro from "../../../widgets/home/ui/Intro"
import { Model } from "../../../widgets/home/ui/Model"

export const HomePage = () => {
    return (
        <>
            <Intro />
            <Model />
            <AboutUse />
            <CatalogWidget />
        </>
    )
}
