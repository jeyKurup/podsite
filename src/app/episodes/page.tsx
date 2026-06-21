import type { Metadata } from "next";
import Link from "next/link";
import { EPISODES } from "@/lib/episodes";
import styles from "./episodes.module.css";

export const metadata: Metadata = {
  title: "Episodes",
  description: "Browse all podcast episodes",
};

export default function EpisodesPage() {
  return (
    <>
      <h1 style={{ marginTop: "2rem", marginBottom: "1rem" }}>All Episodes</h1>
      <p style={{ marginBottom: "2rem", color: "var(--color-secondary)" }}>
        Explore all {EPISODES.length} episodes of our podcast
      </p>

      <div className={styles.episodeGrid}>
        {EPISODES.map((episode) => (
          <article key={episode.id} className={styles.episodeCard}>
            <h3>
              <Link href={`/episodes/${episode.slug}/`}>{episode.title}</Link>
            </h3>
            <p className={styles.episodeMeta}>
              Episode {episode.episodeNumber} • {episode.durationMinutes} min • {episode.publishedAt}
            </p>
            <p className={styles.episodeDescription}>{episode.shortDescription}</p>
            <Link href={`/episodes/${episode.slug}/`} className={styles.readMore}>
              Read More →
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
