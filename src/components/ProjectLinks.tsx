import type { Project } from "@/content/site";
import { has, isTodo } from "@/lib/todo";
import { ArrowUpRight, GitHub } from "./Icons";
import { Todo } from "./Todo";

export function ProjectLinks({ project, className = "" }: { project: Project; className?: string }) {
  const { code, live } = project;
  return (
    <div className={`relative z-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm ${className}`}>
      {has(live) ? (
        <a href={live} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 hover:text-accent-ink">
          <span className="link-draw">Live site</span>
          <ArrowUpRight width={15} height={15} />
          <span className="sr-only">(opens {project.title} in a new tab)</span>
        </a>
      ) : null}
      {has(code) ? (
        <a href={code} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 hover:text-accent-ink">
          <GitHub width={15} height={15} />
          <span className="link-draw">Code</span>
          <span className="sr-only">for {project.title} on GitHub (new tab)</span>
        </a>
      ) : null}
      {isTodo(live) ? <Todo value={live} /> : null}
      {isTodo(code) ? <Todo value={code} /> : null}
    </div>
  );
}
