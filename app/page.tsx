
"use client";

import { useState } from "react";
import Link from "next/link";
import BookCard from "@/components/bookcard";
import Auth from "@/components/Auth";
import { books } from "@/data/books";

const BOOKS_PER_PAGE = 6;

export default function Home() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredBooks = books.filter((book) => {
    const keyword = search.toLowerCase().trim();

    return (
      book.title.toLowerCase().includes(keyword) ||
      book.author.toLowerCase().includes(keyword) ||
      book.category.toLowerCase().includes(keyword)
    );
  });

  const totalPages = Math.ceil(
    filteredBooks.length / BOOKS_PER_PAGE
  );

  const startIndex = (currentPage - 1) * BOOKS_PER_PAGE;

  const currentBooks = filteredBooks.slice(
    startIndex,
    startIndex + BOOKS_PER_PAGE
  );

  function handleSearch(value: string) {
    setSearch(value);
    setCurrentPage(1);
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#f1f5f9",
        padding: "40px 20px",
      }}
    >
      <header
        style={{
          textAlign: "center",
          marginBottom: "35px",
        }}
      >
        <h1
          style={{
            fontSize: "38px",
            fontWeight: "bold",
            color: "#0f172a",
          }}
        >
          📚 Book Library
        </h1>

        <p
          style={{
            marginTop: "10px",
            color: "#64748b",
          }}
        >
          Discover Your Next Book
        </p>

        <Link
          href="/wishlist"
          style={{
            display: "inline-block",
            marginTop: "18px",
            padding: "10px 18px",
            borderRadius: "8px",
            backgroundColor: "#e11d48",
            color: "#ffffff",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          ❤️ My Wishlist
        </Link>
      </header>

      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto 40px",
        }}
      >
        <Auth />
      </section>

      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto 30px",
        }}
      >
        <h2
          style={{
            fontSize: "26px",
            fontWeight: "bold",
            color: "#0f172a",
            marginBottom: "20px",
          }}
        >
          Book Catalog
        </h2>

        <input
          type="text"
          value={search}
          onChange={(event) =>
            handleSearch(event.target.value)
          }
          placeholder="Search by title, author or category..."
          style={{
            width: "100%",
            padding: "15px 18px",
            borderRadius: "10px",
            border: "1px solid #cbd5e1",
            backgroundColor: "#ffffff",
            color: "#0f172a",
            fontSize: "16px",
            outline: "none",
          }}
        />

        <p
          style={{
            marginTop: "12px",
            color: "#64748b",
          }}
        >
          Showing {currentBooks.length} of{" "}
          {filteredBooks.length} books
        </p>
      </section>

      {currentBooks.length > 0 ? (
        <div className="book-grid">
          {currentBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <p
          style={{
            textAlign: "center",
            color: "#64748b",
            padding: "50px",
          }}
        >
          No books found.
        </p>
      )}

      {totalPages > 1 && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "10px",
            marginTop: "40px",
          }}
        >
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage((page) => page - 1)
            }
            style={{
              padding: "10px 16px",
              borderRadius: "8px",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              opacity: currentPage === 1 ? 0.5 : 1,
              cursor:
                currentPage === 1
                  ? "not-allowed"
                  : "pointer",
            }}
          >
            Previous
          </button>

          {Array.from(
            { length: totalPages },
            (_, index) => index + 1
          ).map((page) => (
            <button
              type="button"
              key={page}
              onClick={() => setCurrentPage(page)}
              style={{
                padding: "10px 15px",
                borderRadius: "8px",
                backgroundColor:
                  currentPage === page
                    ? "#1d4ed8"
                    : "#ffffff",
                color:
                  currentPage === page
                    ? "#ffffff"
                    : "#0f172a",
                border: "1px solid #cbd5e1",
                fontWeight:
                  currentPage === page
                    ? "bold"
                    : "normal",
                cursor: "pointer",
              }}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() =>
              setCurrentPage((page) => page + 1)
            }
            style={{
              padding: "10px 16px",
              borderRadius: "8px",
              backgroundColor: "#2563eb",
              color: "white",
              opacity:
                currentPage === totalPages ? 0.5 : 1,
              cursor:
                currentPage === totalPages
                  ? "not-allowed"
                  : "pointer",
            }}
          >
            Next
          </button>
        </div>
      )}
    </main>
  );
}
