import Link from "next/link";
import { experience, projects } from "@/content/site";
import { ArrowRight } from "../Icons";
import { Reveal } from "../Reveal";
import { SectionHeader } from "../SectionHeader";

export function Experience() {
  return (
    <section id="experience" className="border-t border-line" aria-labelledby="experience-title">
      <div className="shell py-24 sm:py-32">
        <SectionHeader index="02" label="Experience" title={<span id="experience-title">Where I&apos;ve worked.</span>} />

        <ol className="md:ml-[25%]">
          {experience.map((e) => (
            <Reveal as="li" key={e.role + e.org} className="relative border-l border-line pb-4 pl-8">
              <span aria-hidden className="absolute top-2 -left-[5px] size-2.5 rounded-full bg-accent ring-4 ring-bg" />
              <p className="text-label text-muted">
                {e.period} · {e.location}
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{e.role}</h3>
              <p className="mt-1 text-lg text-muted">{e.org}</p>
              <p className="mt-6 text-lg">{e.summary}</p>
              <ul className="mt-4 space-y-3 text-muted">
                {e.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-accent-ink" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              {e.projectSlug ? (
                <Link
                  href={`/projects/${e.projectSlug}`}
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent-ink"
                >
                  <span className="link-draw">Read the {projects.find((p) => p.slug === e.projectSlug)?.title} case study</span>
                  <ArrowRight className="transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" />
                </Link>
              ) : null}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
