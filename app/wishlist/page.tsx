
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import BookCard from "@/components/bookcard";
import { books } from "@/data/books";

export default function WishlistPage() {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    function loadWishlist() {
      try {
        const saved = JSON.parse(
          localStorage.getItem("bookWishlist") || "[]"
        );

        setFavoriteIds(Array.isArray(saved) ? saved : []);
      } catch {
        setFavoriteIds([]);
      }
    }

    loadWishlist();

    window.addEventListener("wishlist-updated", loadWishlist);
    window.addEventListener("storage", loadWishlist);

    return () => {
      window.removeEventListener("wishlist-updated", loadWishlist);
      window.removeEventListener("storage", loadWishlist);
    };
  }, []);

  const favoriteBooks = books.filter((book) =>
    favoriteIds.includes(book.id)
  );

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#f1f5f9",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <Link
          href="/"
          style={{
            color: "#2563eb",
            fontWeight: "bold",
          }}
        >
          ← Back to Library
        </Link>

        <h1
          style={{
            fontSize: "34px",
            fontWeight: "bold",
            color: "#0f172a",
            marginTop: "25px",
            marginBottom: "10px",
          }}
        >
          ❤️ My Wishlist
        </h1>

        <p
          style={{
            color: "#64748b",
            marginBottom: "30px",
          }}
        >
          {favoriteBooks.length} saved books
        </p>

        {favoriteBooks.length > 0 ? (
          <div className="book-grid">
            {favoriteBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <div
            style={{
              padding: "50px",
              textAlign: "center",
              backgroundColor: "#ffffff",
              borderRadius: "12px",
              color: "#475569",
            }}
          >
            Your wishlist is empty.
          </div>
        )}
      </div>
    </main>
  );
}
