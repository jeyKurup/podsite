import Link from "next/link";
import { getFeaturedEpisode } from "@/lib/episodes";

export default function Home() {
  const featured = getFeaturedEpisode();

  return (
    <>
      <section style={{ textAlign: "center", padding: "4rem 0" }}>
        <h1>Welcome to Podcast Hub</h1>
        <p style={{ fontSize: "1.25rem", marginBottom: "2rem" }}>
          Explore insightful conversations and expert insights
        </p>
      </section>

      <section style={{ padding: "2rem 0" }}>
        <h2>Featured Episode</h2>
        <article
          style={{
            border: "1px solid var(--color-border)",
            padding: "2rem",
            borderRadius: "8px",
            marginTop: "1rem",
          }}
        >
          <h3>{featured.title}</h3>
          <p style={{ color: "var(--color-secondary)", marginBottom: "1rem" }}>
            Episode {featured.episodeNumber} • {featured.durationMinutes} minutes • {featured.publishedAt}
          </p>
          <p>{featured.shortDescription}</p>
          <Link href={`/episodes/${featured.slug}/`} style={{ display: "inline-block", marginTop: "1rem" }}>
            <button>Listen Now</button>
          </Link>
        </article>
      </section>
    </>
  );
}
