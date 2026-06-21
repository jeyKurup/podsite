# Data Model: Modern Podcast Website

**Branch**: `001-podcast-website` | **Date**: 2026-06-18

## Episode

Represents a single mocked podcast episode.

### Required Fields

| Field | Type | Notes |
|-------|------|-------|
| `id` | string | Stable unique identifier |
| `slug` | string | URL-safe, unique; used in routes like `/episodes/{slug}` |
| `title` | string | Episode display name |
| `description` | string | Full episode summary for detail page |
| `shortDescription` | string | Brief teaser for list/card views |

### Optional Fields

| Field | Type | Notes |
|-------|------|-------|
| `episodeNumber` | number | Display number (1..20) |
| `publishedAt` | string | ISO date (YYYY-MM-DD) or display date |
| `durationMinutes` | number | Episode length |
| `artwork` | object | `{ src: string; alt: string }` for cover image |

### TypeScript Shape

```ts
export type Episode = {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  episodeNumber?: number;
  publishedAt?: string;
  durationMinutes?: number;
  artwork?: { src: string; alt: string };
};
```

### Invariants

- Exactly **20** episodes in `EPISODES` array.
- Every `slug` is unique.
- `FEATURED_EPISODE_SLUG` must match one of the 20 episode slugs.
- Title and description are non-empty.

## FAQ Item

Represents one question-and-answer pair on the FAQ page.

### Fields

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `id` | string | yes | Unique identifier |
| `question` | string | yes | FAQ question text |
| `answer` | string | yes | FAQ answer text |

### TypeScript Shape

```ts
export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};
```

### Invariants

- At least **5** items in `FAQS` array.
- Question and answer are non-empty.

## Site Content

Static copy for pages like About; can be defined as inline constants or exported from `src/lib/content.ts`.

### Key Strings

| Key | Type | Usage |
|-----|------|-------|
| `showName` | string | Podcast name for landing, header, page titles |
| `tagline` | string | Landing page tagline/summary |
| `aboutText` | string | About page body content |

## Data Locations

- **Episodes**: `src/lib/episodes.ts`
  - Export: `export const EPISODES: Episode[] = [...]` (20 items)
  - Export: `export const FEATURED_EPISODE_SLUG = "..."`
  - Helper: `export function getEpisodeBySlug(slug: string): Episode | undefined`
  - Helper: `export function getFeaturedEpisode(): Episode`

- **FAQs**: `src/lib/faqs.ts`
  - Export: `export const FAQS: FaqItem[] = [...]` (≥5 items)

## Validation Rules (Build-Time)

Enforce these in TypeScript or test setup to ensure data integrity:

```ts
// Exactly 20 episodes
console.assert(EPISODES.length === 20, "Must have exactly 20 episodes");

// Unique slugs
const slugSet = new Set(EPISODES.map(e => e.slug));
console.assert(slugSet.size === 20, "All episode slugs must be unique");

// Featured episode exists
const featured = EPISODES.find(e => e.slug === FEATURED_EPISODE_SLUG);
console.assert(featured, "Featured episode slug must exist in EPISODES");

// At least 5 FAQs
console.assert(FAQS.length >= 5, "Must have at least 5 FAQ items");
```

## Display Rules

- **Landing**: Show featured episode via `getFeaturedEpisode()`.
- **Episodes list**: Display `EPISODES` in order (e.g., newest first or by episode number).
- **Episode detail**: Render episode by slug; unknown slug → `notFound()`.
