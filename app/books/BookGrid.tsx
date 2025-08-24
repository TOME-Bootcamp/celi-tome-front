// app/books/components/BookGrid.tsx
"use client";

import { BookCard } from "./BookCard";

interface Book {
  title: string;
  isbn: string;
  releaseDate: string;
  pages: number;
  coverUrl: string;
  synopsis: string;
  language: string;
  publisher: string;
  author: string;
  tags: string[];
}

interface BookGridProps {
  books: Book[];
  onBookSelect: (book: Book) => void;
}

export function BookGrid({ books, onBookSelect }: BookGridProps) {
  return (
    <div className="grid-covers gap-[--spacing-l]">
      {books.map((book) => (
        <BookCard
          key={book.isbn}
          book={book}
          onClick={() => onBookSelect(book)}
        />
      ))}
    </div>
  );
}
