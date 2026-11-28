import type { CapabilityItem } from '../data/site';

export interface CapabilityArtProps {
  id: CapabilityItem['id'];
  alt: string;
}

function FilesArt({ alt }: { alt: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="363.7 97.3 220.0 138.0"
      role="img"
      aria-label={alt}
      className="kn-wf-art max-h-full max-w-full"
    >
      <defs>
        <filter id="wf-files-halo" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id="wf-files-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
        <linearGradient id="wf-files-frostedTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-glass-top-0)" stopOpacity="0.22" />
          <stop offset="55%" stopColor="var(--kn-art-glass-top-1)" stopOpacity="0.16" />
          <stop offset="100%" stopColor="var(--kn-art-glass-top-2)" stopOpacity="0.20" />
        </linearGradient>
        <linearGradient id="wf-files-frostedSide" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-glass-side-0)" stopOpacity="0.32" />
          <stop offset="100%" stopColor="var(--kn-art-glass-side-1)" stopOpacity="0.40" />
        </linearGradient>
        <linearGradient id="wf-files-frostedRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-glass-rim-0)" stopOpacity="0.78" />
          <stop offset="50%" stopColor="var(--kn-art-glass-rim-1)" stopOpacity="0.58" />
          <stop offset="100%" stopColor="var(--kn-art-glass-rim-0)" stopOpacity="0.70" />
        </linearGradient>
        <linearGradient id="wf-files-darkPlate" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-accent-dark)" stopOpacity="0.74" />
          <stop offset="100%" stopColor="var(--kn-art-accent-deepest)" stopOpacity="0.80" />
        </linearGradient>
        <linearGradient id="wf-files-accentTop" x1="10%" y1="10%" x2="90%" y2="90%">
          <stop offset="0%" stopColor="var(--kn-art-accent-hi)" stopOpacity="0.88" />
          <stop offset="55%" stopColor="var(--kn-art-accent-mid)" stopOpacity="0.80" />
          <stop offset="100%" stopColor="var(--kn-art-accent-deep)" stopOpacity="0.84" />
        </linearGradient>
        <linearGradient id="wf-files-accentSide" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-accent-deep)" stopOpacity="0.80" />
          <stop offset="100%" stopColor="var(--kn-art-accent-dark)" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="wf-files-accentRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-accent-rim)" stopOpacity="0.95" />
          <stop offset="50%" stopColor="var(--kn-art-accent-rim-mid)" stopOpacity="0.84" />
          <stop offset="100%" stopColor="var(--kn-art-accent-rim)" stopOpacity="0.92" />
        </linearGradient>
        <g id="wf-files-frostedCard">
          <rect x="-7" y="7" width="128" height="44" rx="8" fill="var(--kn-art-glass-ink)" fillOpacity="0.14" stroke="var(--kn-art-glass-stroke)" strokeOpacity="0.40" strokeWidth="1.1" />
          <path d="M 2.34 2.34A 8 8 0 0 0 0 8L 0 36A 8 8 0 0 0 8 44L 120 44A 8 8 0 0 0 125.66 41.66L 118.66 48.66A 8 8 0 0 1 113 51L 1 51A 8 8 0 0 1 -7 43L -7 15A 8 8 0 0 1 -4.66 9.34Z" fill="url(#wf-files-frostedSide)" stroke="var(--kn-art-glass-stroke)" strokeOpacity="0.54" strokeWidth="1" strokeLinejoin="round" />
          <rect x="0" y="0" width="128" height="44" rx="8" fill="url(#wf-files-frostedTop)" stroke="url(#wf-files-frostedRim)" strokeWidth="1.35" />
          <rect x="11" y="9" width="26" height="26" rx="5.5" fill="var(--kn-art-glass-ink)" fillOpacity="0.20" stroke="var(--kn-art-glass-stroke)" strokeOpacity="0.56" strokeWidth="1.15" />
          <rect x="46" y="13.5" width="52" height="4.8" rx="2.4" fill="var(--kn-art-glass-ink)" fillOpacity="0.56" />
          <rect x="46" y="24.5" width="35" height="4.8" rx="2.4" fill="var(--kn-art-glass-ink)" fillOpacity="0.42" />
          <circle cx="111.5" cy="14" r="5.5" fill="var(--kn-art-glass-ink)" fillOpacity="0.22" stroke="var(--kn-art-glass-stroke)" strokeOpacity="0.66" strokeWidth="1.1" />
          <path d="M 109.2 14.2 L 111 16 L 114.2 12.2" fill="none" stroke="var(--kn-art-glass-rim-0)" strokeOpacity="0.78" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </defs>
      <g transform="translate(367, 158) scale(0.88)">
        <g transform="matrix(0.866, -0.5, 0.866, 0.5, 0, 0)">
          <use href="#wf-files-frostedCard" x="0" y="0" />
          <g transform="translate(0, 54)">
            <rect x="-8" y="8" width="128" height="44" rx="8" fill="#07131c" fillOpacity="var(--kn-art-shadow-opacity)" filter="url(#wf-files-shadow)" />
            <path d="M 2.34 2.34A 8 8 0 0 0 0 8L 0 36A 8 8 0 0 0 8 44L 120 44A 8 8 0 0 0 125.66 41.66L 120.66 46.66A 8 8 0 0 1 115 49L 3 49A 8 8 0 0 1 -5 41L -5 13A 8 8 0 0 1 -2.66 7.34Z" fill="var(--kn-art-accent-deepest)" fillOpacity="0.82" stroke="var(--kn-art-accent-deep)" strokeOpacity="0.48" strokeWidth="1" />
            <rect x="0" y="0" width="128" height="44" rx="8" fill="url(#wf-files-darkPlate)" stroke="var(--kn-art-accent-mid)" strokeOpacity="0.52" strokeWidth="1.2" />
          </g>
          <use href="#wf-files-frostedCard" x="0" y="108" />
          <g transform="translate(14, 40)">
            <rect x="-6" y="6" width="128" height="44" rx="8" fill="var(--kn-art-accent-mid)" fillOpacity="0.24" filter="url(#wf-files-halo)" />
            <rect x="-7" y="7" width="128" height="44" rx="8" fill="var(--kn-art-accent-dark)" fillOpacity="0.24" stroke="var(--kn-art-accent-rim)" strokeOpacity="0.60" strokeWidth="1.1" />
            <path d="M 2.34 2.34A 8 8 0 0 0 0 8L 0 36A 8 8 0 0 0 8 44L 120 44A 8 8 0 0 0 125.66 41.66L 118.66 48.66A 8 8 0 0 1 113 51L 1 51A 8 8 0 0 1 -7 43L -7 15A 8 8 0 0 1 -4.66 9.34Z" fill="url(#wf-files-accentSide)" stroke="var(--kn-art-accent-rim)" strokeOpacity="0.82" strokeWidth="1.1" strokeLinejoin="round" />
            <rect x="0" y="0" width="128" height="44" rx="8" fill="url(#wf-files-accentTop)" stroke="url(#wf-files-accentRim)" strokeWidth="1.5" />
            <circle cx="25" cy="22" r="14" fill="var(--kn-art-accent-tint)" fillOpacity="0.18" stroke="var(--kn-art-accent-tint)" strokeOpacity="0.88" strokeWidth="1.35" />
            <path d="M 18 17.2Q 18 15.6 19.6 15.6L 23.4 15.6L 25.4 17.6L 30.8 17.6Q 32.2 17.6 32.2 19L 32.2 26.8Q 32.2 28.2 30.8 28.2L 19.6 28.2Q 18 28.2 18 26.6 Z" fill="var(--kn-art-accent-tint)" fillOpacity="0.22" stroke="var(--kn-art-accent-tint)" strokeOpacity="0.92" strokeWidth="1.3" strokeLinejoin="round" />
            <line x1="18.3" y1="20.2" x2="31.9" y2="20.2" stroke="var(--kn-art-accent-tint)" strokeOpacity="0.55" strokeWidth="0.95" />
            <rect x="47" y="13.5" width="64" height="5" rx="2.5" fill="var(--kn-art-accent-tint)" fillOpacity="0.86" />
            <rect x="47" y="24.5" width="40" height="5" rx="2.5" fill="var(--kn-art-accent-tint)" fillOpacity="0.68" />
          </g>
        </g>
      </g>
    </svg>
  );
}

function ClipboardArt({ alt }: { alt: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="65.7 402.0 205.7 141.7"
      role="img"
      aria-label={alt}
      className="kn-wf-art max-h-full max-w-full"
    >
      <defs>
        <filter id="wf-clip-halo" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id="wf-clip-subtle" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
        <filter id="wf-clip-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
        <linearGradient id="wf-clip-frostedTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-glass-top-0)" stopOpacity="0.22" />
          <stop offset="55%" stopColor="var(--kn-art-glass-top-1)" stopOpacity="0.16" />
          <stop offset="100%" stopColor="var(--kn-art-glass-top-2)" stopOpacity="0.20" />
        </linearGradient>
        <linearGradient id="wf-clip-frostedSide" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-glass-side-0)" stopOpacity="0.32" />
          <stop offset="100%" stopColor="var(--kn-art-glass-side-1)" stopOpacity="0.40" />
        </linearGradient>
        <linearGradient id="wf-clip-frostedRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-glass-rim-0)" stopOpacity="0.78" />
          <stop offset="50%" stopColor="var(--kn-art-glass-rim-1)" stopOpacity="0.58" />
          <stop offset="100%" stopColor="var(--kn-art-glass-rim-0)" stopOpacity="0.70" />
        </linearGradient>
        <linearGradient id="wf-clip-accentTop" x1="10%" y1="10%" x2="90%" y2="90%">
          <stop offset="0%" stopColor="var(--kn-art-accent-hi)" stopOpacity="0.88" />
          <stop offset="55%" stopColor="var(--kn-art-accent-mid)" stopOpacity="0.80" />
          <stop offset="100%" stopColor="var(--kn-art-accent-deep)" stopOpacity="0.84" />
        </linearGradient>
        <linearGradient id="wf-clip-accentSide" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-accent-deep)" stopOpacity="0.80" />
          <stop offset="100%" stopColor="var(--kn-art-accent-dark)" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="wf-clip-accentRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-accent-rim)" stopOpacity="0.95" />
          <stop offset="50%" stopColor="var(--kn-art-accent-rim-mid)" stopOpacity="0.84" />
          <stop offset="100%" stopColor="var(--kn-art-accent-rim)" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="wf-clip-secTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-sec-hi)" stopOpacity="0.90" />
          <stop offset="55%" stopColor="var(--kn-art-sec-mid)" stopOpacity="0.86" />
          <stop offset="100%" stopColor="var(--kn-art-sec-deep)" stopOpacity="0.90" />
        </linearGradient>
        <linearGradient id="wf-clip-secSide" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-sec-mid)" stopOpacity="0.88" />
          <stop offset="100%" stopColor="var(--kn-art-sec-dark)" stopOpacity="0.94" />
        </linearGradient>
        <linearGradient id="wf-clip-secRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-accent-rim)" stopOpacity="0.90" />
          <stop offset="100%" stopColor="var(--kn-art-sec-hi)" stopOpacity="0.75" />
        </linearGradient>
        <g id="wf-clip-tile">
          <rect x="-7" y="7" width="22" height="22" rx="3" fill="var(--kn-art-accent-dark)" fillOpacity="0.35" stroke="var(--kn-art-accent-rim)" strokeOpacity="0.46" strokeWidth="0.9" />
          <path d="M 0.88 0.88A 3 3 0 0 0 0 3L 0 19A 3 3 0 0 0 3 22L 19 22A 3 3 0 0 0 21.12 21.12L 14.12 28.12A 3 3 0 0 1 12 29L -4 29A 3 3 0 0 1 -7 26L -7 10A 3 3 0 0 1 -6.12 7.88Z" fill="url(#wf-clip-accentSide)" stroke="var(--kn-art-accent-rim)" strokeOpacity="0.68" strokeWidth="0.95" strokeLinejoin="round" />
          <line x1="2.2" y1="21.5" x2="-4.8" y2="28.5" stroke="var(--kn-art-accent-tint)" strokeOpacity="0.48" strokeWidth="0.85" />
          <rect x="0" y="0" width="22" height="22" rx="3" fill="url(#wf-clip-accentTop)" stroke="url(#wf-clip-accentRim)" strokeWidth="1.2" />
        </g>
        <path id="wf-clip-clamp" fillRule="evenodd" d="M 22 -1L 36 -1L 36 -5C 36 -13.5, 60 -13.5, 60 -5L 60 -1L 74 -1Q 78 -1 78 3L 78 13Q 78 17 74 17L 22 17Q 18 17 18 13L 18 3Q 18 -1 22 -1 ZM 48 -8.2A 4.2 4.2 0 1 0 48.01 -8.2 Z" />
      </defs>
      <g transform="translate(68, 473) scale(0.94)">
        <g transform="matrix(0.866, -0.5, 0.866, 0.5, 0, 0)">
          <g>
            <rect x="-7" y="7" width="96" height="128" rx="10" fill="var(--kn-art-glass-ink)" fillOpacity="0.16" stroke="var(--kn-art-glass-stroke)" strokeOpacity="0.42" strokeWidth="1.15" />
            <path d="M 2.93 2.93A 10 10 0 0 0 0 10L 0 118A 10 10 0 0 0 10 128L 86 128A 10 10 0 0 0 93.07 125.07L 86.07 132.07A 10 10 0 0 1 79 135L 3 135A 10 10 0 0 1 -7 125L -7 17A 10 10 0 0 1 -4.07 9.93Z" fill="url(#wf-clip-frostedSide)" stroke="var(--kn-art-glass-stroke)" strokeOpacity="0.56" strokeWidth="1.05" strokeLinejoin="round" />
            <rect x="0" y="0" width="96" height="128" rx="10" fill="url(#wf-clip-frostedTop)" stroke="url(#wf-clip-frostedRim)" strokeWidth="1.4" />
          </g>
          <g transform="translate(10, 14)">
            <rect x="-2" y="2" width="76" height="104" rx="5.5" fill="var(--kn-art-glass-ink)" fillOpacity="0.22" stroke="var(--kn-art-glass-stroke)" strokeOpacity="0.38" strokeWidth="0.9" />
            <rect x="0" y="0" width="76" height="104" rx="5.5" fill="var(--kn-art-glass-top-0)" fillOpacity="0.14" stroke="var(--kn-art-glass-stroke)" strokeOpacity="0.56" strokeWidth="1.15" />
            <rect x="16" y="34" width="60" height="46" rx="4" fill="#0a202b" fillOpacity="var(--kn-art-shadow-opacity)" filter="url(#wf-clip-shadow)" />
          </g>
          <g>
            <use href="#wf-clip-clamp" transform="translate(-2, 3)" fill="#0a1c29" fillOpacity="var(--kn-art-shadow-opacity)" filter="url(#wf-clip-subtle)" />
            <use href="#wf-clip-clamp" fill="url(#wf-clip-secSide)" stroke="var(--kn-art-sec-hi)" strokeOpacity="0.55" strokeWidth="1" />
            <path d="M 25 -8L 25 6Q 25 10 29 10L 81 10Q 85 10 85 6L 78 13Q 78 17 74 17L 22 17Q 18 17 18 13L 18 3Q 18 -1 22 -1 Z" fill="url(#wf-clip-secSide)" stroke="var(--kn-art-accent-rim)" strokeOpacity="0.65" strokeWidth="0.95" strokeLinejoin="round" />
            <path d="M 43 -12 C 43 -20.5, 67 -20.5, 67 -12 L 60 -5 C 60 -13.5, 36 -13.5, 36 -5 Z" fill="url(#wf-clip-secSide)" stroke="var(--kn-art-accent-rim)" strokeOpacity="0.55" strokeWidth="0.9" />
            <use href="#wf-clip-clamp" transform="translate(7, -7)" fill="url(#wf-clip-secTop)" stroke="url(#wf-clip-secRim)" strokeWidth="1.35" />
          </g>
          <g transform="translate(16, -16)">
            <rect x="24" y="44" width="126" height="48" rx="6" fill="var(--kn-art-accent-mid)" fillOpacity="0.18" filter="url(#wf-clip-halo)" />
            <use href="#wf-clip-tile" x="128" y="44" />
            <use href="#wf-clip-tile" x="102.5" y="44" />
            <use href="#wf-clip-tile" x="77" y="44" />
            <use href="#wf-clip-tile" x="51.5" y="44" />
            <use href="#wf-clip-tile" x="26" y="44" />
            <use href="#wf-clip-tile" x="128" y="69.5" />
            <use href="#wf-clip-tile" x="102.5" y="69.5" />
            <use href="#wf-clip-tile" x="77" y="69.5" />
            <use href="#wf-clip-tile" x="51.5" y="69.5" />
            <use href="#wf-clip-tile" x="26" y="69.5" />
          </g>
        </g>
      </g>
    </svg>
  );
}

function MediaArt({ alt }: { alt: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="359.7 404.7 227.7 144.3"
      role="img"
      aria-label={alt}
      className="kn-wf-art max-h-full max-w-full"
    >
      <defs>
        <filter id="wf-media-halo" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id="wf-media-subtle" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
        <filter id="wf-media-progress" x="-20%" y="-80%" width="140%" height="260%">
          <feGaussianBlur stdDeviation="2.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="wf-media-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
        <linearGradient id="wf-media-frostedTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-glass-top-0)" stopOpacity="0.22" />
          <stop offset="55%" stopColor="var(--kn-art-glass-top-1)" stopOpacity="0.16" />
          <stop offset="100%" stopColor="var(--kn-art-glass-top-2)" stopOpacity="0.20" />
        </linearGradient>
        <linearGradient id="wf-media-frostedSide" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-glass-side-0)" stopOpacity="0.32" />
          <stop offset="100%" stopColor="var(--kn-art-glass-side-1)" stopOpacity="0.40" />
        </linearGradient>
        <linearGradient id="wf-media-frostedRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-glass-rim-0)" stopOpacity="0.78" />
          <stop offset="50%" stopColor="var(--kn-art-glass-rim-1)" stopOpacity="0.58" />
          <stop offset="100%" stopColor="var(--kn-art-glass-rim-0)" stopOpacity="0.70" />
        </linearGradient>
        <linearGradient id="wf-media-accentTop" x1="10%" y1="10%" x2="90%" y2="90%">
          <stop offset="0%" stopColor="var(--kn-art-accent-hi)" stopOpacity="0.88" />
          <stop offset="55%" stopColor="var(--kn-art-accent-mid)" stopOpacity="0.80" />
          <stop offset="100%" stopColor="var(--kn-art-accent-deep)" stopOpacity="0.84" />
        </linearGradient>
        <linearGradient id="wf-media-accentSide" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-accent-deep)" stopOpacity="0.80" />
          <stop offset="100%" stopColor="var(--kn-art-accent-dark)" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="wf-media-accentRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-accent-rim)" stopOpacity="0.95" />
          <stop offset="50%" stopColor="var(--kn-art-accent-rim-mid)" stopOpacity="0.84" />
          <stop offset="100%" stopColor="var(--kn-art-accent-rim)" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="wf-media-secTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-sec-hi)" stopOpacity="0.90" />
          <stop offset="55%" stopColor="var(--kn-art-sec-mid)" stopOpacity="0.86" />
          <stop offset="100%" stopColor="var(--kn-art-sec-deep)" stopOpacity="0.90" />
        </linearGradient>
        <linearGradient id="wf-media-secSide" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-sec-mid)" stopOpacity="0.88" />
          <stop offset="100%" stopColor="var(--kn-art-sec-dark)" stopOpacity="0.94" />
        </linearGradient>
        <linearGradient id="wf-media-secRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-accent-rim)" stopOpacity="0.90" />
          <stop offset="100%" stopColor="var(--kn-art-sec-hi)" stopOpacity="0.75" />
        </linearGradient>
      </defs>
      <g transform="translate(366, 506) scale(0.92)">
        <g transform="matrix(0.866, -0.5, 0.866, 0.5, 0, 0)">
          <g>
            <rect x="-11" y="11" width="212" height="58" rx="10" fill="#060d12" fillOpacity="var(--kn-art-shadow-opacity)" filter="url(#wf-media-shadow)" />
            <rect x="-9" y="9" width="212" height="58" rx="10" fill="var(--kn-art-glass-ink)" fillOpacity="0.16" stroke="var(--kn-art-glass-stroke)" strokeOpacity="0.40" strokeWidth="1.15" />
            <path d="M 2.93 2.93A 10 10 0 0 0 0 10L 0 48A 10 10 0 0 0 10 58L 202 58A 10 10 0 0 0 209.07 55.07L 200.07 64.07A 10 10 0 0 1 193 67L 1 67A 10 10 0 0 1 -9 57L -9 19A 10 10 0 0 1 -6.07 11.93Z" fill="url(#wf-media-frostedSide)" stroke="var(--kn-art-glass-stroke)" strokeOpacity="0.58" strokeWidth="1.1" strokeLinejoin="round" />
            <rect x="0" y="0" width="212" height="58" rx="10" fill="url(#wf-media-frostedTop)" stroke="url(#wf-media-frostedRim)" strokeWidth="1.45" />
          </g>
          <g>
            <rect x="65" y="13.5" width="66" height="5.4" rx="2.7" fill="var(--kn-art-glass-ink)" fillOpacity="0.58" />
            <rect x="65" y="25" width="42" height="5.4" rx="2.7" fill="var(--kn-art-glass-ink)" fillOpacity="0.44" />
          </g>
          <g>
            <rect x="65" y="40.5" width="132" height="5.2" rx="2.6" fill="var(--kn-art-glass-ink)" fillOpacity="0.52" stroke="var(--kn-art-glass-stroke)" strokeOpacity="0.34" strokeWidth="0.7" />
            <rect x="65" y="40.5" width="72" height="5.2" rx="2.6" fill="var(--kn-art-accent-mid)" filter="url(#wf-media-progress)" />
            <rect x="65" y="40.5" width="72" height="5.2" rx="2.6" fill="var(--kn-art-accent-hi)" fillOpacity="0.92" />
          </g>
          <g fill="var(--kn-art-glass-ink)" fillOpacity="0.78">
            <rect x="153" y="20" width="2.4" height="10" rx="1" />
            <path d="M 156.2 25 L 163.5 20.4 Q 164.6 19.8 164.6 21.1 L 164.6 28.9 Q 164.6 30.2 163.5 29.6 Z" />
            <rect x="171.5" y="20" width="2.8" height="10" rx="1.1" />
            <rect x="176.7" y="20" width="2.8" height="10" rx="1.1" />
            <path d="M 193.8 25 L 186.5 20.4 Q 185.4 19.8 185.4 21.1 L 185.4 28.9 Q 185.4 30.2 186.5 29.6 Z" />
            <rect x="194.6" y="20" width="2.4" height="10" rx="1" />
          </g>
          <g transform="translate(10, 7)">
            <rect x="-2" y="2" width="44" height="44" rx="5" fill="var(--kn-art-accent-mid)" fillOpacity="0.28" filter="url(#wf-media-halo)" />
            <rect x="0" y="0" width="44" height="44" rx="5" fill="var(--kn-art-accent-dark)" fillOpacity="0.35" stroke="var(--kn-art-accent-rim)" strokeOpacity="0.56" strokeWidth="1" />
            <path d="M 7.46 -4.54A 5 5 0 0 0 6 -1L 6 33A 5 5 0 0 0 11 38L 45 38A 5 5 0 0 0 48.54 36.54L 42.54 42.54A 5 5 0 0 1 39 44L 5 44A 5 5 0 0 1 0 39L 0 5A 5 5 0 0 1 1.46 1.46Z" fill="url(#wf-media-accentSide)" stroke="var(--kn-art-accent-rim)" strokeOpacity="0.76" strokeWidth="1.05" strokeLinejoin="round" />
            <line x1="7.5" y1="36.8" x2="1.5" y2="42.8" stroke="var(--kn-art-accent-tint)" strokeOpacity="0.52" strokeWidth="0.95" />
            <rect x="6" y="-6" width="44" height="44" rx="5" fill="url(#wf-media-accentTop)" stroke="url(#wf-media-accentRim)" strokeWidth="1.45" />
          </g>
          <g transform="translate(148, -4)">
            <rect x="-2" y="3" width="44" height="18" rx="9" fill="#071624" fillOpacity="var(--kn-art-shadow-opacity)" filter="url(#wf-media-subtle)" />
            <rect x="0" y="0" width="44" height="18" rx="9" fill="var(--kn-art-sec-dark)" fillOpacity="0.45" stroke="var(--kn-art-sec-hi)" strokeOpacity="0.52" strokeWidth="1" />
            <path d="M 9.64 -4.36A 9 9 0 0 0 16 11L 42 11A 9 9 0 0 0 48.36 8.36L 41.36 15.36A 9 9 0 0 1 35 18L 9 18A 9 9 0 0 1 2.64 2.64Z" fill="url(#wf-media-secSide)" stroke="var(--kn-art-accent-rim)" strokeOpacity="0.68" strokeWidth="1.05" strokeLinejoin="round" />
            <rect x="7" y="-7" width="44" height="18" rx="9" fill="url(#wf-media-secTop)" stroke="url(#wf-media-secRim)" strokeWidth="1.4" />
            <line x1="16" y1="-2.5" x2="41" y2="-2.5" stroke="var(--kn-art-accent-tint)" strokeOpacity="0.40" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  );
}

function CallsArt({ alt }: { alt: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="64.0 56.7 181.0 223.3"
      role="img"
      aria-label={alt}
      className="kn-wf-art max-h-full max-w-full"
    >
      <defs>
        <filter id="wf-calls-glow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="3.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="wf-calls-subtle" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
        <filter id="wf-calls-socket" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
        <filter id="wf-calls-wave" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="wf-calls-accentRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-accent-rim)" stopOpacity="0.95" />
          <stop offset="50%" stopColor="var(--kn-art-accent-rim-mid)" stopOpacity="0.84" />
          <stop offset="100%" stopColor="var(--kn-art-accent-rim)" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="wf-calls-topFace" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="var(--kn-art-accent-hi)" stopOpacity="0.88" />
          <stop offset="55%" stopColor="var(--kn-art-accent-mid)" stopOpacity="0.82" />
          <stop offset="100%" stopColor="var(--kn-art-accent-deep)" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="wf-calls-frontFace" x1="10%" y1="5%" x2="90%" y2="95%">
          <stop offset="0%" stopColor="var(--kn-art-accent-mid)" stopOpacity="0.74" />
          <stop offset="45%" stopColor="var(--kn-art-accent-deep)" stopOpacity="0.70" />
          <stop offset="100%" stopColor="var(--kn-art-accent-dark)" stopOpacity="0.80" />
        </linearGradient>
        <linearGradient id="wf-calls-bevelTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-accent-hi)" stopOpacity="0.86" />
          <stop offset="100%" stopColor="var(--kn-art-accent-mid)" stopOpacity="0.78" />
        </linearGradient>
        <linearGradient id="wf-calls-bevelFront" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-accent-hi)" stopOpacity="0.82" />
          <stop offset="50%" stopColor="var(--kn-art-accent-mid)" stopOpacity="0.74" />
          <stop offset="100%" stopColor="var(--kn-art-accent-deep)" stopOpacity="0.84" />
        </linearGradient>
        <linearGradient id="wf-calls-rightFace" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-accent-deep)" stopOpacity="0.76" />
          <stop offset="100%" stopColor="var(--kn-art-accent-dark)" stopOpacity="0.84" />
        </linearGradient>
        <linearGradient id="wf-calls-keyholeWall" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-accent-hi)" />
          <stop offset="100%" stopColor="var(--kn-art-accent-deep)" />
        </linearGradient>
        <linearGradient id="wf-calls-keyholeDepth" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-accent-deepest)" />
          <stop offset="100%" stopColor="var(--kn-art-accent-dark)" />
        </linearGradient>
        <linearGradient id="wf-calls-shackleBase" x1="0%" y1="15%" x2="100%" y2="85%">
          <stop offset="0%" stopColor="var(--kn-art-metal-0)" />
          <stop offset="45%" stopColor="var(--kn-art-metal-1)" />
          <stop offset="80%" stopColor="var(--kn-art-metal-0)" />
          <stop offset="100%" stopColor="var(--kn-art-metal-2)" />
        </linearGradient>
        <linearGradient id="wf-calls-shackleSpec" x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor="#d6e4ee" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#b4c6d4" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#98adbd" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="wf-calls-shackleShadow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#475763" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#3a4a55" stopOpacity="0.75" />
        </linearGradient>
        <linearGradient id="wf-calls-keyBevel" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-metal-0)" />
          <stop offset="50%" stopColor="var(--kn-art-metal-1)" />
          <stop offset="100%" stopColor="var(--kn-art-metal-2)" />
        </linearGradient>
        <linearGradient id="wf-calls-keyFace" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-metal-1)" />
          <stop offset="55%" stopColor="var(--kn-art-metal-2)" />
          <stop offset="100%" stopColor="var(--kn-art-metal-3)" />
        </linearGradient>
        <linearGradient id="wf-calls-keyHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#b8cddc" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#87a1b3" stopOpacity="0.65" />
        </linearGradient>
        <linearGradient id="wf-calls-waveTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-sec-hi)" />
          <stop offset="100%" stopColor="var(--kn-art-sec-deep)" />
        </linearGradient>
        <linearGradient id="wf-calls-waveBottom" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--kn-art-sec-hi)" />
          <stop offset="100%" stopColor="var(--kn-art-sec-deep)" />
        </linearGradient>
        <path id="wf-calls-keyhole" d="M 118.5 157.5C 113 152.5, 113.8 141.8, 121.2 142.3C 128.8 142.8, 132.5 153.2, 127.2 161.2L 129.2 178.2Q 129.4 179.8 127.8 179L 117.6 173.2Q 116.2 172.3 116.5 170.6Z" />
        <clipPath id="wf-calls-keyholeClip">
          <use href="#wf-calls-keyhole" />
        </clipPath>
        <path id="wf-calls-shacklePath" d="M 114 93 L 114 52 C 114 16, 165 37, 165 77 L 165 117" />
        <mask id="wf-calls-shackleMask">
          <rect width="256" height="256" fill="black" />
          <use href="#wf-calls-shacklePath" fill="none" stroke="white" strokeWidth="17.5" strokeLinecap="round" />
        </mask>
      </defs>
      <g transform="translate(38, 38)">
        <g>
          <path d="M 113 78 Q 116 76 120 78 L 189 119 Q 192 121 194 125 L 197 132 Q 198 135 198 138 L 198 195 Q 198 199 194 201 L 176 212 Q 173 214 169 215 L 163 217 Q 158 218 154 215 L 87 176 Q 83 173 83 168 L 83 99 Q 83 95 87 93 Z" fill="var(--kn-art-accent-mid)" fillOpacity="0.18" filter="url(#wf-calls-glow)" />
          <g stroke="var(--kn-art-accent-tint)" strokeOpacity="0.22" strokeWidth="1.4" strokeLinecap="round" fill="none">
            <line x1="116" y1="78" x2="116" y2="154" />
            <line x1="116" y1="154" x2="85" y2="172" />
            <line x1="116" y1="154" x2="195" y2="199" />
          </g>
          <path d="M 174 148 L 198 134 L 198 195 Q 198 199 194 201 L 174 213 Z" fill="url(#wf-calls-rightFace)" />
          <path d="M 158 138 L 166 138 L 174 148 L 174 213 L 163 217 Q 160 217.6 158 217 Z" fill="url(#wf-calls-bevelFront)" />
          <path d="M 166 138 L 191 121 Q 193 122 194 125 L 198 134 L 174 148 Z" fill="url(#wf-calls-bevelTop)" />
          <path d="M 83 99 Q 83 96 85 95 L 158 138 L 158 217 Q 156 216.5 154 215 L 87 176 Q 83 173 83 168 Z" fill="url(#wf-calls-frontFace)" />
          <path d="M 85 95 Q 86 93.5 88 92.5 L 113 78 Q 116 76 120 78 L 189 119 Q 191 120 191 121 L 166 138 L 158 138 Z" fill="url(#wf-calls-topFace)" />
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 113 78 Q 116 76 120 78 L 189 119 Q 192 121 194 125 L 197 132 Q 198 135 198 138 L 198 195 Q 198 199 194 201 L 176 212 Q 173 214 169 215 L 163 217 Q 158 218 154 215 L 87 176 Q 83 173 83 168 L 83 99 Q 83 95 87 93 Z" stroke="url(#wf-calls-accentRim)" strokeWidth="1.8" />
            <path d="M 85 95 L 158 138 L 166 138 L 191 121" stroke="var(--kn-art-accent-tint)" strokeOpacity="0.72" strokeWidth="1.5" />
            <path d="M 166 138 L 174 148 L 198 134" stroke="var(--kn-art-accent-tint)" strokeOpacity="0.62" strokeWidth="1.35" />
            <line x1="158" y1="138" x2="158" y2="216" stroke="var(--kn-art-accent-tint)" strokeOpacity="0.65" strokeWidth="1.5" />
            <line x1="174" y1="148" x2="174" y2="212" stroke="var(--kn-art-accent-tint)" strokeOpacity="0.55" strokeWidth="1.3" />
          </g>
          <g>
            <use href="#wf-calls-keyhole" fill="url(#wf-calls-keyholeWall)" />
            <g clipPath="url(#wf-calls-keyholeClip)">
              <use href="#wf-calls-keyhole" transform="translate(3.4, -1.6)" fill="url(#wf-calls-keyholeDepth)" />
              <use href="#wf-calls-keyhole" transform="translate(3.4, -1.6)" fill="none" stroke="var(--kn-art-accent-dark)" strokeWidth="1" />
            </g>
            <use href="#wf-calls-keyhole" fill="none" stroke="var(--kn-art-accent-rim)" strokeWidth="1.5" strokeLinejoin="round" />
          </g>
        </g>
        <g>
          <ellipse cx="114" cy="94.5" rx="10" ry="5.5" fill="var(--kn-art-accent-deepest)" fillOpacity="0.75" filter="url(#wf-calls-socket)" />
          <ellipse cx="165" cy="118.5" rx="10" ry="5.5" fill="var(--kn-art-accent-deepest)" fillOpacity="0.72" filter="url(#wf-calls-socket)" />
          <ellipse cx="114" cy="94" rx="8.8" ry="4.5" fill="var(--kn-art-accent-dark)" fillOpacity="0.55" />
          <ellipse cx="165" cy="118" rx="8.8" ry="4.5" fill="var(--kn-art-accent-dark)" fillOpacity="0.55" />
          <g mask="url(#wf-calls-shackleMask)" opacity="0.88">
            <use href="#wf-calls-shacklePath" fill="none" stroke="url(#wf-calls-shackleBase)" strokeWidth="18" strokeLinecap="round" />
            <use href="#wf-calls-shacklePath" transform="translate(-4.2, 3.2)" fill="none" stroke="url(#wf-calls-shackleShadow)" strokeWidth="10" strokeLinecap="round" filter="url(#wf-calls-subtle)" />
            <use href="#wf-calls-shacklePath" transform="translate(3.2, -2.6)" fill="none" stroke="url(#wf-calls-shackleSpec)" strokeWidth="6.2" strokeLinecap="round" filter="url(#wf-calls-subtle)" />
            <use href="#wf-calls-shacklePath" transform="translate(1.2, -1.2)" fill="none" stroke="#dce8f2" strokeOpacity="0.32" strokeWidth="2.5" strokeLinecap="round" />
            <ellipse cx="114" cy="94" rx="9" ry="7" fill="var(--kn-art-accent-mid)" fillOpacity="0.28" filter="url(#wf-calls-socket)" />
            <ellipse cx="165" cy="118" rx="9" ry="7" fill="var(--kn-art-accent-mid)" fillOpacity="0.25" filter="url(#wf-calls-socket)" />
          </g>
          <path d="M 106 88 L 106 51 C 106 10, 173 33, 173 77 L 173 114" fill="none" stroke="var(--kn-art-glass-rim-0)" strokeOpacity="0.38" strokeWidth="1.2" strokeLinecap="round" />
        </g>
        <g fill="none" strokeLinecap="round" filter="url(#wf-calls-wave)">
          <path d="M 48 172 A 16 16 0 0 1 68 170" stroke="url(#wf-calls-waveTop)" strokeWidth="6.5" strokeOpacity="0.92" />
          <path d="M 39 163 A 27.5 27.5 0 0 1 74 162" stroke="url(#wf-calls-waveTop)" strokeWidth="6.8" strokeOpacity="0.88" />
          <path d="M 48 171 A 16 16 0 0 1 68 169" stroke="var(--kn-art-accent-hi)" strokeWidth="1.4" strokeOpacity="0.45" />
          <path d="M 39 162 A 27.5 27.5 0 0 1 74 161" stroke="var(--kn-art-accent-hi)" strokeWidth="1.4" strokeOpacity="0.4" />
          <path d="M 82 201 A 19 19 0 0 1 75 219" stroke="url(#wf-calls-waveBottom)" strokeWidth="6.5" strokeOpacity="0.92" />
          <path d="M 92 199 A 30 30 0 0 1 79 229" stroke="url(#wf-calls-waveBottom)" strokeWidth="6.8" strokeOpacity="0.88" />
          <path d="M 81.5 201.5 A 19 19 0 0 1 74.5 218.5" stroke="var(--kn-art-accent-hi)" strokeWidth="1.4" strokeOpacity="0.4" />
          <path d="M 91.5 199.5 A 30 30 0 0 1 78.5 228.5" stroke="var(--kn-art-accent-hi)" strokeWidth="1.4" strokeOpacity="0.38" />
        </g>
        <g>
          <path d="M 76 196 L 111 176 L 106 168 L 72 187 Z" fill="#0d2933" fillOpacity="var(--kn-art-shadow-opacity)" filter="url(#wf-calls-subtle)" />
          <path d="M 52 218 L 42 212 Q 40 210.5 40 208 L 40 198 Q 40 195.5 41.8 193.5 L 52 181.5 Q 54 179.5 56.8 179 L 63 177.8 Q 65.5 177.5 67.5 179 L 71.5 182 L 103 165.5 Q 105 164.5 106.5 166 L 110 171 L 105 175 L 72 192 L 55 219 Z" fill="url(#wf-calls-keyBevel)" stroke="var(--kn-art-glass-stroke)" strokeOpacity="0.48" strokeWidth="0.9" strokeLinejoin="round" />
          <path fillRule="evenodd" d="M 54.5 219.5 L 46.5 214.5 Q 45 213.2 45 211 L 45 201 Q 45 198.5 46.6 196.6 L 56.2 185.2 Q 58 183.2 60.6 182.8 L 67 181.8 Q 69.2 181.5 71 183 L 74.2 185.6 L 106 168.8 Q 107.6 168 108.8 169.4 L 110.2 171.6 Q 111 173 109.8 174.4 L 106.2 178.2 Q 105 179.2 103.8 178.4 L 102.5 177.8 L 100 181.4 Q 99 182.6 97.6 181.8 L 96 181.2 L 93.2 185.2 Q 92.2 186.4 90.8 185.6 L 89 185 L 86 189.2 Q 84.8 190.6 83.2 190.6 L 81.2 191.2 L 79 195.8 Q 78 197.4 76.2 198.2 L 73.5 199.4 L 68.8 210 Q 67.8 212 65.8 213.2 L 57.5 219.2 Q 56 220.2 54.5 219.5 ZM 51.5 201.5 L 57.2 198.4 Q 58.6 197.7 58.6 199.2 L 58.6 204.2 Q 58.6 205.6 57.2 206.4 L 51.5 209.4 Q 50.2 210.1 50.2 208.6 L 50.2 203.6 Q 50.2 202.2 51.5 201.5 Z" fill="url(#wf-calls-keyFace)" />
          <path d="M 51.5 209.4 L 57.2 206.4 Q 58.6 205.6 58.6 204.2 L 58.6 199.2" fill="none" stroke="var(--kn-art-metal-0)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M 45.2 211 L 45.2 201 Q 45.2 198.6 46.8 196.7 L 56.2 185.4 Q 58 183.4 60.6 183 L 67 182 Q 69.2 181.7 71 183.2 L 74.2 185.8 L 106 169" fill="none" stroke="url(#wf-calls-keyHighlight)" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="76" y1="190" x2="103" y2="175.5" stroke="var(--kn-art-glass-stroke)" strokeOpacity="0.40" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M 54.5 219.5 L 65.8 213.2 Q 67.8 212 68.8 210 L 73.5 199.4" fill="none" stroke="var(--kn-art-glass-stroke)" strokeOpacity="0.58" strokeWidth="1" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

export function CapabilityArt({ id, alt }: CapabilityArtProps) {
  switch (id) {
    case 'files':
      return <FilesArt alt={alt} />;
    case 'clipboard':
      return <ClipboardArt alt={alt} />;
    case 'media':
      return <MediaArt alt={alt} />;
    case 'calls':
      return <CallsArt alt={alt} />;
  }
}
