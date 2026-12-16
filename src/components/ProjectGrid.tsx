"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import type { Project } from "@/content/site";
import { isTodo, showTodos } from "@/lib/todo";
import { ChipList } from "./Chip";
import { ArrowRight } from "./Icons";
import { ProjectLinks } from "./ProjectLinks";
import { Status } from "./Status";
import { T } from "./Todo";

const FILTERS = ["All", "Web", "Mobile", "AI/ML"] as const;
type Filter = (typeof FILTERS)[number];

/** Cursor-following highlight on a card (CSS variables, no re-renders). */
function spotlight(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--x", `${e.clientX - r.left}px`);
  el.style.setProperty("--y", `${e.clientY - r.top}px`);
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = projects.filter((p) => filter === "All" || p.categories.includes(filter));
  const count = (f: Filter) => (f === "All" ? projects.length : projects.filter((p) => p.categories.includes(f)).length);

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`relative h-10 rounded-full px-4 text-sm font-medium transition-colors ${
              filter === f ? "text-on-accent" : "border border-line text-muted hover:border-line-strong hover:text-fg"
            }`}
          >
            {filter === f ? (
              <m.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", bounce: 0.2, duration: 0.45 }} />
            ) : null}
            <span className="relative">
              {f} <span className="opacity-60">{count(f)}</span>
            </span>
          </button>
        ))}
      </div>

      <m.ul layout className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => {
            const href = p.caseStudy ? `/projects/${p.slug}` : null;
            return (
              <m.li
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className={p.cover ? "md:col-span-2" : ""}
              >
                <article
                  onPointerMove={spotlight}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/50 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-line-strong motion-reduce:transform-none"
                >
                  {/* spotlight */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: "radial-gradient(420px circle at var(--x) var(--y), color-mix(in oklab, var(--accent) 9%, transparent), transparent 70%)" }}
                  />

                  <div className={`relative flex flex-1 flex-col ${p.cover ? "md:grid md:grid-cols-2" : ""}`}>
                    {p.cover ? (
                      <div className="overflow-hidden border-b border-line md:order-2 md:border-b-0 md:border-l">
                        <Image
                          src={p.cover.src}
                          alt={p.cover.alt}
                          width={p.cover.width}
                          height={p.cover.height}
                          sizes="(min-width: 768px) 45vw, 100vw"
                          className="h-full w-full object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transform-none"
                        />
                      </div>
                    ) : null}

                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                          {href ? (
                            <Link href={href} className="after:absolute after:inset-0 after:z-0 focus-visible:outline-none">
                              {p.title}
                            </Link>
                          ) : (
                            p.title
                          )}
                        </h3>
                        <Status status={p.status} />
                      </div>
                      {p.context && (showTodos || !isTodo(p.context)) ? (
                        <p className="mt-2 text-sm text-accent-ink">
                          <T value={p.context} />
                        </p>
                      ) : null}
                      <p className="mt-4 flex-1 text-muted">{p.tagline}</p>
                      <div className="mt-6">
                        <ChipList items={p.stack} label={`${p.title} tech stack`} />
                      </div>
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                        {href ? (
                          <span className="inline-flex items-center gap-2 text-sm font-medium text-accent-ink">
                            Read case study
                            <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none" />
                          </span>
                        ) : (
                          <span />
                        )}
                        <ProjectLinks project={p} />
                      </div>
                    </div>
                  </div>
                </article>
              </m.li>
            );
          })}
        </AnimatePresence>
      </m.ul>
    </div>
  );
}
