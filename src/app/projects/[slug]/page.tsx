import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { ChipList } from "@/components/Chip";
import { ArrowLeft, ArrowRight } from "@/components/Icons";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Reveal } from "@/components/Reveal";
import { Status } from "@/components/Status";
import { T, Todo } from "@/components/Todo";
import { featuredProjects, person } from "@/content/site";
import { isTodo } from "@/lib/todo";

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = featuredProjects.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `${p.title} case study`;
  return {
    title,
    description: p.tagline,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${title} · ${person.name}`, description: p.tagline, url: `/projects/${p.slug}`, type: "article" },
    twitter: { title: `${title} · ${person.name}`, description: p.tagline },
  };
}

const sections = [
  { id: "problem", label: "Problem" },
  { id: "role", label: "My role" },
  { id: "architecture", label: "Architecture" },
  { id: "tech", label: "Tech choices" },
  { id: "challenges", label: "Challenges" },
  { id: "outcome", label: "Outcome" },
  { id: "screenshots", label: "Screenshots" },
];

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="space-y-4 text-lg leading-relaxed text-muted">
      {items.map((t, i) => (isTodo(t) ? <Todo key={i} value={t} /> : <p key={i}>{t}</p>))}
    </div>
  );
}

function Block({ id, n, title, children }: { id: string; n: number; title: string; children: React.ReactNode }) {
  return (
    <Reveal as="section" className="scroll-mt-24 border-t border-line py-12 sm:py-16">
      <div id={id} className="scroll-mt-24" />
      <h2 className="mb-6 flex items-baseline gap-4 text-2xl font-semibold tracking-tight sm:text-3xl">
        <span className="font-mono text-sm font-normal text-accent-ink">{String(n).padStart(2, "0")}</span>
        {title}
      </h2>
      {children}
    </Reveal>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const index = featuredProjects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const p = featuredProjects[index];
  const cs = p.caseStudy!;
  const prev = featuredProjects[(index - 1 + featuredProjects.length) % featuredProjects.length];
  const next = featuredProjects[(index + 1) % featuredProjects.length];

  return (
    <article className="shell pt-10 pb-24">
      <Link href="/#projects" className="group inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
        <ArrowLeft width={16} height={16} className="transition-transform group-hover:-translate-x-0.5 motion-reduce:transform-none" />
        All projects
      </Link>

      <header className="grid gap-8 pt-10 pb-14 md:grid-cols-12">
        <div className="md:col-span-8">
          <div className="flex flex-wrap items-center gap-4">
            <p className="text-label text-accent-ink">Case study {String(index + 1).padStart(2, "0")}</p>
            <Status status={p.status} />
          </div>
          <h1 className="mt-5 text-[clamp(2.75rem,9vw,6rem)] leading-[0.95] font-bold tracking-[-0.04em]">{p.title}</h1>
          <p className="mt-6 max-w-2xl text-xl text-muted">{p.tagline}</p>
        </div>
        <dl className="space-y-5 self-end border-t border-line pt-5 text-sm md:col-span-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
          {p.context ? (
            <div>
              <dt className="text-label text-muted">Context</dt>
              <dd className="mt-1">
                <T value={p.context} />
              </dd>
            </div>
          ) : null}
          <div>
            <dt className="text-label mb-2 text-muted">Stack</dt>
            <dd>
              <ChipList items={p.stack} />
            </dd>
          </div>
          <div>
            <dt className="text-label mb-2 text-muted">Links</dt>
            <dd>
              <ProjectLinks project={p} />
            </dd>
          </div>
        </dl>
      </header>

      <div className="grid gap-10 lg:grid-cols-12">
        <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
          <ol className="sticky top-24 space-y-1 border-l border-line text-sm">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="-ml-px flex gap-3 border-l border-transparent py-1.5 pl-4 text-muted hover:border-accent hover:text-fg">
                  <span className="font-mono text-xs text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 lg:col-span-9">
          <Block id="problem" n={1} title="Problem">
            <Paragraphs items={cs.problem} />
          </Block>

          <Block id="role" n={2} title="My role">
            <Paragraphs items={cs.role} />
          </Block>

          <Block id="architecture" n={3} title="Architecture">
            <ArchitectureDiagram tiers={cs.architecture.tiers} caption={cs.architecture.caption} title={p.title} />
          </Block>

          <Block id="tech" n={4} title="Tech choices">
            <dl className="divide-y divide-line border-y border-line">
              {cs.techChoices.map((t) => (
                <div key={t.tech} className="grid gap-2 py-4 sm:grid-cols-3 sm:gap-6">
                  <dt className="font-medium">{t.tech}</dt>
                  <dd className="text-muted sm:col-span-2">
                    <T value={t.use} />
                  </dd>
                </div>
              ))}
            </dl>
          </Block>

          <Block id="challenges" n={5} title="Challenges">
            <ul className="grid gap-4 sm:grid-cols-2">
              {cs.challenges.map((c) => (
                <li key={c.title} className="rounded-xl border border-line p-5 transition-colors hover:border-line-strong">
                  <h3 className="font-display text-lg font-semibold tracking-tight">{c.title}</h3>
                  <p className="mt-2 text-muted">
                    <T value={c.body} />
                  </p>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="outcome" n={6} title="Outcome">
            <ul className="space-y-4 text-lg">
              {cs.outcome.map((o, i) =>
                isTodo(o) ? (
                  <li key={i}>
                    <Todo value={o} />
                  </li>
                ) : (
                  <li key={i} className="flex gap-4">
                    <span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-accent-ink" />
                    <span className="text-muted">{o}</span>
                  </li>
                ),
              )}
            </ul>
          </Block>

          <Block id="screenshots" n={7} title="Screenshots">
            {cs.screenshots.length ? (
              <div className="grid gap-6">
                {cs.screenshots.map((s) => (
                  <figure key={s.src}>
                    <div className="overflow-hidden rounded-xl border border-line">
                      <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(min-width: 1024px) 70vw, 100vw" className="w-full" />
                    </div>
                    {s.caption ? <figcaption className="mt-3 text-sm text-muted">{s.caption}</figcaption> : null}
                  </figure>
                ))}
              </div>
            ) : (
              <Todo value={`TODO: Add screenshots to /public/projects/${p.slug}/ and list them in screenshots in src/content/site.ts`} />
            )}
          </Block>

          <nav aria-label="More case studies" className="grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
            <Link href={`/projects/${prev.slug}`} className="group rounded-xl border border-line p-5 hover:border-line-strong">
              <span className="text-label flex items-center gap-2 text-muted">
                <ArrowLeft width={14} height={14} /> Previous
              </span>
              <span className="mt-2 block font-display text-xl font-semibold">{prev.title}</span>
            </Link>
            <Link href={`/projects/${next.slug}`} className="group rounded-xl border border-line p-5 text-right hover:border-line-strong">
              <span className="text-label flex items-center justify-end gap-2 text-muted">
                Next <ArrowRight width={14} height={14} />
              </span>
              <span className="mt-2 block font-display text-xl font-semibold">{next.title}</span>
            </Link>
          </nav>
        </div>
      </div>
    </article>
  );
}
