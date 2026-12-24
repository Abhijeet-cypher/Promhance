import Link from "next/link";
import PromptEnhancer from "@/components/PromptEnhancer";
import ToolHero from "@/components/ToolHero";
import AICompatibility from "@/components/AICompatibility";
import ExampleShowcase from "@/components/ExampleShowcase";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import { PLAN_LIMITS } from "@/lib/plans";

const DEPTHS = [
  {
    name: "Low",
    body: "Fixes grammar and clarity, and stays close to your own words.",
    when: "Your prompt is nearly there.",
  },
  {
    name: "Medium",
    body: "Adds the subject, context, format and limits an AI needs to give a useful answer.",
    when: "Most of the time. This is the default.",
  },
  {
    name: "High",
    body: "Spells out every part: role, steps, edge cases and what a good result looks like.",
    when: "The result has to be right first time.",
  },
];

const START_FROM = [
  { have: "I have an idea, but no prompt", use: "Prompt Generator", href: "/ai-prompt-generator" },
  { have: "My prompt gives poor answers", use: "Prompt Improver", href: "/prompt-improver" },
  { have: "I want to make a picture", use: "Image Prompt Enhancer", href: "/image-prompt-enhancer" },
  { have: "I'm planning a video", use: "YouTube Prompt Generator", href: "/youtube-prompt-generator" },
  { have: "I want to test a prompt", use: "PromAI", href: "/promai" },
  { have: "I'm just looking for ideas", use: "Viral Prompts", href: "/viral-prompts" },
];

const { anonymous, free } = PLAN_LIMITS;
const ALLOWANCES = [
  { label: "Enhancements a month", anonymous: anonymous.enhancementsPerMonth, free: free.enhancementsPerMonth },
  { label: "At High depth", anonymous: anonymous.detailPerMonth, free: free.detailPerMonth },
  { label: "One-click refinements", anonymous: anonymous.refinePerMonth, free: free.refinePerMonth },
  { label: "Deep research runs", anonymous: anonymous.researchPerMonth, free: free.researchPerMonth },
  { label: "PromAI messages", anonymous: anonymous.promaiPerMonth, free: free.promaiPerMonth },
];

const FAQS = [
  {
    q: "What is an AI prompt enhancer?",
    a: "It is a tool that takes a simple idea and rewrites it as a clear, detailed prompt. Promhance adds what is usually missing, such as context, limits and the format you want back, so the AI has less to guess.",
  },
  {
    q: "Which AI models work with Promhance?",
    a: "The prompts are plain text, so you can paste them into ChatGPT, Claude, Gemini, Midjourney and most other AI tools. Pick the prompt type that matches what you are making.",
  },
  {
    q: "Is Promhance free to use?",
    a: "Yes. You can start for free, with no credit card and no account. Free use has monthly limits, and a free account raises them. The pricing page shows the Pro and Power plans.",
  },
  {
    q: "Why are parts of my prompt highlighted?",
    a: "Those are details only you know, such as a name, price or date. Promhance leaves a blank instead of making something up, and gives you a box to fill in for each one.",
  },
  {
    q: "What is PromptOps?",
    a: "PromptOps means managing prompts like any other working material: writing them well, keeping versions and improving them over time. Promhance covers the first steps, with clear prompts, one-click refinements and a history of each version.",
  },
];

const SECTION = "mx-auto w-full max-w-5xl px-4 py-20 sm:px-10 sm:py-28";
const H2 = "max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-[-0.025em] text-white sm:text-[2.5rem]";
const LEAD = "mt-4 max-w-xl text-pretty text-base leading-relaxed text-[#a1a1a1] sm:text-lg";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-hidden bg-[#0a0a0a] pt-16 text-[#f5f5f5] selection:bg-blue-500/30">
      <ToolHero
        title="Turn a rough idea into a prompt that works"
        intro="Promhance is a free AI prompt enhancer for ChatGPT, Claude, Gemini and Midjourney. No account needed."
      >
        <PromptEnhancer />
      </ToolHero>

      <AICompatibility />

      <section className="mx-auto w-full max-w-[1400px] px-4 py-20 sm:px-10 sm:py-28">
        <h2 className={H2}>One sentence in, a full prompt out</h2>
        <p className={`${LEAD} mb-8`}>
          These are unedited results from our Prompt Generator. The highlighted parts are details only you know, so it
          asks you for them instead of guessing.
        </p>
        <ExampleShowcase />
      </section>

      <section className="w-full border-y border-[#1f1f1f] bg-[#0f0f0f]">
        <div className={SECTION}>
          <h2 className={H2}>You decide how much changes</h2>
          <p className={LEAD}>Enhancement depth sets how far Promhance goes beyond what you wrote.</p>
          <dl className="mt-12">
            {DEPTHS.map((d) => (
              <div
                key={d.name}
                className="grid gap-x-10 gap-y-2 border-t border-[#2a2a2a] py-6 sm:grid-cols-[8rem_minmax(0,3fr)_minmax(0,2fr)]"
              >
                <dt className="text-xl font-semibold text-white">{d.name}</dt>
                <dd className="text-base leading-relaxed text-[#d4d4d4]">{d.body}</dd>
                <dd className="text-base leading-relaxed text-[#a1a1a1]">{d.when}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={SECTION}>
        <h2 className={H2}>Starting from somewhere else?</h2>
        <p className={LEAD}>There is a tool for each starting point, and they all share one history.</p>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {START_FROM.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="block h-full rounded-2xl border border-[#262626] bg-[#111111] px-5 py-5 transition-colors hover:border-[#4a4a4a] hover:bg-[#161616]"
              >
                <span className="block text-lg font-medium text-white">{s.have}</span>
                <span className="mt-1 block text-base text-blue-400">{s.use}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="w-full border-y border-[#1f1f1f] bg-[#0f0f0f]">
        <div className={`${SECTION} grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16`}>
          <div>
            <h2 className={H2}>Free to start, more when you sign in</h2>
            <p className={LEAD}>A free account also keeps your history in sync across devices.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/login" className="btn-secondary">
                Create a free account
              </Link>
              <Link href="/pricing" className="text-base font-medium text-blue-400 underline underline-offset-4 hover:text-blue-300">
                See paid plans
              </Link>
            </div>
          </div>
          <table className="w-full self-start text-left text-base">
            <thead>
              <tr className="border-b border-[#2a2a2a] text-sm text-[#a1a1a1]">
                <th scope="col" className="pb-3 font-normal">What you get</th>
                <th scope="col" className="pb-3 pl-4 text-right font-normal">No account</th>
                <th scope="col" className="pb-3 pl-4 text-right font-normal">Free account</th>
              </tr>
            </thead>
            <tbody>
              {ALLOWANCES.map((row) => (
                <tr key={row.label} className="border-b border-[#2a2a2a]">
                  <th scope="row" className="py-4 font-normal text-[#d4d4d4]">{row.label}</th>
                  <td className="py-4 pl-4 text-right tabular-nums text-[#a1a1a1]">{row.anonymous || "None"}</td>
                  <td className="py-4 pl-4 text-right font-semibold tabular-nums text-white">{row.free}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={`${SECTION} max-w-3xl`}>
        <h2 className={`${H2} mb-8`}>Questions people ask</h2>
        <Faq items={FAQS} />
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }),
        }}
      />

      <Footer />
    </main>
  );
}
