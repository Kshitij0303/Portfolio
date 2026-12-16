"use client";

import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight } from "./Icons";

type ProjectRef = { slug: string; title: string; href: string; external: boolean };

export function SkillExplorer({
  groups,
  usage,
  projects,
}: {
  groups: { group: string; items: string[] }[];
  usage: Record<string, string[]>;
  projects: ProjectRef[];
}) {
  const [active, setActive] = useState<string | null>(null);
  const used = active ? (usage[active] ?? []).map((s) => projects.find((p) => p.slug === s)).filter((p): p is ProjectRef => !!p) : [];

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="space-y-8 lg:col-span-8">
        {groups.map((g) => (
          <div key={g.group}>
            <h3 className="mb-3 text-sm font-medium text-muted">{g.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => {
                const on = active === s;
                return (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => setActive(s)}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setActive(s)}
                      aria-pressed={on}
                      className={`rounded-full border px-4 py-2 text-base transition-colors duration-200 ${
                        on
                          ? "border-accent bg-accent text-on-accent"
                          : "border-line text-fg hover:border-line-strong hover:bg-surface"
                      }`}
                    >
                      {s}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <aside className="lg:col-span-4" aria-live="polite">
        <div className="rounded-2xl border border-line bg-surface/50 p-6 lg:sticky lg:top-24">
          <AnimatePresence mode="wait" initial={false}>
            {active ? (
              <m.div key={active} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
                <p className="text-sm text-muted">Where I used</p>
                <p className="mt-1 text-2xl font-semibold tracking-tight">{active}</p>
                <ul className="mt-5 space-y-2">
                  {used.map((p) => (
                    <li key={p.slug}>
                      {p.external ? (
                        <a href={p.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-lg border border-line px-3 py-2.5 hover:border-line-strong">
                          {p.title}
                          <ArrowUpRight width={15} height={15} className="text-muted group-hover:text-fg" />
                        </a>
                      ) : (
                        <Link href={p.href} className="group flex items-center justify-between rounded-lg border border-line px-3 py-2.5 hover:border-line-strong">
                          {p.title}
                          <span className="text-xs text-muted group-hover:text-fg">Case study →</span>
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </m.div>
            ) : (
              <m.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <p className="text-2xl font-semibold tracking-tight">Pick a skill</p>
                <p className="mt-2 text-muted">Hover or tap any skill to see which of my projects use it.</p>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </aside>
    </div>
  );
}
