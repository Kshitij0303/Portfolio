import Image from "next/image";
import { about, person } from "@/content/site";
import { isTodo } from "@/lib/todo";
import { Reveal } from "../Reveal";
import { SectionHeader } from "../SectionHeader";
import { Todo } from "../Todo";

export function About() {
  return (
    <section id="about" className="shell py-24 sm:py-32" aria-labelledby="about-title">
      <SectionHeader index="01" label="About" title={<span id="about-title">Software that explains itself.</span>} />

      <div className="grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-4 md:col-start-1">
          <figure className="relative max-w-xs md:max-w-none">
            <div className="overflow-hidden rounded-xl border border-line bg-surface">
              <Image
                src={person.photo.src}
                alt={person.photo.alt}
                width={person.photo.width}
                height={person.photo.height}
                sizes="(min-width: 768px) 30vw, 80vw"
                className="aspect-[4/5] w-full object-cover object-top grayscale-[15%]"
              />
            </div>
            <figcaption className="text-label mt-3 flex justify-between text-muted">
              <span>fig. 01</span>
              <span>{person.firstName}, Pune</span>
            </figcaption>
            <span aria-hidden className="absolute -top-2 -left-2 size-4 border-t-2 border-l-2 border-accent" />
            <span aria-hidden className="absolute -right-2 bottom-6 size-4 border-r-2 border-b-2 border-accent" />
          </figure>
        </Reveal>

        <div className="md:col-span-7 md:col-start-6">
          <Reveal className="space-y-5 text-lg leading-relaxed sm:text-xl">
            {about.paragraphs.map((p, i) =>
              isTodo(p) ? (
                <Todo key={i} value={p} />
              ) : (
                <p key={i} className={i === 0 ? "text-fg" : "text-muted"}>
                  {p}
                </p>
              ),
            )}
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-12 grid grid-cols-1 border-t border-line sm:grid-cols-2">
              {about.facts.map((f) => (
                <div key={f.label} className="border-b border-line py-4 sm:odd:pr-6 sm:even:border-l sm:even:pl-6">
                  <dt className="text-label text-muted">{f.label}</dt>
                  <dd className="mt-1.5 font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
