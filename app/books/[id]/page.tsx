
import Link from "next/link";
import { notFound } from "next/navigation";
import { books } from "@/data/books";
import BookActions from "@/components/BookActions";

export const instant = false;

type BookDetailsProps = {
  params: Promise<{ id: string }>;
};

export default async function BookDetails({
  params,
}: BookDetailsProps) {
  const { id } = await params;

  const book = books.find((item) => item.id === id);

  if (!book) {
    notFound();
  }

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
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        <Link
          href="/"
          style={{
            color: "#2563eb",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          ← Back to Library
        </Link>

        <div
          style={{
            marginTop: "30px",
            display: "flex",
            flexWrap: "wrap",
            gap: "35px",
            padding: "30px",
            backgroundColor: "#ffffff",
            borderRadius: "16px",
            boxShadow: "0 5px 20px rgba(0,0,0,0.06)",
          }}
        >
          <div
            style={{
              flex: "1 1 250px",
              maxWidth: "320px",
            }}
          >
            <img
              src={book.coverUrl}
              alt={book.title}
              style={{
                width: "100%",
                maxHeight: "440px",
                objectFit: "contain",
                borderRadius: "10px",
              }}
            />
          </div>

          <div style={{ flex: "2 1 300px" }}>
            <p
              style={{
                color: "#2563eb",
                fontWeight: "bold",
                marginBottom: "12px",
              }}
            >
              {book.category}
            </p>

            <h1
              style={{
                fontSize: "34px",
                fontWeight: "bold",
                color: "#0f172a",
                marginBottom: "18px",
              }}
            >
              {book.title}
            </h1>

            <p
              style={{
                color: "#475569",
                marginBottom: "12px",
              }}
            >
              <strong>Author:</strong> {book.author}
            </p>

            <p
              style={{
                color: "#475569",
                marginBottom: "25px",
              }}
            >
              <strong>Published:</strong> {book.year}
            </p>

            <h2
              style={{
                fontSize: "22px",
                fontWeight: "bold",
                color: "#0f172a",
                marginBottom: "10px",
              }}
            >
              About This Book
            </h2>

            <p
              style={{
                color: "#475569",
                lineHeight: "1.8",
                marginBottom: "24px",
              }}
            >
              {book.description}
            </p>

            <Link
              href={`/read/${book.id}`}
              style={{
                display: "inline-block",
                padding: "12px 22px",
                backgroundColor: "#16a34a",
                color: "#ffffff",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: "bold",
                marginRight: "10px",
                marginBottom: "12px",
              }}
            >
              📖 Read Book
            </Link>

            <Link
              href="/"
              style={{
                display: "inline-block",
                padding: "12px 22px",
                backgroundColor: "#2563eb",
                color: "#ffffff",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: "bold",
                marginBottom: "12px",
              }}
            >
              Browse More Books
            </Link>

            <BookActions bookId={book.id} />
          </div>
        </div>
      </div>
    </main>
  );
}
