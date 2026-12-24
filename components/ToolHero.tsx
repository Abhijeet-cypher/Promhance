import type { ReactNode } from "react";

/**
 * The opening of every tool page: what it does, then the tool itself. Kept
 * short on purpose so the text box is on screen without scrolling.
 */
export default function ToolHero({
  title,
  intro,
  children,
}: {
  title: ReactNode;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 pb-16 sm:px-10 sm:pb-20">
      <div className="mx-auto mb-7 max-w-3xl pt-6 text-center sm:mb-9 sm:pt-12">
        <h1 className="text-balance text-[2.125rem] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.5rem]">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-[#a1a1a1] sm:text-lg">
          {intro}
        </p>
      </div>
      {children}
    </div>
  );
}
