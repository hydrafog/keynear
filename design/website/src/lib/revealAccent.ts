import { flushSync } from 'react-dom';

const REVEAL_DURATION_MS = 1800;
const REVEAL_EASING = 'cubic-bezier(0.45, 0.05, 0.55, 0.95)';
const THEME_DURATION_MS = 480;
const THEME_EASING = 'cubic-bezier(0.4, 0, 0.2, 1)';

export interface RevealOrigin {
  x: number;
  y: number;
}

export function originOf(element: Element): RevealOrigin {
  const rect = element.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

export function revealAccent(origin: RevealOrigin, update: () => void): void {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || typeof document.startViewTransition !== 'function') {
    update();
    return;
  }

  const radius = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y),
  );

  const transition = document.startViewTransition(() => {
    flushSync(update);
  });

  void transition.ready.then(() => {
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${origin.x}px ${origin.y}px)`,
          `circle(${radius}px at ${origin.x}px ${origin.y}px)`,
        ],
      },
      {
        duration: REVEAL_DURATION_MS,
        easing: REVEAL_EASING,
        pseudoElement: '::view-transition-new(root)',
      },
    );
  });
}

export function revealTheme(update: () => void): void {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || typeof document.startViewTransition !== 'function') {
    update();
    return;
  }

  const transition = document.startViewTransition(() => {
    flushSync(update);
  });

  void transition.ready.then(() => {
    document.documentElement.animate(
      {
        opacity: [0, 1],
      },
      {
        duration: THEME_DURATION_MS,
        easing: THEME_EASING,
        pseudoElement: '::view-transition-new(root)',
      },
    );
  });
}
