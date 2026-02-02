export interface IBook {
    id: string;
    title: string;
    author: string;
    description: string;
    category: string;
    cover_image: string;
    page_count: number;
}




export interface BookSearchResult {
    data: IBook[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}