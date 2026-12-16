import Link from "next/link";
import { featuredProjects, otherProjects } from "@/content/site";
import { isTodo } from "@/lib/todo";
import { ChipList } from "../Chip";
import { ArrowRight } from "../Icons";
import { ProjectLinks } from "../ProjectLinks";
import { Reveal } from "../Reveal";
import { SectionHeader } from "../SectionHeader";
import { Status } from "../Status";
import { T } from "../Todo";

export function Projects() {
  return (
    <section id="projects" className="border-t border-line" aria-labelledby="projects-title">
      <div className="shell py-24 sm:py-32">
        <SectionHeader
          index="03"
          label="Projects"
          title={<span id="projects-title">Selected work.</span>}
          intro="Three case studies first: the problem, how it's built, what was hard and what came out of it. More builds below."
        />

        <ol className="space-y-6">
          {featuredProjects.map((p, i) => (
            <Reveal as="li" key={p.slug}>
              <article className="group relative grid gap-8 rounded-2xl border border-line bg-surface/40 p-6 transition-[border-color,transform,background-color] duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface motion-reduce:transform-none sm:p-8 grid-cols-1 md:grid-cols-12 md:p-10">
                <div className="min-w-0 md:col-span-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-sm text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
                    <Status status={p.status} />
                  </div>
                  <h3 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
                    <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none">
                      {p.title}
                    </Link>
                  </h3>
                  {p.context ? (
                    <p className="text-label mt-3 text-muted">
                      <T value={p.context} />
                    </p>
                  ) : null}
                  <p className="mt-5 max-w-xl text-lg text-muted">{p.tagline}</p>
                  <div className="mt-6"><ChipList items={p.stack} label={`${p.title} tech stack`} /></div>
                </div>

                <div className="flex min-w-0 flex-col justify-between gap-8 md:col-span-5">
                  {/* Mini spec sheet: the architecture layers, read from the case study */}
                  <div className="rounded-xl border border-line bg-bg/60 p-5 font-mono text-xs" aria-hidden>
                    <p className="mb-3 text-muted">{"// architecture"}</p>
                    <ol className="space-y-2">
                      {p.caseStudy!.architecture.tiers.map((t, ti) => (
                        <li key={t.label} className="flex items-baseline gap-3">
                          <span className="w-4 text-accent-ink">{ti === 0 ? "▸" : "↓"}</span>
                          <span className="w-24 shrink-0 text-muted">{t.label.toLowerCase()}</span>
                          <span className="min-w-0 truncate">{t.nodes.map((n) => n.title).join(" · ")}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-accent-ink">
                      Read case study
                      <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none" />
                    </span>
                    <ProjectLinks project={p} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>

        <h3 className="text-label mt-20 mb-6 text-muted">More builds</h3>
        <ul className="grid gap-4 md:grid-cols-2">
          {otherProjects.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.06}>
              <article className="flex h-full flex-col rounded-2xl border border-line p-6 transition-colors duration-300 hover:border-line-strong hover:bg-surface/60">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-xl font-semibold tracking-tight">{p.title}</h4>
                  <Status status={p.status} />
                </div>
                {p.context ? (
                  <p className="text-label mt-2 text-accent-ink">
                    <T value={p.context} />
                  </p>
                ) : null}
                <p className="mt-3 flex-1 text-muted">{p.tagline}</p>
                <div className="mt-6">
                  <ChipList items={p.stack.filter((s) => !isTodo(s) || process.env.NODE_ENV !== "production")} label={`${p.title} tech stack`} />
                </div>
                <ProjectLinks project={p} className="mt-6 border-t border-line pt-4" />
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
