"use client";

import { useState } from "react";
import { GENERATOR_EXAMPLES } from "@/lib/generator-examples";
import { splitBlanks } from "@/lib/prompt-blanks";
import { loadIdea } from "@/lib/load-idea";

/** One plain sentence next to the prompt it became. Results are real and unedited. */
export default function ExampleShowcase() {
  const [active, setActive] = useState(0);
  const example = GENERATOR_EXAMPLES[active];

  return (
    <div>
      <div role="group" aria-label="Choose an example" className="flex flex-wrap gap-2">
        {GENERATOR_EXAMPLES.map((ex, i) => (
          <button
            key={ex.title}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`min-h-10 rounded-full border px-4 text-sm font-medium transition-colors ${
              i === active
                ? "border-white bg-white text-[#0a0a0a]"
                : "border-[#333] text-[#d4d4d4] hover:border-[#5a5a5a] hover:text-white"
            }`}
          >
            {ex.title}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <div className="lg:py-6">
          <p className="text-sm text-[#a1a1a1]">You type</p>
          <p className="mt-3 text-balance text-3xl font-medium leading-tight tracking-tight text-white sm:text-[2.5rem]">
            {example.input}
          </p>
          <button
            type="button"
            onClick={() => loadIdea({ prompt: example.input, mode: example.mode })}
            className="btn-secondary mt-7"
          >
            Try this example
          </button>
        </div>

        <div className="rounded-2xl border border-[#2a2a2a] bg-[#141414] p-5 sm:p-7">
          <p className="text-sm text-[#a1a1a1]">You get</p>
          {/* Fixed height so switching examples never moves the page. */}
          <div
            key={active}
            tabIndex={0}
            role="region"
            aria-label={`Prompt for: ${example.title}`}
            className="animate-fade-in mt-3 h-[26rem] overflow-y-auto whitespace-pre-line pr-2 text-[0.9375rem] leading-7 text-[#dcdcdc]"
          >
            {splitBlanks(example.result, {}).map((part, i) =>
              typeof part === "string" ? (
                part
              ) : (
                <mark key={i} className="rounded bg-amber-400/15 px-1 py-0.5 text-amber-200">
                  {part.raw}
                </mark>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
