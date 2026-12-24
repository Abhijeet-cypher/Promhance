"use client";

import { useId } from "react";
import { Check, Copy, Pencil } from "lucide-react";
import type { Blank, BlankValues } from "@/lib/prompt-blanks";

const FIELD =
  "w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-2 text-base sm:text-sm text-[#f5f5f5] placeholder:text-[#525252] focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/40";

const BUTTON =
  "flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors";
const QUIET = "border-[#2a2a2a] bg-[#0a0a0a] text-[#a1a1a1] hover:border-[#3a3a3a] hover:text-white";

/**
 * One input per blank in the prompt. Copying is never blocked, only flagged.
 * The inputs can be folded away so the whole prompt is easy to read. The parent
 * owns `isOpen` because the generator shows its refine options only once closed.
 */
export default function PromptBlanks({
  blanks,
  missing,
  values,
  isCopied,
  copiedWithBlanks,
  isOpen,
  onToggle,
  onChange,
  onCopy,
}: {
  blanks: Blank[];
  missing: Blank[];
  values: BlankValues;
  isCopied: boolean;
  copiedWithBlanks: boolean;
  isOpen: boolean;
  onToggle: () => void;
  onChange: (key: string, value: string) => void;
  onCopy: () => void;
}) {
  const id = useId();
  const done = missing.length === 0;
  const flagged = copiedWithBlanks && !done;

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="shrink-0 border-t border-[#1f1f1f] px-5 sm:px-6 py-4"
    >
      <div className={`flex flex-wrap justify-between gap-x-3 gap-y-2.5 sm:flex-nowrap ${isOpen || flagged ? "items-start" : "items-center"}`}>
        <div className="min-w-0">
          <h3 id={`${id}-title`} className="text-sm font-semibold text-white">
            {done
              ? "All details filled in"
              : `${missing.length} ${missing.length === 1 ? "detail" : "details"} to fill in`}
          </h3>
          <p role="status" className={`text-xs leading-relaxed ${flagged ? "text-amber-300" : "text-[#a1a1a1]"}`}>
            {flagged
              ? `Copied, but still blank: ${missing.map((b) => b.label.toLowerCase()).join(", ")}.`
              : !isOpen
                ? null
                : done
                  ? "Your prompt is ready to copy."
                  : "The AI needs these from you. Type them here and the prompt updates."}
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            aria-controls={`${id}-fields`}
            className={`${BUTTON} ${QUIET}`}
          >
            {isOpen ? done && <Check className="h-3.5 w-3.5" /> : <Pencil className="h-3.5 w-3.5" />}
            {isOpen ? (done ? "Done" : "Hide") : done ? "Edit details" : "Fill in"}
          </button>
          <button
            type="button"
            onClick={onCopy}
            className={`${BUTTON} ${
              done || isCopied ? "border-blue-500/40 bg-blue-500/15 text-blue-300 hover:bg-blue-500/20" : QUIET
            }`}
          >
            {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {isCopied ? "Copied!" : done ? "Copy prompt" : "Copy anyway"}
          </button>
        </div>
      </div>

      <div
        id={`${id}-fields`}
        className={`mt-3 gap-x-3 gap-y-2.5 sm:grid-cols-2 sm:max-h-52 sm:overflow-y-auto sm:p-0.5 ${isOpen ? "grid" : "hidden"}`}
      >
        {blanks.map((blank) => {
          const field = {
            id: `${id}-${blank.key}`,
            value: values[blank.key] ?? "",
            placeholder: blank.hint,
            autoComplete: "off",
            onChange: (e: { target: { value: string } }) => onChange(blank.key, e.target.value),
          };
          return (
            <div key={blank.key} className={blank.long ? "sm:col-span-2" : undefined}>
              <label htmlFor={field.id} className="mb-1 block text-xs font-medium text-[#d4d4d4]">
                {blank.label}
              </label>
              {blank.long ? (
                <textarea {...field} rows={2} className={`${FIELD} resize-y`} />
              ) : (
                <input {...field} type="text" className={FIELD} />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
