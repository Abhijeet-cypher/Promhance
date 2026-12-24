import type { Metadata } from "next";
import Link from "next/link";
import PromptEnhancer from "@/components/PromptEnhancer";
import RecognitionBadge from "@/components/RecognitionBadge";
import Footer from "@/components/Footer";
import { breadcrumbSchema } from "@/lib/schema";

const BASE_URL = "https://www.promhance.com";
const PATH = "/prompt-improver";
const URL = `${BASE_URL}${PATH}`;
const TITLE = "Free AI Prompt Improver — Fix and Improve Any Prompt";
const DESCRIPTION =
  "Paste a prompt that isn't working and get a clearer, more specific version for ChatGPT, Claude or Gemini. Free AI prompt improver, no account needed.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "prompt improver",
    "ai prompt improver",
    "free prompt improver",
    "improve prompt",
    "improve my prompt",
    "prompt refiner",
    "prompt fixer",
    "prompt optimizer",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: "website",
    images: [{ url: "/og", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og"] },
};

const PROBLEMS = [
  {
    symptom: "The answer is generic",
    cause: "No audience, purpose or background",
    fix: "Say who it is for, why you need it and what they already know",
  },
  {
    symptom: "The answer is too long or too short",
    cause: "No length or scope",
    fix: "Set a word count, a number of items or what to leave out",
  },
  {
    symptom: "The format is wrong",
    cause: "The output was never described",
    fix: "Ask for a table, an email, JSON or a numbered list by name",
  },
  {
    symptom: "Part of the task is ignored",
    cause: "Several requests packed into one sentence",
    fix: "Split them into numbered steps, in order",
  },
  {
    symptom: "The AI makes up details",
    cause: "Facts it needs are missing",
    fix: "Paste the source material and tell it to say when something is unknown",
  },
];

const EXAMPLES = [
  {
    title: "Work email",
    before: "write a follow up email to a client",
    weak: "It doesn't say what the follow-up is about, how well you know the client or what you want them to do.",
    after:
      "Write a follow-up email to a client who received our website redesign proposal 8 days ago and hasn't replied.\n\nGoal: get a yes or no to a 20-minute call this week.\nTone: friendly and direct, no guilt.\nInclude: one sentence recalling the main benefit, faster checkout on mobile.\nFormat: subject line plus a body under 90 words.",
    changed: "Added the situation, one clear goal, the tone and a length limit.",
  },
  {
    title: "Coding",
    before: "fix my python function its slow",
    weak: "There is no code, no input size and no target, so the AI can only list general tips.",
    after:
      "This Python 3.12 function removes duplicate orders from a list of about 200,000 dictionaries and takes 40 seconds.\n\n[paste function]\n\n1. Explain what makes it slow.\n2. Rewrite it to run in roughly linear time, using only the standard library.\n3. Keep the function name, arguments and output order unchanged.\n4. List any edge cases where the new version behaves differently.",
    changed: "Added the version, data size and current speed, plus what must stay the same.",
  },
  {
    title: "Study help",
    before: "explain photosynthesis",
    weak: "It could be answered for a child or a biology graduate. Nothing says which.",
    after:
      "Explain photosynthesis to a 15-year-old revising for a biology exam.\n\nCover: the light-dependent stage, the Calvin cycle and what limits the rate.\nUse one everyday analogy and define each technical term the first time it appears.\nFinish with 5 short quiz questions, with the answers listed separately at the end.",
    changed: "Added the reader, the exact topics and a way to check understanding.",
  },
  {
    title: "Marketing",
    before: "give me instagram captions for my bakery",
    weak: "It gives no product, customer or style, so every bakery would get the same captions.",
    after:
      "Write 6 Instagram captions for a neighborhood sourdough bakery launching a Saturday pre-order service.\n\nAudience: busy parents within walking distance.\nVoice: warm and a little dry, no exclamation marks.\nEach caption: under 30 words, with one concrete detail such as smell, time or price, ending with a prompt to order by Friday noon.\nAvoid: \"freshly baked goodness\" and similar clichés.",
    changed: "Added the offer, the audience, the voice and phrases to avoid.",
  },
];

const LEVELS = [
  {
    title: "Fix it: Low",
    body: "Corrects grammar and unclear wording but stays close to what you wrote. Use it when the prompt is nearly right.",
  },
  {
    title: "Refine it: Medium",
    body: "Adds the missing specifics, such as context, constraints and format, without padding. This is the default and suits most prompts.",
  },
  {
    title: "Expand it: High",
    body: "Builds a detailed prompt with steps, constraints, edge cases and output rules. Use it for complex or repeated work.",
  },
];

const MANUAL_PROMPT = `Improve the prompt below. Do not answer it.

1. List what is unclear or missing: goal, audience, context, constraints, output format.
2. Ask me up to 3 questions if the answers would change the result.
3. Rewrite the prompt so it can be used as is. Keep my intent and do not invent facts. Use [brackets] for anything I need to fill in.

Prompt: """
[paste your prompt]
"""`;

const FAQS = [
  {
    q: "How do I improve my prompt?",
    a: "Start with the result you want, then add who it is for, the background the AI cannot guess, any limits, and the output format. If an answer still misses, change the part of the prompt that caused the problem instead of starting again. Promhance can do the first rewrite for you.",
  },
  {
    q: "What is the difference between a prompt improver, enhancer and optimizer?",
    a: "Most tools use the words interchangeably. An improver or enhancer usually rewrites one prompt to make it clearer and more complete. An optimizer often means a developer tool that tests several versions of a prompt against examples and measures which works best. Promhance does the first job: it rewrites prompts and does not run scored tests.",
  },
  {
    q: "Is this AI prompt improver free?",
    a: "Yes. You can improve prompts for free, with no account or credit card required. Monthly usage limits apply.",
  },
  {
    q: "Does it work with ChatGPT, Claude and Gemini?",
    a: "Yes. The result is plain text that you can paste into ChatGPT, Claude, Gemini or another AI tool. For image prompts, switch the mode to Image Generation first.",
  },
  {
    q: "Will an improved prompt always give a better answer?",
    a: "No. Clearer instructions help when the original was vague. They cannot supply facts the model doesn't have, and a short factual question rarely needs rewriting. Read the improved prompt before you use it and correct any detail that doesn't match what you meant.",
  },
  {
    q: "What happens to the prompts I paste in?",
    a: "Your prompt is sent to a third-party AI provider (currently DeepSeek) to generate the improved version. The prompt and result are saved to your history, linked to an anonymous ID or to your account if you sign in, and you can delete any entry at any time.",
  },
];

const RELATED = [
  { href: "/ai-prompt-generator", label: "AI Prompt Generator" },
  { href: "/", label: "Prompt Enhancer" },
  { href: "/chatgpt-prompt-enhancer", label: "ChatGPT Prompt Enhancer" },
  { href: "/claude-prompt-improver", label: "Claude Prompt Improver" },
  { href: "/gemini-prompt-enhancer", label: "Gemini Prompt Enhancer" },
  { href: "/image-prompt-enhancer", label: "Image Prompt Enhancer" },
  { href: "/blog/how-to-write-better-ai-prompts", label: "How to write better prompts" },
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Promhance Prompt Improver",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    description: DESCRIPTION,
    url: URL,
    publisher: { "@id": `${BASE_URL}/#organization` },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Prompt Improver", path: PATH },
  ]),
];

const H2 = "text-2xl sm:text-3xl font-bold text-white mb-4 tracking-tight text-center";
const BODY = "text-base text-[#a1a1a1] leading-relaxed";
const INTRO = `${BODY} max-w-xl mx-auto text-center mb-8`;
const CARD = "rounded-2xl bg-[#111111] border border-[#2a2a2a]";
const LINK = "text-blue-400 hover:text-blue-300 underline underline-offset-4";

export default function PromptImproverPage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center overflow-hidden bg-[#0a0a0a] text-[#f5f5f5] selection:bg-white/20 pt-24">
      <div className="relative z-10 w-full flex flex-col items-center flex-grow mb-12">
        <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-10">
          <div className="mb-6 sm:mb-10 text-center space-y-4 pt-12 sm:pt-16">
            <h1 className="animate-fade-in-up text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
              AI Prompt Improver
            </h1>
            <p className="animate-fade-in-up max-w-xl mx-auto text-base sm:text-lg text-[#a1a1a1] leading-relaxed">
              Paste a prompt that isn&apos;t giving you what you want. Promhance rewrites it to be clearer and more
              specific.
            </p>
            <div className="animate-fade-in-up pt-2" style={{ animationDelay: "210ms" }}>
              <RecognitionBadge />
            </div>
          </div>
          <div className="animate-fade-in-up pb-4">
            <PromptEnhancer defaultMode="General" />
          </div>
        </div>

        <article className="w-full max-w-5xl mx-auto px-6 sm:px-10 py-16 sm:py-20 border-t border-[#1a1a1a] space-y-16 sm:space-y-24">
          <section>
            <h2 className={H2}>What is a prompt improver?</h2>
            <p className={`${BODY} max-w-xl mx-auto`}>
              A prompt improver takes a prompt you have already written and rewrites it so an AI model has less to
              guess. It keeps your goal, then adds what is missing, such as context, limits and an output format. You
              paste the new version into ChatGPT, Claude, Gemini or another AI tool.
            </p>
          </section>

          <section>
            <h2 className={H2}>Why your prompt isn&apos;t working</h2>
            <p className={INTRO}>Start from what went wrong in the answer. It usually points to what the prompt left out.</p>
            <div className={`${CARD} overflow-x-auto`}>
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#2a2a2a] text-white">
                    <th scope="col" className="p-4 font-semibold">What you see</th>
                    <th scope="col" className="p-4 font-semibold">Likely cause</th>
                    <th scope="col" className="p-4 font-semibold">How to fix it</th>
                  </tr>
                </thead>
                <tbody>
                  {PROBLEMS.map((p) => (
                    <tr key={p.symptom} className="border-b border-[#1a1a1a] last:border-0 align-top text-[#a1a1a1]">
                      <th scope="row" className="p-4 font-medium text-[#f5f5f5]">{p.symptom}</th>
                      <td className="p-4 leading-relaxed">{p.cause}</td>
                      <td className="p-4 leading-relaxed">{p.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2}>Improved prompt examples</h2>
            <p className={INTRO}>
              These illustrative examples show what a good rewrite changes. Your own result will depend on your prompt
              and settings.
            </p>
            <div className="space-y-6">
              {EXAMPLES.map((ex) => (
                <div key={ex.title} className={`${CARD} p-5 sm:p-6`}>
                  <h3 className="text-lg font-semibold text-white mb-4">{ex.title}</h3>
                  <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8">
                    <div>
                      <p className="text-sm font-semibold text-[#a1a1a1] mb-1">Before</p>
                      <p className="text-sm text-[#d4d4d4] leading-relaxed">{ex.before}</p>
                      <p className="text-sm text-[#a1a1a1] leading-relaxed mt-2">{ex.weak}</p>
                    </div>
                    <div className="border-t border-[#2a2a2a] pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-8">
                      <p className="text-sm font-semibold text-blue-400 mb-1">After</p>
                      <p className="text-sm text-[#d4d4d4] leading-relaxed whitespace-pre-line">{ex.after}</p>
                      <p className="text-sm text-[#a1a1a1] leading-relaxed mt-3">{ex.changed}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className={H2}>Fix, refine or expand a prompt</h2>
            <p className={INTRO}>The Enhancement Depth setting controls how much Promhance changes.</p>
            <dl className="grid gap-5 sm:grid-cols-3 sm:gap-6">
              {LEVELS.map((l) => (
                <div key={l.title} className={`${CARD} p-6`}>
                  <dt className="text-base sm:text-lg font-semibold text-white mb-1">{l.title}</dt>
                  <dd className={BODY}>{l.body}</dd>
                </div>
              ))}
            </dl>
            <p className={`${BODY} max-w-xl mx-auto text-center mt-8`}>
              After the first result, use the quick actions to make it more detailed, shorter, simpler or more formal.
            </p>
          </section>

          <section>
            <h2 className={H2}>Improve a prompt inside ChatGPT or Claude</h2>
            <p className={INTRO}>
              You can also ask the AI you already use. Copy this, then add your prompt at the end. It works because it
              tells the model to rewrite your prompt instead of answering it.
            </p>
            <pre className={`${CARD} max-w-3xl mx-auto p-5 text-sm text-[#d4d4d4] leading-relaxed whitespace-pre-wrap font-mono`}>{MANUAL_PROMPT}</pre>
            <p className={`${BODY} max-w-xl mx-auto text-center mt-6`}>
              This technique is called{" "}
              <Link href="/blog/what-is-meta-prompting" className={LINK}>meta prompting</Link>. The guide has more
              templates and explains when it fails.
            </p>
          </section>

          <section>
            <h2 className={`${H2} mb-6`}>Frequently asked questions</h2>
            <div className="space-y-3 max-w-3xl mx-auto">
              {FAQS.map((faq) => (
                <div key={faq.q} className={`${CARD} p-6`}>
                  <h3 className="text-base sm:text-lg font-semibold text-white mb-2 leading-snug">{faq.q}</h3>
                  <p className={`${BODY} max-w-2xl`}>{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          <nav aria-label="Related tools" className="flex flex-wrap justify-center gap-3">
            {RELATED.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="text-sm px-4 py-2 rounded-xl bg-[#111111] border border-[#2a2a2a] text-[#d4d4d4] hover:border-blue-500/40 transition-colors"
              >
                {r.label}
              </Link>
            ))}
          </nav>
        </article>
      </div>

      {SCHEMAS.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <Footer />
    </main>
  );
}
