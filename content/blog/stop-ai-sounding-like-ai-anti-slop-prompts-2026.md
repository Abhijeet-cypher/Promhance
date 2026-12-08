---
title: "How to Stop AI Sounding Like AI in 2026: The Anti-Slop Prompt Guide"
seoTitle: "Stop AI Sounding Like AI: 2026 Anti-Slop Prompt Guide"
date: "2026-12-08"
updated: "2026-12-08"
description: "The em dash is dead, but AI tells are not. See what changed in 2026 and copy 3 anti-slop prompts that make ChatGPT and Claude sound human."
author: "Promhance Team"
tags: ["Prompt Engineering", "AI Writing", "AI Slop", "ChatGPT", "Claude", "GPT-6", "Prompt Templates", "Prompt Engineering 2027"]
keywords: "stop AI sounding like AI, AI slop, AI writing tells, anti-slop prompt, make ChatGPT sound human, words to avoid in AI writing, GPT-6 Astra writing style prompt, Claude Opus 5.5 writing style, ChatGPT em dash"
image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=1600&auto=format&fit=crop"
faqSchema:
  "@context": "https://schema.org"
  "@type": "FAQPage"
  mainEntity:
    - "@type": "Question"
      name: "How do I stop ChatGPT from sounding like AI?"
      acceptedAnswer:
        "@type": "Answer"
        text: "Describe the voice you want, supply real facts and a sample of your own writing, ban a few repeated structures instead of a long word list, and finish with an edit pass that deletes or replaces vague praise. OpenAI's GPT-6 guidance follows the same pattern: state the style first, then add a short list of phrases to avoid."
    - "@type": "Question"
      name: "Is the em dash still a sign of AI writing in 2026?"
      acceptedAnswer:
        "@type": "Answer"
        text: "Much less than before. In Graphite's tests, Claude Opus 5.5 used 0.015 em dashes per 1,000 words, down about 99% from Opus 5, and GPT-6 Astra used them at roughly one-eighth of the pre-ChatGPT human rate. A missing em dash no longer proves much either way."
    - "@type": "Question"
      name: "What words does Claude Opus 5.5 overuse?"
      acceptedAnswer:
        "@type": "Answer"
        text: "Graphite found 'dependable' at 23 times the human rate, followed by 'clearer,' 'matters,' 'quietly,' and 'practical.' Common phrases include 'matters because,' 'especially valuable,' and 'builds trust.' Overall, Opus 5.5 still shows 2,548 measurable tells."
    - "@type": "Question"
      name: "What is AI slop?"
      acceptedAnswer:
        "@type": "Answer"
        text: "Merriam-Webster defines slop as low-quality digital content mass-produced with AI and named it the 2025 Word of the Year. In writing, slop means generic text with vague praise, filler transitions, and no concrete detail."
    - "@type": "Question"
      name: "Why does a banned-word list stop working?"
      acceptedAnswer:
        "@type": "Answer"
        text: "Tells change between model versions, and Graphite found about 65% are specific to one model family. A list built for one model misses another, and in practice models often reach for a near synonym when a word is banned. Pattern rules and an edit pass hold up better."
    - "@type": "Question"
      name: "Will AI writing tells change in 2027?"
      acceptedAnswer:
        "@type": "Answer"
        text: "Almost certainly. Total tells fell from 3,746 in Opus 4 to 2,548 in Opus 5.5, and the em dash nearly vanished in a single release. Expect new quirks with each model, so keep a dated tell list and retest after every upgrade."
    - "@type": "Question"
      name: "Can a prompt enhancer help with writing quality?"
      acceptedAnswer:
        "@type": "Answer"
        text: "Yes. A prompt enhancer such as Promhance turns a vague request into a structured prompt using its S.P.A.R.K. Method, which gives the model more to work with. Pair it with a Voice Block that adds your sample, your facts, and your current tell list."
---

*Last updated: December 8, 2026. Data verified against the sources listed at the end.*

**Short answer:** You stop AI from sounding like AI by describing the voice you want, feeding the model real facts and a sample of your own writing, banning a few repeated *patterns* (not a long word list), and finishing with an edit pass. Word blacklists fail because AI "tells" change with every model release, and in 2026 the famous em dash has nearly vanished while new tells took its place.

---

## Key takeaways

- **The em dash is no longer a reliable AI signal.** Claude Opus 5.5 uses it about 99% less than Opus 5, and GPT-6 Astra uses it at roughly one-eighth of the pre-ChatGPT human rate (Graphite, 2026).
- **AI tells did not go away. They moved.** Opus 5.5 still shows 2,548 measurable tells, only about 4% fewer than Opus 5.
- **Tells are model-specific.** Graphite found that roughly 65% of tells belong to one model family, so one universal ban list cannot work.
- **OpenAI now publishes its own anti-slop guidance** for GPT-6 Astra, which tells you the problem is official.
- **The method that lasts into 2027** is a four-layer Voice Block plus a repeatable tell test, covered below with copy-paste prompts.

---

## What is AI slop, and why is everyone talking about it?

**Short answer:** AI slop is low-quality content mass-produced with AI. Merriam-Webster named "slop" its 2025 Word of the Year, and the term now covers writing too: generic text full of vague praise, filler transitions, and zero concrete detail.

Merriam-Webster defines slop as low-quality digital content produced in quantity with artificial intelligence. Its editors picked it as the 2025 Word of the Year based on search and usage data, and Australia's Macquarie Dictionary chose "AI slop" for its own 2025 term. By mid-2026 the conversation had moved from fake videos to everyday text: emails, blog posts, LinkedIn updates, reports.

Readers now scan for signs that a human did not write something. That matters for anyone who publishes with AI help, because once a reader decides your text is slop, they stop reading. The fix is not to avoid AI. The fix is to prompt it better.

If you are new to structuring prompts, start with our guide on [how to write better AI prompts](/blog/how-to-write-better-ai-prompts), then come back here for the writing-quality layer.

---

## Is the em dash still a sign of AI writing in 2026?

**Short answer:** No, not anymore. In Graphite's 2026 tests, Claude Opus 5.5 produced just 0.015 em dashes per 1,000 words (down from 2.92 in Opus 5), and GPT-6 Astra sat far below the pre-ChatGPT human baseline. A missing em dash proves nothing, and a present one may even point to a human writer.

Graphite, a research-driven growth agency, compared 10,000 human-written articles (published before ChatGPT) with 90,000 AI articles on the same topics from nine models. It counted "tells": words, phrases, and frames used at least twice as often by AI as by humans. In total it identified 12,877 unique tells, and each model carried between 2,355 and 3,746 of them.

Then Anthropic shipped Opus 5.5 on September 22, 2026, and Graphite re-ran the test. The headline: the most famous tell collapsed, but the rest barely moved.

| Claude model | Total tells found | Em dashes per 1,000 words |
|---|---|---|
| Opus 4 | 3,746 | not reported here |
| Opus 4.6 | 3,059 | not reported here |
| Opus 5 | 2,666 | 2.92 |
| Opus 5.5 | 2,548 | 0.015 |

*Source: Graphite, "AI Tells" and "AI Tells: Opus 5.5 Update" (2026).*

The takeaway for anyone writing prompts: telling a model "never use em dashes" is now solving a problem that mostly solved itself. The remaining tells live elsewhere.

---

## What do AI writing tells actually look like now?

**Short answer:** They are mostly evaluative adjectives, explainer-style transitions, and formulaic endings. Opus 5.5 overuses words like "dependable" and "quietly" plus phrases like "matters because." GPT-6 Astra leans on connective phrases such as "together these." The pattern is rating things instead of describing them.

Here is a sample of what Graphite and Fast Company reported for Opus 5.5, with each item's frequency compared to human writing:

| Type | Example tell | Rate vs. humans |
|---|---|---|
| One word | "dependable" | 23x |
| One word | "clearer" | 14x |
| One word | "matters" | 13x |
| One word | "quietly" | 11x |
| One word | "practical" | 11x |
| Two words | "matters because" | 146x |
| Two words | "especially valuable" | 136x |
| Two words | "this matters" | 116x |
| Two words | "builds trust" | 83x |
| Three words | "helps to understand", "this matters because", "taken together these", "this guide walks" | Humans used them essentially zero times in the sample |

For comparison, Graphite's earlier dataset flagged GPT-6 Astra for phrases like "another dimension" (117x) and "together these" (95x), and Claude Opus 5 for "looking ahead the" and "what comes next."

Beyond vocabulary, Graphite found style-level differences in AI text: wider vocabulary within an article, longer words on average, more commas, longer outputs, and formulaic closing lines. Opus 5.5 also scored 37% lower than Opus 5 on "mannered prose" (flowery language over direct statements), yet it still sat about 1.6x above the human level.

One honest caveat: Graphite is a marketing agency, and a single tell in a single document does not prove AI wrote it. Use these lists to improve your own drafts, not to accuse other people.

---

## Why do word blacklists fail?

**Short answer:** Blacklists fail for three reasons. Tells change with each model version, about 65% are specific to one model family, and the strongest tells are structural (vague praise, tidy summaries, contrast setups) rather than single words you can ban.

1. **Tells migrate.** Total tells fell from 3,746 in Opus 4 to 2,548 in Opus 5.5, but the specific words shifted each time. Last year's list is already stale.
2. **Tells are model-specific.** A list tuned for ChatGPT will miss what Claude does, and the reverse. If you switch models, or your tool switches for you, your ban list silently stops working. This is part of why [your old prompts stopped working](/blog/why-your-old-prompts-stopped-working).
3. **The pattern matters more than the word.** If you ban "dependable," a model that rates things instead of describing them will simply reach for another rating word.

OpenAI's own GPT-6 Astra guidance reflects this. It describes the model as inclined toward heavily formatted answers and recurring phrases across sessions, and it recommends specifying the writing style and structure you want. Its sample anti-slop instruction targets stock words like "delve," "foster," and "leverage," plus formulaic habits such as contrast framing ("this isn't about X, it's about Y") and closing summary lines. In other words, even OpenAI pairs a style instruction with pattern rules, not a word list alone.

Newer OpenAI guidance for GPT-6.2 adds a related warning: models are now more concise by default, so old instructions like "be concise" in your system prompt may clip useful detail. If you wrote style prompts in 2025, audit them.

---

## What is the 4-layer Voice Block?

**Short answer:** The Voice Block is a reusable prompt header with four layers: a voice target, real specifics, pattern bans, and an audit pass. It works across ChatGPT, Claude, and Gemini because it addresses why slop happens (no concrete material, no voice) instead of chasing individual words.

### Layer 1: Voice target

Describe the writer, not just the task. "Write like a sharp colleague explaining this to a smart friend" beats "write in a professional tone." Even better, paste 100 to 150 words of your own writing and say "match this rhythm and vocabulary."

### Layer 2: Real specifics

Slop is what a model writes when it has nothing concrete to say. Give it your numbers, examples, names, and opinions, and tell it to leave out any detail you did not provide. This is the same principle behind [context engineering vs. prompt engineering](/blog/context-engineering-vs-prompt-engineering): better inputs beat cleverer phrasing.

### Layer 3: Pattern bans (plus a short word list)

Ban structures first: explainer openers, vague praise, contrast setups, and summary closers. Then add only the 8 to 12 words your model currently overuses.

### Layer 4: The audit pass

Run a second prompt that acts as an editor. Models are better at spotting vague praise in a finished draft than at avoiding it while drafting.

---

## Copy-paste prompt #1: The Voice Block

Paste this above any writing request and fill the brackets.

```text
ROLE
You are drafting for [name or brand], writing to [audience].

VOICE
Write like a sharp colleague explaining this to a smart friend.
Mix short and long sentences. Use concrete nouns and active verbs.
Make the main point in the first sentence.
Match the rhythm of this sample of my writing:
"""
[paste 100-150 words of your own writing]
"""

SPECIFICS
Use only the facts, numbers, and examples below. If a detail is
missing, leave it out or flag it. Do not invent statistics or quotes.
"""
[paste your notes]
"""

STRUCTURE
Write in paragraphs. Use a list only for real steps or comparisons.
Start with the point. Stop when the content ends. No closing summary.

AVOID
- Rating words with no evidence behind them (practical, valuable, dependable)
- Openers that announce importance ("this matters because...")
- Contrast setups ("it's not X, it's Y")
- A tidy wrap-up sentence at the end
- These currently overused words: [paste your model's tell list]
```

---

## Copy-paste prompt #2: The audit pass

Run this on the finished draft, in the same chat or a fresh one.

```text
Edit the draft below. Do not add new claims or facts.

1. Find every sentence that rates something without describing it
   (for example "practical," "valuable," "dependable," "powerful").
2. Find explainer openers, contrast setups, and summary closers.
3. For each one, either replace it with a specific detail from my
   notes or delete it.
4. Keep my voice. Do not make it more formal.
5. Return the revised draft, then a short list of what you changed.

DRAFT:
"""
[paste draft]
"""
```

---

## Copy-paste prompt #3: Find your model's tells in 10 minutes

Because tells are model-specific, build your own list. Run the same writing prompt five times, then paste all five outputs into this:

```text
Below are five outputs from the same prompt. List every word,
2-4 word phrase, and sentence frame that appears in three or
more of them. Group the results into: (a) vocabulary,
(b) transitions and openers, (c) closing lines, (d) sentence
structures. Do not judge quality. Only report repetition.

[paste the five outputs]
```

Paste the result into the AVOID line of your Voice Block. Re-run this test after every model upgrade. Treat the list like any other versioned prompt asset, an idea we cover in [what is PromptOps](/blog/what-is-promptops).

---

## What does a before-and-after look like?

*Illustrative example for demonstration, not real company data.*

**Default AI output:**

> In today's fast-paced digital world, productivity matters because it helps teams do more. Taken together, these practical tips can unlock your team's potential. This guide walks you through everything you need to know.

**After a Voice Block with real specifics:**

> Our support team cut first-reply time from 9 hours to 2 with one rule: nobody opens the inbox before the 9:30 stand-up. Here is the schedule we use and the two things that almost broke it.

The second version is shorter, has numbers, makes a claim someone could check, and ends with a reason to keep reading. That is the whole game. The model did not become more human. It was given human material.

---

## Do style prompts work differently on ChatGPT, Claude, and Gemini?

**Short answer:** The method is the same, but the tells and defaults differ. GPT-6 Astra tends toward lists, tables, and recurring phrases. Claude Opus 5.5 favors evaluative adjectives and explainer transitions. Run the 10-minute tell test on each model you use rather than copying another model's ban list.

For a deeper comparison of how each assistant behaves, see our breakdown of [ChatGPT vs. Gemini vs. Claude](/blog/chatgpt-vs-gemini-vs-claude). If you want more control techniques after mastering the Voice Block, our guide to [advanced prompt engineering techniques](/blog/advanced-prompt-engineering-techniques) goes further.

---

## What should you expect in 2027?

**Short answer:** Expect single-word tics like the em dash to disappear quickly, and structural habits (vague praise, tidy endings, explainer transitions) to persist. Plan to retest every model release and keep a dated tell list, rather than trusting any published blacklist, including this one.

The 2026 data gives three clues. First, one release cut em dashes by about 99% while total tells fell only about 4%, so surface tics are easy to train out and deeper habits are not. Second, newer models follow longer instructions more closely (OpenAI notes GPT-6 Astra is more sensitive to instructions in context), which makes a well-built style block more valuable, not less. Third, readers are getting faster at spotting generic text, so concrete specifics will matter more every year.

The practical move is simple: stop hunting for a perfect ban list and build a repeatable system.

---

## How does Promhance help?

Most slop starts with a rough, underspecified request. Promhance is a free AI prompt enhancer that turns a quick idea into a structured prompt using the S.P.A.R.K. Method. A sensible workflow is:

1. Paste your rough writing request into [Promhance](/) and get the structured version.
2. Add the Voice Block layers above (your sample, your specifics, your current tell list).
3. Generate, then run the audit pass.

Not sure what a prompt enhancer does? Read [what is a prompt enhancer](/blog/what-is-a-prompt-enhancer) first, or compare options in [best AI prompt enhancers in 2026](/blog/best-ai-prompt-enhancers-2026).

**[Try Promhance free](https://www.promhance.com)** and see the difference a structured prompt makes before you even touch the style layer.

---

## Frequently asked questions

### How do I stop ChatGPT from sounding like AI?

Describe the voice you want, supply real facts and a sample of your own writing, ban a few repeated structures instead of a long word list, and finish with an edit pass that deletes or replaces vague praise. OpenAI's GPT-6 guidance follows the same pattern: state the style first, then add a short list of phrases to avoid.

### Is the em dash still a sign of AI writing in 2026?

Much less than before. In Graphite's tests, Claude Opus 5.5 used 0.015 em dashes per 1,000 words, down about 99% from Opus 5, and GPT-6 Astra used them at roughly one-eighth of the pre-ChatGPT human rate. A missing em dash no longer proves much either way.

### What words does Claude Opus 5.5 overuse?

Graphite found "dependable" at 23 times the human rate, followed by "clearer," "matters," "quietly," and "practical." Common phrases include "matters because," "especially valuable," and "builds trust." Overall, Opus 5.5 still shows 2,548 measurable tells.

### What is AI slop?

Merriam-Webster defines slop as low-quality digital content mass-produced with AI and named it the 2025 Word of the Year. In writing, slop means generic text with vague praise, filler transitions, and no concrete detail.

### Why does a banned-word list stop working?

Tells change between model versions, and Graphite found about 65% are specific to one model family. A list built for one model misses another, and in practice models often reach for a near synonym when a word is banned. Pattern rules and an edit pass hold up better.

### Will AI writing tells change in 2027?

Almost certainly. Total tells fell from 3,746 in Opus 4 to 2,548 in Opus 5.5, and the em dash nearly vanished in a single release. Expect new quirks with each model, so keep a dated tell list and retest after every upgrade.

### Can a prompt enhancer help with writing quality?

Yes. A prompt enhancer such as Promhance turns a vague request into a structured prompt using its S.P.A.R.K. Method, which gives the model more to work with. Pair it with a Voice Block that adds your sample, your facts, and your current tell list.

---

## Sources and further reading

- Graphite, "AI Tells" (September 2026): https://graphite.io/research/ai-tells
- Graphite, "AI Tells: Opus 5.5 Update" (October 2026): https://graphite.io/five-percent/research/ai-tells-opus-5-5-update
- Fast Company, "New research: Avoid these 3-word phrases if you don't want to sound like AI" (October 7, 2026): https://www.fastcompany.com/91617559/new-research-3-word-phrases-that-sound-like-ai-generated-writing-chatgpt
- VentureBeat, coverage of Graphite's Opus 5.5 findings: https://venturebeat.com/data/claude-opus-5-5-uses-em-dashes-99-less-often-and-sounds-more-human-but-still-exhibits-2-548-ai-writing-tells
- Inc., "Wondering If AI Wrote That Document? These Are the Surprising New Clues": https://www.inc.com/chris-morris/wondering-if-ai-wrote-that-document-these-are-the-surprising-new-clues/91413963
- OpenAI, GPT-6 Astra prompting guidance: https://developers.openai.com/api/docs/guides/latest-model/gpt-6-astra.md
- OpenAI, GPT-6.2 prompting guidance: https://developers.openai.com/api/docs/guides/latest-model/gpt-6.2-astra.md
- Merriam-Webster, 2025 Word of the Year: https://www.merriam-webster.com/wordplay/word-of-the-year
- TechCrunch, "Merriam-Webster names 'slop' the word of the year": https://techcrunch.com/2025/12/15/merriam-webster-names-slop-the-word-of-the-year/

*Methodology note: tell counts and rates come from Graphite's comparison of AI-generated and human-written articles on matched topics. Rates reflect default generations, not prompts written with a Voice Block. Results will vary by model version, prompt, and topic.*

---

## Update log

- **December 8, 2026:** First published with Graphite's Opus 5.5 update and OpenAI's GPT-6 and GPT-6.2 guidance.
