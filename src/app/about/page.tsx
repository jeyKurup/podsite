import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about Podcast Hub and our mission",
};

export default function AboutPage() {
  return (
    <>
      <article style={{ maxWidth: "800px", margin: "2rem auto" }}>
        <h1>About Podcast Hub</h1>

        <section style={{ marginTop: "2rem" }}>
          <h2>Our Mission</h2>
          <p>
            Podcast Hub is dedicated to bringing you insightful conversations, expert knowledge, and
            engaging stories that inspire and educate. We believe in the power of audio to connect
            people across the world and to spark meaningful discussions about topics that matter.
          </p>
        </section>

        <section>
          <h2>What We Do</h2>
          <p>
            Each week, we release episodes featuring interviews with industry experts, deep dives
            into important topics, and curated content that explores the intersection of technology,
            business, and personal growth.
          </p>
          <p>
            Our podcast is free and available on all major platforms including Apple Podcasts,
            Spotify, Google Podcasts, and through our website. We're committed to making quality
            content accessible to everyone.
          </p>
        </section>

        <section>
          <h2>Our Story</h2>
          <p>
            Founded in 2024, Podcast Hub started with a simple goal: to create a platform for
            meaningful conversations and knowledge sharing. What began as a passion project has grown
            into a vibrant community of listeners and contributors.
          </p>
          <p>
            Today, we're proud to have over 20 episodes published with thousands of engaged listeners
            from around the world. We continue to grow and evolve based on feedback from our amazing
            community.
          </p>
        </section>

        <section>
          <h2>Get Involved</h2>
          <p>
            We love hearing from our listeners! If you have suggestions for episode topics, want to
            be a guest, or simply want to share your thoughts, please don't hesitate to reach out.
            You can contact us through:
          </p>
          <ul style={{ marginLeft: "2rem" }}>
            <li>Email: hello@podcasthub.com</li>
            <li>Twitter: @PodcastHub</li>
            <li>Contact form on this site</li>
          </ul>
        </section>

        <section>
          <h2>Support the Podcast</h2>
          <p>
            The best way to support Podcast Hub is to share episodes with friends, leave a review on
            your favorite podcast platform, and subscribe to get notified about new episodes. If you'd
            like to contribute financially, we also accept donations that help us continue creating
            quality content.
          </p>
        </section>
      </article>
    </>
  );
}
