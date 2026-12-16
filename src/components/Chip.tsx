import { isTodo } from "@/lib/todo";
import { Todo } from "./Todo";

export function Chip({ children }: { children: string }) {
  if (isTodo(children)) return <Todo value={children} />;
  return (
    <span className="inline-flex items-center rounded-full border border-line px-2.5 py-1 text-xs leading-none text-muted">
      {children}
    </span>
  );
}

export function ChipList({ items, label }: { items: string[]; label?: string }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {items.map((s) => (
        <li key={s}>
          <Chip>{s}</Chip>
        </li>
      ))}
    </ul>
  );
}
