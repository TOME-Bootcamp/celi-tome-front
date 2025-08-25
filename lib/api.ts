// lib/api.ts
import type { Book, SearchParams, PaginatedResponse } from "./types";

export class ApiError extends Error {
  public status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new ApiError(
        errorText || `HTTP error! status: ${response.status}`,
        response.status,
      );
    }

    return response.json();
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error instanceof Error)
      throw new ApiError(`Network error: ${error.message}`);
    throw new ApiError("An unexpected error occurred");
  }
}

export const booksApi = {
  getAllBooks: async (): Promise<Book[]> => {
    return fetchApi<Book[]>("/books");
  },

  getBookByIsbn: async (isbn: string): Promise<Book> => {
    return fetchApi<Book>(`/books/${isbn}`);
  },

  searchBooks: async (params: SearchParams): Promise<Book[]> => {
    const searchParams = new URLSearchParams();
    searchParams.append("q", params.query);
    if (params.filters?.genre)
      searchParams.append("genre", params.filters.genre);
    if (params.filters?.author)
      searchParams.append("author", params.filters.author);
    if (params.filters?.language)
      searchParams.append("language", params.filters.language);
    if (params.page) searchParams.append("page", params.page.toString());
    if (params.limit) searchParams.append("limit", params.limit.toString());

    return fetchApi<Book[]>(`/books/search?${searchParams}`);
  },

  getBooksWithPagination: async (
    page = 1,
    limit = 20,
  ): Promise<PaginatedResponse<Book>> => {
    return fetchApi<PaginatedResponse<Book>>(
      `/books?page=${page}&limit=${limit}`,
    );
  },

  createBook: async (book: Omit<Book, "isbn">): Promise<Book> => {
    return fetchApi<Book>("/books", {
      method: "POST",
      body: JSON.stringify(book),
    });
  },

  updateBook: async (isbn: string, book: Partial<Book>): Promise<Book> => {
    return fetchApi<Book>(`/books/${isbn}`, {
      method: "PUT",
      body: JSON.stringify(book),
    });
  },

  deleteBook: async (isbn: string): Promise<void> => {
    await fetchApi<void>(`/books/${isbn}`, { method: "DELETE" });
  },

  getGenres: async (): Promise<string[]> => {
    return fetchApi<string[]>("/books/genres");
  },

  getAuthors: async (): Promise<string[]> => {
    return fetchApi<string[]>("/books/authors");
  },
};
