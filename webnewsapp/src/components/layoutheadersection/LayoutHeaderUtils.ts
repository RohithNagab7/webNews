export interface CategoryItemProps {
    $active: boolean | string;
}

export interface InitialStateType {
    q: string;
    showList: boolean;
    recentSearches: [] | string[];
};