"use client";

import { useState } from "react";
import Image from "next/image";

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

interface BookCardProps {
  book: Book;
  onClick: () => void;
}

export function BookCard({ book, onClick }: BookCardProps) {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div
      className="
        w-[--spacing-book-md]
        cursor-pointer
        rounded-[--radius]
        overflow-hidden
        transition-all
        duration-200
        hover:-translate-y-1
        hover:shadow-[0_8px_25px_var(--ds-neutral-shadow-500)]
      "
      onClick={onClick}
    >
      {imageError ? (
        <div
          className="
          w-full
          h-[250px]
          bg-muted
          rounded-[--radius]
          flex
          items-center
          justify-center
        "
        >
          <div className="w-12 h-16 bg-muted-foreground/20 rounded"></div>
        </div>
      ) : (
        <Image
          src={book.coverUrl}
          alt={book.title}
          width={175}
          height={250}
          className="
            w-full
            h-[250px]
            object-cover
            rounded-[--radius]
          "
          onError={handleImageError}
          priority={false}
        />
      )}
    </div>
  );
}
