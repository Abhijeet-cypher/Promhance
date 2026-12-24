import Link from "next/link";
import Image from "next/image";
import NewsletterSignup from "@/components/NewsletterSignup";
import RecognitionBadge from "@/components/RecognitionBadge";
import { CORE_TOOLS, PLATFORM_TOOLS } from "@/lib/tools";

const COLUMNS = [
  { title: "Tools", links: CORE_TOOLS },
  { title: "By AI", links: PLATFORM_TOOLS },
  {
    title: "More",
    links: [
      { href: "/viral-prompts", label: "Viral Prompts" },
      { href: "/blog", label: "Blog" },
      { href: "/pricing", label: "Pricing" },
      { href: "/history", label: "History" },
    ],
  },
];

const LINK = "inline-block py-1.5 text-sm text-[#a1a1a1] transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="relative z-10 w-full border-t border-[#1f1f1f] bg-[#0a0a0a]">
      <div className="mx-auto w-full max-w-[1400px] px-4 pb-8 pt-14 sm:px-10">
        <div className="grid gap-x-10 gap-y-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)_minmax(0,1fr)]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <Image src="/logo.svg" alt="" width={32} height={32} className="h-8 w-8" />
              <span className="text-xl font-semibold tracking-tight text-white">
                Prom<span className="text-blue-400">hance</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#a1a1a1]">
              Turns rough ideas into clear prompts for ChatGPT, Claude, Gemini and image tools.
            </p>
            <RecognitionBadge />
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <h2 className="mb-2 text-sm font-semibold text-white">{column.title}</h2>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={LINK}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <NewsletterSignup />
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-[#1f1f1f] pt-5">
          <p className="text-sm text-[#8c8c8c]">&copy; {new Date().getFullYear()} Promhance. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6">
            <Link href="/privacy" className={LINK}>Privacy Policy</Link>
            <Link href="/terms" className={LINK}>Terms of Service</Link>
            <Link href="/unsubscribe" className={LINK}>Unsubscribe</Link>
            <a href="https://github.com/Abhijeet-cypher/Promhance" target="_blank" rel="noreferrer" className={LINK}>GitHub</a>
            <a href="https://www.linkedin.com/company/145366012" target="_blank" rel="noreferrer" className={LINK}>LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
