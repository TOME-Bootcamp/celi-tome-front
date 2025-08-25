export interface Book {
  isbn: string;
  title: string;
  author: string;
  coverUrl: string;
  genre?: string;
  publishedDate?: string;
  description?: string;
  pages?: number;
  language?: string;
  publisher?: string;
}

export interface BookFilters {
  genre?: string;
  author?: string;
  language?: string;
}

export interface SearchParams {
  query: string;
  filters?: BookFilters;
  page?: number;
  limit?: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
