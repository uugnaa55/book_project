
import Link from "next/link";
import { notFound } from "next/navigation";
import { books } from "@/data/books";

export const instant = false;

type ReaderPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ReaderPage({
  params,
}: ReaderPageProps) {
  const { id } = await params;

  const book = books.find((item) => item.id === id);

  if (!book) {
    notFound();
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        padding: "30px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <Link
          href={`/books/${book.id}`}
          style={{
            color: "#93c5fd",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          ← Back to Book Details
        </Link>

        <h1
          style={{
            fontSize: "30px",
            fontWeight: "bold",
            color: "#ffffff",
            marginTop: "24px",
          }}
        >
          📖 {book.title}
        </h1>

        <p
          style={{
            color: "#cbd5e1",
            marginTop: "8px",
            marginBottom: "24px",
          }}
        >
          Author: {book.author}
        </p>

        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          <iframe
            src={book.pdfPath}
            title={`${book.title} PDF Reader`}
            style={{
              width: "100%",
              height: "75vh",
              border: "none",
            }}
          />
        </div>

        <p
          style={{
            color: "#cbd5e1",
            marginTop: "16px",
          }}
        >
          If the PDF does not appear, check that the file
          exists in the public/pdfs folder.
        </p>

        <a
          href={book.pdfPath}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            marginTop: "16px",
            padding: "12px 20px",
            backgroundColor: "#2563eb",
            color: "#ffffff",
            borderRadius: "8px",
            textDecoration: "none",
          }}
        >
          Open PDF in New Tab
        </a>
      </div>
    </main>
  );
}
