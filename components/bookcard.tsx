
"use client";

import Link from "next/link";
import { useState } from "react";
import type { Book } from "@/data/books";
import BookActions from "@/components/BookActions";

type BookCardProps = {
  book: Book;
};

export default function BookCard({ book }: BookCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article
      style={{
        backgroundColor: "#ffffff",
        borderRadius: "14px",
        overflow: "hidden",
        border: "1px solid #e2e8f0",
        boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
      }}
    >
      {imageError ? (
        <div
          style={{
            height: "260px",
            backgroundColor: "#e2e8f0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#475569",
          }}
        >
          No Cover Available
        </div>
      ) : (
        <img
          src={book.coverUrl}
          alt={book.title}
          onError={() => setImageError(true)}
          style={{
            width: "100%",
            height: "260px",
            objectFit: "contain",
            backgroundColor: "#f8fafc",
          }}
        />
      )}

      <div style={{ padding: "20px" }}>
        <p
          style={{
            color: "#2563eb",
            fontSize: "13px",
            marginBottom: "8px",
          }}
        >
          {book.category}
        </p>

        <h2
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            color: "#0f172a",
            marginBottom: "8px",
          }}
        >
          {book.title}
        </h2>

        <p
          style={{
            color: "#64748b",
            marginBottom: "14px",
          }}
        >
          {book.author}
        </p>

        <Link
          href={`/books/${book.id}`}
          style={{
            display: "inline-block",
            backgroundColor: "#2563eb",
            color: "#ffffff",
            padding: "10px 16px",
            borderRadius: "8px",
            textDecoration: "none",
          }}
        >
          View Details
        </Link>

        <BookActions bookId={book.id} />
      </div>
    </article>
  );
}
