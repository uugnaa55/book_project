
import Link from "next/link";

export default function AboutPage() {
  return (
    <main
      style={{
        minHeight: "70vh",
        padding: "60px 20px",
        backgroundColor: "#f1f5f9",
      }}
    >
      <div
        style={{
          maxWidth: "850px",
          margin: "0 auto",
          backgroundColor: "#ffffff",
          padding: "40px",
          borderRadius: "16px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
        }}
      >
        <h1
          style={{
            fontSize: "36px",
            fontWeight: "bold",
            color: "#0f172a",
            marginBottom: "20px",
          }}
        >
          About Book Library
        </h1>

        <p
          style={{
            color: "#475569",
            lineHeight: "1.9",
            marginBottom: "20px",
          }}
        >
          Book Library is a student project developed
          using Next.js and TypeScript. It allows users
          to explore books, search by title or author,
          view book details, save favorites, rate books,
          and read available PDF documents.
        </p>

        <h2
          style={{
            fontSize: "24px",
            fontWeight: "bold",
            color: "#0f172a",
            marginBottom: "15px",
          }}
        >
          Features
        </h2>

        <ul
          style={{
            color: "#475569",
            lineHeight: "2",
            paddingLeft: "24px",
            marginBottom: "25px",
          }}
        >
          <li>20-book catalog</li>
          <li>Book search and pagination</li>
          <li>Book details pages</li>
          <li>Demo login and registration</li>
          <li>Wishlist and rating system</li>
          <li>PDF reader</li>
          <li>Responsive design</li>
        </ul>

        <Link
          href="/"
          style={{
            display: "inline-block",
            backgroundColor: "#2563eb",
            color: "#ffffff",
            padding: "12px 20px",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Explore Books
        </Link>
      </div>
    </main>
  );
}
