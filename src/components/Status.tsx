import type { Project } from "@/content/site";

export function Status({ status }: { status: Project["status"] }) {
  if (!status) return null;
  const dot =
    status === "Live" ? (
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
        <span className="relative inline-flex size-2 rounded-full bg-accent" />
      </span>
    ) : status === "In progress" ? (
      <span className="size-2 rounded-full border border-accent-ink" />
    ) : (
      <span className="size-2 rounded-full bg-muted/60" />
    );
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-wide text-muted uppercase">
      {dot}
      {status}
    </span>
  );
}
