"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import type { Book } from "../lib/types";
import { booksApi, ApiError } from "../lib/api";
import { Search, BookOpen } from "lucide-react";
import styles from "./HomePage.module.css";

export default function HomePage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageErrors, setImageErrors] = useState<{ [key: string]: boolean }>(
    {},
  );

  const loadBooks = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await booksApi.getAllBooks();
      setBooks(data);
    } catch (err) {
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
  };

  const filterBooks = () => {
    if (!searchTerm.trim()) {
      setFilteredBooks(books);
      return;
    }

    const term = searchTerm.toLowerCase();
    const filtered = books.filter(
      (book) =>
        book.title.toLowerCase().includes(term) ||
        book.author.toLowerCase().includes(term) ||
        book.isbn.toLowerCase().includes(term),
    );
    setFilteredBooks(filtered);
  };

  const handleImageError = (isbn: string) => {
    setImageErrors((prev) => ({ ...prev, [isbn]: true }));
  };

  const handleBookSelect = (book: Book) => {
    console.log("Book selected:", book);
  };

  useEffect(() => {
    loadBooks();
  }, []);

  useEffect(() => {
    filterBooks();
  }, [searchTerm, books]);

  if (error) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive u-text-body-medium">Error: {error}</p>
          <button
            onClick={loadBooks}
            className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded"
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-[--spacing-l] py-[--spacing-xl]">
        {/* Search Bar */}
        <div className="max-w-[850px] mx-auto mb-[--spacing-xxxl]">
          <div className="relative w-full">
            <Search
              className="absolute left-[--spacing-m] top-1/2 transform -translate-y-1/2 text-muted-foreground"
              size={20}
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by title, author or ISBN"
              className="
                w-full
                pl-[calc(var(--spacing-m)*3)]
                pr-[--spacing-m]
                py-[--spacing-m]
                bg-background
                border-2
                border-border
                rounded-[--radius]
                text-foreground
                u-text-body-large
                placeholder:text-muted-foreground
                focus:border-ring
                focus:outline-none
                transition-colors
              "
              autoComplete="off"
            />
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="text-center py-[--spacing-xl]">
            <div
              className={`${styles.loadingSpinner} rounded-full h-8 w-8 border-b-2 border-ring mx-auto mb-[--spacing-s]`}
            ></div>
            <div className="text-muted-foreground u-text-body-medium">
              Loading...
            </div>
          </div>
        ) : (
          /* Books Grid */
          <div className={styles.booksGrid}>
            {filteredBooks.map((book) => (
              <div
                key={book.isbn}
                className={styles.bookCard}
                onClick={() => handleBookSelect(book)}
              >
                {imageErrors[book.isbn] ? (
                  <div className={styles.bookPlaceholder}>
                    <BookOpen className="w-12 h-12" />
                  </div>
                ) : (
                  <Image
                    src={book.coverUrl}
                    alt={book.title}
                    fill
                    className={styles.bookImage}
                    onError={() => handleImageError(book.isbn)}
                    priority={false}
                    sizes="(max-width: 480px) 280px, (max-width: 768px) 240px, (max-width: 1024px) 240px, 250px"
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {/* No Results */}
        {filteredBooks.length === 0 && searchTerm && !loading && (
          <div className="text-center text-muted-foreground u-text-body-large mt-[--spacing-xxxl]">
            <Search className="h-12 w-12 mx-auto mb-[--spacing-s] opacity-50" />
            <p>No books found matching &quot;{searchTerm}&quot;</p>
          </div>
        )}
      </div>
    </main>
  );
}
