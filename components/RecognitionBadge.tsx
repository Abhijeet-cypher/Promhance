import { ExternalLink, Trophy } from "lucide-react";

const RECOGNITION_URL = "https://www.itechguides.com/products/promhance/";

export default function RecognitionBadge({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <a
        href={RECOGNITION_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-start gap-3 rounded-xl border border-[#2a2a2a] bg-[#111111] px-4 py-3 text-sm transition-colors hover:border-blue-500/40 hover:bg-blue-500/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
      >
        <Trophy aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
        <span>
          <span className="block font-medium text-[#f5f5f5]">Recognized Among the Best Prompting Tools in 2026</span>
          <span className="mt-1 block text-[#a1a1a1]">Ranked #17 among 25 prompting tools by iTechGuides</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </span>
        <ExternalLink aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#a1a1a1]" />
      </a>
    );
  }

  return (
    <a
      href={RECOGNITION_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group mx-auto grid w-full max-w-[59rem] grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 rounded-xl border border-blue-500/25 bg-[#111111] px-4 py-3 text-left transition-colors hover:border-blue-500/50 hover:bg-[#141a24] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-x-4 sm:px-5"
    >
      <span className="flex h-14 w-12 shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-400">
        <Trophy aria-hidden="true" className="h-6 w-6 shrink-0" />
        <span className="text-sm font-bold leading-none">#17</span>
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-blue-400">Recognition</span>
        <span className="mt-1 block text-sm font-semibold leading-snug text-[#f5f5f5] sm:text-base">Recognized Among the Best Prompting Tools in 2026</span>
        <span className="mt-1 block text-xs leading-relaxed text-[#a1a1a1] sm:text-sm">Ranked #17 among 25 prompting tools by iTechGuides</span>
      </span>
      <span className="col-start-2 inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 group-hover:underline sm:col-start-auto">
        View recognition
        <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
        <span className="sr-only"> (opens in a new tab)</span>
      </span>
    </a>
  );
}
