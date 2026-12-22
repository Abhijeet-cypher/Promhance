---
name: prompt-improver
description: Rewrites a rough prompt or coding request into a clear, specific one, using real details from the current project. Use when the user asks to improve, enhance, fix or rewrite a prompt, or runs /prompt-improver. Do not use for ordinary coding requests.
argument-hint: "[rough prompt]"
---

# Prompt Improver

Rewrite this prompt. Do not carry out the task it describes.

Prompt to improve: $ARGUMENTS

If that is empty, use the prompt the user gave in the conversation. If there isn't one, ask for it and stop.

## 1. Find what is missing

Check for:

- **Goal:** what exists or works when this is done?
- **Context:** which files, components, versions or data are involved?
- **Limits:** what must not change? Any size, style or dependency rules?
- **Done:** how will the user check the result?

## 2. Fill gaps from the project

If the prompt is about this codebase, search and read only what you need to replace vague words with facts: real file paths, function names, the framework version, the existing test command. Do not edit files or run commands that change anything.

If the prompt isn't about code, skip this step.

## 3. Ask only when it matters

If a missing answer would lead to a different result and the project doesn't settle it, ask up to 3 short questions in one message, then wait. Otherwise continue and mark the gap as `[NEED: ...]`.

## 4. Rewrite

- Keep the user's intent and scope. Do not add features they didn't ask for.
- Put the goal first.
- Use the shortest version that removes the guesswork. A small request should stay a few lines long.
- Never invent a path, number, name or requirement.
- Leave out filler such as "you are a world-class expert" and "think step by step".

## Output

Return exactly this:

1. **Improved prompt**, in a single code block, ready to paste.
2. **What changed**, in up to 3 short bullets, including any assumption you made.

Then ask whether to run the improved prompt now. Do not start until the user says yes.
