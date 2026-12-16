import { links, person } from "@/content/site";
import { has } from "@/lib/todo";
import { Button } from "../Button";
import { ArrowDown, Download, Mail } from "../Icons";
import { ScanField } from "../ScanField";

export function Hero() {
  return (
    <section id="top" className="relative -mt-16 overflow-hidden" aria-labelledby="hero-title">
      <div className="absolute inset-0">
        <ScanField />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />

      <div className="shell relative flex min-h-[100svh] flex-col justify-end pt-28 pb-16 sm:pb-20">
        <p className="mb-8 inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-bg/70 px-3.5 py-1.5 text-sm text-muted backdrop-blur">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          Open to internships and fresher roles
        </p>

        <p className="mb-2 text-xl text-muted sm:text-2xl">Hi, I&apos;m</p>
        <h1 id="hero-title" className="text-hero">
          Kshitij
          <br />
          Tungar
        </h1>

        <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
          <p className="max-w-xl text-lg text-muted sm:text-xl md:col-span-7">{person.heroSub}</p>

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

        <p className="mt-14 hidden text-sm text-muted/80 md:block" aria-hidden>
          Move your mouse over the dots →
        </p>
      </div>
    </section>
  );
}
