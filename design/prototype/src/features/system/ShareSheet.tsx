import { useEffect, useRef, useState } from 'react';
import { useApp } from '../../state/AppProvider';
import { Laptop, X } from 'lucide-react';
import { INITIAL_SEND_QUEUE } from '../../data';
import { SectionHeading } from '../../design-system/Setting';
import { pluralize } from '../../lib/format';

const FOCUS_RING = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kn-focus';

export function ShareSheet({ closing }: { closing: boolean }) {
  const { setShareSheetOpen, pairedDevices, sendQueue, formatBytes, startOutgoingTransfer } = useApp();
  const items = sendQueue.length ? sendQueue : INITIAL_SEND_QUEUE;
  const totalBytes = items.reduce((acc, i) => acc + i.sizeBytes, 0);
  const [startingDeviceId, setStartingDeviceId] = useState<string | null>(null);
  const startTimer = useRef(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShareSheetOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setShareSheetOpen]);

  useEffect(() => () => window.clearTimeout(startTimer.current), []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Android Share Sheet"
      onClick={(e) => {
        if (e.target === e.currentTarget) setShareSheetOpen(false);
      }}
      aria-hidden={closing || undefined}
      className={`${closing ? 'animate-kn-fade-out pointer-events-none' : 'animate-kn-fade-in'} absolute inset-0 z-40 flex flex-col justify-end kn-scrim`}
    >
      <div className={`${closing ? 'animate-kn-sheet-down' : 'animate-kn-sheet-up'} rounded-t-kn-3xl p-4 kn-sys-shade`}>
        <div className="mx-auto mb-3.5 h-1.5 w-12 rounded-full kn-sheet-handle" aria-hidden="true" />

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[19px] font-kn-bold">Share {pluralize(items.length, 'item')}</h2>
            <p className="text-kn-xs tabular-nums kn-text-muted">{formatBytes(totalBytes)} · Direct Share</p>
          </div>
          <button
            type="button"
            onClick={() => setShareSheetOpen(false)}
            aria-label="Close Share Sheet"
            className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-full transition-colors duration-(--kn-duration-150) active:scale-(--kn-press-95) kn-sys-notif-action ${FOCUS_RING}`}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4">
          <SectionHeading>Direct Share via Keynear</SectionHeading>
          <div className="grid grid-cols-2 gap-2.5">
            {pairedDevices.map((dev) => (
              <button
                key={dev.deviceId}
                type="button"
                onClick={() => {
                  window.clearTimeout(startTimer.current);
                  setStartingDeviceId(dev.deviceId);
                  startTimer.current = window.setTimeout(() => setStartingDeviceId(null), 500);
                  startOutgoingTransfer(dev, items);
                }}
                className={`flex min-h-24 w-full cursor-pointer flex-col items-stretch gap-2 rounded-kn-2xl p-3 text-left transition-colors duration-(--kn-duration-150) active:scale-(--kn-press-95) kn-surface-tonal ${FOCUS_RING}`}
              >
                <span className="flex w-full">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-kn-xl kn-loading-tonal">
                    <Laptop className="h-5 w-5" aria-hidden="true" />
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-kn-sm font-kn-bold">{dev.displayName}</span>
                  <span className="block truncate text-kn-xs kn-text-muted">
                    {startingDeviceId === dev.deviceId
                      ? 'Starting...'
                      : dev.isOnline
                      ? 'Ready · Wi-Fi'
                      : 'Standby'}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
