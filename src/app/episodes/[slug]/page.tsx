import { notFound } from "next/navigation";
import Link from "next/link";
import { getEpisodeBySlug, getEpisodeSlugs } from "@/lib/episodes";

export async function generateStaticParams() {
  const slugs = getEpisodeSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const episode = getEpisodeBySlug(slug);

  if (!episode) {
    return { title: "Episode Not Found" };
  }

  return {
    title: episode.title,
    description: episode.shortDescription,
  };
}

export default async function EpisodePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const episode = getEpisodeBySlug(slug);

  if (!episode) {
    notFound();
  }

  return (
    <>
      <article style={{ padding: "2rem 0", maxWidth: "800px", margin: "0 auto" }}>
        <div style={{ marginBottom: "1rem" }}>
          <Link href="/episodes/">← Back to Episodes</Link>
        </div>

        <h1>{episode.title}</h1>

        <div
          style={{
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
            color: "var(--color-secondary)",
            marginBottom: "2rem",
            fontSize: "0.95rem",
          }}
        >
          <span>Episode {episode.episodeNumber}</span>
          <span>•</span>
          <span>{episode.durationMinutes} minutes</span>
          <span>•</span>
          <span>{episode.publishedAt}</span>
        </div>

        <div
          style={{
            background: "var(--color-light)",
            padding: "1.5rem",
            borderRadius: "8px",
            marginBottom: "2rem",
            borderLeft: "4px solid var(--color-accent)",
          }}
        >
          <h2 style={{ marginTop: 0, marginBottom: "0.5rem", fontSize: "1rem" }}>
            Summary
          </h2>
          <p style={{ marginBottom: 0 }}>{episode.shortDescription}</p>
        </div>

        <section>
          <h2>Full Description</h2>
          <p style={{ whiteSpace: "pre-wrap" }}>{episode.description}</p>
        </section>

        <div style={{ marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid var(--color-border)" }}>
          <Link href="/episodes/">← Back to All Episodes</Link>
        </div>
      </article>
    </>
  );
}
