/**
 * Blanks are details only the user knows, written by the model in square
 * brackets: `[product name]`. The instructions in `lib/prompt-modes.ts` set
 * that format; this file finds the blanks and fills them in. Everything runs
 * in the browser, so what people type is never sent to our API.
 */
export type Blank = {
  /** Same for every spelling of a blank, so repeats share one input. */
  key: string;
  label: string;
  /** Example text the model gave, shown inside the input. */
  hint?: string;
  /** Asks for longer source text, so it gets a larger input. */
  long: boolean;
};

export type BlankValues = Record<string, string>;

type Match = { start: number; end: number; name: string };

// Punctuation that only shows up in code or templates is not allowed inside.
const BLANK = /\[([A-Za-z][^[\]\n{}<>=;|]{1,119})\]/g;
const CODE = /```[\s\S]*?(?:```|$)|`[^`\n]*`/g;

function findMatches(text: string): Match[] {
  const code = [...text.matchAll(CODE)].map((m) => [m.index, m.index + m[0].length]);
  const matches: Match[] = [];
  for (const m of text.matchAll(BLANK)) {
    const start = m.index;
    const end = start + m[0].length;
    if (code.some(([from, to]) => start >= from && start < to)) continue;
    // `items[index]`, `![alt]`, `\[escaped]` and `[label](link)` are not blanks.
    if (/[\w\])!\\]/.test(text.charAt(start - 1)) || /[([]/.test(text.charAt(end))) continue;
    matches.push({ start, end, name: m[1].trim() });
  }
  return matches;
}

// "city, e.g. Leeds" and "tone (such as formal)": the rest is only an example.
const HINT = /[\s,(:-]+((?:e\.g\.|for example|such as)[,\s].*?)\)?$/i;

/** "Your product name" and "insert product name" are the same blank. */
function baseName(name: string): string {
  return name.replace(HINT, "").replace(/^(?:(?:insert|enter|add|your|the)\s+)+/i, "").replace(/\s+/g, " ") || name;
}

const keyOf = (name: string) => baseName(name).toLowerCase();

export function findBlanks(text: string): Blank[] {
  const blanks = new Map<string, Blank>();
  for (const { name } of findMatches(text)) {
    const key = keyOf(name);
    if (blanks.has(key)) continue;
    const base = baseName(name);
    blanks.set(key, {
      key,
      label: base.charAt(0).toUpperCase() + base.slice(1),
      hint: name.match(HINT)?.[1],
      long: /^paste\b/i.test(base),
    });
  }
  return [...blanks.values()];
}

/** Splits text around its blanks; `value` is empty while a blank is unfilled. */
export function splitBlanks(
  text: string,
  values: BlankValues
): (string | { raw: string; value: string })[] {
  const parts: (string | { raw: string; value: string })[] = [];
  let last = 0;
  for (const { start, end, name } of findMatches(text)) {
    if (start > last) parts.push(text.slice(last, start));
    parts.push({ raw: text.slice(start, end), value: (values[keyOf(name)] ?? "").trim() });
    last = end;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export function fillBlanks(text: string, values: BlankValues): string {
  return splitBlanks(text, values)
    .map((part) => (typeof part === "string" ? part : part.value || part.raw))
    .join("");
}
