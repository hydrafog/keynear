import type { LucideIcon } from 'lucide-react';
import { Inbox, Send, SlidersHorizontal } from 'lucide-react';

export type ThemeMode = 'light' | 'dark';

export interface SlideItem {
  readonly id: 'overview' | 'how-it-works' | 'privacy';
  readonly index: number;
  readonly step: string;
  readonly label: string;
}

export interface PrivacyItem {
  readonly id: 'telemetry' | 'keys' | 'memory' | 'permissions';
  readonly title: string;
  readonly detail: string;
}

export interface PairingStep {
  readonly step: string;
  readonly title: string;
  readonly detail: string;
}

export interface ThemedSource {
  readonly light: string;
  readonly dark: string;
}

export interface AccentColors {
  readonly base: string;
  readonly onAccent: string;
}

export interface ScreenshotItem {
  readonly id: 'receive' | 'send' | 'settings';
  readonly src: ThemedSource;
  readonly label: string;
  readonly icon: LucideIcon;
  readonly accent: AccentColors;
}

export interface CapabilityItem {
  readonly id: 'files' | 'clipboard' | 'media' | 'calls';
  readonly alt: string;
  readonly title: string;
  readonly detail: string;
}

const ASSET_BASE = import.meta.env.BASE_URL;

const GITHUB_URL = 'https://github.com/hydrafog/keynear';

export const VERSION = String(import.meta.env.VITE_APP_VERSION);

export const LINKS = {
  github: GITHUB_URL,
  issues: `${GITHUB_URL}/issues`,
  releases: `${GITHUB_URL}/releases`,
  currentRelease: `${GITHUB_URL}/releases/tag/v${VERSION}`,
} as const;

export const SLIDES: readonly SlideItem[] = [
  { id: 'overview', index: 0, step: '01', label: 'Overview' },
  { id: 'how-it-works', index: 1, step: '02', label: 'How it works' },
  { id: 'privacy', index: 2, step: '03', label: 'Privacy' },
];

export const PRIVACY_ITEMS: readonly PrivacyItem[] = [
  {
    id: 'telemetry',
    title: 'No telemetry',
    detail: 'Keynear sends no analytics, crash reports, or traffic through cloud servers.',
  },
  {
    id: 'keys',
    title: 'Local keys',
    detail: 'Encryption keys stay inside Android Keystore and your Linux keyring.',
  },
  {
    id: 'memory',
    title: 'Memory only',
    detail: 'Mirrored notifications, call details, and verification codes are never written to disk.',
  },
  {
    id: 'permissions',
    title: 'Minimal permissions',
    detail:
      'Keynear never asks for precise location, full SMS access, or password-manager clipboard data.',
  },
];

export const PAIRING_STEPS: readonly PairingStep[] = [
  {
    step: '01',
    title: 'Discover over Bluetooth',
    detail: 'Bluetooth Low Energy locates your Linux desktop nearby.',
  },
  {
    step: '02',
    title: 'Confirm the 6-digit code',
    detail: 'Match the code on both screens to verify and save encrypted keys.',
  },
  {
    step: '03',
    title: 'Transfer over local Wi-Fi',
    detail: 'Files, clipboard items, and controls travel directly across your local network.',
  },
];

export const SCREENSHOTS: readonly ScreenshotItem[] = [
  {
    id: 'receive',
    src: {
      light: `${ASSET_BASE}screenshots/receive-light.png`,
      dark: `${ASSET_BASE}screenshots/receive-dark.png`,
    },
    label: 'Receive screen',
    icon: Inbox,
    accent: { base: '#4ABBD5', onAccent: '#FFFFFF' },
  },
  {
    id: 'send',
    src: {
      light: `${ASSET_BASE}screenshots/send-light.png`,
      dark: `${ASSET_BASE}screenshots/send-dark.png`,
    },
    label: 'Send screen',
    icon: Send,
    accent: { base: '#8B7CF6', onAccent: '#FFFFFF' },
  },
  {
    id: 'settings',
    src: {
      light: `${ASSET_BASE}screenshots/settings-light.png`,
      dark: `${ASSET_BASE}screenshots/settings-dark.png`,
    },
    label: 'Settings screen',
    icon: SlidersHorizontal,
    accent: { base: '#F2A03D', onAccent: '#FFFFFF' },
  },
];

export const CAPABILITIES: readonly CapabilityItem[] = [
  {
    id: 'files',
    alt: 'Direct file and folder transfer between phone and desktop',
    title: 'Files and folders',
    detail: 'Stream files and folders over local Wi-Fi with consent prompts and resume support.',
  },
  {
    id: 'clipboard',
    alt: 'Clipboard text, image, and verification code sync between devices',
    title: 'Clipboard and one-time codes',
    detail:
      'Sync text and images, skip password managers automatically, and forward SMS verification codes.',
  },
  {
    id: 'media',
    alt: 'Mirrored Android notifications and desktop playback controls',
    title: 'Notifications and media',
    detail: 'Reply to Android notifications from your desktop and control active Linux media players.',
  },
  {
    id: 'calls',
    alt: 'Call alerts, Bluetooth headset handoff, and lock-screen protection',
    title: 'Calls, audio, and lock safety',
    detail:
      'Handle call alerts, hand off Bluetooth headsets cleanly, and keep open discovery off while locked.',
  },
];
