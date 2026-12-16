import { links, person } from "@/content/site";
import { GitHub, LinkedIn, Mail } from "./Icons";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {person.name}. Built with Next.js, deployed on Vercel.
        </p>
        <ul className="flex items-center gap-1">
          <li>
            <a href={links.github} className="grid size-10 place-items-center rounded-full hover:text-fg" aria-label="GitHub">
              <GitHub />
            </a>
          </li>
          <li>
            <a href={links.linkedin} className="grid size-10 place-items-center rounded-full hover:text-fg" aria-label="LinkedIn">
              <LinkedIn />
            </a>
          </li>
          <li>
            <a href={`mailto:${links.email}`} className="grid size-10 place-items-center rounded-full hover:text-fg" aria-label="Email">
              <Mail />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
