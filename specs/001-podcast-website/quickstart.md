# Quickstart: Modern Podcast Website (Static Next.js)

**Branch**: `001-podcast-website` | **Date**: 2026-06-18

## Prerequisites

- Node.js 20+ (LTS)
- npm (bundled with Node)
- Terminal access (bash/zsh/PowerShell)

## 1) Initialize Next.js Project

From the repository root:

```bash
npx create-next-app@latest . \
  --typescript \
  --eslint \
  --no-tailwind \
  --srcDir \
  --app
```

Select defaults for import alias and other prompts.

## 2) Configure Static Export

Edit `next.config.ts`:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
```

## 3) Create Mocked Data

Create `src/lib/episodes.ts`:

```ts
export type Episode = {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  episodeNumber: number;
  publishedAt: string;
  durationMinutes: number;
};

export const EPISODES: Episode[] = [
  {
    id: "1",
    slug: "the-pilot",
    episodeNumber: 1,
    title: "The Pilot",
    shortDescription: "Our first episode introducing the podcast.",
    description: "Welcome to our podcast! In this inaugural episode...",
    publishedAt: "2024-01-15",
    durationMinutes: 45,
  },
  // ... 19 more episodes
];

export const FEATURED_EPISODE_SLUG = "the-pilot";

export function getEpisodeBySlug(slug: string): Episode | undefined {
  return EPISODES.find(e => e.slug === slug);
}

export function getFeaturedEpisode(): Episode {
  const ep = getEpisodeBySlug(FEATURED_EPISODE_SLUG);
  if (!ep) throw new Error("Featured episode not found");
  return ep;
}

export function getEpisodeSlugs(): string[] {
  return EPISODES.map(e => e.slug);
}
```

Create `src/lib/faqs.ts`:

```ts
export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const FAQS: FaqItem[] = [
  {
    id: "1",
    question: "How often do new episodes release?",
    answer: "We release new episodes every Wednesday.",
  },
  // ... at least 4 more items
];
```

## 4) Build Core Routes

Create `src/app/layout.tsx` with shared navigation, `src/app/page.tsx` for landing, `src/app/episodes/page.tsx` for list, `src/app/episodes/[slug]/page.tsx` for detail, `src/app/about/page.tsx`, `src/app/faq/page.tsx`, and `src/app/not-found.tsx`.

## 5) Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## 6) Build Static Output

```bash
npm run build
```

Produces `out/` directory with static files.

## 7) Preview Static Build

```bash
npx serve@latest out
```

## 8) Manual Acceptance Testing

Using the spec's **Review & Acceptance Checklist**:

1. **Landing**: Exactly 1 featured episode visible with CTA.
2. **Featured CTA**: Links to correct episode detail page.
3. **Episodes**: Exactly 20 episodes listed.
4. **Episode details**: Open 2+ episodes; confirm title + description render.
5. **About**: Readable content.
6. **FAQ**: At least 5 Q&A items.
7. **Navigation**: All main pages reachable from header nav.
8. **Links**: Spot-check episodes and nav links; no broken links.
9. **Non-existent episode**: Navigate to `/episodes/bogus-slug/` → friendly not-found.
10. **Keyboard**: Use `Tab` to navigate; verify all interactive elements are reachable and operable.
11. **Page titles**: Browser tabs show descriptive titles for each page.
12. **Images**: Spot-check at least one non-decorative image has meaningful `alt` text.
13. **Responsive**: Test on desktop and mobile viewport sizes.
