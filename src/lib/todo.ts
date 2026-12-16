/** Text that may be a TODO placeholder. */
export type Text = string;

const PREFIX = "TODO: ";

/** Mark content that still needs to be written. */
export function todo(note: string): Text {
  return PREFIX + note;
}

export function isTodo(value: unknown): value is string {
  return typeof value === "string" && value.startsWith(PREFIX);
}

export function todoNote(value: string) {
  return value.slice(PREFIX.length);
}

/** True when a value is real content (not empty, not a TODO). */
export function has(value: string | undefined | null): value is string {
  return !!value && !isTodo(value);
}

export const showTodos = process.env.NODE_ENV !== "production";
