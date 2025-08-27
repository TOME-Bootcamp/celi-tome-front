"use client";

import { BookCard } from "./BookCard";
import type { Book } from "@/lib/types";

interface BookGridProps {
  books: Book[];
  onBookSelect: (book: Book) => void;
}

export function BookGrid({ books, onBookSelect }: BookGridProps) {
  return (
    <div
      className="
        grid grid-cols-1 gap-6 max-w-60 mx-auto p-4 justify-items-center
        sm:grid-cols-2 sm:gap-6 sm:max-w-[480px] sm:p-6
        md:grid-cols-3 md:gap-8 md:max-w-[750px]
        lg:grid-cols-4 lg:gap-8 lg:max-w-[900px]
        xl:gap-10 xl:max-w-[1100px]
        2xl:gap-12 2xl:max-w-[1300px] 2xl:p-8
      "
    >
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
