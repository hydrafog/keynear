import { LINKS, VERSION } from '../data/site';

const LINK_CLASS =
  'kn-interactive rounded-lg py-1 underline-offset-4 transition-colors hover:underline hover:kn-text-primary';

export function Footer() {
  return (
    <footer className="kn-footer-in relative z-20 shrink-0 pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-3 text-sm font-semibold kn-text-muted sm:py-4 lg:px-8">
        <a
          href={LINKS.currentRelease}
          target="_blank"
          rel="noreferrer"
          aria-label={`Keynear release ${VERSION}`}
          className={`${LINK_CLASS} font-mono tabular-nums`}
        >
          v{VERSION}
        </a>

        <div className="flex flex-wrap items-center justify-end gap-x-6 gap-y-1">
          <a href={LINKS.github} target="_blank" rel="noreferrer" className={LINK_CLASS}>
            GitHub repository
          </a>
          <a href={LINKS.issues} target="_blank" rel="noreferrer" className={LINK_CLASS}>
            Report an issue
          </a>
        </div>
      </div>
    </footer>
  );
}
