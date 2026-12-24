/**
 * Unedited results from the Prompt Generator (24 December 2026), shown on
 * /ai-prompt-generator. If the instructions in `lib/prompt-modes.ts` change a
 * lot, run these inputs again so the page still shows what people will get.
 */
export type GeneratorExample = { title: string; mode: string; input: string; result: string };

export const GENERATOR_EXAMPLES: GeneratorExample[] = [
  {
    title: "Email customers",
    mode: "Marketing",
    input: "I need to email customers about a price increase",
    result: "Write a customer email announcing a price increase for [product or service name].\n\nAudience: existing customers who currently use [product or service name].\nGoal: inform them clearly about the price increase so there are no surprises.\n\nInclude:\n- The new price and the date it takes effect: [new price] and [effective date].\n- One short, honest reason for the increase, based only on what I provide: [reason for increase].\n- What stays the same for them (no change in quality, service, or features, if true).\n- One clear next step, such as contacting us with questions, at [contact details].\n\nTone: warm, direct and respectful. No apologising repeatedly and no corporate jargon.\n\nLength: 120–180 words, with a clear subject line and short paragraphs.\n\nAvoid: discount codes, upsells, or any offer I have not mentioned; over-promising; pressure tactics; and vague phrases like \"due to rising costs\" unless I have given that reason.",
  },
  {
    title: "Prepare for an interview",
    mode: "LLM Prompt",
    input: "Help me prepare for a job interview",
    result: "You are an experienced interview coach and recruiter. Help me prepare for a job interview so I walk in confident and ready for the questions I'm most likely to face.\n\nContext I'll give you:\n- Role and company: [job title and company]\n- Job description: [paste job description]\n- My background: [paste your CV or summarize relevant experience]\n- Interview stage and format: [interview stage and format]\n\nSteps:\n1. Ask me up to five clarifying questions if anything important is missing. Then continue.\n2. List the 8–10 most likely questions for this role, mixing behavioral, technical and role-specific ones. For each, add one line on what the interviewer is really assessing.\n3. For the three most important questions, draft suggested answers using only facts from my background, in first person and under 150 words each. Mark anything I should personalize.\n4. Pick five questions I should ask the interviewer, tailored to the role and company.\n5. Give me a short prep plan for the 48 hours before, including a quick self-introduction I can adapt.\n\nLimits: Never invent experience, skills, employers or dates for me. If my background lacks something the role needs, flag it as a gap and suggest how to address it honestly. Keep everything practical and concise, using headings and bullet points.",
  },
  {
    title: "Write a cover letter",
    mode: "General",
    input: "write a cover letter",
    result: "Write a cover letter for the job described below, tailored to my background.\n\nHere is the job posting: [paste job posting]\nHere is my background: [paste resume or key experience]\n\nBefore writing, identify the 3–4 requirements the employer stresses most, and make sure the letter addresses each one with a concrete example from my background. Use only facts I have given you; do not invent employers, dates, numbers, or skills. If a requirement has no matching evidence in my background, address it honestly as a strength I am building rather than fabricating experience.\n\nFormat: one page, three to four paragraphs. Open with the role, my name, and one line on why I fit. Use the middle paragraphs for the matched requirements. Close with a short, confident statement of interest and availability for an interview.\n\nTone: professional, specific, and human — no clichés like \"passionate team player\" or \"I am writing to apply.\" Address the letter to [hiring manager name] if given; otherwise use a general greeting. Include a subject line with the job title and my name.",
  },
  {
    title: "Build a script",
    mode: "Technical/Code",
    input: "A Python script that finds duplicate photos in a folder",
    result: "Write a Python 3 script that finds duplicate photos in a folder.\n\nRequirements:\n- Input: a folder path given as a command-line argument (default to the current directory if omitted). Walk it recursively and process common image extensions (.jpg, .jpeg, .png, .gif, .bmp, .tiff, .webp, .heic), case-insensitive.\n- Detect duplicates in two stages: first group files by exact byte-for-byte content (hash the file in chunks so large files don't blow memory), then detect visually identical images that differ only in metadata or re-encoding by comparing a perceptual hash or downscaled pixel data. Use Pillow, and skip unreadable or corrupt files with a warning instead of crashing.\n- Output: print groups of duplicates, one group per line or block, showing each file's full path and size, plus the total number of duplicate groups and the space that could be reclaimed. Add a --json flag for machine-readable output.\n- Do not delete anything by default. Add an optional --delete flag that keeps one file per group (prefer the largest or oldest) and removes the rest, printing what it would remove first.\n- Include a short explanation of how the two detection stages work, and a few unit tests using temporary files (including a corrupt file and a symlink case) that run with pytest.",
  },
  {
    title: "Tell a bedtime story",
    mode: "Creative Writing",
    input: "A bedtime story for my daughter about a brave snail",
    result: "Write a bedtime story for my young daughter about a brave snail. Make the snail small and slow but genuinely courageous, and give the story one clear moment where its bravery matters. Use a warm, gentle tone with soft rhythm and a calm, sleepy ending. Tell it in third person, in about 400 to 500 words, with a simple story arc: a cozy beginning, a small problem, the brave moment, and a peaceful resolution. Include a few sensory details a child can picture, like the feel of moss or the sound of rain. Avoid a moralizing lesson or a scary villain, and end with the snail safe and drowsy.",
  },
  {
    title: "Create an image",
    mode: "Image Generation",
    input: "A cozy coffee shop on a rainy evening",
    result: "A cozy neighborhood coffee shop on a rainy evening, seen from the sidewalk through a large rain-streaked window. Inside, warm amber pendant lamps glow over wooden tables, a worn leather armchair, shelves of mugs and books, and a steaming cup on the counter, with a barista in an apron and two or three relaxed customers reading or talking softly. Outside, wet cobblestones reflect the shop's golden light, a bicycle leans against the brick facade, and blurred passersby with umbrellas move through the blue-gray dusk. Composition places the glowing window as the focal point, framed by dark wet street in the foreground and soft bokeh of streetlamp reflections. Warm interior light contrasts with cool rainy twilight; mood is calm, intimate, and inviting. Painterly digital illustration style with soft brushwork, rich texture, and gentle depth of field.",
  },
];
