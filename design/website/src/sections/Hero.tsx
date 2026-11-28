import type { CSSProperties, PointerEvent } from 'react';
import { Fragment, useEffect, useRef, useState } from 'react';
import { Download } from 'lucide-react';
import { ProximityHalo } from '../components/ProximityHalo';
import { ScreenshotFrame } from '../components/ScreenshotFrame';
import type { ThemeMode } from '../data/site';
import { LINKS, SCREENSHOTS } from '../data/site';

const HEADLINE_LINES = [
  ['Your', 'phone', 'and', 'Linux,'],
  ['working', 'as', 'one.'],
] as const;
const FLICK_THRESHOLD_PX = 56;
const MAX_TILT_DEG = 4;

function GitHubMark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

type KnDelayStyle = CSSProperties & {
  '--kn-delay'?: string;
};

type FrontCardStyle = CSSProperties & {
  '--kn-tilt-x'?: string;
  '--kn-tilt-y'?: string;
  '--kn-drag-x'?: string;
  '--kn-drag-rot'?: string;
};

function delayStyle(ms: number): KnDelayStyle {
  return { '--kn-delay': `${ms}ms` };
}

type StackSlot = 'front' | 'right' | 'left';

function slotFor(index: number, activeIndex: number, total: number): StackSlot {
  const offset = (index - activeIndex + total) % total;
  if (offset === 0) return 'front';
  if (offset === 1) return 'right';
  return 'left';
}

export interface HeroProps {
  theme: ThemeMode;
  frontIndex: number;
  onSelectShot: (index: number, card: Element) => void;
}

export function Hero({ theme, frontIndex, onSelectShot }: HeroProps) {
  const [deckReady, setDeckReady] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [drag, setDrag] = useState<{ active: boolean; dx: number }>({ active: false, dx: 0 });
  const dragStartRef = useRef<{ x: number; pointerId: number } | null>(null);

  useEffect(() => {
    setTilt({ x: 0, y: 0 });
    setDrag({ active: false, dx: 0 });
  }, [frontIndex]);

  useEffect(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setDeckReady(true);
      return;
    }
    const timer = window.setTimeout(() => setDeckReady(true), 220);
    return () => window.clearTimeout(timer);
  }, []);

  const handleFrontPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const start = dragStartRef.current;
    if (start && start.pointerId === event.pointerId) {
      const dx = event.clientX - start.x;
      setDrag({ active: true, dx });
      return;
    }
    if (event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((-ny * 2 * MAX_TILT_DEG).toFixed(2)),
      y: Number((nx * 2 * MAX_TILT_DEG).toFixed(2)),
    });
  };

  const handleFrontPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    dragStartRef.current = { x: event.clientX, pointerId: event.pointerId };
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore synthetic events without active pointers.
    }
  };

  const finishDrag = (event: PointerEvent<HTMLButtonElement>, cancelled: boolean) => {
    const start = dragStartRef.current;
    if (!start || start.pointerId !== event.pointerId) return;
    dragStartRef.current = null;
    const dx = event.clientX - start.x;
    setDrag({ active: false, dx: 0 });
    setTilt({ x: 0, y: 0 });
    event.currentTarget.blur();

    if (!cancelled && Math.abs(dx) >= FLICK_THRESHOLD_PX) {
      const step = dx < 0 ? 1 : -1;
      const nextIndex = (frontIndex + step + SCREENSHOTS.length) % SCREENSHOTS.length;
      onSelectShot(nextIndex, event.currentTarget);
    }
  };

  return (
    <section className="mx-auto flex min-h-full w-full max-w-6xl items-center px-6 pb-10 pt-3 sm:px-6 sm:py-6 lg:px-8">
      <div className="my-auto grid w-full items-center gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-7">
          <h1 className="kn-display" aria-label="Your phone and Linux, working as one.">
            {HEADLINE_LINES.map((line, lineIdx) => {
              const offset = lineIdx === 0 ? 0 : HEADLINE_LINES[0].length;
              return (
                <span key={lineIdx} className="block">
                  {line.map((word, wordIdx) => (
                    <Fragment key={`${word}-${wordIdx}`}>
                      <span className="kn-word-mask">
                        <span
                          className="kn-word-reveal"
                          style={delayStyle(80 + (offset + wordIdx) * 55)}
                        >
                          {word}
                        </span>
                      </span>
                      {wordIdx < line.length - 1 ? ' ' : ''}
                    </Fragment>
                  ))}
                </span>
              );
            })}
          </h1>

          <p
            className="kn-body kn-hero-in mt-3 max-w-[52ch] kn-text-secondary sm:mt-5"
            style={delayStyle(320)}
          >
            Share files, sync your clipboard, mirror notifications, hand off Bluetooth audio, and
            lock your desktop by proximity.
          </p>

          <div
            className="kn-cta-in mt-5 flex flex-nowrap items-center gap-2.5 sm:mt-8 sm:gap-3.5"
            style={delayStyle(480)}
          >
            <a
              href={LINKS.releases}
              target="_blank"
              rel="noreferrer"
              className="kn-download-btn kn-btn-primary kn-interactive kn-press inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-4 text-sm font-bold sm:min-h-[48px] sm:px-6"
            >
              <Download className="kn-download-arrow h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Download<span className="hidden sm:inline"> Keynear</span>
              </span>
            </a>

            <a
              href={LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="kn-btn-tonal kn-interactive kn-press inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-4 text-sm font-bold sm:min-h-[48px] sm:px-6"
            >
              <GitHubMark />
              <span>View source</span>
            </a>
          </div>
        </div>

        <figure
          className="kn-hero-in relative mx-auto w-full max-w-[162px] pb-7 pt-2 sm:max-w-[232px] sm:py-4 lg:col-span-5 lg:max-w-[248px]"
          style={delayStyle(180)}
        >
          <ProximityHalo />
          <div
            className="kn-hero-stack relative w-full"
            data-deck-ready={deckReady ? 'true' : 'false'}
          >
            {SCREENSHOTS.map((shot, idx) => {
              const slot = slotFor(idx, frontIndex, SCREENSHOTS.length);
              const isFront = slot === 'front';
              const frontStyle: FrontCardStyle | undefined = isFront
                ? {
                    '--kn-tilt-x': `${drag.active ? 0 : tilt.x}deg`,
                    '--kn-tilt-y': `${drag.active ? 0 : tilt.y}deg`,
                    '--kn-drag-x': `${drag.dx}px`,
                    '--kn-drag-rot': `${(drag.dx * 0.045).toFixed(2)}deg`,
                  }
                : undefined;

              return (
                <button
                  key={shot.id}
                  type="button"
                  data-slot={slot}
                  data-dragging={isFront && drag.active ? 'true' : 'false'}
                  aria-label={isFront ? `Keynear ${shot.label}` : `Show ${shot.label}`}
                  aria-pressed={isFront}
                  style={frontStyle}
                  onPointerDown={isFront ? handleFrontPointerDown : undefined}
                  onPointerMove={isFront ? handleFrontPointerMove : undefined}
                  onPointerUp={isFront ? (e) => finishDrag(e, false) : undefined}
                  onPointerCancel={isFront ? (e) => finishDrag(e, true) : undefined}
                  onPointerLeave={
                    isFront
                      ? () => {
                          if (!dragStartRef.current) setTilt({ x: 0, y: 0 });
                        }
                      : undefined
                  }
                  onClick={(event) => {
                    if (event.detail > 0) event.currentTarget.blur();
                    if (!isFront) onSelectShot(idx, event.currentTarget);
                  }}
                  className="kn-stack-card block w-full rounded-3xl p-0 text-left"
                >
                  <ScreenshotFrame
                    src={shot.src[theme]}
                    alt={`Keynear ${shot.label}`}
                    label={shot.label}
                    icon={shot.icon}
                  />
                </button>
              );
            })}
          </div>
        </figure>
      </div>
    </section>
  );
}
