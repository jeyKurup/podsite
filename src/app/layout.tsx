import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Podcast Hub",
  description: "A sleek modern podcast website featuring the best episodes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main className="container">
          {children}
        </main>
        <footer style={{ textAlign: "center", padding: "2rem 0", borderTop: "1px solid var(--color-border)", marginTop: "4rem" }}>
          <p>&copy; 2024 Podcast Hub. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
