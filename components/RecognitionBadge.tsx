import { ExternalLink } from "lucide-react";

const RECOGNITION_URL = "https://www.itechguides.com/products/promhance/";

/** Third-party listing, shown in the footer of every page. */
export default function RecognitionBadge() {
  return (
    <a
      href={RECOGNITION_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-5 inline-block max-w-xs text-sm leading-relaxed text-[#a1a1a1] transition-colors hover:text-white"
    >
      <span className="font-medium text-[#f5f5f5]">Featured on iTechGuides</span>
      <ExternalLink aria-hidden className="ml-1.5 inline h-3.5 w-3.5 align-[-2px]" />
      <span className="block">Listed among the best prompting tools of 2026</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
