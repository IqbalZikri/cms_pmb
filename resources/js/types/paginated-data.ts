interface PaginatedData<T> {
    data: T[];
    links: { url: string | null; label: string; active: boolean }[];
    per_page: number;
    current_page: number;
    last_page: number;
    total: number;
    from: number;
    to: number;
}
