# Podsite Constitution
<!-- Minimal constitution for a static web app -->

## Core Principles

### I. Static-First
The product is a static web app: shipped as HTML/CSS/JS and static assets only.
No runtime server dependencies are introduced unless explicitly approved in the spec.

### II. Keep It Simple
Prefer the simplest implementation that meets the spec.
Avoid unnecessary frameworks, build steps, and dependencies.

### III. Accessibility By Default
Pages use semantic HTML, keyboard-friendly interaction, and sensible focus states.
Contrast and readable typography are treated as baseline quality, not polish.

### V. Deterministic Builds
Build outputs are reproducible from a clean checkout using documented commands.
Generated artifacts are not edited by hand.

## Constraints

- Source of truth is the repository (content, templates, assets).
- All user-facing routes must work on static hosting (no server rewrites assumed).
- Use relative URLs for assets/links unless the spec requires otherwise.
- Do not store secrets in the repo or ship secrets to the browser.

## Workflow

- Every change is small and reviewable.
- Run a local build/preview before merging.
- If adding JS behavior, ensure graceful degradation when JS is unavailable.

## Governance
<!-- Example: Constitution supersedes all other practices; Amendments require documentation, approval, migration plan -->

- This constitution is the default decision-maker when the spec/plan/tasks are silent.
- Amendments require updating this file in the same PR as the change that needs it.
- Violations must be explicitly called out and justified in the spec.

**Version**: 1.0.0 | **Ratified**: 2026-06-18 | **Last Amended**: 2026-06-18
