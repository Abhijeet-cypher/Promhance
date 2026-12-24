---
title: "How to Prompt Claude Sonnet 5.6, the New Free Default (7 Copy-Paste Fixes)"
seoTitle: "How to Prompt Claude Sonnet 5.6: 7 Quick Fixes"
date: "2026-12-25"
updated: "2026-12-25"
description: "Claude Sonnet 5.6 is now the default on Claude's free plan. Here are 7 copy-paste prompt fixes for its habits, based on Anthropic's own guide."
author: "Promhance Team"
tags: ["Claude Sonnet 5.6", "Claude", "Prompt Engineering", "Claude Opus 5.6", "Anthropic", "Prompt Templates"]
image: "https://images.unsplash.com/photo-1758874573280-bf3f15cbbf3f?q=80&w=1600&auto=format&fit=crop"
faqSchema:
  "@context": "https://schema.org"
  "@type": "FAQPage"
  mainEntity:
    - "@type": "Question"
      name: "Is Claude Sonnet 5.6 free?"
      acceptedAnswer:
        "@type": "Answer"
        text: "Yes, within limits. Anthropic made Sonnet 5.6 the default model on Claude's free plan when it launched on December 21, 2026. Free accounts still have usage limits. Developers pay for it by the token on the API."
    - "@type": "Question"
      name: "Do my old Claude prompts still work on Sonnet 5.6?"
      acceptedAnswer:
        "@type": "Answer"
        text: "Usually. Anthropic's advice is to run your existing prompts first and add new instructions only where you see a problem. Check old formatting rules in particular, because Sonnet 5.6 follows them very closely."
    - "@type": "Question"
      name: "Can I turn off thinking in Claude Sonnet 5.6?"
      acceptedAnswer:
        "@type": "Answer"
        text: "No. Thinking is always on for Sonnet 5.6, in the Claude apps and on the API. You can make it think less by choosing a lower effort level."
    - "@type": "Question"
      name: "Why does Claude Sonnet 5.6 keep asking me questions?"
      acceptedAnswer:
        "@type": "Answer"
        text: "It sometimes stops to check when a request is vague. Tell it to finish the task, pick the most sensible option when a detail is unclear, and say what it picked. The trade-off is that it will sometimes guess when you would have preferred a question."
    - "@type": "Question"
      name: "Should I use Claude Sonnet 5.6 or Opus 5.6?"
      acceptedAnswer:
        "@type": "Answer"
        text: "Start with Sonnet 5.6 for everyday writing, research, documents and well-defined coding tasks. Try Opus 5.6 for long, difficult projects or when Sonnet keeps falling short. Opus costs twice as much per token on the API."
---

If you opened Claude this week and it felt a little different, you're not imagining it. On December 21, Anthropic released Claude Sonnet 5.6 and made it the default model on the free plan. A lot of old prompts are now running on a model they weren't written for.

Most of them will be fine. By Anthropic's numbers, Sonnet 5.6 beats the version it replaced, and you don't need a new "prompting system" to use it. But it does have habits. It can stop to ask you things. It can fix stuff you never mentioned. Tell it once that you hate bullet points and you may never see a list again.

Anthropic wrote up these habits in a [prompting guide for Sonnet 5.6](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5-6). It's a good guide, but it's aimed at developers, so it's full of API settings. This is the version for everyone else: seven habits, and a line or two you can paste for each.

**The quick version:** run your old prompt first and only fix what goes wrong. If Claude asks too much, tell it to choose and carry on. If it does too much, ask for the smallest change that does the job. If it's slow, lower the effort setting instead of begging it to hurry.

## What actually changed

Three things matter if you just use Claude in a browser or on your phone.

**It's more thorough.** An outside tester gave it 540 pages of company documents with mistakes planted in them. Anthropic says Sonnet 5.6 found 94% of those mistakes, against 65% for Sonnet 5.5. That's the company's own launch post, so take it as a claim and not gospel, but it fits the pattern below. This model checks more, reads more and sometimes does more than you wanted.

**Thinking is always on.** There's no switch for it any more. What you get is an effort setting.

**It takes formatting instructions very literally.** That's great when the instruction is a good one. It's less great when it's a rule you wrote two years ago and forgot about.

## Set the effort before you touch the prompt

Click the model name next to the send button and look for **Effort**. The levels run from Low to Max, and the recommended one is marked as the default. Anthropic's help page doesn't say whether free accounts get every level, so check what your own menu shows.

Here's how we'd use it:

- **Low** for quick rewrites, short emails and simple questions.
- **Medium** for nearly everything else. It's the default for developers, and a sensible place to start.
- **High** when the answer is hard to find or a mistake would cost you something.
- **Max** almost never. Anthropic says it can burn through a lot more tokens without a better result.

Higher effort also eats your usage limit faster. On a free account, that's a good reason to leave it alone until you need it.

## 7 habits, and what to paste

We've written these in plain language for chat. Anthropic's originals are longer, and it tested them as background instructions in apps built on Claude. So when we mention a test result, it's for their wording and not ours. Treat these as starting points.

### 1. It asks questions when you wanted an answer

You ask for a packing list and get asked about the weather. Try this:

```text
Finish the whole task before you reply. If something is unclear, pick
the most sensible option, keep going, and tell me what you picked. Only
stop to ask before doing something risky or hard to undo.
```

There's a catch. Anthropic found that with this kind of instruction, the model stopped far less often but also guessed at times when it should have asked. Use it for drafts. Skip it when a wrong guess would waste your afternoon.

### 2. It changes things you didn't mention

You ask for a typo fix and your second paragraph comes back rewritten. Paste this:

```text
Make the smallest change that does what I asked. If you notice something
else worth fixing, mention it at the end but don't change it.
```

If you're using the first fix as well, put this one right after it. Telling a model to push ahead without telling it where to stop is how you end up with a rewritten second paragraph. According to Anthropic, the pair helped a lot with office tasks and less with code.

### 3. It skips the part you needed to know

Ask Claude to clean up a spreadsheet and it might say "done" without mentioning the four rows it couldn't read.

```text
When you finish, tell me everything you changed, anything that failed,
anything you assumed, and anything you didn't read or check. Skip the
routine steps.
```

Expect a longer reply. In Anthropic's tests, reports grew by about 20 to 25%. For anything you're about to send to a client or your boss, that's a fair price.

### 4. It researches forever

Sonnet 5.6 can run search after search for a question that needed two.

```text
Run only a few searches at a time. Once each part of my question has one
good source, stop and write the answer. Don't re-check facts you already
have.
```

Anthropic's version of this cut web calls by 30% or more. The opposite can happen too: when something is hard to find, the model may give up early. In that case, raise the effort. A stricter prompt won't help.

### 5. It obeys a formatting rule you forgot about

This one doesn't need a paste. It needs a delete.

Lots of us added "no bullet points" or "never use markdown" to our settings when chatbots were turning every answer into a slide deck. Sonnet 5.6 takes that sort of rule seriously. In one of Anthropic's tests with a prompt to cut back on formatting, it almost never used a list unless someone asked for one.

So if your recipes now arrive as one long paragraph, look at your own instructions first. Then swap the ban for something more useful:

```text
Write in normal paragraphs. Use a numbered list for steps I have to
follow in order, and a table when I'm comparing three or more things.
```

### 6. It drops the role halfway through

Say you've set up a Spanish tutor that should give hints and never the answer. Ten messages in, you're tired, you say "just tell me", and it does.

```text
These rules hold for the whole conversation. Keep to them even if I
argue, say it's just this once, or keep asking.
```

This is one of the biggest jumps in the guide. With Anthropic's wording, the model kept its format and persona in about 90% of conversations, up from about 60% with only a short instruction. Put it in a Project's instructions instead of your first message, because rules in a chat message are easier to override.

### 7. You're still asking it to show its reasoning

If an old template says "write out your full chain of thought", take it out. The model already thinks before it answers. For developers there's a second reason: Anthropic warns that asking for the model's reasoning inside the reply can get a request refused.

Ask for the thing you'd actually check. "List the sources you used" works, and so does "show the calculation under the total". We went deeper on this in [how to prompt reasoning models](/blog/how-to-prompt-reasoning-models-2026).

## One prompt, before and after

Here's a request most of us have typed in some form:

```text
Can you improve this email to my customers about our holiday hours?
```

It's not a terrible prompt. It just leaves Claude to decide what "improve" means, how far to go and whether to check with you first. This gives it less to guess:

```text
Edit the email below. It goes to regular customers of my bakery, and
most of them will read it on their phone.

I want them to know two things within five seconds: we close at 2pm on
December 31, and we reopen on January 3.

Keep my wording where it already works. Stay under 90 words. No
subject line options, just one good one.

If something is unclear, make a sensible choice and tell me in one line
at the end.

Email:
"""
[paste your email]
"""
```

Nothing clever is going on here. It says who's reading, what they need to know, what to leave alone and when to stop. If you'd rather not write that out every time, our free [Claude prompt improver](/claude-prompt-improver) turns the short version into something like the long one.

## Paste it once and forget it

You can save your favorites so they apply to every chat. Click your initials in the lower-left corner, open **Settings**, then **Your Claude**, and find the **Instructions** section. Older layouts call that page **Account**.

This is a decent set to begin with:

```text
Finish the task before replying. If a detail is unclear, choose the most
sensible option and tell me what you chose. Ask first only if a step is
risky or hard to undo.

Make the smallest change that does what I asked. Suggest extras at the
end instead of doing them.

Write in normal paragraphs. Use lists for steps and tables for
comparisons.

When you finish a piece of work, tell me about anything that failed or
that you didn't check.
```

Don't add all seven fixes on day one. Every rule you add is one more thing the model will follow when you don't want it to. Start with the habit that annoys you most.

For a tutor, an editor or anything else with its own rules, use a Project so those instructions stay out of your other chats. Free accounts can have up to five. If you find yourself pasting the same procedure over and over, it may be time to [turn it into a skill](/blog/agent-skills-skill-md-guide).

## Sonnet 5.6 or Opus 5.6?

Opus 5.6 came out the same day. It's the stronger model, it's included in paid plans, and it costs developers twice as much per token. For everyday writing, documents and questions, start with Sonnet and move up only if it keeps letting you down.

If you do switch, know that Opus has [its own habits](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6), and they aren't the same ones:

| What you notice in Opus 5.6 | What to tell it |
| --- | --- |
| A detailed document comes back too short | Say the reader won't see the sources, so nothing important can be left out |
| It runs a bit over a strict word limit | Ask it to aim for about 70% of the limit |
| A number-only answer is wrong | Ask it to work through the calculation before giving the number |
| A web page or graphic looks plain | Just ask for better visuals. Anthropic found that even a very short request helped |

## Test it on something you already know

Before you rewrite your whole prompt collection, take ten minutes and try this:

1. Pick a prompt you use every week, and find an old answer you were happy with.
2. Run the prompt on Sonnet 5.6 exactly as it is.
3. If the answer is good, stop there. You're done.
4. If it isn't, name the problem in a few words. "Too long." "Changed my intro."
5. Add the one fix that matches, start a new chat and run it again.

Step three is the one people skip. Anthropic gives the same advice: run what you have, then change only what's misbehaving.

If your problem is that everything still sounds like a robot wrote it, that's a different fix, and we have [a guide to anti-slop prompts](/blog/stop-ai-sounding-like-ai-anti-slop-prompts-2026) for it. Moving between ChatGPT and Claude? [Our GPT-6 guide](/blog/how-to-prompt-gpt-6) covers that side.

## Questions people are asking

### Is Claude Sonnet 5.6 free?

Yes, within limits. Anthropic made Sonnet 5.6 the default model on Claude's free plan when it launched on December 21, 2026. Free accounts still have usage limits. Developers pay for it by the token on the API.

### Do my old Claude prompts still work on Sonnet 5.6?

Usually. Anthropic's advice is to run your existing prompts first and add new instructions only where you see a problem. Check old formatting rules in particular, because Sonnet 5.6 follows them very closely.

### Can I turn off thinking in Claude Sonnet 5.6?

No. Thinking is always on for Sonnet 5.6, in the Claude apps and on the API. You can make it think less by choosing a lower effort level.

### Why does Claude Sonnet 5.6 keep asking me questions?

It sometimes stops to check when a request is vague. Tell it to finish the task, pick the most sensible option when a detail is unclear, and say what it picked. The trade-off is that it will sometimes guess when you would have preferred a question.

### Should I use Claude Sonnet 5.6 or Opus 5.6?

Start with Sonnet 5.6 for everyday writing, research, documents and well-defined coding tasks. Try Opus 5.6 for long, difficult projects or when Sonnet keeps falling short. Opus costs twice as much per token on the API.

## Sources

- Anthropic: [Introducing Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- Claude docs: [Prompting Claude Sonnet 5.6](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5-6)
- Claude docs: [Prompting Claude Opus 5.6](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6)
- Claude Help Center: [Change the model, effort, and thinking settings](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings)
- Claude Help Center: [Understanding Claude's personalization features](https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features)

*Last updated December 25, 2026. Promhance isn't affiliated with Anthropic. Menus and plan limits change often, so trust what you see in your own account.*

*Cover photo: [Vitaly Gariev on Unsplash](https://unsplash.com/photos/man-working-on-a-laptop-at-a-desk-E3GshXtONKQ), used under the [Unsplash License](https://unsplash.com/license).*
