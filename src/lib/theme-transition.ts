interface RippleOrigin {
  x: number;
  y: number;
}

let cleanupTimer: number | undefined;

function spawnRippleRings() {
  document.querySelectorAll(".theme-ripple-layer").forEach((el) => el.remove());
  if (cleanupTimer) {
    window.clearTimeout(cleanupTimer);
  }

  const layer = document.createElement("div");
  layer.className = "theme-ripple-layer";
  layer.setAttribute("aria-hidden", "true");

  for (let i = 0; i < 2; i += 1) {
    const ring = document.createElement("span");
    ring.className = "theme-ripple-ring";
    layer.appendChild(ring);
  }

  document.body.appendChild(layer);
  cleanupTimer = window.setTimeout(() => layer.remove(), 1700);
}

export function playThemeTransition(applyTheme: () => void, origin: RippleOrigin) {
  const root = document.documentElement;

  const radius = Math.ceil(
    Math.hypot(
      Math.max(origin.x, window.innerWidth - origin.x),
      Math.max(origin.y, window.innerHeight - origin.y),
    ),
  );

  root.style.setProperty("--theme-switch-x", `${origin.x}px`);
  root.style.setProperty("--theme-switch-y", `${origin.y}px`);
  root.style.setProperty("--theme-switch-radius", `${radius}px`);

  if (typeof document.startViewTransition !== "function") {
    applyTheme();
    return;
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const transition = document.startViewTransition(() => {
    applyTheme();
  });

  if (prefersReducedMotion) {
    return;
  }

  transition.ready
    .then(() => {
      spawnRippleRings();
    })
    .catch(() => {
      // The browser may skip the transition; no ripple to render.
    });
}
