import { projects, skills, skillsToConfirm, skillUsage } from "@/content/site";
import { has } from "@/lib/todo";
import { SkillExplorer } from "../SkillExplorer";
import { showTodos } from "@/lib/todo";
import { Reveal } from "../Reveal";
import { SectionHeader } from "../SectionHeader";

export function Skills() {
  const refs = projects.map((p) => ({
    slug: p.slug,
    title: p.title,
    href: p.caseStudy ? `/projects/${p.slug}` : has(p.code) ? p.code : "#projects",
    external: !p.caseStudy && has(p.code),
  }));
  return (
    <section id="skills" className="border-t border-line" aria-labelledby="skills-title">
      <div className="shell py-24 sm:py-32">
        <SectionHeader id="skills-title" title="Skills" />
        <Reveal>
          <SkillExplorer groups={skills} usage={skillUsage} projects={refs} />
        </Reveal>

        {showTodos ? (
          <div className="mt-10 rounded-xl border border-dashed border-todo/60 p-6">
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
