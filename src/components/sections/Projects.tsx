import { projects } from "@/content/site";
import { ProjectGrid } from "../ProjectGrid";
import { SectionHeader } from "../SectionHeader";

export function Projects() {
  return (
    <section id="projects" className="border-t border-line" aria-labelledby="projects-title">
      <div className="shell py-24 sm:py-32">
        <SectionHeader
          id="projects-title"
          title="Projects"
          intro="Things I've built. Open SecureSphere, TextileAI Pro or Grromio for the full story: the problem, how it works and what was hard."
        />
        <ProjectGrid projects={projects} />
      </div>
    </section>
  );
}
