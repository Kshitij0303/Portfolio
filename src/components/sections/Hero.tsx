import { links, person } from "@/content/site";
import { has } from "@/lib/todo";
import { Button } from "../Button";
import { ArrowDown, Download, Mail } from "../Icons";
import { ScanField } from "../ScanField";
import { Todo } from "../Todo";

export function Hero() {
  return (
    <section id="top" className="relative -mt-16 overflow-hidden" aria-labelledby="hero-title">
      <div className="absolute inset-0">
        <ScanField />
      </div>
      {/* fade the field into the page */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />

      <div className="shell relative flex min-h-[100svh] flex-col justify-end pt-28 pb-10 sm:pb-14">
        <p className="text-label mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
          <span className="text-accent-ink">●</span>
          <span>{person.role}</span>
          <span aria-hidden>/</span>
          <span>{person.location}</span>
        </p>

        <h1 id="hero-title" className="text-hero">
          Kshitij
          <br />
          Tungar<span className="text-accent-ink">.</span>
        </h1>

        <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="max-w-xl text-lg text-muted sm:text-xl">{person.heroSub}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row md:col-span-5 md:justify-end">
            <Button href="#projects">
              View projects
              <ArrowDown className="transition-transform group-hover:translate-y-0.5 motion-reduce:transform-none" />
            </Button>
            {has(links.resume) ? (
              <Button href={links.resume} variant="ghost" download>
                <Download /> Download resume
              </Button>
            ) : (
              <Button href={`mailto:${links.email}`} variant="ghost">
                <Mail /> Email me
              </Button>
            )}
          </div>
        </div>
        {!has(links.resume) ? <Todo value={links.resume} className="mt-4 self-end" /> : null}

        <div className="mt-12 flex items-center justify-between border-t border-line pt-4 font-mono text-[0.7rem] text-muted uppercase sm:text-xs">
          <span>
            scan <span className="text-accent-ink">complete</span> · signal &gt; noise
          </span>
          <span className="hidden sm:inline">open to intern / fresher roles</span>
        </div>
      </div>
    </section>
  );
}
