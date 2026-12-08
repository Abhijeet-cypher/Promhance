"use client";

import { useCallback, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { X, Sparkles, LogIn, Telescope, ArrowRight } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";

export type LimitInfo = {
  /** Server-provided human explanation (already accounts for tier + kind). */
  message: string;
  /**
   * 'quota_exceeded'  = out of usage;
   * 'upgrade_required' = feature not in plan;
   * 'rate_limited'    = short-window throttle (may also mean out of usage).
   */
  code: "quota_exceeded" | "upgrade_required" | "rate_limited";
  /** 'anonymous' | 'free' | 'pro' | 'power' (when the server could resolve it). */
  tier?: string;
  /** Which feature was hit: basic | detail | refine | research. */
  kind?: string;
  used?: number;
  limit?: number;
  resetsAt?: string;
};

const KIND_LABEL: Record<string, string> = {
  basic: "enhancement",
  detail: "Detail Mode run",
  refine: "refinement",
  research: "Deep Research run",
};

export default function LimitReachedModal({
  info,
  onClose,
}: {
  info: LimitInfo;
  onClose: () => void;
}) {
  const { signInWithGoogle, user } = useAuth();
  // Prefer the server-reported tier; otherwise trust the auth context so a
  // signed-in user throttled by the per-IP limiter still sees the upgrade CTA.
  const anon = info.tier ? info.tier === "anonymous" : !user;

  const handleGoogle = useCallback(() => {
    onClose();
    void signInWithGoogle();
  }, [onClose, signInWithGoogle]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const resets = info.resetsAt
    ? new Date(info.resetsAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        timeZone: "UTC",
      })
    : null;

  const throttled = info.code === "rate_limited";
  const heading = throttled
    ? anon
      ? "Slow down a moment"
      : "You're going a bit fast"
    : anon
      ? "You've hit the free limit"
      : "You've reached your limit";
  const kindLabel = info.kind ? (KIND_LABEL[info.kind] ?? "use") : "usage";

  // Primary description. For an anonymous free-limit hit we use a single,
  // self-contained sentence (the amount + the next step) instead of echoing
  // the server message and repeating the plan details.
  const description =
    anon && !throttled && info.limit != null && info.limit > 0
      ? `You've used all ${info.limit} free ${kindLabel}${
          info.limit === 1 ? "" : "s"
        } available this month. Create a free account to continue enhancing your prompts.`
      : info.message;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="limit-reached-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in-up overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md max-h-[88vh] overflow-y-auto bg-[#111111] border border-[#2a2a2a] rounded-2xl p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-md text-[#525252] hover:text-white hover:bg-white/5 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mx-auto w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center mb-5">
          <Sparkles className="w-6 h-6 text-blue-400" strokeWidth={1.5} />
        </div>

        <h2
          id="limit-reached-title"
          className="text-2xl font-bold text-white tracking-tight mb-2.5 text-center"
        >
          {heading}
        </h2>
        <p className="text-sm text-[#a1a1a1] leading-relaxed text-center">
          {description}
        </p>
        {resets && (
          <p className="text-xs text-[#525252] text-center mt-1.5">Resets {resets}</p>
        )}

        <div className="mt-6">
          {anon ? (
            <>
              <button
                type="button"
                onClick={handleGoogle}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#0a0a0a] transition-colors hover:bg-[#f0f0f0] mb-3"
              >
                Continue with Google
              </button>
              <Link href="/login" onClick={onClose} className="btn-primary btn-shimmer">
                <LogIn className="w-4 h-4" />
                Continue with email
              </Link>
            </>
          ) : (
            <>
              <div className="rounded-xl border border-blue-500/25 bg-blue-500/5 p-4 mb-4">
                <p className="flex items-center justify-center gap-2 text-xs font-semibold text-blue-300 mb-1">
                  <Telescope className="w-4 h-4" strokeWidth={1.75} />
                  Unlock with Pro or Power
                </p>
                <p className="text-xs leading-relaxed text-[#a1a1a1] text-center">
                  More enhancements and Deep Research mode — research your topic
                  first, then get a more complete, grounded prompt.
                </p>
              </div>
              <Link href="/pricing" onClick={onClose} className="btn-primary btn-shimmer">
                <Sparkles className="w-4 h-4" />
                See plans &amp; upgrade
                <ArrowRight className="w-4 h-4" />
              </Link>
            </>
          )}
        </div>

        <button
          onClick={onClose}
          className="w-full mt-3 py-2 text-xs text-center text-[#858585] hover:text-[#a1a1a1] transition-colors"
        >
          Maybe later
        </button>
      </div>
    </div>,
    document.body
  );
}
