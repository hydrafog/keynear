export interface KeynearIconProps {
  size?: number;
  className?: string;
}

export function KeynearIcon({ size = 32, className = '' }: KeynearIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 512 512"
      aria-hidden="true"
      className={className}
    >
      <circle cx="232" cy="290" r="88" fill="currentColor" fillOpacity="0.08" />

      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M 60.4 146.0 A 224 224 0 0 1 330.2 88.7" strokeWidth="5" strokeOpacity="0.18" />
        <path d="M 452.6 251.1 A 224 224 0 0 1 393.1 445.6" strokeWidth="5" strokeOpacity="0.18" />
        <path d="M 389.9 238.7 A 166 166 0 0 1 398.0 287.1" strokeWidth="6" strokeOpacity="0.24" />
        <path d="M 371.2 380.4 A 166 166 0 0 1 86.8 209.5" strokeWidth="6" strokeOpacity="0.24" />
        <path d="M 339.6 246.5 A 116 116 0 1 1 118.5 265.9" strokeWidth="6" strokeOpacity="0.30" />
      </g>

      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M 101.2 187.8 A 166 166 0 0 1 272.2 128.9" strokeWidth="18" strokeOpacity="0.68" />
        <path d="M 127.7 239.1 A 116 116 0 0 1 267.8 179.7" strokeWidth="22" strokeOpacity="0.88" />
      </g>

      <circle cx="391.6" cy="335.8" r="34" fill="currentColor" fillOpacity="0.22" />
      <circle cx="391.6" cy="335.8" r="18" fill="currentColor" fillOpacity="0.96" />

      <g fill="none" stroke="currentColor" strokeWidth="42" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="232" cy="290" r="54" />
        <path d="M 270.2 251.8 L 387.6 134.4 L 424.3 171.2" />
        <path d="M 339.5 182.5 L 364.9 208.0" />
      </g>
    </svg>
  );
}
