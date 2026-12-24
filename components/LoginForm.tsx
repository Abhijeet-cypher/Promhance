"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, Mail, Lock, ArrowRight, MailCheck, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import GoogleIcon from "@/components/GoogleIcon";
import { getAnonId } from "@/lib/anon-id";
import { TERMS_VERSION, recordConsent, setLocalConsent } from "@/lib/consent";

type Mode = "signin" | "signup";

export default function LoginForm() {
  const router = useRouter();
  const { user, loading, configured, signIn, signUp, signInWithGoogle } = useAuth();

  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmationSent, setConfirmationSent] = useState(false);
  const [newsletterOptIn, setNewsletterOptIn] = useState(true);
  const [newsletterTouched, setNewsletterTouched] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const needsTerms = mode === "signup" && !acceptedTerms;

  /** Remember the agreement here and in the server-side record (anonymous until sign-in links it). */
  const rememberAgreement = (source: "signup" | "signup_google") => {
    setLocalConsent();
    void recordConsent(source, getAnonId());
  };

  useEffect(() => {
    if (!loading && user) {
      router.replace("/");
    }
  }, [loading, user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError("Enter your email and password.");
      return;
    }
    if (needsTerms) {
      setError("Please agree to the Terms of Service and Privacy Policy to create an account.");
      return;
    }

    setSubmitting(true);
    try {
      if (mode === "signin") {
        const { error: signInError } = await signIn(
          email.trim(),
          password,
          newsletterTouched ? { newsletterOptIn } : undefined
        );
        if (signInError) {
          setError(signInError);
          return;
        }
        router.replace("/");
        router.refresh();
      } else {
        const { error: signUpError, needsConfirmation } = await signUp(
          email.trim(),
          password,
          { newsletterOptIn, termsVersion: TERMS_VERSION }
        );
        if (signUpError) {
          setError(signUpError);
          return;
        }
        rememberAgreement("signup");
        if (needsConfirmation) {
          setConfirmationSent(true);
        } else {
          router.replace("/");
          router.refresh();
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setError(null);
    if (needsTerms) {
      setError("Please agree to the Terms of Service and Privacy Policy to create an account.");
      return;
    }
    setSubmitting(true);
    try {
      // Google can't carry sign-up metadata, so the agreement is saved locally
      // and linked to the account right after the redirect (see ConsentSync).
      if (mode === "signup") rememberAgreement("signup_google");
      const options =
        mode === "signup"
          ? { newsletterOptIn }
          : newsletterTouched
            ? { newsletterOptIn }
            : undefined;
      const { error: oauthError } = await signInWithGoogle(options);
      if (oauthError) {
        setError(oauthError);
        setSubmitting(false);
      }
      // On success the browser is redirected to Google, so we keep the
      // button in its loading state until the page navigates away.
    } catch {
      setError("Could not start Google sign-in. Please try again.");
      setSubmitting(false);
    }
  };

  if (confirmationSent) {
    return (
      <div className="bg-[#111111] border border-[#2a2a2a] rounded-2xl p-8 text-center space-y-4">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center">
          <MailCheck className="w-6 h-6 text-blue-400" strokeWidth={1.5} />
        </div>
        <h1 className="text-xl font-bold text-white">Check your inbox</h1>
        <p className="text-sm text-[#a1a1a1] leading-relaxed">
          We sent a confirmation link to <span className="text-white">{email}</span>.
          Click it to activate your account, then sign in to see your history on
          every device.
        </p>
        <button
          onClick={() => {
            setConfirmationSent(false);
            setMode("signin");
          }}
          className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
        >
          Back to sign in
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#111111] border border-[#2a2a2a] rounded-2xl p-7 sm:p-8">
      <div className="text-center mb-7 space-y-2">
        <h1 className="text-2xl font-bold text-white tracking-tight">
          {mode === "signin" ? "Welcome back" : "Create your account"}
        </h1>
        <p className="text-sm text-[#a1a1a1]">
          {mode === "signin"
            ? "Sign in to access your prompt history on any device."
            : "Save your prompts and pick up where you left off."}
        </p>
      </div>

      {!configured && (
        <p className="mb-5 text-xs text-amber-400/90 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2">
          Authentication is not configured. Add your Supabase keys to
          <span className="font-mono"> .env.local</span>.
        </p>
      )}

      <button
        type="button"
        onClick={handleGoogle}
        disabled={submitting || !configured || needsTerms}
        title={needsTerms ? "Tick the box below to agree to the Terms first" : undefined}
        className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-2.5 text-sm font-medium text-white transition-all hover:border-[#3a3a3a] hover:bg-[#141414] disabled:cursor-not-allowed disabled:opacity-60"
      >
        <GoogleIcon />
        {mode === "signup" ? "Sign up with Google" : "Continue with Google"}
      </button>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-[#2a2a2a]" />
        <span className="text-xs text-[#8c8c8c]">or</span>
        <span className="h-px flex-1 bg-[#2a2a2a]" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-xs font-semibold uppercase tracking-widest text-[#8c8c8c]">
            Email
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8c8c8c]" strokeWidth={1.75} />
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#f5f5f5] focus:outline-none focus:ring-1 focus:ring-blue-500/40 focus:border-blue-500/50 transition-all placeholder:text-[#8c8c8c]"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="password" className="text-xs font-semibold uppercase tracking-widest text-[#8c8c8c]">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8c8c8c]" strokeWidth={1.75} />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl pl-10 pr-10 py-2.5 text-sm text-[#f5f5f5] focus:outline-none focus:ring-1 focus:ring-blue-500/40 focus:border-blue-500/50 transition-all placeholder:text-[#8c8c8c]"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8c8c8c] hover:text-[#a1a1a1] transition-colors"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" strokeWidth={1.75} />
              ) : (
                <Eye className="w-4 h-4" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        <label className="flex items-start gap-3 cursor-pointer select-none rounded-xl border border-[#2a2a2a] bg-[#0a0a0a] px-3.5 py-3 transition-colors hover:border-[#3a3a3a]">
          <input
            type="checkbox"
            checked={newsletterOptIn}
            onChange={(e) => {
              setNewsletterOptIn(e.target.checked);
              setNewsletterTouched(true);
            }}
            className="mt-0.5 h-4 w-4 shrink-0 accent-blue-500"
          />
          <span className="text-xs text-[#a1a1a1] leading-relaxed">
            Email me the Promhance newsletter — tips, product updates, and new
            features. You can unsubscribe anytime.
          </span>
        </label>

        {mode === "signup" && (
          <label className="flex items-start gap-3 cursor-pointer select-none rounded-xl border border-[#2a2a2a] bg-[#0a0a0a] px-3.5 py-3 transition-colors hover:border-[#3a3a3a]">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-blue-500"
            />
            <span className="text-xs text-[#d4d4d4] leading-relaxed">
              I have read and agree to the{" "}
              <Link href="/terms" target="_blank" rel="noopener" className="text-blue-400 hover:text-blue-300">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" target="_blank" rel="noopener" className="text-blue-400 hover:text-blue-300">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
        )}

        {error && (
          <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting || !configured || needsTerms}
          className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <span>{mode === "signin" ? "Sign in" : "Create account"}</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      <div className="mt-6 text-center text-sm text-[#a1a1a1]">
        {mode === "signin" ? (
          <>
            New to Promhance?{" "}
            <button
              onClick={() => {
                setMode("signup");
                setError(null);
              }}
              className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
            >
              Create an account
            </button>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <button
              onClick={() => {
                setMode("signin");
                setError(null);
              }}
              className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
            >
              Sign in
            </button>
          </>
        )}
      </div>

      <p className="mt-6 text-center text-xs text-[#8c8c8c]">
        Don&apos;t want an account?{" "}
        <Link href="/" className="text-[#a1a1a1] underline underline-offset-2 hover:text-white transition-colors">
          Keep enhancing anonymously
        </Link>{" "}
        — your history stays on this device.
      </p>

      <p className="mt-3 text-center text-xs text-[#8c8c8c]">
        By continuing, you agree to our{" "}
        <Link href="/privacy" className="text-[#a1a1a1] underline underline-offset-2 hover:text-white transition-colors">
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link href="/terms" className="text-[#a1a1a1] underline underline-offset-2 hover:text-white transition-colors">
          Terms of Service
        </Link>
        .
      </p>
    </div>
  );
}
