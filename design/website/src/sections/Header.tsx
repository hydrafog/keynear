import { Moon, Sun } from 'lucide-react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { KeynearIcon } from '../components/KeynearIcon';
import { SLIDES } from '../data/site';

export interface HeaderProps {
  darkMode: boolean;
  activeSlide: number;
  onToggleTheme: () => void;
  onSelectSlide: (index: number) => void;
}

const ACCORDION_DURATION_MS = 820;
const ACCORDION_EASING = 'cubic-bezier(0.42, 0, 0.28, 1)';

export function Header({ darkMode, activeSlide, onToggleTheme, onSelectSlide }: HeaderProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pillRef = useRef<HTMLSpanElement | null>(null);
  const prevBoxRef = useRef<{ x: number; width: number } | null>(null);
  const animRef = useRef<Animation | null>(null);
  const [indicator, setIndicator] = useState({ x: 0, width: 0, ready: false });

  const applyPill = useCallback((animate: boolean) => {
    const activeTab = tabRefs.current[activeSlide];
    if (!activeTab) return;
    const next = { x: activeTab.offsetLeft, width: activeTab.offsetWidth };
    const prev = prevBoxRef.current;
    prevBoxRef.current = next;
    setIndicator({ x: next.x, width: next.width, ready: true });

    const pill = pillRef.current;
    if (!animate || !prev || !pill || typeof pill.animate !== 'function') return;
    if (prev.x === next.x && prev.width === next.width) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    animRef.current?.cancel();

    const movingRight = next.x > prev.x;
    const distance = Math.abs(next.x - prev.x);
    const leadShift = distance * 0.12;

    const midX = movingRight ? prev.x + leadShift : next.x;
    const midRight = movingRight
      ? next.x + next.width
      : prev.x + prev.width - leadShift;
    const midWidth = Math.max(next.width, midRight - midX);

    animRef.current = pill.animate(
      [
        {
          transform: `translate3d(${prev.x}px, 0, 0)`,
          width: `${prev.width}px`,
        },
        {
          offset: 0.45,
          transform: `translate3d(${midX}px, 0, 0)`,
          width: `${midWidth}px`,
        },
        {
          transform: `translate3d(${next.x}px, 0, 0)`,
          width: `${next.width}px`,
        },
      ],
      {
        duration: ACCORDION_DURATION_MS,
        easing: ACCORDION_EASING,
      },
    );
  }, [activeSlide]);

  useLayoutEffect(() => {
    applyPill(true);
  }, [applyPill]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => applyPill(false));
    observer.observe(track);
    return () => observer.disconnect();
  }, [applyPill]);

  return (
    <header className="kn-nav-bar kn-header-in relative shrink-0">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-6 sm:px-6 lg:px-8">
        <a
          href="#main-content"
          onClick={(e) => {
            e.preventDefault();
            onSelectSlide(0);
          }}
          className="kn-interactive group flex shrink-0 items-center gap-2.5 rounded-xl py-1 pr-2 text-lg font-extrabold tracking-tight"
        >
          <KeynearIcon
            size={32}
            className="kn-accent-text transition-transform duration-500 group-hover:scale-105"
          />
          <span>Keynear</span>
        </a>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            data-dark={darkMode ? 'true' : 'false'}
            className="kn-theme-btn kn-btn-tonal kn-interactive kn-press relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl"
          >
            <Sun
              className="kn-theme-swap kn-theme-sun absolute h-4 w-4"
              aria-hidden="true"
            />
            <Moon
              className="kn-theme-swap kn-theme-moon absolute h-4 w-4"
              aria-hidden="true"
            />
          </button>

          <div
            ref={trackRef}
            role="tablist"
            aria-label="Page sections"
            className="kn-surface relative inline-flex items-center rounded-full p-1"
          >
            <span
              ref={pillRef}
              aria-hidden="true"
              className="kn-seg-indicator kn-accent-tonal pointer-events-none absolute bottom-1 top-1 left-0 rounded-full"
              style={{
                width: `${indicator.width}px`,
                transform: `translate3d(${indicator.x}px, 0, 0)`,
                opacity: indicator.ready ? 1 : 0,
              }}
            />
            {SLIDES.map((slide, idx) => {
              const active = activeSlide === slide.index;
              return (
                <button
                  key={slide.id}
                  ref={(node) => {
                    tabRefs.current[idx] = node;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectSlide(slide.index)}
                  className={`kn-interactive relative z-10 inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-bold transition-colors duration-300 sm:px-3.5 ${
                    active ? 'kn-seg-active-text' : 'kn-text-muted hover:kn-text-primary'
                  }`}
                >
                  <span className="font-mono tabular-nums">{slide.step}</span>
                  <span className="hidden sm:inline">{slide.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
