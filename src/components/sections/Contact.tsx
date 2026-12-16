import { links, person } from "@/content/site";
import { has } from "@/lib/todo";
import { CopyEmail } from "../CopyEmail";
import { ArrowUpRight, Download, GitHub, LinkedIn } from "../Icons";
import { Reveal } from "../Reveal";
import { Todo } from "../Todo";

export function Contact() {
  const rows = [
    { label: "LinkedIn", href: links.linkedin, icon: <LinkedIn />, handle: "kshitij-tungar" },
    { label: "GitHub", href: links.github, icon: <GitHub />, handle: "Kshitij0303" },
  ];
  return (
    <section id="contact" className="border-t border-line" aria-labelledby="contact-title">
      <div className="shell py-24 sm:py-32">
        <Reveal className="grid gap-12 md:grid-cols-12">
          <p className="text-label text-muted md:col-span-3 md:pt-4">
            <span className="text-accent-ink">06</span> / Contact
          </p>
          <div className="md:col-span-9">
            <h2 id="contact-title" className="text-section max-w-3xl">
              Hiring for software or AI/ML roles? Let&apos;s talk.
            </h2>
            <p className="mt-5 max-w-xl text-lg text-muted">{person.lookingFor}. Email is the fastest way to reach me.</p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={`mailto:${links.email}`}
                className="link-draw font-display text-2xl font-semibold tracking-tight break-all text-accent-ink sm:text-4xl"
              >
                {links.email}
              </a>
              <CopyEmail email={links.email} />
            </div>

            <ul className="mt-12 border-t border-line">
              {rows.map((r) => (
                <li key={r.label}>
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 border-b border-line py-5 transition-colors hover:text-accent-ink"
                  >
                    <span className="flex items-center gap-4">
                      {r.icon}
                      <span className="text-lg font-medium">{r.label}</span>
                      <span className="hidden font-mono text-sm text-muted sm:inline">{r.handle}</span>
                    </span>
                    <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" />
                  </a>
                </li>
              ))}
              <li>
                {has(links.resume) ? (
                  <a
                    href={links.resume}
                    download
                    className="group flex items-center justify-between gap-4 border-b border-line py-5 transition-colors hover:text-accent-ink"
                  >
                    <span className="flex items-center gap-4">
                      <Download />
                      <span className="text-lg font-medium">Resume</span>
                      <span className="hidden font-mono text-sm text-muted sm:inline">PDF</span>
                    </span>
                    <ArrowUpRight />
                  </a>
                ) : (
                  <div className="py-5">
                    <Todo value={links.resume} />
                  </div>
                )}
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
