import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  download?: boolean;
  className?: string;
};

export function Button({ href, children, variant = "primary", external, download, className = "" }: Props) {
  const cls = `group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98] motion-reduce:transform-none ${
    variant === "primary"
      ? "bg-accent text-on-accent hover:bg-accent/85"
      : "border border-line-strong text-fg hover:border-fg/60"
  } ${className}`;
  if (external || download || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: "" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
