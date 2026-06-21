# Implementation Plan: Modern Podcast Website

**Branch**: `001-podcast-website` | **Date**: 2026-06-18 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/001-podcast-website/spec.md`

## Summary

Build a sleek static podcast website using Next.js with static export. Landing page features exactly one mocked episode. Episodes index lists exactly 20 mocked episodes with individual detail pages. Also provide About and FAQ pages with consistent navigation, no broken links, and baseline accessibility (keyboard, semantic HTML, meaningful alt text).

## Technical Context

**Language/Version**: TypeScript (Node.js 20+ LTS)

**Primary Dependencies**: Next.js (App Router), React

**Storage**: N/A (mocked in-repo data files)

**Testing**: Manual acceptance checklist (no Playwright); optional `next lint`

**Target Platform**: Static file hosting (any CDN or static host)

**Project Type**: Static website (pre-rendered routes)

**Performance Goals**: Fast static loads; minimal client-side JavaScript

**Constraints**: Static export only, mocked data, deterministic builds, keyboard-accessible navigation, no external feed dependency

**Scale/Scope**: 5 primary pages + 20 episode detail pages, all mocked content

## Constitution Check

*GATE: Must pass before implementation.*

- **Static-first**: Use Next.js static export (`output: 'export'`) and pre-render all routes.
- **Keep it simple**: No CMS, no DB, no external feed, no extra pages beyond the spec.
- **Accessibility by default**: Semantic HTML, keyboard-operable links, visible focus, meaningful alt text.
- **Deterministic builds**: Featured episode is fixed (not random), mocked data is stable.

## Project Structure

### Documentation (this feature)

```text
specs/001-podcast-website/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── routes.md
└── checklists/
    └── requirements.md
```

### Source Code (repository root)

```text
package.json
next.config.ts
tsconfig.json

src/
├── app/
│   ├── layout.tsx                  # Shared layout + navigation
│   ├── page.tsx                    # Landing (featured episode)
│   ├── episodes/
│   │   ├── page.tsx                # Episodes list (20)
│   │   └── [slug]/
│   │       └── page.tsx            # Episode detail (static params)
│   ├── about/
│   │   └── page.tsx
│   ├── faq/
│   │   └── page.tsx
│   ├── not-found.tsx               # Friendly 404
│   └── globals.css
├── components/
│   ├── SiteHeader.tsx              # Consistent navigation
│   ├── EpisodeCard.tsx
│   └── Container.tsx
└── lib/
    ├── episodes.ts                 # Mocked 20 episodes + featured slug
    └── faqs.ts                     # At least 5 FAQ items

public/
└── images/                         # Optional artwork (relative URLs)
```

**Structure Decision**: Single Next.js app with App Router; static export ensures compatibility with simple static hosting.

## Implementation Phases

1. **Phase 1**: Initialize Next.js, configure static export, create mocked data (20 episodes + 5 FAQs).
2. **Phase 2**: Build shared layout, navigation, and styling.
3. **Phase 3**: Build landing page with exactly one featured episode linked to detail.
4. **Phase 4**: Build episodes list and static episode detail routes with `generateStaticParams`.
5. **Phase 5**: Build About and FAQ pages.
6. **Phase 6**: Validate all internal links, keyboard access, responsive layout, and edge cases (non-existent episode).

## Acceptance Coverage (Spec → Build)

- **FR-001 / SC-001**: Landing shows 1 featured episode + CTA link
- **FR-002 / SC-004**: Episodes list shows exactly 20
- **FR-003 / FR-004**: Episode detail pages (20 total) show title + description
- **FR-005**: About page with podcast description
- **FR-006**: FAQ page with ≥5 Q&A items
- **FR-007 / FR-008**: Consistent nav + no broken links
- **FR-011**: Descriptive page titles
- **FR-012 / SC-003**: Keyboard-only navigation works
- **FR-013**: Meaningful alt text on images
- **Edge case**: Unknown episode slug → friendly not-found
