import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useApp } from '../../state/AppProvider';
import { Check, Palette, X, ChevronDown, ChevronRight, ChevronUp } from 'lucide-react';
import { Switch } from '../../design-system/Switch';
import { SettingRow, SettingsSection } from '../../design-system/Setting';
import { ACCENT_PRESETS, DEFAULT_ACCENT } from '../../lib/accent';

const FOCUS_RING = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kn-focus';
const CUSTOM_ACCENT_SWATCHES = [
  '#2596D4', '#4E73DF', '#6D5BD0', '#9B59B6', '#D45B90', '#E05A5A',
  '#D97336', '#C2922B', '#3A9E6F', '#1E9E96', '#3E82A8', '#64748B',
];
const HEX_COLOR_PATTERN = /^#?[0-9a-fA-F]{6}$/;

export function SettingsScreen() {
  const { darkMode, setDarkMode, accentColor, setAccentColor, setSubScreen, config, setConfig, showMimeEditor, setShowMimeEditor, newMimeInput, setNewMimeInput, showSnackbar, missingPermissionsCount, addIgnoredMime, removeIgnoredMime, renderStamp } = useApp();
  const [customAccentOpen, setCustomAccentOpen] = useState(false);
  const [draftHex, setDraftHex] = useState(DEFAULT_ACCENT);
  const customTileRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const restoreFocus = useRef(false);
  const isCustomAccent = !ACCENT_PRESETS.some((preset) => preset.hex.toLowerCase() === accentColor.toLowerCase());

  useEffect(() => {
    if (restoreFocus.current && !customAccentOpen) {
      restoreFocus.current = false;
      customTileRef.current?.focus();
    }
  }, [customAccentOpen]);

  useEffect(() => {
    if (!customAccentOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        restoreFocus.current = true;
        setCustomAccentOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled])')
      );
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [customAccentOpen]);

  const closeCustomAccent = () => {
    restoreFocus.current = true;
    setCustomAccentOpen(false);
  };

  const applyCustomAccent = (e: FormEvent) => {
    e.preventDefault();
    if (!HEX_COLOR_PATTERN.test(draftHex)) return;
    const normalized = `${draftHex.startsWith('#') ? '' : '#'}${draftHex.toUpperCase()}`;
    setAccentColor(normalized);
    closeCustomAccent();
  };
  return (
    <>
      <div className=" space-y-6" inert={customAccentOpen || undefined}>

              <SettingsSection title="General &amp; Storage">
                <button
                  type="button"
                  onClick={() => setSubScreen('permissions')}
                  className={`flex min-h-(--kn-size-66px) w-full items-center justify-between gap-3 rounded-kn-xl px-4 py-3 text-left transition-colors duration-(--kn-duration-150) active:scale-(--kn-press-99) kn-surface-hover`}
                >
                  <div className="min-w-0 pr-2">
                    <div className="text-kn-base font-kn-semibold">System permissions</div>
                    <div className={`mt-0.5 text-kn-xs kn-text-muted`}>
                      Bluetooth, Wi-Fi, notifications, and battery access
                    </div>
                  </div>
                  <span className="flex shrink-0 items-center gap-2">
                    <span
                      className={`text-kn-sm font-kn-bold ${
                        missingPermissionsCount > 0 ? 'kn-error-text' : 'kn-text-muted'
                      }`}
                    >
                      {missingPermissionsCount > 0
                        ? `${missingPermissionsCount} missing`
                        : 'Allowed'}
                    </span>
                    <ChevronRight className={`h-5 w-5 kn-text-muted`} />
                  </span>
                </button>

                <div className="flex min-h-(--kn-size-66px) items-center justify-between gap-3 rounded-kn-xl px-4 py-3">
                  <div className="min-w-0 pr-2">
                    <div className="text-kn-base font-kn-semibold">Save folder</div>
                    <div className={`mt-0.5 text-kn-xs kn-text-muted`}>
                      Where received files are saved
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const nextDir =
                        config.incomingDirectory === 'Downloads/Keynear'
                          ? 'Downloads/'
                          : 'Downloads/Keynear';
                      setConfig((c) => ({ ...c, incomingDirectory: nextDir }));
                      showSnackbar(`Save folder set to ${nextDir}.`);
                    }}
                    className={`min-h-(--kn-size-44px) shrink-0 rounded-kn-xl px-4 text-kn-xs font-kn-bold transition-colors duration-(--kn-duration-150) active:scale-(--kn-press-95) kn-surface-tonal`}
                  >
                    {config.incomingDirectory}
                  </button>
                </div>

                <SettingRow
                  title="Auto-accept from paired devices"
                  description="Save files from paired devices without asking"
                >
                  <Switch
                    key={renderStamp}
                    checked={config.autoAcceptFromPaired}
                    label="Auto-accept from paired devices"
                    onChange={(val) => setConfig((c) => ({ ...c, autoAcceptFromPaired: val }))}
                  />
                </SettingRow>

                <SettingRow
                  title="Proximity lock"
                  description="Lock the desktop when your phone leaves desk range"
                >
                  <Switch
                    key={renderStamp}
                    checked={config.proximityLockEnabled}
                    label="Proximity lock"
                    onChange={(val) => setConfig((c) => ({ ...c, proximityLockEnabled: val }))}
                  />
                </SettingRow>

                <div className="flex min-h-(--kn-size-66px) items-center justify-between gap-3 rounded-kn-xl px-4 py-3">
                  <div className="min-w-0 pr-2">
                    <div className="text-kn-base font-kn-semibold">Desk distance</div>
                    <div className="mt-0.5 text-kn-xs kn-text-muted">
                      Calibrated proximity bound, tap to increase by 0.5 m
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setConfig((c) => ({
                      ...c,
                      proximityDistanceMeters:
                        c.proximityDistanceMeters >= 10
                          ? 0.5
                          : Math.round((c.proximityDistanceMeters + 0.5) * 10) / 10,
                    }))}
                    className={`min-h-(--kn-size-44px) shrink-0 rounded-kn-xl px-4 text-kn-sm font-kn-bold tabular-nums transition-colors duration-(--kn-duration-150) active:scale-(--kn-press-95) ${FOCUS_RING} kn-surface-tonal`}
                  >
                    {config.proximityDistanceMeters.toFixed(1)} m
                  </button>
                </div>
              </SettingsSection>

              <SettingsSection title="Clipboard">
                <SettingRow title="Clipboard sync" description="Keep clipboard text in sync">
                  <Switch
                    key={renderStamp}
                    checked={config.clipboardSyncEnabled}
                    label="Clipboard sync"
                    onChange={(val) => setConfig((c) => ({ ...c, clipboardSyncEnabled: val }))}
                  />
                </SettingRow>

                <SettingRow title="Sync clipboard images" description="Include images in clipboard sync">
                  <Switch
                    key={renderStamp}
                    checked={config.clipboardImagesEnabled}
                    label="Sync clipboard images"
                    onChange={(val) => setConfig((c) => ({ ...c, clipboardImagesEnabled: val }))}
                  />
                </SettingRow>

                <SettingRow title="2FA code pass-through" description="Pass verification codes to the computer">
                  <Switch
                    key={renderStamp}
                    checked={config.otpPassthroughEnabled}
                    label="2FA code pass-through"
                    onChange={(val) => setConfig((c) => ({ ...c, otpPassthroughEnabled: val }))}
                  />
                </SettingRow>

                <div>
                  <button
                    type="button"
                    aria-expanded={showMimeEditor}
                    onClick={() => setShowMimeEditor(!showMimeEditor)}
                    className={`flex min-h-(--kn-size-66px) w-full items-center justify-between gap-3 rounded-kn-xl px-4 py-3 text-left transition-colors duration-(--kn-duration-150) kn-surface-hover`}
                  >
                    <div className="min-w-0 pr-2">
                      <div className="text-kn-base font-kn-semibold">Ignored clipboard formats</div>
                      <div className={`mt-0.5 text-kn-xs kn-text-muted`}>
                        Formats that are never shared
                      </div>
                    </div>
                    <span className="flex shrink-0 items-center gap-2">
                      <span className={`text-kn-sm font-kn-bold tabular-nums kn-text-muted`}>
                        {config.ignoredMimeTypes.length}
                      </span>
                      {showMimeEditor ? (
                        <ChevronUp className={`h-5 w-5 kn-text-muted`} />
                      ) : (
                        <ChevronDown className={`h-5 w-5 kn-text-muted`} />
                      )}
                    </span>
                  </button>

                  {showMimeEditor && (
                    <div className="animate-kn-fade-in px-4 pb-4 pt-1">
                      <div className="flex flex-wrap gap-2">
                        {config.ignoredMimeTypes.map((mime) => (
                          <span
                            key={mime}
                            className={`inline-flex min-h-(--kn-size-38px) items-center gap-1 rounded-kn-xl py-1.5 pl-3.5 pr-1 text-kn-xs font-kn-semibold kn-surface-tonal`}
                          >
                            <span>{mime}</span>
                            <button
                              type="button"
                              onClick={() => removeIgnoredMime(mime)}
                              aria-label={`Remove ${mime}`}
                              className="-my-2.5 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-kn-lg transition-transform duration-(--kn-duration-press) ease-(--ease-kn-tactile) active:scale-(--kn-press-95) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kn-focus"
                            >
                              <span className="flex h-7 w-7 items-center justify-center rounded-kn-lg kn-surface kn-text-secondary">
                                <X className="h-4 w-4" aria-hidden="true" />
                              </span>
                            </button>
                          </span>
                        ))}
                      </div>

                      <form onSubmit={addIgnoredMime} className="mt-3.5 flex gap-2.5">
                        <label htmlFor="mime-input" className="sr-only">
                          Add ignored MIME type
                        </label>
                        <input
                          id="mime-input"
                          type="text"
                          value={newMimeInput}
                          onChange={(e) => setNewMimeInput(e.target.value)}
                          placeholder="application/x-secret"
                          className={`min-h-(--kn-size-50px) min-w-0 flex-1 rounded-kn-xl px-4 text-kn-base focus-visible:outline-2 focus-visible:outline-kn-focus kn-input`}
                        />
                        <button
                          type="submit"
                          className={`min-h-(--kn-size-50px) rounded-kn-xl px-5 text-kn-sm font-kn-bold transition-all duration-(--kn-duration-150) active:scale-(--kn-press-95) kn-loading-bg`}
                        >
                          Add
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              </SettingsSection>

              <SettingsSection title="Audio &amp; Notifications">
                <SettingRow title="Smart audio handoff" description="Move audio between devices">
                  <Switch
                    key={renderStamp}
                    checked={config.audioHandoffEnabled}
                    label="Smart audio handoff"
                    onChange={(val) => setConfig((c) => ({ ...c, audioHandoffEnabled: val }))}
                  />
                </SettingRow>

                <SettingRow
                  title="Automatic audio continuity"
                  description="Follow playback across paired devices"
                >
                  <Switch
                    key={renderStamp}
                    checked={config.audioContinuityEnabled}
                    label="Automatic audio continuity"
                    onChange={(val) => setConfig((c) => ({ ...c, audioContinuityEnabled: val }))}
                  />
                </SettingRow>

                <SettingRow
                  title="Presence gating"
                  description="Pause clipboard, codes, and auto-accept away from desk"
                >
                  <Switch
                    key={renderStamp}
                    checked={config.presenceGatingEnabled}
                    label="Presence gating"
                    onChange={(val) => setConfig((c) => ({ ...c, presenceGatingEnabled: val }))}
                  />
                </SettingRow>

                <SettingRow title="Completion notifications" description="Notify when files finish saving">
                  <Switch
                    key={renderStamp}
                    checked={config.notifyAutoAcceptComplete}
                    label="Completion notifications"
                    onChange={(val) => setConfig((c) => ({ ...c, notifyAutoAcceptComplete: val }))}
                  />
                </SettingRow>
              </SettingsSection>

              <SettingsSection title="Appearance">
                <SettingRow title="Dark theme" description="Switch the app color theme">
                  <Switch
                    key={renderStamp}
                    checked={darkMode}
                    label="Dark theme"
                    onChange={(val) => setDarkMode(val)}
                  />
                </SettingRow>

                <div className="rounded-kn-xl px-4 py-3.5">
                  <div className="text-kn-base font-kn-semibold">Accent color</div>
                  <div className="mt-0.5 text-kn-xs kn-text-muted">Choose the app accent color</div>
                  <div role="group" aria-label="Accent color" className="mt-3 flex items-center gap-2.5 overflow-x-auto">
                    {ACCENT_PRESETS.map((preset) => {
                      const selected = accentColor.toLowerCase() === preset.hex.toLowerCase();
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setAccentColor(preset.hex)}
                          aria-label={`${preset.name} accent color`}
                          aria-pressed={selected}
                          className={`relative flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-kn-xl text-white transition-transform duration-(--kn-duration-press) ease-(--ease-kn-tactile) active:scale-(--kn-press-95) ${FOCUS_RING}`}
                          style={{ backgroundColor: preset.hex }}
                        >
                          {selected && <Check className="h-5 w-5" aria-hidden="true" />}
                        </button>
                      );
                    })}
                    <button
                      ref={customTileRef}
                      type="button"
                      onClick={() => {
                        setDraftHex(isCustomAccent ? accentColor : DEFAULT_ACCENT);
                        setCustomAccentOpen(true);
                      }}
                      aria-label="Custom accent color"
                      aria-pressed={isCustomAccent}
                      className={`relative flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-kn-xl transition-transform duration-(--kn-duration-press) ease-(--ease-kn-tactile) active:scale-(--kn-press-95) ${
                        isCustomAccent ? 'text-white' : 'kn-switch-track-off'
                      } ${FOCUS_RING}`}
                      style={isCustomAccent ? { backgroundColor: accentColor } : undefined}
                    >
                      {isCustomAccent ? (
                        <Check className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Palette className="h-5 w-5 kn-loading-text" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              </SettingsSection>
      </div>
      {customAccentOpen && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="custom-accent-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeCustomAccent();
          }}
          className="animate-kn-fade-in absolute inset-0 z-50 flex items-center justify-center p-4 kn-scrim"
        >
          <div className="animate-kn-modal-in w-full rounded-kn-2xl p-4 kn-surface">
            <h2 id="custom-accent-title" className="text-kn-xl font-kn-bold">Custom accent color</h2>
            <div className="mt-3 grid grid-cols-6 gap-2.5">
              {CUSTOM_ACCENT_SWATCHES.map((hex) => {
                const selected = hex.toUpperCase() === draftHex.replace(/^#/, '').toUpperCase();
                return (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setDraftHex(hex)}
                    aria-label={`Use ${hex}`}
                    aria-pressed={selected}
                    className={`h-11 w-11 cursor-pointer rounded-kn-xl transition-transform duration-(--kn-duration-press) ease-(--ease-kn-tactile) active:scale-(--kn-press-95) ${FOCUS_RING}`}
                    style={{ backgroundColor: hex }}
                  >
                    {selected && <Check className="h-5 w-5 text-white" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
            <form onSubmit={applyCustomAccent} className="mt-4 space-y-3.5">
              <label htmlFor="custom-accent-hex" className="block text-kn-xs font-kn-semibold kn-text-secondary">
                Hex color
              </label>
              <input
                id="custom-accent-hex"
                type="text"
                inputMode="text"
                autoComplete="off"
                autoFocus
                value={draftHex}
                onChange={(e) => setDraftHex(e.target.value)}
                placeholder={DEFAULT_ACCENT}
                className={`min-h-(--kn-size-52px) w-full rounded-kn-xl px-4 text-kn-base ${FOCUS_RING} kn-input`}
              />
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={closeCustomAccent}
                  className={`min-h-(--kn-size-48px) flex-1 rounded-kn-xl px-4 text-kn-sm font-kn-bold transition-colors duration-(--kn-duration-150) active:scale-(--kn-press-95) ${FOCUS_RING} kn-surface-tonal`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!HEX_COLOR_PATTERN.test(draftHex)}
                  className={`min-h-(--kn-size-48px) flex-1 rounded-kn-xl px-4 text-kn-sm font-kn-bold transition-colors duration-(--kn-duration-150) active:scale-(--kn-press-95) disabled:opacity-50 ${FOCUS_RING} kn-loading-bg`}
                >
                  Apply
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
