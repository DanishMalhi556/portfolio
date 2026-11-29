export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function pad(n: number, length = 2) {
  return String(n).padStart(length, "0");
}

export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

export function isTodo(value: string | undefined) {
  return !value || value.startsWith("TODO");
}
