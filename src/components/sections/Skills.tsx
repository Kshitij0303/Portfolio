import { skills, skillsToConfirm } from "@/content/site";
import { showTodos } from "@/lib/todo";
import { Reveal } from "../Reveal";
import { SectionHeader } from "../SectionHeader";

export function Skills() {
  return (
    <section id="skills" className="border-t border-line" aria-labelledby="skills-title">
      <div className="shell py-24 sm:py-32">
        <SectionHeader index="04" label="Skills" title={<span id="skills-title">What I work with.</span>} />

        <Reveal>
          <dl className="border-t border-line md:ml-[25%]">
            {skills.map((g) => (
              <div key={g.group} className="grid gap-3 border-b border-line py-6 sm:grid-cols-4">
                <dt className="text-label pt-1 text-muted">{g.group}</dt>
                <dd className="sm:col-span-3">
                  <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xl font-medium sm:text-2xl">
                    {g.items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {showTodos ? (
          <div className="mt-10 rounded-xl border border-dashed border-todo/60 p-6 md:ml-[25%]">
            <p className="font-mono text-xs text-todo">
              <strong>TODO</strong> (dev only): found in your repos, not yet confirmed. Move the ones you&apos;re
              happy to be interviewed on into <code>skills</code> in src/content/site.ts.
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              {skillsToConfirm.map((g) => (
                <div key={g.group}>
                  <dt className="font-mono text-xs text-muted">
                    {g.group} <span className="opacity-70">({g.seenIn})</span>
                  </dt>
                  <dd className="mt-1 flex flex-wrap gap-1.5">
                    {g.items.map((s) => (
                      <span key={s} className="rounded-full border border-dashed border-todo/50 px-2.5 py-0.5 font-mono text-xs text-todo">
                        {s}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </div>
    </section>
  );
}
