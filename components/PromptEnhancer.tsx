"use client";

import { useState, useEffect, useCallback, useId, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import ReactMarkdown, { type Components } from "react-markdown";
import {
  Bot,
  Sparkles,
  Palette,
  PenTool,
  Code,
  RefreshCw,
  Copy,
  Check,
  Wand2,
  Megaphone,
  ExternalLink,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Maximize2,
  Minimize2,
  Briefcase,
  Feather,
  Film,
  Camera,
  Coffee,
  TrendingUp,
  Bug,
  ListOrdered,
  MessageCircleQuestion,
  Quote,
  Brush,
  Laugh,
  Play,
  type LucideIcon,
} from "lucide-react";
import FeedbackReaction from "@/components/FeedbackReaction";
import Link from "next/link";
import { useTermsConsent } from "@/lib/use-terms-consent";
import SavePromptModal from "@/components/SavePromptModal";
import LimitReachedModal, { type LimitInfo } from "@/components/LimitReachedModal";
import { useAuth } from "@/components/AuthProvider";
import { getAnonId } from "@/lib/anon-id";
import { getQuickActions, type QuickAction } from "@/lib/quick-actions";
import PromptBlanks from "@/components/PromptBlanks";
import { fillBlanks, findBlanks, type BlankValues } from "@/lib/prompt-blanks";
import rehypePromptBlanks from "@/lib/rehype-prompt-blanks";
import { LOAD_IDEA_EVENT, type Idea } from "@/lib/load-idea";
import { saveTestPrompt } from "@/lib/test-prompt";
import { ENHANCER_IDEAS } from "@/lib/tool-ideas";

const QUICK_ACTION_ICONS: Record<string, LucideIcon> = {
  more_detail: Maximize2,
  shorten: Minimize2,
  formal: Briefcase,
  simpler: Feather,
  more_vivid: Palette,
  cinematic: Film,
  photorealistic: Camera,
  casual: Coffee,
  more_persuasive: TrendingUp,
  edge_cases: Bug,
  step_by_step: ListOrdered,
  ask_first: MessageCircleQuestion,
  add_example: Quote,
  illustration: Brush,
  funnier: Laugh,
  friendlier_result: Coffee,
  formal_result: Briefcase,
  core_only: Feather,
  key_edge_cases: Bug,
};

type PromptVersion = {
  version_number: number;
  text: string;
  action: string | null;
  action_label: string | null;
};

type ResearchNotes = {
  notes: string;
  sources: { title: string; url: string }[];
};

type ResearchAccess = {
  allowed: boolean;
  unlimited: boolean;
  limit: number;
  used: number;
};

type EnhancementUsage = {
  unlimited: boolean;
  limit: number;
  used: number;
  remaining: number;
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const MAX_CHARS = 2000;

const MODES = [
  { id: "LLM Prompt",       icon: Bot,        desc: "ChatGPT, Claude, Gemini" },
  { id: "General",          icon: Sparkles,   desc: "All-purpose enhancement" },
  { id: "Image Generation", icon: Palette,    desc: "Midjourney, DALL·E, etc." },
  { id: "Creative Writing", icon: PenTool,    desc: "Stories, scripts, copy" },
  { id: "Technical/Code",   icon: Code,       desc: "Code, docs, APIs" },
  { id: "Marketing",        icon: Megaphone,  desc: "Ads, emails, social copy" },
];

const INTENSITIES = [
  { id: "low",    label: "Low",    desc: "Light cleanup, keeps your tone" },
  { id: "medium", label: "Medium", desc: "Structured and detailed" },
  { id: "high",   label: "High",   desc: "Maximum specificity & depth" },
];

/** Wording for the two versions of the tool. */
const COPY = {
  enhance: {
    inputLabel: "Your rough prompt",
    placeholder: "Type it the way you would say it. For example: write a product description for a noise-cancelling headset",
    generalDesc: "All-purpose enhancement",
    button: "Enhance Prompt",
    busyButton: "Enhancing…",
    busy: "Enhancing your prompt…",
    consent: "By enhancing",
    outputTitle: "Enhanced Prompt",
    error: "Something went wrong while enhancing your prompt.",
  },
  generate: {
    inputLabel: "What do you want AI to help with?",
    placeholder: "For example: I need to email customers about a price increase",
    generalDesc: "Anything else",
    button: "Generate Prompt",
    busyButton: "Generating…",
    busy: "Writing your prompt…",
    consent: "By generating",
    outputTitle: "Your New Prompt",
    error: "Something went wrong while writing your prompt.",
  },
};

const CHIP =
  "inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-sm transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue-400";
const CHIP_ON = "border-blue-500/70 bg-blue-500/15 font-medium text-white";
const CHIP_OFF = "border-[#2e2e2e] text-[#c4c4c4] hover:border-[#4a4a4a] hover:text-white";
const QUIET_BUTTON =
  "inline-flex h-9 items-center gap-1.5 rounded-[0.625rem] border border-[#333] px-2.5 text-[0.8125rem] font-medium text-[#d4d4d4] transition-colors hover:border-[#4a4a4a] hover:text-white disabled:opacity-50";
const VERSION_BUTTON =
  "flex h-8 w-8 items-center justify-center rounded-lg text-[#d4d4d4] transition-colors hover:bg-[#2a2a2a] hover:text-white disabled:cursor-not-allowed disabled:opacity-30";

type Platform = { name: string; url: (prompt: string) => string };

const LLM_PLATFORMS: Platform[] = [
  { name: "ChatGPT", url: (p) => `https://chatgpt.com/?q=${encodeURIComponent(p)}` },
  { name: "Claude", url: () => "https://claude.ai/new" },
  { name: "Perplexity", url: (p) => `https://www.perplexity.ai/?q=${encodeURIComponent(p)}` },
  { name: "Gemini", url: () => "https://gemini.google.com/" },
];

const IMAGE_PLATFORMS: Platform[] = [
  { name: "Midjourney", url: () => "https://www.midjourney.com/" },
  { name: "DALL-E (ChatGPT)", url: (p) => `https://chatgpt.com/?q=${encodeURIComponent("Generate an image: " + p)}` },
  { name: "Bing Image Creator", url: () => "https://www.bing.com/create" },
];

function platformsFor(mode: string): Platform[] {
  if (mode === "Image Generation") return IMAGE_PLATFORMS;
  if (mode === "General") return [...LLM_PLATFORMS, ...IMAGE_PLATFORMS];
  return LLM_PLATFORMS;
}

const OUTPUT_COMPONENTS: Components = {
  mark: ({ node, children }) => (
    <mark
      className={`rounded px-1 py-0.5 ${
        node?.properties.dataFilled === "true" ? "bg-blue-500/20 text-blue-100" : "bg-amber-400/15 text-amber-200"
      }`}
    >
      {children}
    </mark>
  ),
  p: ({ children }) => <p className="mb-4 last:mb-0">{children}</p>,
  strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
  h1: ({ children }) => <h3 className="mb-2 mt-6 text-lg font-semibold text-white first:mt-0">{children}</h3>,
  h2: ({ children }) => <h3 className="mb-1.5 mt-6 text-base font-semibold text-white first:mt-0">{children}</h3>,
  h3: ({ children }) => <h4 className="mb-1.5 mt-5 font-semibold text-white first:mt-0">{children}</h4>,
  ul: ({ children }) => <ul className="mb-4 list-disc space-y-1.5 pl-5 marker:text-[#8c8c8c]">{children}</ul>,
  ol: ({ children }) => <ol className="mb-4 list-decimal space-y-1.5 pl-6 marker:text-[#a1a1a1]">{children}</ol>,
  blockquote: ({ children }) => (
    <blockquote className="my-4 border-l-2 border-[#3a3a3a] pl-4 text-[#a1a1a1]">{children}</blockquote>
  ),
  code: ({ children }) => (
    <code className="rounded bg-[#0a0a0a] px-1.5 py-0.5 font-mono text-[0.8125rem] text-blue-200">{children}</code>
  ),
  pre: ({ children }) => (
    <pre className="mb-4 overflow-x-auto rounded-xl bg-[#0a0a0a] p-4 [&>code]:p-0">{children}</pre>
  ),
  hr: () => <hr className="my-5 border-[#2a2a2a]" />,
};

/** An error whose message was written for the user by our own server. */
class ServerNoteError extends Error {}

function scrollToElement(el: HTMLElement) {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
}

function estimateTokens(text: string) {
  return Math.round(text.trim().split(/\s+/).filter(Boolean).length * 1.33);
}

const trackEvent = (eventName: string, eventParams?: Record<string, unknown>) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, eventParams);
  }
};

export default function PromptEnhancer({
  defaultMode = "LLM Prompt",
  task = "enhance",
}: {
  defaultMode?: string;
  /** "generate" writes a new prompt from a goal, without depth or research settings. */
  task?: "enhance" | "generate";
}) {
  const copy = COPY[task];
  const placeholder = copy.placeholder;
  const draftKey = `promhance_draft_${task}`;
  const fieldId = useId();
  const resultRef = useRef<HTMLElement>(null);
  const platformButtonRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [limitInfo, setLimitInfo] = useState<LimitInfo | null>(null);
  const [limitModalOpen, setLimitModalOpen] = useState(false);
  const [rateLimitNotice, setRateLimitNotice] = useState<string | null>(null);
  const [input, setInput]              = useState("");
  const [versions, setVersions]         = useState<PromptVersion[]>([]);
  const [activeVersion, setActiveVersion] = useState(1);
  const [loading, setLoading]           = useState(false);
  const [streaming, setStreaming]       = useState(false);
  const [mode, setMode]                 = useState(defaultMode);
  const [intensity, setIntensity]       = useState("medium");
  const [isCopied, setIsCopied]         = useState(false);
  const [runError, setRunError] = useState<string | null>(null);
  const [hasTrackedInput, setHasTrackedInput] = useState(false);
  const [isPlatformMenuOpen, setIsPlatformMenuOpen] = useState(false);
  const [promptId, setPromptId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ promptId: string | null } | null>(null);
  const [refiningAction, setRefiningAction] = useState<string | null>(null);
  const [refineError, setRefineError] = useState<string | null>(null);
  // The mode that produced the current output, so refinements always match it
  // even if the user changes the mode picker afterwards.
  const [outputMode, setOutputMode] = useState(defaultMode);

  // Deep Research (Pro/Power). `access` mirrors what /api/usage says; the
  // server re-checks everything, this only drives the lock/unlock UI.
  const [researchOn, setResearchOn] = useState(false);
  const [access, setAccess] = useState<ResearchAccess | null>(null);
  const [enhancementUsage, setEnhancementUsage] = useState<EnhancementUsage | null>(null);
  const [supporterBenefit, setSupporterBenefit] = useState(false);
  const [refineAllowed, setRefineAllowed] = useState<boolean | null>(null);
  const [detailAllowed, setDetailAllowed] = useState<boolean | null>(null);
  const [researchNotes, setResearchNotes] = useState<ResearchNotes | null>(null);
  const [researchNotice, setResearchNotice] = useState<string | null>(null);
  const [notesOpen, setNotesOpen] = useState(false);

  const refreshAccess = useCallback(async () => {
    try {
      const res = await fetch(`/api/usage?anon_id=${encodeURIComponent(getAnonId())}`, {
        cache: "no-store",
      });
      if (!res.ok) return;
      const data = await res.json();
      setSupporterBenefit(data?.supporterBenefit === true);
      if (typeof data?.refine?.allowed === "boolean") setRefineAllowed(data.refine.allowed);
      if (typeof data?.detail?.allowed === "boolean") setDetailAllowed(data.detail.allowed);
      if (data?.research) setAccess(data.research as ResearchAccess);
      if (data?.enhancements) setEnhancementUsage(data.enhancements as EnhancementUsage);
    } catch {
      /* the toggle just stays locked */
    }
  }, []);

  useEffect(() => {
    if (authLoading) return;
    let active = true;
    (async () => {
      // Defer past the synchronous effect body to avoid a cascading render.
      await Promise.resolve();
      if (active) await refreshAccess();
    })();
    return () => {
      active = false;
    };
  }, [authLoading, user?.id, refreshAccess]);

  // Open to everyone during the beta; the only lock is an exhausted monthly allowance.
  const researchBlocked =
    !!access && !access.unlimited && (!access.allowed || access.used >= access.limit);

  const toggleResearch = () => {
    if (researchBlocked) {
      setResearchOn(false);
      return;
    }
    setResearchOn((on) => !on);
    trackEvent("research_toggled", { enabled: !researchOn });
  };

  const activeVersionObj = versions.find((v) => v.version_number === activeVersion) ?? null;
  const rawOutput = activeVersionObj?.text ?? "";
  // What people typed for each blank. It survives refinements, stays in the
  // browser, and is part of `output`, so every way out of here includes it.
  const [blankValues, setBlankValues] = useState<BlankValues>({});
  const [copiedWithBlanks, setCopiedWithBlanks] = useState(false);
  const blanks = useMemo(() => findBlanks(rawOutput), [rawOutput]);
  const missingBlanks = blanks.filter((b) => !blankValues[b.key]?.trim());
  const missingCount = missingBlanks.length;
  const output = useMemo(() => fillBlanks(rawOutput, blankValues), [rawOutput, blankValues]);
  const [blanksOpen, setBlanksOpen] = useState(true);
  const [hadMissing, setHadMissing] = useState(false);
  // Open the inputs again whenever a new blank turns up, such as after a refinement.
  if (hadMissing !== missingCount > 0) {
    setHadMissing(missingCount > 0);
    if (missingCount > 0) setBlanksOpen(true);
  }

  const quickActions = getQuickActions(outputMode, task);
  // In the generator, filling in the details comes first. Refining waits until
  // the inputs are folded away, so nothing moves while someone is typing.
  const showRefine = task !== "generate" || blanks.length === 0 || !blanksOpen;
  const refineLocked = !user && refineAllowed === false;

  // Keep the draft for this tab, so signing in or opening another page part way
  // through never loses what someone typed. It stays in the browser.
  const updateInput = useCallback(
    (value: string) => {
      setInput(value);
      try {
        if (value) sessionStorage.setItem(draftKey, value);
        else sessionStorage.removeItem(draftKey);
      } catch {
        /* storage unavailable: the draft just isn't kept */
      }
    },
    [draftKey]
  );

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("prompt")) return;
    let draft: string | null = null;
    try {
      draft = sessionStorage.getItem(draftKey);
    } catch {
      /* storage unavailable */
    }
    // Deferred so it never overwrites text typed before hydration finished.
    if (draft) queueMicrotask(() => setInput((current) => current || (draft as string)));
  }, [draftKey]);

  // Bring the result into view when a run starts: on phones it opens below.
  const resultOpen = loading || !!limitInfo;
  useEffect(() => {
    if (!resultOpen) return;
    const el = window.innerWidth < 1024 ? resultRef.current : rootRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.4) scrollToElement(el);
  }, [resultOpen]);

  // Example cards on the page fill in the tool and select the matching type.
  useEffect(() => {
    const onLoadIdea = (event: Event) => {
      const { prompt, mode: ideaMode } = (event as CustomEvent<Idea>).detail;
      updateInput(prompt);
      setMode(ideaMode);
      if (rootRef.current) scrollToElement(rootRef.current);
      inputRef.current?.focus({ preventScroll: true });
      trackEvent("example_used", { mode: ideaMode });
    };
    window.addEventListener(LOAD_IDEA_EVENT, onLoadIdea);
    return () => window.removeEventListener(LOAD_IDEA_EVENT, onLoadIdea);
  }, [updateInput]);

  // Preload a historical prompt when arriving from /history (?prompt=<id>).
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const id = params.get("prompt");
    if (!id) return;

    let active = true;
    (async () => {
      try {
        const res = await fetch(
          `/api/prompts?id=${encodeURIComponent(id)}&anon_id=${encodeURIComponent(getAnonId())}`,
          { cache: "no-store" }
        );
        if (!res.ok) return;
        const data = await res.json();
        const p = data?.prompt;
        if (!active || !p) return;
        setInput(p.original_prompt ?? "");
        if (p.mode) setMode(p.mode);
        if (p.intensity) setIntensity(p.intensity);
        setOutputMode(p.mode ?? "General");
        setPromptId(p.id ?? null);

        const loaded: PromptVersion[] =
          Array.isArray(p.versions) && p.versions.length > 0
            ? p.versions.map(
                (v: {
                  version_number: number;
                  text: string;
                  action?: string | null;
                  action_label?: string | null;
                }) => ({
                  version_number: v.version_number,
                  text: v.text,
                  action: v.action ?? null,
                  action_label: v.action_label ?? null,
                })
              )
            : [
                {
                  version_number: 1,
                  text: p.enhanced_prompt ?? "",
                  action: "base",
                  action_label: null,
                },
              ];

        setVersions(loaded);
        const requested = Number.parseInt(params.get("version") ?? "", 10);
        const hasRequested = loaded.some((v) => v.version_number === requested);
        setActiveVersion(
          hasRequested ? requested : loaded[loaded.length - 1].version_number
        );
      } catch {
        // Ignore — the enhancer still works from scratch.
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const handleCopy = useCallback(async () => {
    if (!output) return;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(output);
      } else {
        const el = document.createElement("textarea");
        el.value = output;
        Object.assign(el.style, { position: "fixed", left: "-9999px", top: "-9999px" });
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        el.remove();
      }
      setIsCopied(true);
      setCopiedWithBlanks(missingCount > 0);
      trackEvent("copy_prompt", {
        blanks_left: missingCount,
        mode,
        intensity,
        output_length: output.length,
        output_words: output.trim().split(/\s+/).filter(Boolean).length,
      });
      let alreadyGiven = false;
      try {
        alreadyGiven = sessionStorage.getItem("promhance_feedback_given") === "1";
      } catch {
        /* sessionStorage unavailable — show anyway */
      }
      if (!alreadyGiven) {
        setFeedback({ promptId });
      }
      // Nudge signed-out users to sign up so the prompt is stored. Skipped for
      // the first 5 copies, then shown on the 6th, 11th, 16th... (persisted count).
      if (!authLoading && !user) {
        try {
          const key = "promhance_copy_count";
          const count = (Number.parseInt(localStorage.getItem(key) ?? "0", 10) || 0) + 1;
          localStorage.setItem(key, String(count));
          if (count > 5 && (count - 1) % 5 === 0) setShowSaveModal(true);
        } catch {
          /* localStorage unavailable — don't nag */
        }
      }
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  }, [output, missingCount, mode, intensity, promptId, user, authLoading]);

  const enhanceInFlight = useRef(false);

  // The Enhance button carries a "By enhancing you agree to our Terms and
  // Privacy Policy" line. The first time someone enhances after seeing it we
  // record that (once per browser and terms version), without blocking them.
  const { isAccepted, accept } = useTermsConsent();

  const enhancePrompt = useCallback(async (regen = false) => {
    if (!input.trim()) return;
    if (!isAccepted()) void accept("enhance_notice");
    // Synchronous guard: state-based `loading` lags a render behind, so a
    // double click / repeated Ctrl+Enter could otherwise fire two requests.
    if (enhanceInFlight.current) return;
    enhanceInFlight.current = true;

    trackEvent(task === "generate" ? "generate_prompt" : "enhance_prompt", {
      mode,
      intensity,
      prompt_length: input.length,
      is_retry: regen,
    });
    
    setRunError(null);
    setLoading(true);
    setRateLimitNotice(null);
    setRefineError(null);
    setResearchNotice(null);
    setLimitInfo(null);
    setLimitModalOpen(false);
    const usedResearch = researchOn;
    // When the limit modal is shown it *is* the message; the output panel must
    // stay empty rather than showing a generic error underneath it.
    let shownInModal = false;
    try {
      const res = await fetch("/api/enhance", {
        method: "POST",
        body: JSON.stringify({
          task,
          prompt: input,
          mode,
          intensity,
          anonId: getAnonId(),
          stream: true,
          research: usedResearch,
        }),
      });
      if (res.status === 429) {
        // Temporary abuse protection is separate from plan usage. Keep the
        // previous result and show a retry notice without an upgrade prompt.
        const retryAfter = Number(res.headers.get("Retry-After"));
        const wait = retryAfter > 0 && Number.isFinite(retryAfter)
          ? `Please try again in ${Math.ceil(retryAfter)} seconds.`
          : "Please wait a moment before trying again.";
        setRateLimitNotice(`${wait} Your remaining usage has not changed.`);
        return;
      }

      setVersions([]);
      setActiveVersion(1);
      setCopiedWithBlanks(false);
      // A retry usually asks for the same details, so keep what was typed.
      if (!regen) setBlankValues({});
      setBlanksOpen(true);
      setOutputMode(mode);
      setPromptId(null);
      setFeedback(null);
      setResearchNotes(null);
      setNotesOpen(false);

      if (res.status === 402) {
        // Only exhausted usage or a feature outside the plan needs an
        // account prompt (sign-in or upgrade).
        const body = await res.json().catch(() => null);
        const code =
          body?.code === "upgrade_required"
            ? "upgrade_required"
            : "quota_exceeded";
        setLimitInfo({
          message:
            typeof body?.error === "string" ? body.error : "You've reached your plan limit.",
          code,
          tier: typeof body?.tier === "string" ? body.tier : undefined,
          kind: typeof body?.kind === "string" ? body.kind : undefined,
          used: typeof body?.used === "number" ? body.used : undefined,
          limit: typeof body?.limit === "number" ? body.limit : undefined,
          resetsAt: typeof body?.resetsAt === "string" ? body.resetsAt : undefined,
        });
        setLimitModalOpen(true);
        trackEvent("limit_reached", { kind: body?.kind, tier: body?.tier, code });
        shownInModal = true;
        throw new Error("Enhancement failed");
      }
      if (res.status === 503) {
        // Transient research outage: show the server's note inline.
        const limit = await res.json().catch(() => null);
        throw typeof limit?.error === "string"
          ? new ServerNoteError(limit.error)
          : new Error("Enhancement failed");
      }
      if (!res.ok || !res.body) throw new Error("Enhancement failed");

      // The server streams the text, then a record separator followed by JSON
      // metadata (saved prompt id). Show text as soon as it starts arriving.
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      const META_SEPARATOR = "\u001e";
      let raw = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        raw += decoder.decode(value, { stream: true });
        const text = raw.split(META_SEPARATOR)[0];
        if (text) {
          setLoading(false);
          setStreaming(true);
          setVersions([{ version_number: 1, text, action: "base", action_label: null }]);
        }
      }
      raw += decoder.decode();

      const sepIdx = raw.indexOf(META_SEPARATOR);
      const text = (sepIdx === -1 ? raw : raw.slice(0, sepIdx)).trim();
      let meta: {
        prompt_id?: string | null;
        error?: boolean;
        research?: ResearchNotes;
        research_failed?: boolean;
      } = {};
      if (sepIdx !== -1) {
        try {
          meta = JSON.parse(raw.slice(sepIdx + 1));
        } catch {
          /* metadata is best-effort */
        }
      }
      if (!text || meta.error) throw new Error("Enhancement failed");

      setVersions([{ version_number: 1, text, action: "base", action_label: null }]);
      setActiveVersion(1);
      setPromptId(meta.prompt_id ?? null);
      if (meta.research?.notes) {
        setResearchNotes({
          notes: meta.research.notes,
          sources: Array.isArray(meta.research.sources) ? meta.research.sources : [],
        });
      } else if (meta.research_failed) {
        setResearchNotice(
          "Research was unavailable this time, so this is a standard enhancement. No research credit was used."
        );
      }
    } catch (err) {
      setPromptId(null);
      setFeedback(null);
      setResearchNotes(null);
      setNotesOpen(false);
      setOutputMode(mode);
      // The limit modal is the message for 402 — don't echo an error into
      // the output panel on top of it.
      setVersions([]);
      if (!shownInModal) {
        const fromServer = err instanceof ServerNoteError;
        setRunError(fromServer ? err.message : COPY[task].error);
      }
    } finally {
      enhanceInFlight.current = false;
      setLoading(false);
      setStreaming(false);
      // Keep the "n left" counter in sync after a run (research or not).
      void refreshAccess();
    }
  }, [task, input, mode, intensity, researchOn, refreshAccess, isAccepted, accept]);

  const refinePrompt = useCallback(async (action: QuickAction) => {
    if (!promptId) {
      setRefineError("Save this prompt first to unlock refinements.");
      return;
    }

    const baseVersion = activeVersion;
    setRefiningAction(action.id);
    setRefineError(null);
    setRateLimitNotice(null);
    setLimitInfo(null);
    setLimitModalOpen(false);
    trackEvent("refine_prompt", {
      mode: outputMode,
      intensity,
      action: action.id,
      from_version: baseVersion,
    });

    try {
      const res = await fetch("/api/prompts/refine", {
        method: "POST",
        body: JSON.stringify({
          prompt_id: promptId,
          action: action.id,
          from_version: baseVersion,
          anonId: getAnonId(),
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.status === 429) {
        setRefineError("Please wait a moment before refining again. Your remaining usage has not changed.");
        return;
      }
      if (res.status === 402) {
        const code =
          data?.code === "upgrade_required"
            ? "upgrade_required"
            : "quota_exceeded";
        setLimitInfo({
          message: typeof data?.error === "string" ? data.error : "You've reached your plan limit.",
          code,
          tier: typeof data?.tier === "string" ? data.tier : undefined,
          kind: typeof data?.kind === "string" ? data.kind : "refine",
          used: typeof data?.used === "number" ? data.used : undefined,
          limit: typeof data?.limit === "number" ? data.limit : undefined,
          resetsAt: typeof data?.resetsAt === "string" ? data.resetsAt : undefined,
        });
        setLimitModalOpen(true);
        trackEvent("limit_reached", { kind: data?.kind ?? "refine", tier: data?.tier, code });
        return;
      }
      if (!res.ok || !data?.text) {
        throw new Error(data?.error || "Could not refine the prompt.");
      }

      setVersions((prev) => {
        if (prev.some((v) => v.version_number === data.version_number)) return prev;
        return [
          ...prev,
          {
            version_number: data.version_number,
            text: data.text,
            action: data.action ?? action.id,
            action_label: data.action_label ?? action.label,
          },
        ];
      });
      setActiveVersion(data.version_number);
    } catch (err) {
      setRefineError(
        err instanceof Error ? err.message : "Could not refine the prompt."
      );
    } finally {
      setRefiningAction(null);
    }
  }, [promptId, outputMode, intensity, activeVersion]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      if (e.repeat) return;
      enhancePrompt();
    }
  }, [enhancePrompt]);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    updateInput(val);
    if (!hasTrackedInput && val.length > 0) {
      trackEvent("input_started", { mode, intensity });
      setHasTrackedInput(true);
    }
  };

  const wordCount  = output.trim() ? output.trim().split(/\s+/).filter(Boolean).length : 0;
  const tokenEst   = estimateTokens(output);
  const isOverLimit = input.length > MAX_CHARS;
  const canEnhance = input.trim().length > 0 && !loading && !streaming && !isOverLimit;

  const busy = loading || streaming;
  const ready = !!output && !busy;
  // The result opens beside the text box once there is something to show.
  const showResult = !!output || busy || !!limitInfo || !!runError;
  const activeMode = MODES.find((m) => m.id === mode);
  const firstVersion = versions[0]?.version_number ?? 1;
  const lastVersion = versions[versions.length - 1]?.version_number ?? 1;
  const highLocked = intensity === "high" && detailAllowed === false;

  return (
    <div
      ref={rootRef}
      className={`mx-auto w-full scroll-mt-24 ${
        showResult ? "grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6" : "max-w-[54rem]"
      }`}
    >
      {/* ══════════════ COMPOSER ══════════════ */}
      <div className="min-w-0">
        <div className="rounded-2xl border border-[#333] bg-[#141414] shadow-[0_24px_80px_-24px_rgba(0,0,0,0.9)] transition-colors focus-within:border-blue-500/60">
          {/* ── The prompt comes first ── */}
          <div className="px-4 pt-4 sm:px-5 sm:pt-5">
            <div className="flex items-baseline justify-between gap-3">
              <label htmlFor="prompt-input" className="text-sm font-medium text-white">
                {copy.inputLabel}
              </label>
              {input.length > MAX_CHARS - 500 && (
                <span
                  className={`text-xs tabular-nums ${isOverLimit ? "text-red-400" : "text-[#a1a1a1]"}`}
                >
                  {input.length} / {MAX_CHARS}
                </span>
              )}
            </div>
            <textarea
              id="prompt-input"
              ref={inputRef}
              rows={5}
              className="mt-2 block max-h-[40vh] min-h-[8.5rem] w-full resize-none bg-transparent text-base leading-relaxed text-[#f5f5f5] [field-sizing:content] placeholder:text-[#8c8c8c] focus:outline-none sm:text-[1.0625rem]"
              placeholder={placeholder}
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              maxLength={MAX_CHARS + 100}
              aria-describedby={isOverLimit ? "prompt-too-long" : undefined}
              spellCheck
            />
            {isOverLimit && (
              <p id="prompt-too-long" role="alert" className="pb-3 text-sm text-red-400">
                That is {input.length - MAX_CHARS} characters too long. Shorten it to continue.
              </p>
            )}
          </div>

          {/* ── Settings: sensible defaults, one glance ── */}
          <div className="space-y-4 border-t border-[#262626] px-4 py-4 sm:px-5">
            <fieldset>
              <legend className="mb-2 text-sm text-[#a1a1a1]">
                Prompt type
                <span className="text-[#8c8c8c]">
                  {" · "}
                  {mode === "General" ? copy.generalDesc : activeMode?.desc}
                </span>
              </legend>
              <div className="flex flex-wrap gap-1.5">
                {MODES.map(({ id, icon: Icon }) => (
                  <label key={id} className={`${CHIP} ${mode === id ? CHIP_ON : CHIP_OFF}`}>
                    <input
                      type="radio"
                      name={`${fieldId}-mode`}
                      value={id}
                      checked={mode === id}
                      onChange={() => {
                        setMode(id);
                        trackEvent("mode_selected", { mode: id });
                      }}
                      className="sr-only"
                    />
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden />
                    {id}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* The generator keeps to one choice: no depth or research settings. */}
            {task === "enhance" && (
              <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
                <fieldset className={`min-w-0 flex-1 ${showResult ? "basis-full" : "basis-80"}`}>
                  <legend className="mb-2 text-sm text-[#a1a1a1]">
                    Enhancement depth
                    <span className="text-[#8c8c8c]">
                      {" · "}
                      {INTENSITIES.find((i) => i.id === intensity)?.desc}
                    </span>
                  </legend>
                  <div className="flex rounded-xl bg-[#0a0a0a] p-1">
                    {INTENSITIES.map(({ id, label }) => (
                      <label
                        key={id}
                        className={`flex min-h-9 flex-1 cursor-pointer items-center justify-center rounded-lg text-sm font-medium transition-colors has-focus-visible:outline-2 has-focus-visible:outline-blue-400 ${
                          intensity === id ? "bg-[#2a2a2a] text-white" : "text-[#a1a1a1] hover:text-white"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`${fieldId}-depth`}
                          value={id}
                          checked={intensity === id}
                          onChange={() => {
                            setIntensity(id);
                            trackEvent("intensity_selected", { intensity: id });
                          }}
                          className="sr-only"
                        />
                        {label}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <button
                  id="deep-research"
                  type="button"
                  role="switch"
                  aria-checked={researchOn}
                  aria-describedby={`${fieldId}-research`}
                  onClick={toggleResearch}
                  disabled={researchBlocked}
                  className="flex min-h-11 scroll-mt-28 items-center gap-2.5 text-sm font-medium text-white disabled:cursor-not-allowed disabled:text-[#8c8c8c]"
                >
                  <span
                    aria-hidden
                    className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
                      researchOn ? "bg-blue-600" : "bg-[#3a3a3a]"
                    }`}
                  >
                    <span
                      className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
                        researchOn ? "translate-x-4" : ""
                      }`}
                    />
                  </span>
                  Deep research
                  <span className="font-normal text-[#8c8c8c]">Beta</span>
                </button>
                <p id={`${fieldId}-research`} className={researchOn || researchBlocked ? "-mt-1 basis-full text-sm text-[#a1a1a1]" : "sr-only"}>
                  {researchBlocked
                    ? "You've used all your research runs this month."
                    : "Researches your topic first, then writes a more complete prompt. Takes a little longer."}
                </p>
              </div>
            )}

            {task === "enhance" && highLocked && (
              <p className="text-sm text-amber-200">
                High depth needs a free account.{" "}
                <Link href="/login" className="font-medium text-blue-400 underline underline-offset-4 hover:text-blue-300">
                  Sign in
                </Link>{" "}
                or choose Medium. Your text will still be here.
              </p>
            )}
          </div>

          {/* ── Run ── */}
          <div className="flex flex-col-reverse gap-3 border-t border-[#262626] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <UsageNote usage={enhancementUsage} supporter={supporterBenefit} signedIn={!!user} />
            <button
              type="button"
              onClick={() => enhancePrompt(false)}
              disabled={!canEnhance}
              title="Ctrl + Enter"
              className="btn-primary shrink-0 sm:w-auto sm:min-w-44 sm:px-5"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              ) : (
                <Wand2 className="h-4 w-4" strokeWidth={2} aria-hidden />
              )}
              {busy
                ? loading && researchOn ? "Researching…" : copy.busyButton
                : researchOn ? "Research & Enhance" : copy.button}
            </button>
          </div>
        </div>

        {rateLimitNotice && (
          <p role="status" className="mt-3 text-center text-sm text-amber-200">
            {rateLimitNotice}
          </p>
        )}

        {/* ── Starting points, until there is text ── */}
        {!showResult && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="w-full text-center text-sm text-[#a1a1a1]">Or start with an example</span>
            {(ENHANCER_IDEAS[mode] ?? ENHANCER_IDEAS.General).map((idea) => (
              <button
                key={idea}
                type="button"
                onClick={() => {
                  updateInput(idea);
                  inputRef.current?.focus();
                  trackEvent("example_used", { mode });
                }}
                className="min-h-9 rounded-full border border-[#2a2a2a] px-3.5 py-1.5 text-sm text-[#d4d4d4] transition-colors hover:border-[#4a4a4a] hover:text-white"
              >
                {idea}
              </button>
            ))}
          </div>
        )}

        <p className="mt-4 text-center text-xs leading-relaxed text-[#8c8c8c]">
          {copy.consent}, you agree to our{" "}
          <Link href="/terms" target="_blank" rel="noopener" className="text-[#a1a1a1] underline underline-offset-2 hover:text-white">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" target="_blank" rel="noopener" className="text-[#a1a1a1] underline underline-offset-2 hover:text-white">
            Privacy Policy
          </Link>
          .
        </p>
      </div>

      <p role="status" className="sr-only">
        {busy ? copy.busy : ready ? `${copy.outputTitle} is ready.` : ""}
      </p>

      {/* ══════════════ RESULT ══════════════ */}
      {showResult && (
        <section
          ref={resultRef}
          aria-labelledby={`${fieldId}-result`}
          aria-busy={busy}
          className="flex min-w-0 scroll-mt-20 flex-col rounded-2xl border border-[#333] bg-[#141414] lg:max-h-[max(720px,calc(100dvh-7rem))] lg:min-h-[28rem]"
        >
          <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-3 border-b border-[#262626] px-4 py-3 sm:px-5">
            <h2 id={`${fieldId}-result`} className="mr-auto text-base font-semibold text-white">
              {copy.outputTitle}
            </h2>

            {ready && (
              <div className="flex flex-wrap items-center gap-2 max-sm:w-full">
                <button
                  type="button"
                  onClick={() => enhancePrompt(true)}
                  disabled={!canEnhance}
                  title="Write another version from the same text"
                  className={QUIET_BUTTON}
                >
                  <RefreshCw className="h-4 w-4" aria-hidden />
                  Retry
                </button>
                <button
                  type="button"
                  onClick={() => {
                    trackEvent("try_in_promai", { mode: outputMode, intensity });
                    router.push(saveTestPrompt(output));
                  }}
                  title="Run this prompt in PromAI and see the answer"
                  className={QUIET_BUTTON}
                >
                  <Play className="h-4 w-4" aria-hidden />
                  Try it
                </button>

                <div
                  className="relative"
                  onKeyDown={(e) => {
                    if (e.key === "Escape" && isPlatformMenuOpen) {
                      setIsPlatformMenuOpen(false);
                      platformButtonRef.current?.focus();
                    }
                  }}
                >
                  <button
                    ref={platformButtonRef}
                    type="button"
                    onClick={() => setIsPlatformMenuOpen((open) => !open)}
                    aria-expanded={isPlatformMenuOpen}
                    className={QUIET_BUTTON}
                  >
                    Open in
                    <ChevronDown className={`h-4 w-4 transition-transform ${isPlatformMenuOpen ? "rotate-180" : ""}`} aria-hidden />
                  </button>
                  {isPlatformMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setIsPlatformMenuOpen(false)} />
                      <div className="absolute left-0 z-20 mt-2 w-60 rounded-xl border border-[#333] bg-[#1a1a1a] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.6)] sm:left-auto sm:right-0">
                        <p className="px-2.5 pb-2 pt-1.5 text-xs leading-relaxed text-[#a1a1a1]">
                          We copy the prompt too, so you can paste it if it isn&apos;t filled in for you.
                        </p>
                        {platformsFor(outputMode).map((platform) => (
                          <button
                            key={platform.name}
                            type="button"
                            onClick={() => {
                              void handleCopy();
                              window.open(platform.url(output), "_blank", "noopener");
                              setIsPlatformMenuOpen(false);
                              trackEvent("open_ai_platform", { platform: platform.name, mode: outputMode, intensity });
                            }}
                            className="flex min-h-10 w-full items-center justify-between rounded-lg px-2.5 text-left text-sm text-[#d4d4d4] transition-colors hover:bg-[#2a2a2a] hover:text-white"
                          >
                            {platform.name}
                            <ExternalLink className="h-3.5 w-3.5 text-[#8c8c8c]" aria-hidden />
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  title={missingCount > 0 ? `Copy (${missingCount} still blank)` : "Copy to clipboard"}
                  className="btn-secondary min-w-24 justify-center max-sm:order-first max-sm:h-11 max-sm:w-full"
                >
                  {isCopied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
                  {isCopied ? "Copied!" : "Copy"}
                </button>
              </div>
            )}
          </div>

          {/* Inline reaction — appears after a copy */}
          {feedback && (
            <FeedbackReaction promptId={feedback.promptId} onDismiss={() => setFeedback(null)} />
          )}

          <div className="relative flex min-h-[12rem] flex-1 flex-col overflow-y-auto">
            {researchNotes && ready && (
              <ResearchPanel research={researchNotes} open={notesOpen} onToggle={() => setNotesOpen((open) => !open)} />
            )}
            {researchNotice && ready && (
              <p className="border-b border-[#262626] px-4 py-3 text-sm text-amber-200 sm:px-5">{researchNotice}</p>
            )}

            {loading ? (
              <div className="p-4 sm:p-5">
                <p className="text-sm text-[#d4d4d4]">
                  {researchOn
                    ? "Researching your topic, then writing the prompt. This takes a little longer."
                    : copy.busy}
                </p>
                <div aria-hidden className="mt-5 animate-pulse space-y-3">
                  {["w-4/5", "w-full", "w-3/4", "w-full", "w-5/6", "w-2/3"].map((w, i) => (
                    <div key={i} className={`h-3.5 rounded-full bg-[#242424] ${w}`} />
                  ))}
                </div>
              </div>
            ) : output ? (
              <div className="p-4 text-[0.9375rem] leading-7 text-[#dcdcdc] sm:p-5">
                <ReactMarkdown
                  rehypePlugins={[[rehypePromptBlanks, blankValues]]}
                  components={OUTPUT_COMPONENTS}
                >
                  {rawOutput}
                </ReactMarkdown>
              </div>
            ) : runError ? (
              <div role="alert" className="m-auto max-w-sm p-8 text-center">
                <p className="text-base font-medium text-white">That didn&apos;t work</p>
                <p className="mt-2 text-sm leading-relaxed text-[#a1a1a1]">{runError} Your text is still here.</p>
                <button type="button" onClick={() => enhancePrompt(true)} disabled={!canEnhance} className="btn-secondary mx-auto mt-5">
                  <RefreshCw className="h-4 w-4" aria-hidden />
                  Try again
                </button>
              </div>
            ) : limitInfo ? (
              <LimitNotice info={limitInfo} signedIn={!!user} />
            ) : null}
          </div>

          {/* Details only the user knows */}
          {blanks.length > 0 && !busy && (
            <PromptBlanks
              blanks={blanks}
              missing={missingBlanks}
              values={blankValues}
              isCopied={isCopied}
              copiedWithBlanks={copiedWithBlanks}
              isOpen={blanksOpen}
              onToggle={() => setBlanksOpen((open) => !open)}
              onChange={(key, value) => setBlankValues((prev) => ({ ...prev, [key]: value }))}
              onCopy={handleCopy}
            />
          )}

          {ready && showRefine && (
            <div className="shrink-0 border-t border-[#262626] px-4 py-4 sm:px-5">
              {refineLocked ? (
                <p className="text-sm leading-relaxed text-[#a1a1a1]">
                  <Link href="/login" className="font-medium text-blue-400 underline underline-offset-4 hover:text-blue-300">
                    Sign in free
                  </Link>{" "}
                  to refine this prompt. You&apos;ll find it in your History.
                </p>
              ) : (
                <>
                  <p className="mb-2 text-sm text-[#a1a1a1]">
                    {promptId ? "Refine it" : "Refining isn't available because this prompt wasn't saved."}
                  </p>
                  {promptId && (
                    <div className="flex flex-wrap gap-1.5">
                      {quickActions.map((action) => {
                        const Icon = QUICK_ACTION_ICONS[action.id] ?? Sparkles;
                        return (
                          <button
                            key={action.id}
                            type="button"
                            onClick={() => refinePrompt(action)}
                            disabled={refiningAction !== null}
                            className={`${CHIP} ${CHIP_OFF} disabled:cursor-not-allowed disabled:opacity-50`}
                          >
                            {refiningAction === action.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                            ) : (
                              <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                            )}
                            {action.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                  {refineError && (
                    <p role="alert" className="mt-3 text-sm text-red-400">{refineError}</p>
                  )}
                </>
              )}
            </div>
          )}

          {ready && (
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[#262626] px-4 py-2.5 text-xs text-[#a1a1a1] sm:px-5">
              <span className="tabular-nums">
                {wordCount} words, about {tokenEst} tokens
              </span>
              {versions.length > 1 && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveVersion((v) => Math.max(firstVersion, v - 1))}
                    disabled={activeVersion <= firstVersion}
                    aria-label="Previous version"
                    className={VERSION_BUTTON}
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden />
                  </button>
                  <span className="min-w-28 text-center tabular-nums" aria-live="polite">
                    Version {activeVersion} of {lastVersion}
                    {activeVersionObj?.action_label ? `: ${activeVersionObj.action_label}` : ""}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveVersion((v) => Math.min(lastVersion, v + 1))}
                    disabled={activeVersion >= lastVersion}
                    aria-label="Next version"
                    className={VERSION_BUTTON}
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden />
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {showSaveModal && <SavePromptModal onClose={() => setShowSaveModal(false)} />}
      {limitInfo && limitModalOpen && (
        <LimitReachedModal info={limitInfo} onClose={() => setLimitModalOpen(false)} />
      )}
    </div>
  );
}

function UsageNote({
  usage,
  supporter,
  signedIn,
}: {
  usage: EnhancementUsage | null;
  supporter: boolean;
  signedIn: boolean;
}) {
  if (supporter) {
    return (
      <p className="text-sm text-[#a1a1a1]">
        <span className="font-medium text-blue-300">Supporter benefit: unlimited usage.</span> Thank you.
      </p>
    );
  }
  if (!usage) return <span />;
  if (usage.unlimited) return <p className="text-sm text-[#a1a1a1]">Unlimited usage</p>;
  const { remaining, limit } = usage;
  const low = limit > 0 && remaining / limit <= 0.3;
  return (
    <p className={`text-center text-sm tabular-nums sm:text-left ${low ? "text-amber-200" : "text-[#a1a1a1]"}`}>
      {remaining > 0 ? `${remaining} of ${limit} left this month` : `All ${limit} used this month`}
      {low && (
        <>
          {" · "}
          <Link
            href={signedIn ? "/pricing" : "/login"}
            className="font-medium text-blue-400 underline underline-offset-4 hover:text-blue-300"
          >
            {signedIn ? "See plans" : "Sign in for more"}
          </Link>
        </>
      )}
    </p>
  );
}

/** Deep Research notes: the brief the prompt was built from. */
function ResearchPanel({
  research,
  open,
  onToggle,
}: {
  research: ResearchNotes;
  open: boolean;
  onToggle: () => void;
}) {
  const count = research.sources.length;
  return (
    <div className="border-b border-[#262626]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex min-h-11 w-full items-center gap-2 px-4 text-sm font-medium text-[#d4d4d4] transition-colors hover:text-white sm:px-5"
      >
        Research notes
        {count > 0 && (
          <span className="font-normal text-[#8c8c8c]">
            {count} {count === 1 ? "source" : "sources"}
          </span>
        )}
        <ChevronDown className={`ml-auto h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <div className="px-4 pb-4 text-sm leading-6 text-[#a1a1a1] sm:px-5">
          <ReactMarkdown
            components={{
              h2: ({ children }) => <h3 className="mb-1 mt-4 font-semibold text-white first:mt-0">{children}</h3>,
              p: ({ children }) => <p className="mb-2">{children}</p>,
              ul: ({ children }) => <ul className="mb-2 list-disc space-y-1 pl-4">{children}</ul>,
              ol: ({ children }) => <ol className="mb-2 list-decimal space-y-1 pl-4">{children}</ol>,
              strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
            }}
          >
            {research.notes}
          </ReactMarkdown>
          {count > 0 && (
            <div className="mt-3 border-t border-[#262626] pt-3">
              <p className="mb-1.5 font-semibold text-white">Sources</p>
              <ul className="space-y-1">
                {research.sources.map((source) => (
                  <li key={source.url} className="truncate">
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-blue-400 hover:text-blue-300"
                    >
                      {source.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/** Stays in the panel after the limit modal is closed. */
function LimitNotice({ info, signedIn }: { info: LimitInfo; signedIn: boolean }) {
  const anon = info.tier ? info.tier === "anonymous" : !signedIn;
  const resets = info.resetsAt
    ? new Date(info.resetsAt).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })
    : null;
  return (
    <div className="m-auto max-w-sm p-8 text-center">
      <p className="text-base font-medium text-white">
        {info.code === "upgrade_required"
          ? anon ? "This needs a free account" : "This isn't in your plan"
          : anon ? "You've hit the free limit" : "You've reached your limit"}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-[#a1a1a1]">{info.message}</p>
      {resets && info.code !== "upgrade_required" && <p className="mt-1 text-sm text-[#8c8c8c]">Resets {resets}</p>}
      <Link href={anon ? "/login" : "/pricing"} className="btn-primary mt-5">
        {anon ? "Sign in to continue" : "View plans"}
      </Link>
    </div>
  );
}
