import { FC } from "react"

interface IPaginationButtonProps {
    hasNextPage: boolean,
    isFetching: boolean,
    fetchNextPage: () => void
}

export const PaginationButton: FC<IPaginationButtonProps> = ({ fetchNextPage, hasNextPage, isFetching }) => {
    if (!hasNextPage) return null

    return (
        <div className="show-more-container">
            <button className="show-more-button" onClick={() => fetchNextPage()}
                disabled={!hasNextPage || isFetching}>
                {isFetching ? 'Загрузка...' : 'Показать еще'}
            </button>
        </div>
    )
}