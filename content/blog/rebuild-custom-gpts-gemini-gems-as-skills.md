---
title: 'Custom GPTs and Gemini Gems Are Gone: How to Rebuild Them as Skills (2027 Guide)'
seoTitle: 'Custom GPTs Retired: Rebuild Them as Skills (2027)'
date: '2026-12-21'
updated: '2026-12-21'
description: 'Custom GPTs and personal Gemini Gems have been retired. Recover what you can and rebuild them as skills for ChatGPT, Gemini or Claude.'
author: Promhance Team
tags:
  - Agent Skills
  - Custom GPTs
  - Gemini Skills
  - Claude Skills
  - Prompt Engineering
image: 'https://images.unsplash.com/photo-1518932945647-7a1c969f8be2?auto=format&fit=crop&w=1600&h=840&q=80'
faqSchema:
  '@context': 'https://schema.org'
  '@type': FAQPage
  mainEntity:
    - '@type': Question
      name: Are custom GPTs still available?
      acceptedAnswer:
        '@type': Answer
        text: 'OpenAI''s standard retirement date was December 11, 2026. FedRAMP workspaces and workspaces with a qualifying, approved deferral have until February 28, 2027.'
    - '@type': Question
      name: Did I lose my chats with custom GPTs?
      acceptedAnswer:
        '@type': Answer
        text: 'No. OpenAI says existing chat history remains accessible after retirement, although the retired GPT itself can no longer be used.'
    - '@type': Question
      name: What replaced custom GPTs?
      acceptedAnswer:
        '@type': Answer
        text: 'Plugins, which can package skills, reference files and connected apps. A migrated GPT''s instructions became a skill inside a plugin.'
    - '@type': Question
      name: What happened to Gemini Gems?
      acceptedAnswer:
        '@type': Answer
        text: 'Google is replacing Gems with skills. For adult personal accounts, the announced removal date was December 17, 2026. Workspace accounts have later dates in 2027.'
    - '@type': Question
      name: Can I recover lost custom GPT instructions?
      acceptedAnswer:
        '@type': Answer
        text: 'You may not be able to recover the exact text. You can rebuild a close version from saved notes, reference files and examples of past answers, then test it.'
    - '@type': Question
      name: What is the difference between a custom GPT and a skill?
      acceptedAnswer:
        '@type': Answer
        text: A custom GPT was a separate assistant you opened. A skill is a set of instructions that can be loaded inside a normal chat or task when it is relevant.
    - '@type': Question
      name: 'Can one skill work in ChatGPT, Gemini and Claude?'
      acceptedAnswer:
        '@type': Answer
        text: 'The SKILL.md format is portable, but tools, limits and behavior differ. Upload it to each product and test it there.'
    - '@type': Question
      name: Do I need to code to create a skill?
      acceptedAnswer:
        '@type': Answer
        text: 'No. A basic skill is a plain text file with a name, a description and instructions. Scripts are optional.'
---

**Short answer:** OpenAI's standard retirement date for custom GPTs was **December 11, 2026**, and Google's date for removing Gems from adult personal accounts was **December 17, 2026**. The replacement on both is **skills**: saved instructions the AI loads when a task needs them. If you still have your old instructions, paste them into a skill and update them. If you don't, you can reconstruct them from examples of the old output.

## TL;DR

- Chats you had with custom GPTs are still in your history, according to OpenAI. The GPTs themselves are unavailable on the standard timeline.
- Some workspaces have later dates, so check yours before rebuilding.
- Don't paste old instructions unchanged. Cut outdated tricks, add a clear trigger and define what "done" looks like.
- Keep a master copy of every skill in your own files. This is the habit that protects you from the next retirement.

## What happened, and which dates still matter?

| What | Who it affects | Date |
| --- | --- | --- |
| Custom GPTs retired (standard timeline) | ChatGPT users | December 11, 2026 |
| Gems removed | Personal Google accounts, 18+ | December 17, 2026 |
| Custom GPTs retire (later timeline) | FedRAMP workspaces and approved deferrals | February 28, 2027 |
| Gems transition | Workspace business, enterprise and nonprofit | No sooner than March 1, 2027 |
| Gems transition | Workspace education | No sooner than June 1, 2027 |

Dates can change and can differ by account. The notice inside your own account is the one to trust.

## Can you still recover your old custom GPT or Gem?

### Custom GPTs

- **You migrated before retirement:** look under **Plugins**. Your instructions should be there as a skill inside a new plugin.
- **You have an approved deferral:** you can still migrate within your workspace's window.
- **You are an Enterprise admin:** OpenAI says admins can migrate through the ChatGPT Admin plugin until February 28, 2027. This does not extend use of the old GPT.
- **None of the above:** plan to rebuild. Migration in the ChatGPT interface is now limited to deferred customers.

Migration also had limits. Custom actions and the selected model did not carry over.

### Gemini Gems

Google said it would turn Gems into skills automatically. Open **Customize → Skills** and look for yours. Check that each one is switched on, that its files are attached, and that it still behaves the way you expect. If your account still shows the Gem manager with a later removal date, download your files today.

## How do you reconstruct lost instructions?

Look in four places, in this order:

1. Your own notes, documents and emails, where the instructions may have been drafted.
2. Teammates who copied or documented the GPT.
3. The original knowledge files on your computer or shared drive.
4. Old chats, which show what you asked and what a good answer looked like.

Then give a model two or three strong old outputs and use this prompt:

```text
I used to have a custom assistant for [task]. Its instructions are lost.
Below are requests I gave it and answers I was happy with.

Infer the instructions that would produce answers like these. Return:
1. Goal
2. Audience
3. Rules the answers consistently follow
4. Output format
5. A list of things you are guessing, so I can confirm them

Do not treat one-off details from a single example as rules.

[PASTE 2-3 REQUEST AND ANSWER PAIRS]
```

The result is a reconstruction, not the original. Review the guesses before you rely on it. Remove confidential or personal data before pasting anything. This is a form of [meta prompting](https://www.promhance.com/blog/what-is-meta-prompting).

## How do custom GPT parts map to a skill?

| Old GPT or Gem part | New home |
| --- | --- |
| Name and description | `name` and `description` at the top of `SKILL.md` |
| Instructions | The body of `SKILL.md` |
| Knowledge files | Reference files bundled with the skill |
| Conversation starters | Trigger phrases in the description |
| Custom actions | A supported connector or an MCP server |
| Selected model | Not part of the skill; choose it when you run it |

New to the format? Start with our [SKILL.md explainer](https://www.promhance.com/blog/agent-skills-skill-md-guide). This guide focuses on moving an existing assistant.

## A rebuild template you can copy

```markdown
---
name: client-proposal-writer
description: Writes client proposals from discovery notes. Use when the
  user asks for a proposal, quote letter or scope document. Do not use
  for invoices or contracts.
---

# Client Proposal Writer

## Goal
A proposal the client can approve or question without a follow-up call.

## Inputs
Client name, problem, scope, price and timeline. If any are missing,
ask for them before writing.

## Rules
- Plain language, under 600 words.
- Use only facts from the notes and reference files.
- Mark unknown facts as [NEED: ...].

## Output format
Problem, proposed work, timeline, price, next step.

## Reference
See reference/past-proposal.md for tone, not for facts.
```

Keep `name` lowercase with hyphens. Make the description specific, because it helps the AI decide when to load the skill.

## Where do you add the skill?

### ChatGPT

Open **Plugins**, go to the **Skills** tab and add a skill: create it in chat, use the editor or upload it. Availability differs by plan and workspace, and OpenAI's own pages have not been fully consistent about it. If you don't see the Skills tab, paste the instructions into a **Project** instead.

### Gemini

Open **Customize → Skills** and create or upload a skill. Type `/` in the prompt box to call one directly, or let Gemini apply it when it fits.

### Claude

Open the **Plugins** page, which replaced Customize for most accounts, and upload the skill as a ZIP, or ask Claude to help you create it. In a chat, type `/` to pick a skill. Work accounts may need an admin to allow it.

Skills do not sync between these three products. The `SKILL.md` format travels well, but you upload it to each one and test it separately.

## Skill or Project: which should you use?

| If your old assistant... | Use |
| --- | --- |
| Performed a repeatable procedure | A skill |
| Supported one ongoing piece of work with shared files | A Project |
| Pulled live data or took actions | A connector or MCP server, plus a skill |
| Was used once or twice | Nothing; let it go |

## Why your old instructions need editing

Many assistants were written for older models. Before reusing one:

- **Cut ritual phrases** such as "think step by step" and "you are the world's best expert."
- **Replace long rule lists** with a description of the finished result and a few hard limits.
- **Say when not to use it.** A skill can be picked automatically, so boundaries matter.
- **Add a missing-information rule** so the model asks or flags a gap instead of inventing facts.

See [why old prompts stopped working](https://www.promhance.com/blog/why-your-old-prompts-stopped-working) and [how to prompt GPT-6](https://www.promhance.com/blog/how-to-prompt-gpt-6).

## Tighten the instructions with Promhance

Promhance does not migrate GPTs or host skills. It helps with the part that decides quality: the writing. Paste your rough or reconstructed instructions into the [free prompt enhancer](https://www.promhance.com/chatgpt-prompt-enhancer), which applies the **S.P.A.R.K. Method**:

| Letter | Question for your skill |
| --- | --- |
| **S**: Strategy & Search Intent | What outcome must it achieve? |
| **P**: Persona & Purpose | Who is it acting as, and for whom? |
| **A**: Authority & Attributes | Which facts, expertise and tone should it use? |
| **R**: Refine & Restrain | What are the limits and exclusions? |
| **K**: Keep Iterating | Which test requests will you rerun after edits? |

**Before:** "You are a helpful proposal expert. Write great proposals."

**After:** "Write a client proposal from my discovery notes, under 600 words, for a non-technical buyer. Cover problem, work, timeline, price and next step. Use only facts I provide and mark gaps as [NEED: ...]."

Review the output before saving it, and copy it into the body of your `SKILL.md`.

## Test before you trust it

Run five requests and score each as pass or fail:

1. A typical request
2. A request with missing information
3. A difficult edge case
4. A request it should **not** handle
5. An old request whose good answer you still have

Change one thing at a time and rerun all five. That is [PromptOps](https://www.promhance.com/blog/what-is-promptops) at its smallest.

## How to stay safe from the next shutdown in 2027

- Store every `SKILL.md` in a folder or repository you control.
- Keep original reference files outside the AI product.
- Save your five test requests next to each skill.
- Note which accounts and teammates depend on it.
- Review your skills when a major model or plan change arrives.

The product names may change again. A clear, tested, portable instruction file is much easier to move.

## Frequently asked questions

### Are custom GPTs still available?

OpenAI's standard retirement date was December 11, 2026. FedRAMP workspaces and workspaces with a qualifying, approved deferral have until February 28, 2027.

### Did I lose my chats with custom GPTs?

No. OpenAI says existing chat history remains accessible after retirement, although the retired GPT itself can no longer be used.

### What replaced custom GPTs?

Plugins, which can package skills, reference files and connected apps. A migrated GPT's instructions became a skill inside a plugin.

### What happened to Gemini Gems?

Google is replacing Gems with skills. For adult personal accounts, the announced removal date was December 17, 2026. Workspace accounts have later dates in 2027.

### Can I recover lost custom GPT instructions?

You may not be able to recover the exact text. You can rebuild a close version from saved notes, reference files and examples of past answers, then test it.

### What is the difference between a custom GPT and a skill?

A custom GPT was a separate assistant you opened. A skill is a set of instructions that can be loaded inside a normal chat or task when it is relevant.

### Can one skill work in ChatGPT, Gemini and Claude?

The SKILL.md format is portable, but tools, limits and behavior differ. Upload it to each product and test it there.

### Do I need to code to create a skill?

No. A basic skill is a plain text file with a name, a description and instructions. Scripts are optional.

## Sources

- OpenAI Help Center: [Custom GPT retirement and migration FAQ](https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq)
- OpenAI Help Center: [Creating and editing GPTs](https://help.openai.com/en/articles/8554397-creating-and-editing-gpts)
- OpenAI Help Center: [Managing GPT access in Enterprise and Edu workspaces](https://help.openai.com/en/articles/8555535-managing-gpt-access-in-enterprise-and-edu-workspaces)
- Google: [Let skills in Gemini tackle your most repetitive tasks](https://blog.google/products-and-platforms/products/gemini/automate-tasks-with-skills/)
- Gems removal dates as reported from Google's help pages: [gHacks](https://www.ghacks.net/2026/11/05/google-will-turn-gemini-gems-into-skills-on-november-17-and-remove-the-old-gems-on-december-17/)
- Claude: [Plugins page changelog](https://claude.com/changelog/plugins-page-on-enterprise-plans)

*Last updated: December 21, 2026. Product menus, plan access and dates change quickly. Check your account notice and the official pages.*

*Cover photo: [Irvan Smith on Unsplash](https://unsplash.com/photos/programming-code-5eBW5GomfhY), used under the [Unsplash License](https://unsplash.com/license).*
