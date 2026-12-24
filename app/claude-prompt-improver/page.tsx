import type { Metadata } from "next";
import Link from "next/link";
import ModelLandingPage, { type ModelLandingConfig } from "@/components/ModelLandingPage";

const PATH = "/claude-prompt-improver";
const TITLE = "Free Claude Prompt Improver — Better Prompts for Claude";
const DESCRIPTION =
  "Turn a rough idea into a clear, structured prompt for Claude. Adds role, context, XML-style structure and output format. Includes a free Claude Code skill.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "claude prompt improver",
    "claude prompt generator",
    "claude prompt engineering",
    "how to prompt claude",
    "claude prompt optimizer",
    "anthropic claude prompts",
    "claude code prompt improver",
    "prompt enhancer skill",
  ],
  alternates: { canonical: `https://www.promhance.com${PATH}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `https://www.promhance.com${PATH}`,
    type: "website",
    images: [{ url: "/og", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og"] },
};

const SKILL_PATH = "/skills/prompt-improver/SKILL.md";
const SKILL_URL = `https://www.promhance.com${SKILL_PATH}`;

const INSTALL = [
  {
    label: "macOS, Linux or WSL",
    command: `mkdir -p ~/.claude/skills/prompt-improver\ncurl -fsSL ${SKILL_URL} -o ~/.claude/skills/prompt-improver/SKILL.md`,
  },
  {
    label: "Windows PowerShell",
    command: `New-Item -ItemType Directory -Force "$HOME\\.claude\\skills\\prompt-improver"\nInvoke-WebRequest ${SKILL_URL} -OutFile "$HOME\\.claude\\skills\\prompt-improver\\SKILL.md"`,
  },
];

const LINK = "text-blue-400 hover:text-blue-300 underline underline-offset-4";
const BODY = "max-w-2xl text-base text-[#a1a1a1] leading-relaxed";

const claudeCodeSection = (
  <section id="claude-code" className="max-w-3xl mx-auto scroll-mt-28">
    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 tracking-tight text-center">
      Claude Code prompt improver: free skill
    </h2>
    <p className={BODY}>
      In Claude Code, a prompt is better when it names the right files, versions and tests. Our free prompt improver
      skill reads your project to find those details, rewrites your rough request, and waits for your approval before
      any work starts. It runs inside your own Claude Code session, so nothing is sent to Promhance.
    </p>

    <h3 className="text-lg font-semibold text-white mt-8 mb-3">Install it</h3>
    <p className={`${BODY} mb-4`}>
      It is one text file.{" "}
      <a href={SKILL_PATH} className={LINK}>
        Read SKILL.md
      </a>{" "}
      first, as you should with any skill, then run the commands for your system.
    </p>
    <div className="space-y-4">
      {INSTALL.map((i) => (
        <div key={i.label} className="rounded-2xl bg-[#111111] border border-[#2a2a2a] p-5">
          <p className="text-sm font-semibold text-white mb-2">{i.label}</p>
          <pre className="whitespace-pre-wrap break-words text-sm text-[#d4d4d4] leading-relaxed font-mono">{i.command}</pre>
        </div>
      ))}
    </div>

    <h3 className="text-lg font-semibold text-white mt-8 mb-3">Use it</h3>
    <p className={`${BODY} mb-4`}>Type the command followed by your rough request:</p>
    <pre className="rounded-2xl bg-[#111111] border border-[#2a2a2a] p-5 overflow-x-auto text-sm text-[#d4d4d4] font-mono">
      /prompt-improver make the login page faster
    </pre>
    <p className={`${BODY} mt-4`}>
      You get the improved prompt and a short list of what changed. To use the skill in one project only, put the
      folder in that project&apos;s <code className="text-[#d4d4d4]">.claude/skills/</code> directory instead. To build
      your own, read our{" "}
      <Link href="/blog/agent-skills-skill-md-guide" className={LINK}>
        guide to SKILL.md files
      </Link>
      .
    </p>
  </section>
);

const config: ModelLandingConfig = {
  name: "Claude",
  path: PATH,
  h1: "Claude Prompt Improver",
  intro:
    "Describe what you want in plain words. Promhance rewrites it into a structured prompt that Claude follows more reliably.",
  quickAnswer:
    "A Claude prompt improver rewrites a rough request into a structured prompt with a clear role, background context, explicit constraints and a defined output format. Claude follows detailed, well-organized instructions closely, so adding that structure usually means fewer rewrites and more predictable answers.",
  tips: [
    {
      title: "Be explicit and direct",
      body: "Claude responds well to clear, specific instructions. State the task, the audience and what a good result looks like instead of hoping it infers them.",
    },
    {
      title: "Separate instructions from data with XML-style tags",
      body: "Wrapping documents, examples and rules in tags such as <document> or <instructions> helps Claude tell your instructions apart from the material it should work on.",
    },
    {
      title: "Give context and the reason behind the task",
      body: "Explaining the purpose (who will read this and why) lets Claude make better judgement calls than a bare command.",
    },
    {
      title: "Show one or two examples",
      body: "A short example of the format or tone you want is often more effective than a paragraph describing it.",
    },
    {
      title: "Specify the output format",
      body: "Ask for the exact structure you need, such as a table, a numbered list or JSON, and state length limits up front.",
    },
  ],
  example: {
    before: "write an email to my team about the new deadline",
    after:
      "You are an experienced project manager writing to a cross-functional team.\n\nTask: announce that the launch deadline has moved from June 10 to June 24.\n\nInclude: the reason for the change, what it means for each team, and one clear next step.\nTone: calm, direct, no blame.\nFormat: subject line plus a body under 150 words.",
  },
  extraSection: claudeCodeSection,
  faqs: [
    {
      q: "Is there a prompt improver for Claude Code?",
      a: "Yes. Promhance offers a free prompt improver skill for Claude Code. It uses details from your project to rewrite a rough request, then asks before running it. Install the SKILL.md file and type /prompt-improver followed by your prompt.",
    },
    {
      q: "What is the best way to prompt Claude?",
      a: "Be specific about the task, give the context and audience, separate instructions from source material with clear delimiters such as XML-style tags, include an example if the format matters, and state the output format you want.",
    },
    {
      q: "Does Promhance work with Claude?",
      a: "Yes. Promhance produces plain-text prompts that you paste into Claude, and they also work in ChatGPT, Gemini and other instruction-following models. Promhance itself is not affiliated with Anthropic.",
    },
    {
      q: "Is the Claude prompt improver free?",
      a: "Yes. It is free with no account or credit card required. Monthly usage limits apply so the service stays fast for everyone, and higher-limit Pro and Power plans are coming soon.",
    },
    {
      q: "Does Promhance save my prompts?",
      a: "Your prompt is sent to a third-party AI provider (currently DeepSeek) to generate the improved version. The prompt and result are saved to your history, on your device via an anonymous ID or to your account if you sign in, and you can delete any entry at any time.",
    },
  ],
  related: [
    { href: "/", label: "Prompt Enhancer" },
    { href: "/chatgpt-prompt-enhancer", label: "ChatGPT Prompt Enhancer" },
    { href: "/gemini-prompt-enhancer", label: "Gemini Prompt Enhancer" },
    { href: "/blog/chatgpt-vs-gemini-vs-claude", label: "ChatGPT vs Claude vs Gemini guide" },
  ],
};

export default function Page() {
  return <ModelLandingPage config={config} />;
}
