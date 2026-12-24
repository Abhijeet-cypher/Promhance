"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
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
  Telescope,
  LogIn,
  ArrowRight,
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

const PLACEHOLDERS = [
  "Write a YouTube script about AI tools for developers",
  "Create a cinematic fantasy landscape with fog and mountains",
  "Explain recursion to a 10-year-old using Lego bricks",
  "Write a product description for a noise-cancelling smartwatch",
];

const GENERATOR_PLACEHOLDERS = [
  "I need to email customers about a price increase",
  "Plan a week of dinners my kids will actually eat",
  "Help me prepare for a job interview at a small company",
  "Make a poster for our school's spring fair",
];

/** Wording for the two versions of the tool. */
const COPY = {
  enhance: {
    inputLabel: "Your Prompt",
    generalDesc: "All-purpose enhancement",
    button: "Enhance Prompt",
    busyButton: "Enhancing…",
    busy: "Enhancing your prompt…",
    consent: "By enhancing",
    outputTitle: "Enhanced Prompt",
    empty: "Enter your rough idea, pick a mode and depth, then hit",
    error: "An error occurred while enhancing the prompt.",
  },
  generate: {
    inputLabel: "What do you want AI to help with?",
    generalDesc: "Anything else",
    button: "Generate Prompt",
    busyButton: "Generating…",
    busy: "Writing your prompt…",
    consent: "By generating",
    outputTitle: "Your New Prompt",
    empty: "Say what you want to get done, pick a type, then hit",
    error: "Something went wrong while writing your prompt. Please try again.",
  },
};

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
  const placeholders = task === "generate" ? GENERATOR_PLACEHOLDERS : PLACEHOLDERS;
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
  const [isMounted, setIsMounted]       = useState(false);
  const [mode, setMode]                 = useState(defaultMode);
  const [intensity, setIntensity]       = useState("medium");
  const [isCopied, setIsCopied]         = useState(false);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [isRegenerating, setIsRegenerating] = useState(false);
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
  const refineLocked = task === "generate" && !user && refineAllowed === false;

  useEffect(() => {
    const mountTimer = setTimeout(() => setIsMounted(true), 0);
    const id = setInterval(() => setPlaceholderIdx(p => p + 1), 4000);
    return () => {
      clearTimeout(mountTimer);
      clearInterval(id);
    };
  }, []);

  // Example cards on the page fill in the tool and select the matching type.
  useEffect(() => {
    const onLoadIdea = (event: Event) => {
      const { prompt, mode: ideaMode } = (event as CustomEvent<Idea>).detail;
      setInput(prompt);
      setMode(ideaMode);
      rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      inputRef.current?.focus({ preventScroll: true });
      trackEvent("example_used", { mode: ideaMode });
    };
    window.addEventListener(LOAD_IDEA_EVENT, onLoadIdea);
    return () => window.removeEventListener(LOAD_IDEA_EVENT, onLoadIdea);
  }, []);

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
    
    if (regen) setIsRegenerating(true);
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
        throw new Error(
          typeof limit?.error === "string" ? limit.error : "Enhancement failed"
        );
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
      if (shownInModal) {
        setVersions([]);
      } else {
        const isLimit = err instanceof Error && err.message !== "Enhancement failed";
        setVersions([
          {
            version_number: 1,
            text: isLimit
              ? (err as Error).message
              : COPY[task].error,
            action: "base",
            action_label: null,
          },
        ]);
        setActiveVersion(1);
      }
    } finally {
      enhanceInFlight.current = false;
      setLoading(false);
      setStreaming(false);
      setIsRegenerating(false);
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
    setInput(val);
    if (!hasTrackedInput && val.length > 0) {
      trackEvent("input_started", { mode, intensity });
      setHasTrackedInput(true);
    }
  };

  const wordCount  = output.trim() ? output.trim().split(/\s+/).filter(Boolean).length : 0;
  const tokenEst   = estimateTokens(output);
  const charsLeft  = MAX_CHARS - input.length;
  const isOverLimit = input.length > MAX_CHARS;
  const canEnhance = input.trim().length > 0 && !loading && !isOverLimit;

  if (!isMounted) return null;

  return (
    <div ref={rootRef} className="scroll-mt-28 w-full flex flex-col lg:flex-row gap-5 sm:gap-6 items-stretch justify-center lg:min-h-[700px]">


      {/* ══════════════ INPUT PANEL ══════════════ */}
      <div className="w-full lg:w-1/2">
        <div className="bg-[#111111] border border-[#2a2a2a] hover:border-[#3a3a3a] rounded-2xl flex flex-col h-full min-h-[580px] lg:min-h-[640px] transition-all duration-300 hover:shadow-[0_8px_40px_rgba(0,0,0,0.4)] overflow-hidden">

          {/* ── Section: Prompt Type ── */}
          <div className="p-5 sm:p-6 border-b border-[#1f1f1f]">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#525252] mb-3">Prompt Type</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-2">
              {MODES.map(({ id, icon: Icon, desc }) => {
                const active = mode === id;
                return (
                  <button
                    key={id}
                    onClick={() => {
                      setMode(id);
                      trackEvent("mode_selected", { mode: id });
                    }}
                    className={`group relative overflow-hidden text-left px-3 py-2.5 rounded-xl border transition-all duration-200 ${
                      active
                        ? "bg-blue-500/10 border-blue-500/40 shadow-[0_0_14px_rgba(59,130,246,0.1)]"
                        : "bg-[#0a0a0a] border-[#2a2a2a] hover:border-[#3a3a3a] hover:bg-[#141414]"
                    }`}
                  >
                    {active && (
                      <span className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/6 to-transparent -translate-x-full animate-[shimmer_2.5s_ease-in-out_infinite]" />
                    )}
                    <div className="flex items-center gap-1.5 mb-1">
                      <Icon
                        className={`w-3.5 h-3.5 shrink-0 transition-colors ${active ? "text-blue-400" : "text-[#525252] group-hover:text-[#a1a1a1]"}`}
                        strokeWidth={2}
                      />
                      <span className={`text-xs font-semibold transition-colors ${active ? "text-blue-300" : "text-[#a1a1a1] group-hover:text-white"}`}>
                        {id}
                      </span>
                    </div>
                    <p className={`text-xs leading-tight transition-colors ${active ? "text-blue-400/70" : "text-[#525252]"}`}>
                      {id === "General" ? copy.generalDesc : desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* The generator keeps to one choice: no depth or research settings. */}
          {task === "enhance" && (<>
          {/* ── Section: Enhancement Depth ── */}
          <div className="px-5 sm:px-6 py-4 border-b border-[#1f1f1f]">
            <div className="flex items-center justify-between mb-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#525252]">Enhancement Depth</p>
              <span className="text-[10px] text-[#525252] italic">
                {INTENSITIES.find(i => i.id === intensity)?.desc}
              </span>
            </div>
            <div className="flex rounded-xl border border-[#2a2a2a] overflow-hidden bg-[#0a0a0a] p-0.5 gap-0.5">
              {INTENSITIES.map(({ id, label }) => {
                const active = intensity === id;
                return (
                  <button
                    key={id}
                    onClick={() => {
                      setIntensity(id);
                      trackEvent("intensity_selected", { intensity: id });
                    }}
                    className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${
                      active
                        ? "bg-blue-500/15 text-blue-300 shadow-[inset_0_1px_0_rgba(59,130,246,0.2)]"
                        : "text-[#525252] hover:text-[#a1a1a1] hover:bg-white/3"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Section: Deep Research (beta) ── */}
          <div id="deep-research" className="scroll-mt-28 px-5 sm:px-6 py-4 border-b border-[#1f1f1f]">
            <button
              type="button"
              role="switch"
              aria-checked={researchOn}
              onClick={toggleResearch}
              className="group flex w-full items-center gap-3 text-left"
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                  researchOn
                    ? "border-blue-500/40 bg-blue-500/15 text-blue-300"
                    : "border-[#2a2a2a] bg-[#0a0a0a] text-[#525252] group-hover:text-[#a1a1a1]"
                }`}
              >
                <Telescope className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 text-xs font-semibold text-white">
                  Deep research
                  <span className="rounded-md border border-blue-500/30 bg-blue-500/10 px-1.5 py-px text-[9px] font-bold uppercase tracking-wider text-blue-300">
                    Beta
                  </span>
                </span>
                <span className="mt-0.5 block text-[11px] leading-snug text-[#525252]">
                  Researches your topic first, then writes a more complete prompt.
                </span>
              </span>
              <span
                className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
                  researchOn ? "bg-blue-500" : "bg-[#2a2a2a]"
                } ${researchBlocked ? "opacity-60" : ""}`}
              >
                <span
                  className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
                    researchOn ? "translate-x-4" : ""
                  }`}
                />
              </span>
            </button>

            {researchBlocked && (
              <p className="mt-2 pl-11 text-[11px] text-amber-400/80">
                You&apos;ve used all your research runs this month.
              </p>
            )}
          </div>

          </>)}

          {/* ── Section: Your Prompt ── */}
          <div className="flex flex-col flex-grow p-5 sm:p-6 gap-3">
            <div className="flex items-center justify-between gap-2">
              {task === "generate" ? (
                <label htmlFor="prompt-input" className="text-sm font-semibold text-white">{copy.inputLabel}</label>
              ) : (
                <label htmlFor="prompt-input" className="text-[11px] font-semibold uppercase tracking-widest text-[#525252]">{copy.inputLabel}</label>
              )}
              <span className={`text-[10px] tabular-nums transition-colors ${
                isOverLimit ? "text-red-400" : charsLeft < 200 ? "text-amber-400/80" : "text-[#525252]"
              }`}>
                {input.length} / {MAX_CHARS}
              </span>
            </div>

            <div className="relative flex-grow min-h-[180px]">
              <textarea
                id="prompt-input"
                ref={inputRef}
                className="w-full h-full bg-[#0a0a0a] border border-[#2a2a2a] text-[#f5f5f5] rounded-xl p-4 pb-8 focus:outline-none focus:ring-1 focus:ring-blue-500/40 focus:border-blue-500/50 transition-all placeholder:text-[#3a3a3a] resize-none font-sans text-sm leading-relaxed"
                placeholder={placeholders[placeholderIdx % placeholders.length]}
                value={input}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                maxLength={MAX_CHARS + 100}
                spellCheck
              />
              {/* Keyboard hint inside textarea */}
              <span className="absolute bottom-3 right-3 text-[10px] text-[#3a3a3a] pointer-events-none select-none font-mono">
                ⌃↵ to run
              </span>
            </div>

            {/* Submit */}
            <button
              onClick={() => enhancePrompt(false)}
              disabled={!canEnhance}
              className="btn-primary btn-shimmer shrink-0"
            >
              {loading && !isRegenerating ? (
                <>
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>{researchOn ? "Researching…" : copy.busyButton}</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4 shrink-0" strokeWidth={2} />
                  <span>{researchOn ? "Research & Enhance" : copy.button}</span>
                  <span className="ml-0.5 hidden sm:inline text-blue-200/60 text-[11px] font-mono">⌃↵</span>
                  {enhancementUsage &&
                    (() => {
                      const { remaining, limit, unlimited } = enhancementUsage;
                      if (unlimited) {
                        return (
                          <span
                            title={supporterBenefit ? "Unlimited usage included as a supporter benefit" : "Admins bypass plan limits"}
                            className="ml-2 text-sm font-bold text-white"
                          >
                            · unlimited
                          </span>
                        );
                      }
                      const ratio = limit > 0 ? remaining / limit : 0;
                      const worn = remaining <= 0 || ratio <= 0.3;
                      return (
                        <span
                          title={`${remaining} of ${limit} enhancements left this month`}
                          className={`ml-2 text-sm font-bold tabular-nums ${
                            worn ? "text-amber-200" : "text-white"
                          }`}
                        >
                          · {remaining}/{limit} left
                        </span>
                      );
                    })()}
                </>
              )}
            </button>

            {rateLimitNotice && (
              <p role="status" className="text-center text-xs leading-relaxed text-amber-300">
                {rateLimitNotice}
              </p>
            )}

            {supporterBenefit && (
              <div className="flex shrink-0 items-start gap-2 rounded-xl border border-blue-500/20 bg-blue-500/5 px-3 py-2.5">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" strokeWidth={1.75} />
                <p className="min-w-0 text-xs leading-relaxed">
                  <span className="block font-medium text-blue-300">Supporter benefit · Unlimited usage</span>
                  <span className="block text-[11px] text-[#a1a1a1]">Thank you for supporting Promhance.</span>
                </p>
              </div>
            )}

            {enhancementUsage && !enhancementUsage.unlimited && (
              (() => {
                const { remaining, limit } = enhancementUsage;
                const ratio = limit > 0 ? remaining / limit : 0;
                const low = remaining <= 0 || ratio <= 0.3;
                if (!low) return null;
                return (
                  <p className="text-center text-[11px] leading-relaxed text-[#525252]">
                    {remaining > 0 ? (
                      <>
                        Running low ·{" "}
                        <Link
                          href={user ? "/pricing" : "/login"}
                          className="text-blue-400 underline-offset-2 hover:text-blue-300 hover:underline"
                        >
                          {user ? "Upgrade" : "Sign in for more"}
                        </Link>
                      </>
                    ) : (
                      <>
                        You&apos;ve used all {limit} enhancements this month ·{" "}
                        <Link
                          href={user ? "/pricing" : "/login"}
                          className="text-blue-400 underline-offset-2 hover:text-blue-300 hover:underline"
                        >
                          {user ? "Upgrade for more" : "Sign in for more"}
                        </Link>
                      </>
                    )}
                  </p>
                );
              })()
            )}

            <p className="text-center text-[11px] leading-relaxed text-[#525252]">
              {copy.consent}, you agree to our{" "}
              <Link href="/terms" target="_blank" rel="noopener" className="text-[#a1a1a1] underline-offset-2 hover:text-white hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" target="_blank" rel="noopener" className="text-[#a1a1a1] underline-offset-2 hover:text-white hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>

      {/* ══════════════ OUTPUT PANEL ══════════════ */}
      {(output || loading || limitInfo || window.innerWidth >= 1024) && (
        <div className={`w-full lg:relative lg:w-1/2 transition-all duration-500 ${
          !output && !loading && !streaming && !limitInfo ? "opacity-40 lg:opacity-100 pointer-events-none lg:pointer-events-auto" : "opacity-100"
        }`}>
          <div className={`bg-[#111111] border rounded-2xl flex flex-col h-full min-h-[580px] lg:absolute lg:inset-0 lg:min-h-[640px] transition-all duration-300 hover:shadow-[0_8px_40px_rgba(0,0,0,0.4)] overflow-hidden ${
            (output || limitInfo) && !loading && !streaming ? "border-blue-500/20 hover:border-blue-500/30" : "border-[#2a2a2a] hover:border-[#3a3a3a]"
          }`}>

            {/* Output Header */}
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 px-5 sm:px-6 py-4 border-b border-[#1f1f1f] shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className={`w-2 h-2 shrink-0 rounded-full transition-all duration-300 ${
                  loading ? "bg-blue-400 animate-pulse" : output ? "bg-blue-500" : "bg-[#3a3a3a]"
                }`} />
                <h2 className="text-sm font-semibold text-white whitespace-nowrap">{copy.outputTitle}</h2>
                {output && !loading && !streaming && versions.length > 0 && (
                  <span className="inline-flex items-center whitespace-nowrap text-[10px] px-1.5 py-0.5 rounded-md bg-[#1a1a1a] text-[#a1a1a1] border border-[#2a2a2a] font-mono">
                    v{activeVersion}
                    {activeVersionObj?.action_label ? ` · ${activeVersionObj.action_label}` : ""}
                  </span>
                )}
              </div>

              {/* Action buttons */}
              {output && !loading && !streaming && (
                <div className="flex items-center gap-2 shrink-0 ml-auto">
                  {/* Try in PromAI */}
                  <button
                    onClick={() => {
                      trackEvent("try_in_promai", { mode, intensity });
                      router.push(saveTestPrompt(output));
                    }}
                    title="Test this prompt with PromAI"
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-blue-500/40 bg-blue-500/10 text-blue-300 hover:bg-blue-500/15 transition-all text-xs font-medium"
                  >
                    <Play className="w-3.5 h-3.5" strokeWidth={2} />
                    <span className="hidden sm:inline whitespace-nowrap">Try it</span>
                  </button>

                  {/* Regenerate */}
                  <button
                    onClick={() => enhancePrompt(true)}
                    disabled={isRegenerating}
                    title="Regenerate"
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] text-[#a1a1a1] hover:text-white hover:border-[#3a3a3a] transition-all text-xs font-medium disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isRegenerating ? "animate-spin" : ""}`} />
                    <span className="hidden sm:inline whitespace-nowrap">Retry</span>
                  </button>

                  {/* Copy */}
                  <button
                    onClick={handleCopy}
                    title={missingCount > 0 ? `Copy (${missingCount} still blank)` : "Copy to clipboard"}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all duration-200 ${
                      isCopied
                        ? "bg-blue-500/15 text-blue-300 border-blue-500/40"
                        : "bg-[#0a0a0a] text-[#a1a1a1] border-[#2a2a2a] hover:text-white hover:border-[#3a3a3a]"
                    }`}
                  >
                    {isCopied ? (
                      <><Check className="w-3.5 h-3.5" /><span className="hidden sm:inline whitespace-nowrap">Copied!</span></>
                    ) : (
                      <><Copy className="w-3.5 h-3.5" /><span className="hidden sm:inline whitespace-nowrap">Copy</span>
                        {missingCount > 0 && (
                          <span className="whitespace-nowrap text-amber-300">
                            {missingCount} blank
                          </span>
                        )}</>
                    )}
                  </button>

                  {/* Open in AI Platform */}
                  <div className="relative">
                    <button
                      onClick={() => setIsPlatformMenuOpen(!isPlatformMenuOpen)}
                      title="Open in AI Platform"
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all duration-200 ${
                        isPlatformMenuOpen
                          ? "bg-blue-500/15 text-blue-300 border-blue-500/40"
                          : "bg-[#0a0a0a] text-[#a1a1a1] border-[#2a2a2a] hover:text-white hover:border-[#3a3a3a]"
                      }`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline whitespace-nowrap">Open in...</span>
                      <ChevronDown className={`w-3 h-3 transition-transform ${isPlatformMenuOpen ? "rotate-180" : ""}`} />
                    </button>
                    
                    {isPlatformMenuOpen && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setIsPlatformMenuOpen(false)} />
                        <div className="absolute right-0 mt-2 w-36 bg-[#111111] border border-[#2a2a2a] rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.5)] z-20 flex flex-col overflow-hidden py-1">
                          {(() => {
                            const llmPlatforms = [
                              { name: "ChatGPT", url: (p: string) => `https://chatgpt.com/?q=${encodeURIComponent(p)}` },
                              { name: "Claude", url: () => `https://claude.ai/new` },
                              { name: "Perplexity", url: (p: string) => `https://www.perplexity.ai/?q=${encodeURIComponent(p)}` },
                              { name: "Gemini", url: () => `https://gemini.google.com/` },
                            ];
                            
                            const imagePlatforms = [
                              { name: "Midjourney", url: () => `https://www.midjourney.com/` },
                              { name: "DALL-E (ChatGPT)", url: (p: string) => `https://chatgpt.com/?q=${encodeURIComponent("Generate an image: " + p)}` },
                              { name: "Bing Image Creator", url: () => `https://www.bing.com/create` },
                            ];

                            let platforms = llmPlatforms;
                            if (mode === "Image Generation") platforms = imagePlatforms;
                            else if (mode === "General") platforms = [...llmPlatforms, ...imagePlatforms];

                            return platforms.map((platform) => (
                              <button
                                key={platform.name}
                                onClick={() => {
                                  handleCopy();
                                  window.open(platform.url(output), "_blank");
                                  setIsPlatformMenuOpen(false);
                                  trackEvent("open_ai_platform", { platform: platform.name, mode, intensity });
                                }}
                                className="px-3 py-2 text-xs text-[#a1a1a1] hover:text-white hover:bg-[#1a1a1a] transition-colors text-left flex items-center justify-between group/btn"
                              >
                                <span>{platform.name}</span>
                                <ExternalLink className="w-3 h-3 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                              </button>
                            ));
                          })()}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Inline reaction — appears after a copy */}
            {feedback && (
              <FeedbackReaction
                promptId={feedback.promptId}
                onDismiss={() => setFeedback(null)}
              />
            )}

            {showSaveModal && <SavePromptModal onClose={() => setShowSaveModal(false)} />}
            {limitInfo && limitModalOpen && (
              <LimitReachedModal info={limitInfo} onClose={() => setLimitModalOpen(false)} />
            )}

            {/* Deep Research notes: the brief the prompt was built from */}
            {researchNotes && output && !loading && !streaming && (
              <div className="shrink-0 border-b border-[#1f1f1f]">
                <button
                  onClick={() => setNotesOpen((open) => !open)}
                  aria-expanded={notesOpen}
                  className="flex w-full items-center gap-2 px-5 sm:px-6 py-2.5 text-xs font-medium text-[#a1a1a1] transition-colors hover:text-white"
                >
                  <Telescope className="h-3.5 w-3.5 text-blue-400" strokeWidth={1.75} />
                  <span>Research notes</span>
                  {researchNotes.sources.length > 0 && (
                    <span className="text-[#525252]">
                      · {researchNotes.sources.length}{" "}
                      {researchNotes.sources.length === 1 ? "source" : "sources"}
                    </span>
                  )}
                  <ChevronDown
                    className={`ml-auto h-3.5 w-3.5 transition-transform ${notesOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {notesOpen && (
                  <div className="max-h-64 overflow-y-auto px-5 sm:px-6 pb-4 text-xs leading-6 text-[#a1a1a1]">
                    <ReactMarkdown
                      components={{
                        h2: ({ children }) => (
                          <h3 className="mb-1 mt-3 text-[11px] font-semibold uppercase tracking-wider text-blue-300 first:mt-0">
                            {children}
                          </h3>
                        ),
                        p: ({ children }) => <p className="mb-2">{children}</p>,
                        ul: ({ children }) => <ul className="mb-2 list-disc space-y-1 pl-4">{children}</ul>,
                        ol: ({ children }) => <ol className="mb-2 list-decimal space-y-1 pl-4">{children}</ol>,
                        strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
                      }}
                    >
                      {researchNotes.notes}
                    </ReactMarkdown>
                    {researchNotes.sources.length > 0 && (
                      <div className="mt-3 border-t border-[#1f1f1f] pt-3">
                        <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
                          Sources
                        </p>
                        <ul className="space-y-1">
                          {researchNotes.sources.map((source) => (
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
            )}

            {researchNotice && output && !loading && !streaming && (
              <p className="shrink-0 border-b border-[#1f1f1f] px-5 sm:px-6 py-2.5 text-[11px] text-amber-400/80">
                {researchNotice}
              </p>
            )}

            {/* Output Body */}
            <div className="flex-1 min-h-0 overflow-y-auto relative">
              {loading ? (
                /* ── Loading skeleton ── */
                <div className="p-5 sm:p-6 space-y-3 animate-pulse">
                  <div className="h-3.5 bg-[#1a1a1a] rounded-full w-4/5" />
                  <div className="h-3.5 bg-[#1a1a1a] rounded-full w-full" />
                  <div className="h-3.5 bg-[#1a1a1a] rounded-full w-3/4" />
                  <div className="h-3.5 bg-[#1a1a1a] rounded-full w-full mt-5" />
                  <div className="h-3.5 bg-[#1a1a1a] rounded-full w-5/6" />
                  <div className="h-3.5 bg-[#1a1a1a] rounded-full w-full" />
                  <div className="h-3.5 bg-[#1a1a1a] rounded-full w-2/3 mt-5" />
                  <div className="h-3.5 bg-[#1a1a1a] rounded-full w-full" />
                  <div className="h-3.5 bg-[#1a1a1a] rounded-full w-4/5" />
                  <div className="mt-4 pt-4 border-t border-[#1f1f1f] flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                    <span className="text-xs text-blue-400 animate-pulse">
                      {researchOn
                        ? "Researching your topic, then writing the prompt… this takes a little longer."
                        : copy.busy}
                    </span>
                  </div>
                </div>
              ) : output ? (
                /* ── Rendered output ── */
                <div className="p-5 sm:p-6 text-[#d4d4d4] text-sm leading-7 space-y-0.5">
                  <ReactMarkdown
                    rehypePlugins={[[rehypePromptBlanks, blankValues]]}
                    components={{
                      mark:   ({ node, children }) => (
                        <mark className={`rounded px-1 py-0.5 ${
                          node?.properties.dataFilled === "true"
                            ? "bg-blue-500/15 text-blue-200"
                            : "bg-amber-400/10 text-amber-200"
                        }`}>{children}</mark>
                      ),
                      p:      ({ children }) => <p className="mb-4 last:mb-0">{children}</p>,
                      strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
                      em:     ({ children }) => <em className="italic text-[#a1a1a1]">{children}</em>,
                      h1:     ({ children }) => <h1 className="text-xl font-bold mb-3 mt-6 first:mt-0 text-white border-b border-[#2a2a2a] pb-2">{children}</h1>,
                      h2:     ({ children }) => <h2 className="text-base font-bold mb-2 mt-5 first:mt-0 text-white">{children}</h2>,
                      h3:     ({ children }) => <h3 className="text-sm font-semibold mb-2 mt-4 first:mt-0 text-[#f5f5f5]">{children}</h3>,
                      ul:     ({ children }) => <ul className="mb-4 space-y-1.5 pl-1">{children}</ul>,
                      ol:     ({ children }) => <ol className="mb-4 space-y-1.5 list-decimal pl-4">{children}</ol>,
                      li:     ({ children }) => (
                        <li className="flex gap-2 items-start">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500/60 shrink-0" />
                          <span>{children}</span>
                        </li>
                      ),
                      blockquote: ({ children }) => (
                        <blockquote className="border-l-2 border-blue-500/40 pl-4 my-4 text-[#a1a1a1] italic text-sm">{children}</blockquote>
                      ),
                      code:   ({ children, className }) => {
                        const isBlock = className?.includes("language-");
                        return isBlock
                          ? <code className="block bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg p-3 text-xs font-mono text-blue-200 overflow-x-auto">{children}</code>
                          : <code className="bg-[#1a1a1a] border border-[#2a2a2a] px-1.5 py-0.5 rounded text-xs font-mono text-blue-300">{children}</code>;
                      },
                      pre:    ({ children }) => <pre className="bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl p-4 mb-4 overflow-x-auto">{children}</pre>,
                      hr:     () => <hr className="border-[#2a2a2a] my-5" />,
                    }}
                  >
                    {rawOutput}
                  </ReactMarkdown>
                </div>
              ) : limitInfo ? (
                /* ── Limit reached (also reflected in the modal) ── */
                (() => {
                  const anon = limitInfo.tier ? limitInfo.tier === "anonymous" : !user;
                  const kindLabel =
                    limitInfo.kind === "detail"
                      ? "Detail Mode runs"
                      : limitInfo.kind === "refine"
                        ? "refinements"
                        : limitInfo.kind === "research"
                          ? "Deep Research runs"
                          : "enhancements";
                  const description =
                    anon && limitInfo.limit
                      ? `You've used all ${limitInfo.limit} free ${kindLabel} available this month. Create a free account to continue enhancing your prompts.`
                      : limitInfo.message;
                  const resets = limitInfo.resetsAt
                    ? new Date(limitInfo.resetsAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        timeZone: "UTC",
                      })
                    : null;
                  return (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center space-y-4 px-8 max-w-xs">
                        <div className="mx-auto w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center">
                          <Sparkles className="w-6 h-6 text-blue-400" strokeWidth={1.5} />
                        </div>
                        <div className="space-y-1.5">
                          <p className="text-sm font-medium text-white">
                            {anon
                              ? "You've hit the free limit"
                              : "You've reached your limit"}
                          </p>
                          <p className="text-xs text-[#a1a1a1] leading-relaxed">{description}</p>
                          {resets && (
                            <p className="text-[11px] text-[#525252]">Resets {resets}</p>
                          )}
                        </div>
                        <div className="pt-1">
                          {anon ? (
                            <Link href="/login" className="btn-primary btn-shimmer">
                              <LogIn className="w-4 h-4" />
                              Sign in to continue
                            </Link>
                          ) : (
                            <Link href="/pricing" className="btn-primary btn-shimmer">
                              <Sparkles className="w-4 h-4" />
                              View plans &amp; upgrade
                              <ArrowRight className="w-4 h-4" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })()
              ) : (
                /* ── Empty state ── */
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4 px-8 max-w-xs">
                    <div className="mx-auto w-14 h-14 rounded-2xl bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center">
                      <Wand2 className="w-6 h-6 text-blue-500/30" strokeWidth={1.5} />
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-sm font-medium text-[#a1a1a1]">No output yet</p>
                      <p className="text-xs text-[#525252] leading-relaxed">
                        {copy.empty} <span className="text-[#a1a1a1] font-mono">{copy.button}</span>.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Details only the user knows */}
            {blanks.length > 0 && !loading && !streaming && (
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

            {/* Refinements + version history */}
            {output && !loading && !streaming && (showRefine || versions.length > 1) && (
              <div className="px-5 sm:px-6 py-4 border-t border-[#1f1f1f] shrink-0 space-y-3">
                {versions.length > 1 && (
                  <div className="flex items-center gap-1.5">
                    <span className="shrink-0 text-[10px] font-semibold uppercase tracking-widest text-[#525252] mr-1">
                      Version
                    </span>
                    <button
                      onClick={() => setActiveVersion((v) => Math.max(1, v - 1))}
                      disabled={activeVersion <= versions[0].version_number}
                      aria-label="Previous version"
                      className="shrink-0 p-1 rounded-md border border-[#2a2a2a] bg-[#0a0a0a] text-[#a1a1a1] hover:text-white hover:border-[#3a3a3a] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <div className="flex items-center gap-1 min-w-0 overflow-x-auto scrollbar-hide">
                      {versions.map((v) => {
                        const isActive = v.version_number === activeVersion;
                        return (
                          <button
                            key={v.version_number}
                            onClick={() => setActiveVersion(v.version_number)}
                            title={v.action_label ?? "Initial enhancement"}
                            className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-all whitespace-nowrap ${
                              isActive
                                ? "bg-blue-500/15 text-blue-300 border-blue-500/40"
                                : "bg-[#0a0a0a] text-[#a1a1a1] border-[#2a2a2a] hover:text-white hover:border-[#3a3a3a]"
                            }`}
                          >
                            v{v.version_number}
                          </button>
                        );
                      })}
                    </div>
                    <button
                      onClick={() =>
                        setActiveVersion((v) =>
                          Math.min(versions[versions.length - 1].version_number, v + 1)
                        )
                      }
                      disabled={activeVersion >= versions[versions.length - 1].version_number}
                      aria-label="Next version"
                      className="shrink-0 p-1 rounded-md border border-[#2a2a2a] bg-[#0a0a0a] text-[#a1a1a1] hover:text-white hover:border-[#3a3a3a] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {showRefine && refineLocked ? (
                  <p className="text-xs leading-relaxed text-[#a1a1a1]">
                    <Link href="/login" className="font-medium text-blue-400 underline underline-offset-4 hover:text-blue-300">
                      Sign in free
                    </Link>{" "}
                    to refine this prompt. You&apos;ll find it in your History.
                  </p>
                ) : showRefine && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-[#525252]">
                        Refine
                      </p>
                      {!promptId && (
                        <span className="text-[10px] text-[#525252] italic">
                          Login to use quick change
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {quickActions.map((action) => {
                        const Icon = QUICK_ACTION_ICONS[action.id] ?? Sparkles;
                        const isRefining = refiningAction === action.id;
                        return (
                          <button
                            key={action.id}
                            onClick={() => refinePrompt(action)}
                            disabled={!promptId || refiningAction !== null}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#2a2a2a] bg-[#0a0a0a] text-xs font-medium text-[#a1a1a1] hover:text-white hover:border-blue-500/40 hover:bg-blue-500/5 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            {isRefining ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Icon className="w-3.5 h-3.5" strokeWidth={2} />
                            )}
                            {action.label}
                          </button>
                        );
                      })}
                    </div>
                    {refineError && (
                      <p role="status" className="text-[10px] text-red-400 mt-2">{refineError}</p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Output Footer — stats */}
            {output && !loading && !streaming && (
              <div className="px-5 sm:px-6 py-3 border-t border-[#1f1f1f] shrink-0 flex items-center justify-between">
                <div className="flex items-center gap-3 text-[10px] text-[#525252]">
                  <span className="flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-blue-500/60" />
                    {wordCount} words
                  </span>
                  <span>·</span>
                  <span>~{tokenEst} tokens</span>
                  <span>·</span>
                  <span className="capitalize">{mode}</span>
                  {task === "enhance" && (<>
                  <span>·</span>
                  <span className="capitalize">{intensity} intensity</span>
                  </>)}
                </div>
                <span className="text-[10px] text-[#3a3a3a]">Optimized for {mode}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
