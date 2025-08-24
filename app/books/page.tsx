"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Search } from "lucide-react";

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

function SearchInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="relative w-full">
      <Search
        className="absolute left-[--spacing-m] top-1/2 transform -translate-y-1/2 text-muted-foreground"
        size={20}
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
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
  );
}

function BookCard({ book, onClick }: { book: Book; onClick: () => void }) {
  const [imageError, setImageError] = useState(false);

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
          onError={() => setImageError(true)}
          priority={false}
        />
      )}
    </div>
  );
}

function BookGrid({
  books,
  onBookSelect,
}: {
  books: Book[];
  onBookSelect: (book: Book) => void;
}) {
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

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBooks();
  }, []);

  useEffect(() => {
    filterBooks();
  }, [searchTerm, books]);

  const loadBooks = async () => {
    try {
      const response = await fetch("/api/books/cards");
      const data = await response.json();
      setBooks(data);
      setLoading(false);
    } catch (error) {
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

  const handleBookSelect = (book: Book) => {
    console.log("Book selected:", book);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-[--spacing-l] py-[--spacing-xl]">
        <div className="max-w-[850px] mx-auto mb-[--spacing-xxxl]">
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search by title, author or ISBN"
          />
        </div>

        <BookGrid books={filteredBooks} onBookSelect={handleBookSelect} />

        {filteredBooks.length === 0 && searchTerm && (
          <div className="text-center text-muted-foreground u-text-body-large mt-[--spacing-xxxl]">
            No books found matching your search.
          </div>
        )}
      </div>
    </main>
  );
}
