import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Not Found",
  description: "The page you requested was not found",
};

export default function NotFound() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "4rem 0",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>404</h1>
      <h2 style={{ marginBottom: "1rem" }}>Page Not Found</h2>
      <p style={{ marginBottom: "2rem", color: "var(--color-secondary)", fontSize: "1.1rem" }}>
        Sorry, the page you're looking for doesn't exist or has been moved.
      </p>
      <Link href="/">
        <button>Return Home</button>
      </Link>
      <div style={{ marginTop: "2rem" }}>
        <Link href="/episodes/" style={{ marginRight: "2rem" }}>
          Browse Episodes
        </Link>
        <Link href="/about/">Learn More</Link>
      </div>
    </div>
  );
}
