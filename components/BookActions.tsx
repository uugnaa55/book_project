
"use client";

import { useEffect, useState } from "react";

type BookActionsProps = {
  bookId: string;
};

type RatingMap = Record<string, number>;

export default function BookActions({
  bookId,
}: BookActionsProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [rating, setRating] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const favorites: string[] = JSON.parse(
        localStorage.getItem("bookWishlist") || "[]"
      );

      const ratings: RatingMap = JSON.parse(
        localStorage.getItem("bookRatings") || "{}"
      );

      setIsFavorite(
        Array.isArray(favorites) && favorites.includes(bookId)
      );

      setRating(Number(ratings[bookId]) || 0);
    } catch {
      setIsFavorite(false);
      setRating(0);
    }

    setReady(true);
  }, [bookId]);

  function toggleFavorite() {
    let favorites: string[] = [];

    try {
      const saved = JSON.parse(
        localStorage.getItem("bookWishlist") || "[]"
      );

      if (Array.isArray(saved)) {
        favorites = saved;
      }
    } catch {
      favorites = [];
    }

    const updated = favorites.includes(bookId)
      ? favorites.filter((id) => id !== bookId)
      : [...favorites, bookId];

    localStorage.setItem(
      "bookWishlist",
      JSON.stringify(updated)
    );

    setIsFavorite(updated.includes(bookId));
    window.dispatchEvent(new Event("wishlist-updated"));
  }

  function handleRating(value: number) {
    let ratings: RatingMap = {};

    try {
      ratings = JSON.parse(
        localStorage.getItem("bookRatings") || "{}"
      );
    } catch {
      ratings = {};
    }

    ratings[bookId] = value;

    localStorage.setItem(
      "bookRatings",
      JSON.stringify(ratings)
    );

    setRating(value);
  }

  if (!ready) {
    return <p style={{ color: "#64748b" }}>Loading...</p>;
  }

  return (
    <div style={{ marginTop: "16px" }}>
      <button
        type="button"
        onClick={toggleFavorite}
        aria-pressed={isFavorite}
        style={{
          padding: "10px 14px",
          backgroundColor: isFavorite ? "#fee2e2" : "#f1f5f9",
          color: isFavorite ? "#dc2626" : "#334155",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        {isFavorite ? "❤️ In Wishlist" : "🤍 Add to Wishlist"}
      </button>

      <div style={{ marginTop: "14px" }}>
        <p
          style={{
            fontSize: "14px",
            color: "#475569",
            marginBottom: "6px",
          }}
        >
          Your Rating: {rating ? `${rating}/5` : "Not rated"}
        </p>

        <div style={{ display: "flex", gap: "4px" }}>
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => handleRating(value)}
              aria-label={`Rate ${value} stars`}
              style={{
                fontSize: "25px",
                color: value <= rating ? "#f59e0b" : "#cbd5e1",
                cursor: "pointer",
                backgroundColor: "transparent",
                border: "none",
              }}
            >
              ★
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
