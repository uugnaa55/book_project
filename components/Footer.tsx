
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#0f172a",
        color: "#ffffff",
        padding: "30px 20px",
        marginTop: "auto",
        textAlign: "center",
      }}
    >
      <p style={{ fontWeight: "bold", marginBottom: "10px" }}>
        📚 Book Library
      </p>

      <p
        style={{
          color: "#94a3b8",
          fontSize: "14px",
          marginBottom: "12px",
        }}
      >
        Discover, save and read your favorite books.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginBottom: "15px",
        }}
      >
        <Link href="/" style={{ color: "#cbd5e1" }}>
          Home
        </Link>

        <Link href="/wishlist" style={{ color: "#cbd5e1" }}>
          Wishlist
        </Link>

        <Link href="/about" style={{ color: "#cbd5e1" }}>
          About
        </Link>
      </div>

      <p style={{ color: "#64748b", fontSize: "12px" }}>
        © 2026 Book Library. Built with Next.js and TypeScript.
      </p>
    </footer>
  );
}
