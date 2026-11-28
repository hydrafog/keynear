import type { CSSProperties, PointerEvent } from 'react';
import { WireframeSlot } from '../components/WireframeSlot';
import { CAPABILITIES, PAIRING_STEPS } from '../data/site';

type StaggerStyle = CSSProperties & {
  '--kn-stagger': string;
};

function stagger(ms: number): StaggerStyle {
  return { '--kn-stagger': `${ms}ms` };
}

function updateCardSheen(event: PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--kn-mx', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--kn-my', `${event.clientY - rect.top}px`);
}

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="mx-auto flex min-h-full w-full max-w-6xl px-6 pb-8 pt-4 sm:px-6 sm:py-6 lg:px-8"
    >
      <div className="my-auto grid w-full gap-5 sm:gap-7 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="min-w-0 lg:col-span-4">
          <div className="kn-slide-stagger" style={stagger(120)}>
            <h2 className="kn-title">How it works</h2>
            <p className="kn-desc mt-1.5 max-w-[30ch] kn-text-secondary sm:mt-2">
              Pair once over Bluetooth, then transfer directly over local Wi-Fi.
            </p>
          </div>

          <ol className="relative mt-4 space-y-3 sm:mt-6 sm:space-y-4">
            <span aria-hidden="true" className="kn-step-connector" />
            {PAIRING_STEPS.map((item, idx) => (
              <li
                key={item.step}
                className="kn-slide-stagger relative flex items-start gap-3.5"
                style={stagger(240 + idx * 140)}
              >
                <span
                  aria-hidden="true"
                  className="kn-surface font-mono relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold tabular-nums kn-accent-text"
                >
                  {item.step}
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="kn-heading">{item.title}</h3>
                  <p className="kn-caption mt-1 kn-text-secondary">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="min-w-0 lg:col-span-8">
          <div className="kn-wireframe-grid">
            {CAPABILITIES.map(({ id, alt, title, detail }, idx) => (
              <article
                key={id}
                onPointerMove={updateCardSheen}
                className="kn-wireframe-cell kn-slide-stagger"
                style={stagger(220 + idx * 130)}
              >
                <WireframeSlot id={id} alt={alt} />
                <div>
                  <h4 className="kn-heading">{title}</h4>
                  <p className="kn-caption mt-1 kn-text-secondary">{detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
