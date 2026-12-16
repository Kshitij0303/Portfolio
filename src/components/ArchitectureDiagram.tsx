import type { ArchitectureTier } from "@/content/site";
import { T } from "./Todo";

/** Layered flow diagram: columns on desktop, stacked on mobile. Real text, so it's readable by screen readers. */
export function ArchitectureDiagram({ tiers, caption, title }: { tiers: ArchitectureTier[]; caption: string; title: string }) {
  return (
    <figure className="rounded-2xl border border-line bg-surface/40 p-4 sm:p-6">
      <ol
        className="flex flex-col items-stretch"
        aria-label={`${title} architecture, ${tiers.length} layers`}
      >
        {tiers.map((tier, i) => (
          <li key={tier.label} className="flex flex-col">
            <div className="grid gap-3 rounded-xl border border-line bg-bg/70 p-3 sm:grid-cols-[9rem_1fr] sm:items-start sm:p-4">
              <p className="text-label flex items-center gap-2 text-muted sm:pt-3">
                <span className="text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
                {tier.label}
              </p>
              <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                {tier.nodes.map((n) => (
                  <li
                    key={n.title}
                    className="rounded-lg border border-line-strong/60 bg-surface px-3 py-2.5 transition-colors hover:border-accent/60"
                  >
                    <p className="text-sm font-medium">{n.title}</p>
                    {n.detail ? <p className="mt-0.5 font-mono text-[0.68rem] leading-snug text-muted">{n.detail}</p> : null}
                  </li>
                ))}
              </ul>
            </div>
            {i < tiers.length - 1 ? (
              <div aria-hidden className="flex items-center justify-center py-1.5 text-accent-ink sm:justify-start sm:pl-14">
                <svg width="20" height="20" viewBox="0 0 20 20" className="rotate-90">
                  <path d="M2 10h14M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            ) : null}
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-sm text-muted">
        <T value={caption} />
      </figcaption>
    </figure>
  );
}
