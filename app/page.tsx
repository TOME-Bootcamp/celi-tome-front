"use client";

import { useState, useEffect, useCallback } from "react";
import { ApiError, booksApi } from "@/lib/api";
import type { Book } from "@/lib/types";
import { Search } from "lucide-react";
import { SearchInput } from "./components/SearchInput";
import { BookGrid } from "./components/BookGrid";

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const loadAllBooks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await booksApi.getAllBooks();
      setBooks(data);
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const performSearch = useCallback(
    async (query: string) => {
      if (!query.trim()) {
        await loadAllBooks();
        return;
      }

      try {
        setSearching(true);
        setError(null);
        const data = await booksApi.searchBooks({ query: query.trim() });
        setBooks(data);
      } catch (err: unknown) {
        if (err instanceof ApiError) {
          setError(err.message);
        } else if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Search failed");
        }
      } finally {
        setSearching(false);
      }
    },
    [loadAllBooks],
  );

  const handleBookSelect = (book: Book) => {
    console.log("Book selected:", book);
  };

  const clearSearch = () => {
    setSearchTerm("");
  };

  // Load books initially
  useEffect(() => {
    loadAllBooks();
  }, [loadAllBooks]);

  useEffect(() => {
    performSearch(debouncedSearchTerm);
  }, [debouncedSearchTerm, performSearch]);

  if (error && !searching) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive text-base font-medium">
            Error: {error}
          </p>
          <button
            onClick={() =>
              searchTerm ? performSearch(searchTerm) : loadAllBooks()
            }
            className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  const isLoading = loading || searching;
  const showResults = !isLoading && books.length > 0;
  const showNoResults = !isLoading && books.length === 0 && searchTerm.trim();

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-[--spacing-l] py-[--spacing-xxxl]">
        {/* Search Bar */}
        <div className="max-w-4xl mx-auto mb-[--spacing-xxxl]">
          <div className="relative w-full">
            <SearchInput
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search by title, author or ISBN"
            />
            {searchTerm && (
              <button
                onClick={clearSearch}
                className="absolute right-[--spacing-m] top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors u-text-body-large"
                type="button"
              >
                ✕
              </button>
            )}
          </div>

          {searching && (
            <div className="mt-2 text-center text-sm text-muted-foreground">
              Searching...
            </div>
          )}

          {searchTerm && !searching && showResults && (
            <div className="mt-2 text-center text-sm text-muted-foreground">
              Found {books.length} book{books.length === 1 ? "" : "s"} for
              &quot;{searchTerm}&quot;
            </div>
          )}
        </div>

        {isLoading && (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-ring mx-auto mb-4"></div>
            <div className="text-muted-foreground text-base font-medium">
              {searching ? "Searching..." : "Loading..."}
            </div>
          </div>
        )}

        {showResults && (
          <BookGrid books={books} onBookSelect={handleBookSelect} />
        )}

        {showNoResults && (
          <div className="text-center text-muted-foreground text-lg mt-16 max-w-[1300px] mx-auto">
            <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="mb-2">
              No books found matching &quot;{searchTerm}&quot;
            </p>
            <button
              onClick={clearSearch}
              className="text-primary hover:underline text-sm"
            >
              Clear search to see all books
            </button>
          </div>
        )}

        {error && searching && (
          <div className="text-center text-destructive text-base font-medium mt-16">
            Search failed: {error}
          </div>
        )}
      </div>
    </main>
  );
}
