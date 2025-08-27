"use client";

import { useState } from "react";
import Image from "next/image";
import { BookOpen } from "lucide-react";
import type { Book } from "@/lib/types";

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
        group relative cursor-pointer rounded-xl overflow-hidden bg-card
        shadow-[0_4px_12px_rgba(0,0,0,0.1),0_2px_4px_rgba(0,0,0,0.06)]
        transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)]
        hover:-translate-y-3 hover:scale-105
        hover:shadow-[0_25px_50px_rgba(0,0,0,0.2),0_12px_20px_rgba(0,0,0,0.15)]

        w-[200px] h-[300px]
        sm:w-[160px] sm:h-[240px] sm:hover:-translate-y-2 sm:hover:scale-[1.03]
        md:w-[180px] md:h-[260px]
        lg:w-[200px] lg:h-[290px]
        2xl:w-[220px] 2xl:h-[320px]
      "
      onClick={onClick}
    >
      {imageError ? (
        <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">
          <BookOpen className="w-12 h-12" />
        </div>
      ) : (
        <Image
          src={book.coverUrl}
          alt={book.title}
          fill
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
          onError={handleImageError}
          priority={false}
          sizes="(max-width: 640px) 200px, (max-width: 768px) 160px, (max-width: 1024px) 180px, (max-width: 1280px) 200px, 220px"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
          <h3 className="text-sm font-semibold line-clamp-2 mb-1">
            {book.title}
          </h3>
          <p className="text-xs text-gray-300 line-clamp-1">{book.author}</p>
        </div>
      </div>
    </div>
  );
}
