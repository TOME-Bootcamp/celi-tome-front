// app/api/books/route.ts
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import type { Book } from "@/lib/types";

// Mock data - reemplaza con tu base de datos
const mockBooks: Book[] = [
  {
    isbn: "978-0-123456-78-9",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg",
    genre: "Fiction",
    publishedDate: "1925-04-10",
    pages: 180,
    language: "English",
    publisher: "Scribner",
  },
  {
    isbn: "978-0-987654-32-1",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg",
    genre: "Fiction",
    publishedDate: "1960-07-11",
    pages: 376,
    language: "English",
    publisher: "J.B. Lippincott & Co.",
  },
  {
    isbn: "978-0-545678-90-1",
    title: "1984",
    author: "George Orwell",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg",
    genre: "Dystopian Fiction",
    publishedDate: "1949-06-08",
    pages: 328,
    language: "English",
    publisher: "Secker & Warburg",
  },
];

// GET /api/books → devuelve todos los libros
export async function GET() {
  try {
    return NextResponse.json(mockBooks, { status: 200 });
  } catch (error) {
    console.error("Error fetching books:", error);
    return NextResponse.json(
      { message: "Failed to fetch books" },
      { status: 500 },
    );
  }
}

// POST /api/books → crea un libro nuevo
export async function POST(request: NextRequest) {
  try {
    const bookData = await request.json();

    const newBook: Book = {
      ...bookData,
      isbn: `978-0-${Math.random().toString().slice(2, 11)}`, // ISBN mock
    };

    mockBooks.push(newBook);

    return NextResponse.json(newBook, { status: 201 });
  } catch (error) {
    console.error("Error creating book:", error);
    return NextResponse.json(
      { message: "Failed to create book" },
      { status: 500 },
    );
  }
}
