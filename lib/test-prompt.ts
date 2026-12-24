/**
 * Hands a prompt to PromAI's Test mode. It goes through sessionStorage rather
 * than the URL because a filled-in prompt can hold private details, and URLs
 * end up in browser history and analytics.
 */
const KEY = "promhance_test_prompt";

/** Returns the PromAI address to open. */
export function saveTestPrompt(prompt: string): string {
  try {
    sessionStorage.setItem(KEY, prompt);
    return "/promai?from=enhancer";
  } catch {
    // Storage is blocked: open PromAI empty instead of exposing the prompt.
    return "/promai";
  }
}

export function readTestPrompt(): string | null {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}
