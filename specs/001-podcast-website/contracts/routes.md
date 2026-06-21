# Route Contracts: Modern Podcast Website

**Branch**: `001-podcast-website` | **Date**: 2026-06-18

## `GET /`

**Name**: Landing Page

**Purpose**: Introduce the podcast and feature one episode.

**Must render**:
- Podcast name and tagline
- Exactly 1 featured episode:
  - Title
  - Short description
  - Call-to-action link to `/episodes/{featuredSlug}/`
- Navigation menu with links to Episodes, About, FAQ

**Accessibility**: Heading hierarchy, clear focus, link text is meaningful.

---

## `GET /episodes`

**Name**: Episodes Index

**Purpose**: List all 20 episodes.

**Must render**:
- Page title: "Episodes"
- Exactly 20 episodes, each showing:
  - Episode number (if available)
  - Title
  - Short description
  - Link to `/episodes/{slug}/`
- Navigation menu

**Edge cases**:
- Long titles/descriptions must wrap and remain readable.

---

## `GET /episodes/{slug}`

**Name**: Episode Detail

**Route param**: `slug` (one of the 20 known episode slugs)

**Must render**:
- Page title: Episode title (via `generateMetadata`)
- Episode number (if available)
- Episode title
- Full description
- Published date (if available)
- Duration (if available)
- Artwork with meaningful alt text (if present)
- Navigation menu

**Static generation**:
- `generateStaticParams()` returns all 20 slugs at build time.
- Only 20 pages are emitted; no runtime fallback.

**Unknown slug behavior**:
- Call `notFound()` during rendering.
- User sees the exported `not-found.tsx` page.

---

## `GET /about`

**Name**: About Page

**Purpose**: Describe the podcast.

**Must render**:
- Page title: "About"
- Podcast description/mission
- Navigation menu

---

## `GET /faq`

**Name**: FAQ Page

**Purpose**: Answer common questions.

**Must render**:
- Page title: "FAQ"
- At least 5 question-and-answer pairs
- Navigation menu

**Accessibility**: If using collapsible UI, must be keyboard-operable; static Q&A is acceptable.

---

## `GET /404` (exported)

**Name**: Not Found

**Purpose**: User-friendly outcome for invalid routes.

**Must render**:
- Clear "page not found" message
- Link back to landing page or episodes list
- Navigation menu (optional but recommended)

---

## Navigation Contract (Global)

**Must exist on all pages**:
- Header with consistent styling
- Links to:
  - Landing (`/`)
  - Episodes (`/episodes`)
  - About (`/about`)
  - FAQ (`/faq`)
- All links must be real `<a>` elements (keyboard-operable, no JS required)

---

## Page Title Contract

Each route must set a descriptive `<title>` (via Next.js `metadata`):

| Route | Title Example |
|-------|---------------|
| `/` | "Podcast" or show name |
| `/episodes` | "Episodes" |
| `/episodes/{slug}` | "{Episode Title}" |
| `/about` | "About" |
| `/faq` | "FAQ" |
| `/404` | "Not Found" |

---

## Data Dependencies

| Route | Data Required |
|-------|---------------|
| `/` | `FEATURED_EPISODE_SLUG`, `EPISODES` |
| `/episodes` | `EPISODES` (all 20) |
| `/episodes/{slug}` | `EPISODES` (for `generateStaticParams` and detail lookup) |
| `/about` | Static content (e.g., `aboutText`) |
| `/faq` | `FAQS` (≥5 items) |

---

## Link Integrity Contract

- All internal links must resolve to an existing route.
- Featured episode CTA on landing must link to a valid episode.
- All episode list items must link to valid episode detail pages.
- No broken links on spot-check across pages.
