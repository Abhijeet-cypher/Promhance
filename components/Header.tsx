"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, History, LogOut, Menu, User, X } from "lucide-react";

import { useAuth } from "@/components/AuthProvider";
import UserAvatar from "@/components/UserAvatar";
import { CORE_TOOLS, PLATFORM_TOOLS, type ToolLink } from "@/lib/tools";
import { getDisplayName } from "@/lib/user-display";

const GITHUB_URL = "https://github.com/Abhijeet-cypher/Promhance";

const NAV_LINKS = [
  { name: "PromAI", href: "/promai" },
  { name: "Viral Prompts", href: "/viral-prompts" },
  { name: "Blog", href: "/blog" },
  { name: "Pricing", href: "/pricing" },
  { name: "History", href: "/history" },
];

const MENU_ITEM =
  "flex min-h-10 w-full items-center gap-2.5 rounded-lg px-3 text-left text-sm text-[#d4d4d4] transition-colors hover:bg-[#2a2a2a] hover:text-white";
const PANEL = "rounded-2xl border border-[#333] bg-[#1a1a1a] shadow-[0_24px_60px_rgba(0,0,0,0.6)]";

/** Closes an open menu on Escape (returning focus) or on a click or focus outside it. */
function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => {
      if (!ref.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      ref.current?.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus();
      close();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);
  return ref;
}

export default function Header() {
  const pathname = usePathname();
  const { user, loading, signOut } = useAuth();
  // One menu at a time: "tools", "account" or "mobile".
  const [menu, setMenu] = useState<"tools" | "account" | "mobile" | null>(null);
  const close = useCallback(() => setMenu(null), []);
  const toolsRef = useDismiss(menu === "tools", close);
  const accountRef = useDismiss(menu === "account", close);
  const mobileRef = useDismiss(menu === "mobile", close);

  // The page behind the open phone menu should not scroll.
  useEffect(() => {
    if (menu !== "mobile") return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menu]);

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));
  const toolsActive = [...CORE_TOOLS, ...PLATFORM_TOOLS].some((t) => t.href !== "/promai" && isActive(t.href));
  const navClass = (active: boolean) =>
    `inline-flex min-h-9 items-center gap-1 whitespace-nowrap rounded-lg px-3 text-[0.9375rem] transition-colors hover:text-white ${
      active ? "text-white" : "text-[#a1a1a1]"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#1f1f1f] bg-[#0a0a0a]">
      <div ref={mobileRef}>
        <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center gap-6 px-4 sm:px-10">
          <Link href="/" className="flex shrink-0 items-center gap-2" onClick={close}>
            <Image src="/logo.svg" alt="" width={36} height={36} className="h-8 w-8" />
            <span className="text-xl font-semibold tracking-tight text-white">
              Prom<span className="text-blue-400">hance</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden flex-1 items-center lg:flex">
            <div ref={toolsRef} className="relative">
              <button
                type="button"
                aria-expanded={menu === "tools"}
                onClick={() => setMenu(menu === "tools" ? null : "tools")}
                className={navClass(toolsActive || menu === "tools")}
              >
                Tools
                <ChevronDown
                  aria-hidden
                  className={`h-4 w-4 transition-transform ${menu === "tools" ? "rotate-180" : ""}`}
                />
              </button>
              {menu === "tools" && (
                <div className={`absolute left-0 top-full mt-2 grid w-[36rem] grid-cols-2 gap-x-2 p-3 ${PANEL}`}>
                  <ToolGroup title="Start here" tools={CORE_TOOLS} isActive={isActive} onPick={close} />
                  <ToolGroup title="For a specific AI" tools={PLATFORM_TOOLS} isActive={isActive} onPick={close} />
                </div>
              )}
            </div>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={navClass(isActive(link.href))}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Star Promhance on GitHub (opens in a new tab)"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-[#a1a1a1] transition-colors hover:text-white"
            >
              <GithubIcon className="h-5 w-5" />
            </a>

            {!loading && !user && (
              <Link
                href="/login"
                className="inline-flex h-9 items-center rounded-lg bg-white px-4 text-sm font-semibold text-[#0a0a0a] transition-colors hover:bg-[#dcdcdc]"
              >
                Sign in
              </Link>
            )}

            {!loading && user && (
              <div ref={accountRef} className="relative">
                <button
                  type="button"
                  aria-expanded={menu === "account"}
                  aria-label="Account menu"
                  onClick={() => setMenu(menu === "account" ? null : "account")}
                  className="flex h-10 items-center gap-2 rounded-lg px-1.5 text-sm text-[#d4d4d4] transition-colors hover:text-white"
                >
                  <UserAvatar user={user} className="h-8 w-8 text-xs" />
                  <ChevronDown aria-hidden className="h-4 w-4 text-[#a1a1a1]" />
                </button>
                {menu === "account" && (
                  <div className={`absolute right-0 top-full mt-2 w-60 p-1.5 ${PANEL}`}>
                    <div className="px-3 pb-2.5 pt-2">
                      <p className="truncate text-sm font-medium text-white">{getDisplayName(user)}</p>
                      <p className="truncate text-xs text-[#a1a1a1]">{user.email}</p>
                    </div>
                    <Link href="/history" onClick={close} className={MENU_ITEM}>
                      <History aria-hidden className="h-4 w-4" />
                      My history
                    </Link>
                    <Link href="/profile" onClick={close} className={MENU_ITEM}>
                      <User aria-hidden className="h-4 w-4" />
                      Profile
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        close();
                        void signOut();
                      }}
                      className={MENU_ITEM}
                    >
                      <LogOut aria-hidden className="h-4 w-4" />
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Phone and tablet */}
          <div className="ml-auto flex items-center gap-1 lg:hidden">
            {!loading && !user && (
              <Link href="/login" onClick={close} className="px-3 py-2.5 text-sm font-medium text-white">
                Sign in
              </Link>
            )}
            <button
              type="button"
              aria-expanded={menu === "mobile"}
              aria-label={menu === "mobile" ? "Close menu" : "Open menu"}
              onClick={() => setMenu(menu === "mobile" ? null : "mobile")}
              className="-mr-2.5 flex h-11 w-11 items-center justify-center rounded-lg text-white"
            >
              {menu === "mobile" ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {menu === "mobile" && (
          <nav
            aria-label="Main"
            className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#1f1f1f] bg-[#0a0a0a] px-2 pb-10 pt-4 sm:px-8 lg:hidden"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <ToolGroup title="Start here" tools={CORE_TOOLS} isActive={isActive} onPick={close} />
              <ToolGroup title="For a specific AI" tools={PLATFORM_TOOLS} isActive={isActive} onPick={close} />
            </div>
            <div className="mt-6 border-t border-[#1f1f1f] pt-4">
              {NAV_LINKS.filter((l) => l.href !== "/promai").map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium text-white"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium text-white"
              >
                GitHub
              </a>
            </div>
            {!loading && user && (
              <div className="mt-4 border-t border-[#1f1f1f] pt-4">
                <Link href="/profile" onClick={close} className="flex min-h-14 items-center gap-3 px-3">
                  <UserAvatar user={user} className="h-10 w-10 text-base" />
                  <span className="min-w-0">
                    <span className="block truncate font-medium text-white">{getDisplayName(user)}</span>
                    <span className="block truncate text-sm text-[#a1a1a1]">{user.email}</span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    close();
                    void signOut();
                  }}
                  className="flex min-h-11 w-full items-center px-3 text-base font-medium text-[#a1a1a1]"
                >
                  Sign out
                </button>
              </div>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}

function ToolGroup({
  title,
  tools,
  isActive,
  onPick,
}: {
  title: string;
  tools: ToolLink[];
  isActive: (href: string) => boolean;
  onPick: () => void;
}) {
  return (
    <div>
      <p className="px-3 pb-1.5 pt-1 text-sm text-[#8c8c8c]">{title}</p>
      {tools.map((tool) => (
        <Link
          key={tool.href}
          href={tool.href}
          onClick={onPick}
          aria-current={isActive(tool.href) ? "page" : undefined}
          className="block rounded-lg px-3 py-2 transition-colors hover:bg-[#2a2a2a] aria-[current=page]:bg-[#242424]"
        >
          <span className="block text-[0.9375rem] font-medium text-white">{tool.label}</span>
          <span className="block text-sm text-[#a1a1a1]">{tool.desc}</span>
        </Link>
      ))}
    </div>
  );
}

function GithubIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}
