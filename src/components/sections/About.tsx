import Image from "next/image";
import { about, person } from "@/content/site";
import { isTodo } from "@/lib/todo";
import { Reveal } from "../Reveal";
import { SectionHeader } from "../SectionHeader";
import { Todo } from "../Todo";

export function About() {
  return (
    <section id="about" className="shell py-24 sm:py-32" aria-labelledby="about-title">
      <SectionHeader id="about-title" title="About me" />

      <div className="grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <div className="group max-w-xs overflow-hidden rounded-2xl border border-line bg-surface md:max-w-none">
            <Image
              src={person.photo.src}
              alt={person.photo.alt}
              width={person.photo.width}
              height={person.photo.height}
              sizes="(min-width: 768px) 30vw, 80vw"
              className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transform-none"
            />
          </div>
        </Reveal>

        <div className="md:col-span-7 md:col-start-6">
          <Reveal className="space-y-5 text-lg leading-relaxed">
            {about.paragraphs.map((p, i) =>
              isTodo(p) ? (
                <Todo key={i} value={p} />
              ) : (
                <p key={i} className={i === 0 ? "text-xl text-fg" : "text-muted"}>
                  {p}
                </p>
              ),
            )}
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {about.facts.map((f) => (
                <div key={f.label} className="rounded-xl border border-line px-4 py-3 transition-colors hover:border-line-strong">
                  <dt className="text-sm text-muted">{f.label}</dt>
                  <dd className="mt-0.5 font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
