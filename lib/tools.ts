/**
 * Every tool page, in one place. The header menu, the footer and the home page
 * all read from here, so a new tool only has to be added once.
 */
export type ToolLink = {
  href: string;
  label: string;
  desc: string;
};

/** Pick by what you are starting with. */
export const CORE_TOOLS: ToolLink[] = [
  { href: "/", label: "Prompt Enhancer", desc: "Make a rough prompt stronger" },
  { href: "/ai-prompt-generator", label: "Prompt Generator", desc: "Get a new prompt from an idea" },
  { href: "/prompt-improver", label: "Prompt Improver", desc: "Fix a prompt that isn't working" },
  { href: "/promai", label: "PromAI", desc: "Ask questions and test prompts" },
];

/** Pick by the AI you are writing for. */
export const PLATFORM_TOOLS: ToolLink[] = [
  { href: "/chatgpt-prompt-enhancer", label: "ChatGPT prompts", desc: "Chat and everyday tasks" },
  { href: "/claude-prompt-improver", label: "Claude prompts", desc: "Long documents and analysis" },
  { href: "/gemini-prompt-enhancer", label: "Gemini prompts", desc: "Structured prompts for Gemini" },
  { href: "/image-prompt-enhancer", label: "Image prompts", desc: "Light, framing and style" },
  { href: "/midjourney-prompt-generator", label: "Midjourney prompts", desc: "Describe the picture you want" },
  { href: "/youtube-prompt-generator", label: "YouTube prompts", desc: "Hooks, scripts and titles" },
];
