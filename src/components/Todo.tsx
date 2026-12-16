import { isTodo, showTodos, todoNote } from "@/lib/todo";

/** Dashed badge marking missing content. Rendered only in development. */
export function Todo({ value, className = "" }: { value: string; className?: string }) {
  if (!showTodos) return null;
  return (
    <span
      className={`inline-flex items-start gap-2 rounded-md border border-dashed border-todo/70 bg-todo/5 px-2.5 py-1.5 font-mono text-xs leading-snug text-todo ${className}`}
      title="Only visible in development"
    >
      <strong className="shrink-0 font-semibold">TODO</strong>
      <span>{isTodo(value) ? todoNote(value) : value}</span>
    </span>
  );
}

/** Renders text, or a TODO badge if the text is a placeholder. */
export function T({ value, className }: { value: string; className?: string }) {
  if (isTodo(value)) return <Todo value={value} className={className} />;
  return <>{value}</>;
}
