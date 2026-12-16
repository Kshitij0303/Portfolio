"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { Close, Menu } from "./Icons";

export function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (window.scrollY < window.innerHeight * 0.5) setActive(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view (home page only).
  useEffect(() => {
    if (!onHome) return;
    const els = nav.map((n) => document.getElementById(n.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);
  const isActive = (id: string) => onHome && active === id;

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="shell flex h-16 items-center justify-between" aria-label="Main">
        <Link href="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid size-8 place-items-center rounded-md bg-accent font-display text-sm font-bold text-on-accent">
            KT
          </span>
          <span className="text-sm font-medium text-fg/85 transition-colors group-hover:text-fg">Kshitij Tungar</span>
        </Link>

        <div className="flex items-center gap-2">
          <ul className="mr-2 hidden items-center gap-1 md:flex">
            {nav.map((n) => (
              <li key={n.id}>
                <Link
                  href={href(n.id)}
                  aria-current={isActive(n.id) ? "true" : undefined}
                  className={`relative rounded-full px-3 py-2 text-sm transition-colors hover:text-fg ${
                    isActive(n.id) ? "text-fg" : "text-muted"
                  }`}
                >
                  {n.label}
                  <span
                    className={`absolute inset-x-3 -bottom-px h-px bg-accent transition-transform duration-300 ${
                      isActive(n.id) ? "scale-x-100" : "scale-x-0"
                    }`}
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-line text-muted hover:text-fg md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </nav>

      {open ? (
        <div id="mobile-menu" className="border-t border-line md:hidden">
          <ul className="shell flex flex-col py-3">
            {nav.map((n, i) => (
              <li key={n.id}>
                <Link
                  href={href(n.id)}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-3 font-display text-2xl font-semibold"
                >
                  <span className="font-mono text-xs text-accent-ink">0{i + 1}</span>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
