# Soft Scroll Reveal Motion Design

**Date:** 2026-12-17
**Status:** Approved (design), pending written-spec review

## Goal

Make scroll-reveal motion on the portfolio feel softer using a "Soft rise + blur" treatment, and keep a gentle version running for users whose device reports `prefers-reduced-motion: reduce` (currently the case on the owner's desktop, where all scroll animations were being disabled).

The change is limited to scroll-reveal and stagger animation on the Home page and project detail pages.

## Context

- Existing scroll reveal is implemented with `.scroll-hidden`, `.scroll-hidden-left`, `.scroll-hidden-right`, `.scroll-hidden-scale`, and `.scroll-visible` in `src/index.css`, driven by `AnimatedSection`, `AnimatedGrid`, `ProjectList`, `ProductList`, `CallToAction`, plus the `useInView` and `useScrollAnimation` hooks.
- A previous accessibility fix added a `prefers-reduced-motion: reduce` block that turned off all scroll animation. On the owner's desktop, the OS/browser reports `reduce`, so the motion disappeared there while it still ran on mobile.
- Decision: keep subtle motion for reduced-motion users (fade + very small rise) instead of disabling motion completely.
- Selected motion option: **B — Soft rise + blur**.
- Selected implementation approach: **Pure CSS refinement** (no new dependencies).
- Pages in scope: Home and project detail pages.

## Motion Specification

### Normal mode

Applies to every scroll-reveal element:

- Initial state: `opacity: 0`, `transform: translateY(14px)`, `filter: blur(6px)`.
- Revealed state: `opacity: 1`, `transform: translateY(0)`, `filter: blur(0)`.
- Duration: `800ms`.
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)`.
- Transitions cover `opacity`, `transform`, and `filter`.
- The reveal runs once per element when it first enters the viewport.
- The directional and scale variants (`.scroll-hidden-left`, `.scroll-hidden-right`, `.scroll-hidden-scale`) use the same Soft rise + blur visual state so all reveal elements feel consistent.

### Stagger

- Grid items use `90ms` increments by item index: `0ms`, `90ms`, `180ms`, `270ms`, `360ms`, `450ms`, `540ms`.
- Delay is capped at index 6 (`540ms`) so long lists do not feel slow.
- Project list and product list continue to reveal each row when it enters the viewport (no index-based stagger added).

### Reduced motion (`prefers-reduced-motion: reduce`)

- Initial state: `opacity: 0`, `transform: translateY(6px)`, no blur, no scale.
- Revealed state: `opacity: 1`, `transform: translateY(0)`.
- Duration: `500ms` with `ease-out`.
- Stagger delay: `0ms` for all items.
- No large motion (no rotation, parallax, or scale) is added.
- Existing reduced-motion suppression for hover transitions, glow, tilt, and smooth scrolling remains unchanged.

## Implementation Impact

### `src/index.css`

- Update `.scroll-hidden`, `.scroll-hidden-left`, `.scroll-hidden-right`, `.scroll-hidden-scale` to the Soft rise + blur initial state and 800ms transition.
- Update `.scroll-visible` to reset opacity, transform, and filter, and give it the same 800ms transition so the change animates when the state class swaps.
- Change `.stagger-item[data-delay-index]` delays from 100ms increments to 90ms increments for indices 0–6.
- Remove the unused `.stagger-item-lg` delay rules.
- Replace the reduced-motion override for `.scroll-hidden*` (currently `opacity: 1; transform: none; transition: none`) with the gentle fade + 6px rise, 500ms ease-out, and `transition-delay: 0ms` for `.stagger-item[data-delay-index]` (same specificity as the stagger rules so the override wins). The 500ms transition also applies to `.scroll-visible` in reduced-motion mode.
- Keep the existing reduced-motion rules that disable `hover-lift`, `hover-glow`, and `transition-smooth` transitions and smooth scrolling.

### `src/components/AnimatedSection.tsx`

- Remove Tailwind `transition-all duration-700` from the wrapper so the CSS reveal classes own the transition.
- Keep the existing `animationType` mapping to `.scroll-hidden` / `.scroll-visible`.

### `src/components/AnimatedGrid.tsx`

- Remove Tailwind `transition-all duration-700` from the wrapper.
- Set `data-delay-index={Math.min(index, 6)}` to cap stagger delay.
- Keep `onClick`/cursor behavior and `stagger-item` class.

### `src/components/ProjectList.tsx`, `src/components/ProductList.tsx`, `src/components/CallToAction.tsx`

- Remove Tailwind `transition-all duration-700` from wrappers that also use `.scroll-hidden-*` classes.
- Keep existing scroll classes (`scroll-hidden-left`, `scroll-hidden-right`, `scroll-hidden-scale`) which now map to the unified Soft rise + blur treatment.
- In `CallToAction.tsx`, separate the scroll-reveal wrapper from the tilted element: put `scroll-hidden-scale` / `scroll-visible` and `ctaAnimation.elementRef` on an outer `<div>`, and keep `useTilt` (`setRef`, inline transform, mouse handlers) plus `hover-glow` on an inner `<div>`. Without this split, the inline tilt `transform` overrides the reveal `translateY`.

### Unchanged

- `src/hooks/useInView.ts`
- `src/hooks/use-scroll-animation.tsx`
- `src/hooks/use-tilt.ts`
- Layout, content, hover styles, lightbox, routing, and the hidden Products section.

## Edge Cases and Resilience

- Elements already in the viewport on load switch straight to `.scroll-visible` via the existing IntersectionObserver flow.
- Every reveal element must end in `.scroll-visible` with full opacity, no transform, and `filter: blur(0)`; content must never stay dimmed or blurred.
- Toggling the OS reduced-motion setting updates styling automatically through the CSS media query, without a reload.
- The hidden Products section is unaffected.
- Blur is limited to the reveal state/transition and cleared on reveal; no permanent `will-change` is added.

## Verification

- Run `npm run lint`.
- Run `npx tsc --noEmit -p tsconfig.app.json`.
- Run `npm run build`.
- Check desktop 1440px and mobile 390px on `/` and `/projects/1`.
- Normal mode: verify initial `opacity: 0`, `translateY(14px)`, `blur(6px)`; computed transition duration `800ms`; easing `cubic-bezier(0.16, 1, 0.3, 1)`; stagger delays `90ms` steps capped at index 6.
- Reduced-motion mode (emulated): verify reveal still occurs with fade + `6px` rise, `500ms`, `filter: none`, `transition-delay: 0ms`.
- Confirm no horizontal overflow and every reveal element becomes visible after scrolling to the bottom.

## Out of Scope

- Hover card effects, 3D tilt, lightbox motion, nav/page transitions.
- New motion libraries or dependencies.
- Content, layout, or re-enabling the Products section.
