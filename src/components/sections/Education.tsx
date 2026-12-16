import { education } from "@/content/site";
import { Reveal } from "../Reveal";
import { SectionHeader } from "../SectionHeader";

export function Education() {
  return (
    <section id="education" className="border-t border-line" aria-labelledby="education-title">
      <div className="shell py-24 sm:py-32">
        <SectionHeader index="05" label="Education" title={<span id="education-title">Education.</span>} />

        <ul className="space-y-4 md:ml-[25%]">
          {education.map((e) => (
            <Reveal as="li" key={e.degree}>
              <article className="grid gap-6 rounded-2xl border border-line p-6 sm:grid-cols-3 sm:p-8">
                <div className="sm:col-span-2">
                  <p className="text-label text-muted">
                    {e.period} · {e.location}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">{e.degree}</h3>
                  <p className="mt-1 text-lg text-muted">{e.school}</p>
                  {e.detail ? <p className="mt-4 text-sm text-muted">{e.detail}</p> : null}
                </div>
                {e.score ? (
                  <div className="flex flex-col justify-end border-t border-line pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                    <p className="font-display text-5xl font-bold tracking-tight text-accent-ink">{e.score.value}</p>
                    <p className="text-label mt-2 text-muted">{e.score.label}</p>
                  </div>
                ) : null}
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
