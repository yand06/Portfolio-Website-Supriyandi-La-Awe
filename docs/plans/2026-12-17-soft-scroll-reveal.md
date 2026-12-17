# Soft Scroll Reveal Motion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use subagent-driven-development (recommended) or executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make portfolio scroll-reveal animations feel softer with a "Soft rise + blur" treatment while keeping a gentle fade + small rise active even when the device reports `prefers-reduced-motion: reduce`.

**Architecture:** Pure CSS owns the reveal transitions in `src/index.css`. React components only toggle `.scroll-hidden*` / `.scroll-visible` classes through existing IntersectionObserver hooks. Conflicting Tailwind `transition-all duration-700` utilities are removed from animated wrappers, and stagger delays are capped at index 6.

**Tech Stack:** React 18, TypeScript, Vite 6, Tailwind CSS 3.4, CSS.

---

## File Structure

- Modify `src/index.css` — reveal initial/visible states, 90ms stagger delays, reduced-motion behavior.
- Modify `src/components/AnimatedSection.tsx` — remove conflicting transition utility classes.
- Modify `src/components/AnimatedGrid.tsx` — remove conflicting transition utility classes and cap delay index at 6.
- Modify `src/components/ProjectList.tsx` — remove conflicting transition utility classes.
- Modify `src/components/ProductList.tsx` — remove conflicting transition utility classes.
- Modify `src/components/CallToAction.tsx` — remove conflicting transition utility class.
- Docs already written: `docs/specs/2026-12-17-soft-scroll-reveal-design.md`.

## Tasks

### Task 1: Update reveal motion CSS

**Files:**
- Modify: `src/index.css:130-247`

- [ ] **Step 1: Replace the reveal state block in `src/index.css`**

Replace the existing block from `/* Scroll Animation States */` through the end of `.scroll-hidden-scale { ... }` with this exact CSS:

```css
  /* Scroll Animation States */
  .scroll-hidden,
  .scroll-hidden-left,
  .scroll-hidden-right,
  .scroll-hidden-scale {
    opacity: 0;
    transform: translateY(14px);
    filter: blur(6px);
    transition: opacity 800ms cubic-bezier(0.16, 1, 0.3, 1),
      transform 800ms cubic-bezier(0.16, 1, 0.3, 1),
      filter 800ms cubic-bezier(0.16, 1, 0.3, 1);
  }

  .scroll-visible {
    opacity: 1;
    transform: translateY(0);
    filter: blur(0);
    transition: opacity 800ms cubic-bezier(0.16, 1, 0.3, 1),
      transform 800ms cubic-bezier(0.16, 1, 0.3, 1),
      filter 800ms cubic-bezier(0.16, 1, 0.3, 1);
  }
```

Keep the transition on `.scroll-visible` too; transitions only animate when both the old and new state define the transition property.

- [ ] **Step 2: Replace the stagger delay block**

Replace everything from the `/* Stagger animation delays using data attributes */` comment through the closing `}` of `@layer utilities` with:

```css
  /* Stagger animation delays using data attributes */
  .stagger-item[data-delay-index="0"] {
    transition-delay: 0ms;
  }

  .stagger-item[data-delay-index="1"] {
    transition-delay: 90ms;
  }

  .stagger-item[data-delay-index="2"] {
    transition-delay: 180ms;
  }

  .stagger-item[data-delay-index="3"] {
    transition-delay: 270ms;
  }

  .stagger-item[data-delay-index="4"] {
    transition-delay: 360ms;
  }

  .stagger-item[data-delay-index="5"] {
    transition-delay: 450ms;
  }

  .stagger-item[data-delay-index="6"] {
    transition-delay: 540ms;
  }
}
```

This removes the unused `.stagger-item-lg` rules and keeps the closing `}` of `@layer utilities`.

- [ ] **Step 3: Replace the reduced-motion media block**

Replace the entire `@media (prefers-reduced-motion: reduce) { ... }` block at the end of `src/index.css` with:

```css
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  .hover-lift,
  .hover-glow,
  .transition-smooth {
    transition: none;
  }

  .scroll-hidden,
  .scroll-hidden-left,
  .scroll-hidden-right,
  .scroll-hidden-scale {
    opacity: 0;
    transform: translateY(6px);
    filter: none;
    transition: opacity 500ms ease-out, transform 500ms ease-out;
  }

  .scroll-visible {
    opacity: 1;
    transform: translateY(0);
    filter: none;
    transition: opacity 500ms ease-out, transform 500ms ease-out;
  }

  .stagger-item[data-delay-index] {
    transition-delay: 0ms;
  }
}
```

The hover rules come before the scroll rules so the 500ms reveal transition still wins on cards that also carry `hover-lift` or `hover-glow`. `.stagger-item[data-delay-index]` has the same specificity as the per-index stagger rules and appears later in the file, so the `0ms` override wins under reduced motion.

### Task 2: Remove conflicting utilities from animated components

**Files:**
- Modify: `src/components/AnimatedSection.tsx:28-34`
- Modify: `src/components/AnimatedGrid.tsx:22-32`
- Modify: `src/components/ProjectList.tsx:13-22,38-43`
- Modify: `src/components/ProductList.tsx:12-20,29-34`
- Modify: `src/components/CallToAction.tsx:42-45`

- [ ] **Step 1: Edit `src/components/AnimatedSection.tsx`**

Replace the return block with:

```tsx
  return (
    <div ref={ref} className={`${animationClass} ${className}`}>
      {children}
    </div>
  );
```

- [ ] **Step 2: Edit `src/components/AnimatedGrid.tsx`**

Replace the return block with:

```tsx
  return (
    <div
      ref={ref}
      data-delay-index={Math.min(index, 6)}
      onClick={onClick} // Tambahkan ini
      className={`stagger-item ${
        isVisible ? "scroll-visible" : "scroll-hidden-scale"
      } ${onClick ? "cursor-pointer" : ""} ${className}`} // Tambahkan cursor
    >
      {children}
    </div>
  );
```

- [ ] **Step 3: Edit `src/components/ProjectList.tsx`**

In `AnimatedProjectItem`, replace the wrapper `<div>` class line:

```tsx
      className={`${
        projectAnimation.isVisible ? "scroll-visible" : "scroll-hidden-left"
      }`}
```

In the title wrapper, replace the class line:

```tsx
        className={`flex items-center justify-between mb-6 ${
          titleAnimation.isVisible ? "scroll-visible" : "scroll-hidden"
        }`}
```

- [ ] **Step 4: Edit `src/components/ProductList.tsx`**

In `AnimatedProductItem`, replace the wrapper `<div>` class line:

```tsx
      className={`${
        productAnimation.isVisible ? "scroll-visible" : "scroll-hidden-right"
      }`}
```

In the title wrapper, replace the class line:

```tsx
        className={`flex items-center justify-between mb-6 ${
          titleAnimation.isVisible ? "scroll-visible" : "scroll-hidden"
        }`}
```

- [ ] **Step 5: Edit `src/components/CallToAction.tsx`**

Separate the scroll-reveal wrapper from the tilted card so the inline tilt `transform` does not override the reveal transform. Replace the return block with:

```tsx
  return (
    <section id="contact" className="py-16 md:py-24">
      <div
        ref={ctaAnimation.elementRef}
        className={`${
          ctaAnimation.isVisible ? "scroll-visible" : "scroll-hidden-scale"
        }`}
      >
        <div
          ref={setRef}
          style={style}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 rounded-3xl p-8 md:p-12 text-center border border-border hover-glow"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Let's work together.
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-2 max-w-2xl mx-auto">
            Creating efficient and scalable web & backend solutions.
          </p>
          <p className="text-base text-foreground mb-8">
            <a
              href={`mailto:${email}`}
              className="underline decoration-primary/40 hover:decoration-primary underline-offset-4 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm"
            >
              {email}
            </a>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg"
            >
              <a href={`mailto:${email}`} className="min-h-[44px]">
                Email Me
              </a>
            </Button>
            <Button
              onClick={handleHireMe}
              size="lg"
              variant="outline"
              className="w-full sm:w-auto min-h-[44px]"
            >
              <img
                src={fastworkIconImg}
                alt="Fastwork"
                className="w-5 h-5 mr-2"
              />
              Get in Touch
            </Button>
            <Button
              onClick={handleCopyEmail}
              variant="secondary"
              className="w-full sm:w-auto min-h-[44px] bg-secondary hover:bg-secondary/80"
            >
              <Copy className="w-5 h-5 mr-2" />
              Copy Email
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
```

### Task 3: Verify and commit

**Files:**
- Test: browser checks against `http://localhost:5173` (Home and `/projects/1`).
- Commit: the six modified source files plus spec/plan docs.

- [ ] **Step 1: Run quality gates**

Run:

```powershell
npx eslint .
npx tsc --noEmit -p tsconfig.app.json
npm run build
```

Expected: eslint exits with only the 8 pre-existing `react-refresh/only-export-components` warnings (0 errors), `tsc` prints nothing, `vite build` completes with `✓ built in ...`.

- [ ] **Step 2: Verify normal mode in the browser**

Set viewport `1440x900`, emulate reduced motion to `no-preference`, open `http://localhost:5173`, and evaluate:

```js
(() => {
  const hidden = document.querySelector(
    ".scroll-hidden, .scroll-hidden-left, .scroll-hidden-right, .scroll-hidden-scale",
  );
  const cs = getComputedStyle(hidden);
  const stagger = document.querySelector(
    '.stagger-item[data-delay-index="1"]',
  );
  const maxIndex = Math.max(
    ...[...document.querySelectorAll(".stagger-item")].map((el) =>
      Number(el.dataset.delayIndex),
    ),
  );
  return {
    hiddenOpacity: cs.opacity,
    hiddenTransform: cs.transform,
    hiddenFilter: cs.filter,
    duration: cs.transitionDuration,
    easing: cs.transitionTimingFunction,
    staggerDelay: getComputedStyle(stagger).transitionDelay,
    maxIndex,
  };
})();
```

Expected: `hiddenOpacity: "0"`, `hiddenTransform` contains `matrix(1, 0, 0, 1, 0, 14)` (translateY 14px), `hiddenFilter: "blur(6px)"`, `duration: "0.8s"`, easing contains `cubic-bezier(0.16, 1, 0.3, 1)`, `staggerDelay: "0.09s"`, `maxIndex: 4` on Home (on `/projects/1` the capped max is `6`).

- [ ] **Step 3: Verify reduced-motion mode**

Emulate reduced motion to `reduce` (reload the page), then evaluate:

```js
(() => {
  const hidden = document.querySelector(
    ".scroll-hidden, .scroll-hidden-left, .scroll-hidden-right, .scroll-hidden-scale",
  );
  const cs = getComputedStyle(hidden);
  const stagger = document.querySelector(
    '.stagger-item[data-delay-index="1"]',
  );
  return {
    hiddenOpacity: cs.opacity,
    hiddenTransform: cs.transform,
    hiddenFilter: cs.filter,
    duration: cs.transitionDuration,
    staggerDelay: getComputedStyle(stagger).transitionDelay,
  };
})();
```

Expected: `hiddenOpacity: "0"`, `hiddenTransform` contains `matrix(1, 0, 0, 1, 0, 6)` (translateY 6px), `hiddenFilter: "none"`, `duration: "0.5s"`, `staggerDelay: "0s"`.

- [ ] **Step 4: Verify all reveal elements become visible**

In both normal and reduced-motion modes, scroll progressively through `/` and `/projects/1` (jumping straight to the bottom skips middle sections for IntersectionObserver) and evaluate:

```js
(async () => {
  const root = document.documentElement;
  root.style.scrollBehavior = "auto";
  const step = window.innerHeight * 0.6;
  for (let y = 0; y <= root.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 220));
  }
  window.scrollTo(0, root.scrollHeight);
  await new Promise((r) => setTimeout(r, 1400));
  return {
    remainingHidden: document.querySelectorAll(
      ".scroll-hidden, .scroll-hidden-left, .scroll-hidden-right, .scroll-hidden-scale",
    ).length,
    visible: [...document.querySelectorAll(".scroll-visible")].every((el) => {
      const cs = getComputedStyle(el);
      return cs.opacity === "1" && (cs.filter === "none" || cs.filter === "blur(0px)");
    }),
    overflowX:
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  };
})();
```

Expected: `remainingHidden: 0`, `visible: true`, `overflowX: false`.

- [ ] **Step 5: Commit**

```powershell
git add src/index.css src/components/AnimatedSection.tsx src/components/AnimatedGrid.tsx src/components/ProjectList.tsx src/components/ProductList.tsx src/components/CallToAction.tsx docs/specs/2026-12-17-soft-scroll-reveal-design.md docs/plans/2026-12-17-soft-scroll-reveal.md
git commit -m "[DEV] - SOFTEN SCROLL REVEAL MOTION"
```
