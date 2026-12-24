import type { Metadata } from "next";
import Link from "next/link";
import PromptEnhancer from "@/components/PromptEnhancer";
import RecognitionBadge from "@/components/RecognitionBadge";
import UseIdeaButton from "@/components/UseIdeaButton";
import Footer from "@/components/Footer";
import { GENERATOR_EXAMPLES } from "@/lib/generator-examples";
import { splitBlanks } from "@/lib/prompt-blanks";
import { breadcrumbSchema } from "@/lib/schema";

const BASE_URL = "https://www.promhance.com";
const PATH = "/ai-prompt-generator";
const URL = `${BASE_URL}${PATH}`;
const TITLE = "Free AI Prompt Generator for ChatGPT, Claude & Gemini";
const DESCRIPTION =
  "Say what you want to do and get a ready-to-use prompt for ChatGPT, Claude, Gemini or Midjourney. Free AI prompt generator, no sign-up needed.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "prompt generator",
    "ai prompt generator",
    "free ai prompt generator",
    "chatgpt prompt generator",
    "claude prompt generator",
    "gemini prompt generator",
    "prompt maker",
    "prompt builder",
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

const STEPS = [
  {
    title: "Say what you want to do",
    body: "One plain sentence is enough, such as \"I need to email customers about a price increase\". Add any facts you already know.",
  },
  {
    title: "Pick a type and generate",
    body: "Choose what the prompt is for: chat, images, writing, code, marketing or anything else.",
  },
  {
    title: "Fill in the blanks and copy",
    body: "If the prompt needs something only you know, such as a name or price, a box appears for it. Fill it in, then copy the finished prompt.",
  },
];

const IDEAS: { mode: string; label: string; ideas: string[] }[] = [
  {
    mode: "LLM Prompt",
    label: "Everyday chat",
    ideas: [
      "Make me a study plan for my maths exam",
      "Summarize a long report for my boss",
      "Help me decide between two job offers",
    ],
  },
  {
    mode: "Marketing",
    label: "Marketing",
    ideas: [
      "Invite people to our bakery opening",
      "Write Instagram captions for a new product",
      "Win back customers who stopped buying",
    ],
  },
  {
    mode: "Technical/Code",
    label: "Code",
    ideas: [
      "Build a landing page for a mobile app",
      "Write unit tests for a function I already have",
      "Clean up a messy CSV file with Python",
    ],
  },
  {
    mode: "Creative Writing",
    label: "Creative writing",
    ideas: [
      "Song lyrics about leaving home",
      "A mystery short story set on a night train",
      "A funny best man speech",
    ],
  },
  {
    mode: "Image Generation",
    label: "Images",
    ideas: [
      "A poster for our school spring fair",
      "A minimalist logo for a running club",
      "A portrait of an astronaut in a flower field",
    ],
  },
  {
    mode: "General",
    label: "Anything else",
    ideas: [
      "Plan a week of cheap, healthy dinners",
      "Plan a three-day trip to Lisbon",
      "Write a polite complaint to my landlord",
    ],
  },
];

const AI_TOOLS = [
  {
    tool: "ChatGPT",
    type: "LLM Prompt",
    tip: "Paste the prompt into a new chat, so earlier messages don't affect the answer.",
    href: "/chatgpt-prompt-enhancer",
    link: "ChatGPT prompt tips",
  },
  {
    tool: "Claude",
    type: "LLM Prompt",
    tip: "When you add a long document, keep it clearly separate from your instructions.",
    href: "/claude-prompt-improver",
    link: "Claude prompt tips",
  },
  {
    tool: "Gemini",
    type: "LLM Prompt",
    tip: "Say which format you want back, such as a table, a list or a short email.",
    href: "/gemini-prompt-enhancer",
    link: "Gemini prompt tips",
  },
  {
    tool: "Midjourney and other image tools",
    type: "Image Generation",
    tip: "The result describes a scene instead of giving instructions. Add settings such as aspect ratio yourself.",
    href: "/image-prompt-enhancer",
    link: "Image prompt tips",
  },
  {
    tool: "Coding assistants",
    type: "Technical/Code",
    tip: "Add your language, version and any code that must not change.",
    href: "/blog/vibe-coding-prompts-2026",
    link: "Coding prompt tips",
  },
];

const WHICH_TOOL = [
  { have: "An idea, but no prompt", use: "Prompt Generator", href: PATH, does: "Writes a new prompt from scratch" },
  { have: "A rough prompt you want to make stronger", use: "Prompt Enhancer", href: "/", does: "Adds detail and structure, at the depth you choose" },
  { have: "A prompt that gives poor answers", use: "Prompt Improver", href: "/prompt-improver", does: "Shows what is missing and rewrites it" },
  { have: "An idea for a picture", use: "Image Prompt Enhancer", href: "/image-prompt-enhancer", does: "Adds light, framing and style" },
  { have: "An idea for a video script or title", use: "YouTube Prompt Generator", href: "/youtube-prompt-generator", does: "Focuses on hooks, scripts and titles" },
  { have: "A prompt you want to try out", use: "PromAI", href: "/promai", does: "Runs the prompt and shows you the answer" },
  { have: "Nothing yet, just browsing", use: "Viral Prompts", href: "/viral-prompts", does: "Offers 400+ ready-made prompts to copy" },
];

const CHECKS = [
  { title: "The goal is yours.", body: "Make sure it asks for the result you had in mind, not a similar one." },
  { title: "The facts are right.", body: "Change any audience, tone or detail that doesn't fit. The generator has to make some choices for you." },
  { title: "No blanks are left.", body: "An AI may guess what goes in an empty blank, and the guess can look convincing." },
  { title: "The length and format suit you.", body: "It's easier to change \"150 words\" in the prompt than to cut the answer down later." },
];

const TEMPLATE = `You are a [role].

Task: [what you want done, in one sentence]
Context: [who it is for and what they already know]
Must include: [facts, points or sources to use]
Avoid: [anything that would make the answer wrong for you]
Format: [length and layout, such as a 5-row table or a 120-word email]

If something important is missing, ask me before you start.`;

const FAQS = [
  {
    q: "What is the best way to use an AI prompt generator?",
    a: "Describe the result you want in one or two plain sentences and include the facts you know, such as who it is for. Pick the closest type, generate the prompt, fill in any blanks, then read it once before you paste it into your AI tool.",
  },
  {
    q: "Is this prompt generator free?",
    a: "Yes. You can generate prompts for free without an account or credit card. Monthly limits apply, and they are shared with the Promhance prompt enhancer. Signing in to a free account gives you more.",
  },
  {
    q: "Can I use it as a ChatGPT prompt generator?",
    a: "Yes. Choose LLM Prompt, generate your prompt and paste it into ChatGPT, or use the Open in menu to go straight there. The same prompt also works in Claude, Gemini, Copilot and other chat assistants.",
  },
  {
    q: "Can it generate image prompts for Midjourney or Gemini?",
    a: "Yes. Choose Image Generation and describe the picture. You get a description with a subject, setting, light and style. It does not add Midjourney settings such as aspect ratio, so add those yourself.",
  },
  {
    q: "What is the difference between a prompt generator and a prompt enhancer?",
    a: "A prompt generator starts from a goal and writes a new prompt. A prompt enhancer starts from a prompt you already have and makes it clearer. If you have only an idea, use the generator. If you have a draft, use the enhancer.",
  },
  {
    q: "Why does my prompt have blanks in it?",
    a: "Some details are known only to you, such as a price, a name or your CV. The generator leaves a blank instead of making them up, and shows a box for each one. You can still copy the prompt with blanks if you want to reuse it as a template.",
  },
  {
    q: "What happens to what I type?",
    a: "Your request is sent to a third-party AI provider (currently DeepSeek) to write the prompt. The request and result are saved to your history, which you can delete. What you type into the blanks is not sent or saved when you copy the prompt. It leaves your browser only if you test the prompt in PromAI or open it in another AI tool.",
  },
];

const RELATED = [
  { href: "/", label: "Prompt Enhancer" },
  { href: "/prompt-improver", label: "Prompt Improver" },
  { href: "/image-prompt-enhancer", label: "Image Prompt Enhancer" },
  { href: "/midjourney-prompt-generator", label: "Midjourney Prompt Generator" },
  { href: "/youtube-prompt-generator", label: "YouTube Prompt Generator" },
  { href: "/viral-prompts", label: "Viral Prompts" },
  { href: "/blog/how-to-write-better-ai-prompts", label: "How to write better prompts" },
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Promhance AI Prompt Generator",
    applicationCategory: "UtilitiesApplication",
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
    { name: "AI Prompt Generator", path: PATH },
  ]),
];

const H2 = "text-2xl sm:text-3xl font-bold text-white mb-4 tracking-tight text-center";
const BODY = "text-base text-[#a1a1a1] leading-relaxed";
const INTRO = `${BODY} max-w-xl mx-auto text-center mb-8`;
const CARD = "rounded-2xl bg-[#111111] border border-[#2a2a2a]";
const LINK = "text-blue-400 hover:text-blue-300 underline underline-offset-4";
const TH = "p-4 font-semibold";

export default function AiPromptGeneratorPage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center overflow-hidden bg-[#0a0a0a] text-[#f5f5f5] selection:bg-white/20 pt-24">
      <div className="relative z-10 w-full flex flex-col items-center flex-grow mb-12">
        <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-10">
          <div className="mb-6 sm:mb-10 text-center space-y-4 pt-12 sm:pt-16">
            <h1 className="animate-fade-in-up text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
              AI Prompt Generator
            </h1>
            <p className="animate-fade-in-up max-w-xl mx-auto text-base sm:text-lg text-[#a1a1a1] leading-relaxed">
              Say what you want to do. Get a ready-to-use prompt for ChatGPT, Claude, Gemini or any other AI.
            </p>
            <div className="animate-fade-in-up pt-2" style={{ animationDelay: "210ms" }}>
              <RecognitionBadge />
            </div>
          </div>
          <div className="animate-fade-in-up pb-4">
            <PromptEnhancer task="generate" />
          </div>
        </div>

        <article className="w-full max-w-5xl mx-auto px-6 sm:px-10 py-16 sm:py-20 border-t border-[#1a1a1a] space-y-16 sm:space-y-24">
          <section>
            <h2 className={H2}>What is an AI prompt generator?</h2>
            <p className={`${BODY} max-w-xl mx-auto`}>
              An AI prompt generator turns a goal written in plain words into full instructions for an AI tool. You
              don&apos;t need a draft or any prompt-writing skills. You say what you want to get done, and it works out
              the role, context, steps, limits and format the AI needs. You then paste the prompt into ChatGPT, Claude,
              Gemini or an image tool.
            </p>
          </section>

          <section>
            <h2 className={`${H2} mb-6`}>How to generate a prompt</h2>
            <ol className="grid sm:grid-cols-3 gap-5 sm:gap-6">
              {STEPS.map((s, i) => (
                <li key={s.title} className={`${CARD} p-6`}>
                  <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-sm font-bold text-blue-400">
                    {i + 1}
                  </span>
                  <h3 className="text-base sm:text-lg font-semibold text-white mb-2">{s.title}</h3>
                  <p className={BODY}>{s.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className={H2}>Prompt generator examples</h2>
            <p className={INTRO}>
              These are unedited results from this generator. The highlighted parts are blanks to fill in. Choose
              &quot;Try this example&quot; to load it into the tool with the right type selected. Your result will be
              worded differently.
            </p>
            <div className="space-y-6">
              {GENERATOR_EXAMPLES.map((ex, i) => (
                <div
                  key={ex.title}
                  className={`${CARD} p-5 sm:p-6 grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8`}
                >
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{ex.title}</h3>
                    <span className="inline-block rounded-md border border-blue-500/30 bg-blue-500/10 px-2 py-1 text-xs font-medium text-blue-300">
                      Type: {ex.mode}
                    </span>
                    <p className="text-sm font-semibold text-[#a1a1a1] mt-5 mb-1">You type</p>
                    <p className="text-base text-[#f5f5f5] leading-relaxed mb-5">{ex.input}</p>
                    <UseIdeaButton
                      idea={{ prompt: ex.input, mode: ex.mode }}
                      className="rounded-lg border border-blue-500/40 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300 transition-colors hover:bg-blue-500/20"
                    >
                      Try this example
                    </UseIdeaButton>
                  </div>
                  <details
                    open={i === 0}
                    className="min-w-0 border-t border-[#2a2a2a] pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-8"
                  >
                    <summary className="cursor-pointer text-sm font-semibold text-blue-400 hover:text-blue-300">
                      The prompt you get
                    </summary>
                    <p className="mt-3 text-sm text-[#d4d4d4] leading-relaxed whitespace-pre-line">
                      {splitBlanks(ex.result, {}).map((part, n) =>
                        typeof part === "string" ? (
                          part
                        ) : (
                          <mark key={n} className="rounded bg-amber-400/10 px-1 py-0.5 text-amber-200">
                            {part.raw}
                          </mark>
                        )
                      )}
                    </p>
                  </details>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className={H2}>Prompt ideas to start with</h2>
            <p className={INTRO}>Choose one to load it into the generator, then change it to fit you.</p>
            <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {IDEAS.map((group) => (
                <div key={group.mode}>
                  <h3 className="text-base font-semibold text-white mb-3">{group.label}</h3>
                  <ul className="space-y-2">
                    {group.ideas.map((idea) => (
                      <li key={idea}>
                        <UseIdeaButton
                          idea={{ prompt: idea, mode: group.mode }}
                          className="w-full rounded-xl border border-[#2a2a2a] bg-[#111111] px-4 py-3 text-left text-sm text-[#d4d4d4] transition-colors hover:border-blue-500/40 hover:text-white"
                        >
                          {idea}
                        </UseIdeaButton>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className={H2}>Prompt generator for ChatGPT, Claude, Gemini and image tools</h2>
            <p className={INTRO}>
              The result is plain text, so you can paste it into any AI tool. Pick the type that matches where you will
              use it.
            </p>
            <div className={`${CARD} overflow-x-auto`}>
              <table className="w-full min-w-[620px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#2a2a2a] text-white">
                    <th scope="col" className={TH}>AI tool</th>
                    <th scope="col" className={TH}>Type to pick</th>
                    <th scope="col" className={TH}>Tip</th>
                  </tr>
                </thead>
                <tbody>
                  {AI_TOOLS.map((t) => (
                    <tr key={t.tool} className="border-b border-[#1a1a1a] last:border-0 align-top text-[#a1a1a1]">
                      <th scope="row" className="p-4 font-medium text-[#f5f5f5]">{t.tool}</th>
                      <td className="p-4 leading-relaxed">{t.type}</td>
                      <td className="p-4 leading-relaxed">
                        {t.tip}{" "}
                        <Link href={t.href} className={`${LINK} whitespace-nowrap`}>{t.link}</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2}>Prompt generator, enhancer or improver?</h2>
            <p className={INTRO}>Start from what you already have. All of these tools are free to try.</p>
            <div className={`${CARD} overflow-x-auto`}>
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#2a2a2a] text-white">
                    <th scope="col" className={TH}>What you have</th>
                    <th scope="col" className={TH}>Tool to use</th>
                    <th scope="col" className={TH}>What it does</th>
                  </tr>
                </thead>
                <tbody>
                  {WHICH_TOOL.map((w) => (
                    <tr key={w.use} className="border-b border-[#1a1a1a] last:border-0 align-top text-[#a1a1a1]">
                      <th scope="row" className="p-4 font-medium text-[#f5f5f5]">{w.have}</th>
                      <td className="p-4 leading-relaxed">
                        {w.href === PATH ? (
                          <span className="font-medium text-white">{w.use} (this page)</span>
                        ) : (
                          <Link href={w.href} className={LINK}>{w.use}</Link>
                        )}
                      </td>
                      <td className="p-4 leading-relaxed">{w.does}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2}>Check a generated prompt before you use it</h2>
            <p className={INTRO}>A generator can&apos;t read your mind. This takes about 20 seconds.</p>
            <ul className="grid gap-5 sm:grid-cols-2">
              {CHECKS.map((c) => (
                <li key={c.title} className={`${CARD} p-6 ${BODY}`}>
                  <strong className="mb-1 block font-semibold text-white">{c.title}</strong>
                  {c.body}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={H2}>Prefer to write it yourself? Use this template</h2>
            <p className={INTRO}>
              This structure works for most chat prompts. Delete any line you don&apos;t need.
            </p>
            <pre className={`${CARD} max-w-3xl mx-auto p-5 text-sm text-[#d4d4d4] leading-relaxed whitespace-pre-wrap font-mono`}>{TEMPLATE}</pre>
            <p className={`${BODY} mt-4 text-center`}>
              For more structures, see our comparison of{" "}
              <Link href="/blog/prompt-frameworks-compared-2026" className={LINK}>prompt frameworks</Link>.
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
