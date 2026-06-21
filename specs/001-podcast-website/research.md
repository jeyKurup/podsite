# Research: Modern Podcast Website (Static Next.js)

**Branch**: `001-podcast-website` | **Date**: 2026-06-18

## Decision: Next.js App Router with Static Export

**Choice**: Use Next.js App Router with static export (`output: 'export'`).

**Why**:
- Page-oriented routing aligns naturally with the spec (landing, episodes, about, FAQ, episode detail).
- Static generation supports deterministic pre-rendering of exactly 20 episode pages from mocked data.
- Built-in `generateStaticParams` for dynamic routes.
- Native `not-found()` + `not-found.tsx` for friendly 404 outcomes.
- No runtime server dependency = simple static hosting.

**Alternatives considered**:
- Plain HTML/CSS/JS: simpler but no reusable routing/templating structure for 20 detail pages.
- Pages Router (legacy): rejected to use modern Next.js defaults.
- Runtime CMS/feed: rejected because spec requires mocked data and no live feed.

## Decision: Local Mocked Data

**Choice**: Store all episode, FAQ, and content data in repo as TypeScript modules.

**Why**:
- Guarantees exactly 20 episodes on every build.
- Deterministic: no randomness, no time-dependent generation.
- No external dependencies or network calls.
- Easy to enforce invariants (featured episode must be one of the 20).

**Implementation**: 
- `src/lib/episodes.ts` exports `EPISODES: Episode[]` (20 items) + `FEATURED_EPISODE_SLUG: string`.
- `src/lib/faqs.ts` exports `FAQS: FaqItem[]` (≥5 items).

## Decision: Slug-Based Episode Routes

**Choice**: Use stable, human-readable slugs for episode URLs (e.g., `/episodes/the-pilot`).

**Why**:
- User-friendly URLs.
- Straightforward static generation via `generateStaticParams()`.
- Slug is defined once in mocked data and reused across landing, list, and detail.

## Accessibility Approach

**Baseline requirements from spec**:
- Keyboard-operable navigation and CTAs (use native `<a>` and `<button>` elements).
- Semantic HTML structure (landmarks: `header`, `nav`, `main`, `footer`).
- Meaningful `alt` text for non-decorative images.
- Visible focus styles.

**No JS frameworks required** for these baseline requirements; they're achievable with semantic HTML and CSS.

## Styling Strategy

**Choice**: CSS modules or global CSS (no Tailwind or other frameworks required for MVP).

**Why**:
- Keeps dependencies minimal (aligns with "Keep It Simple" principle).
- Achieves a "sleek" look through careful spacing, typography, and color choices.
- Responsive design via CSS Grid/Flexbox + media queries.

## Build and Deployment Notes

- **Build command**: `npm run build` produces static output in `out/` directory.
- **Determinism**: Use `npm ci` with committed lockfile; no environment secrets in build output.
- **No image optimization that requires runtime** (use relative URLs in `public/`).
