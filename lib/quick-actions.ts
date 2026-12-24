export type QuickAction = {
  id: string;
  label: string;
  /** Directive appended to the system instruction when refining. */
  instruction: string;
};

const LLM_ACTIONS: QuickAction[] = [
  {
    id: "more_detail",
    label: "More detail",
    instruction:
      "Elaborate on the current prompt. Add specificity, useful context, and concrete constraints while preserving the original intent. Do not change the subject.",
  },
  {
    id: "shorten",
    label: "Shorter",
    instruction:
      "Shorten the current prompt. Remove redundancy and keep only what is essential to the intent. Make it tighter and punchier without losing meaning.",
  },
  {
    id: "formal",
    label: "More formal",
    instruction:
      "Rewrite the current prompt in a formal, professional, and precise tone. Avoid slang and casual phrasing while keeping the same intent.",
  },
  {
    id: "simpler",
    label: "Simpler",
    instruction:
      "Simplify the current prompt. Use plain, direct language that is easy to understand, and drop unnecessary jargon while keeping the intent.",
  },
];

const IMAGE_ACTIONS: QuickAction[] = [
  {
    id: "more_detail",
    label: "More detail",
    instruction:
      "Add richer visual detail to the current image prompt: composition, lighting, textures, mood, and camera or rendering hints. Output only the final image prompt.",
  },
  {
    id: "simpler",
    label: "Simpler",
    instruction:
      "Simplify the current image prompt to a clean, minimal description of the core subject. Output only the final image prompt.",
  },
  {
    id: "cinematic",
    label: "Cinematic",
    instruction:
      "Rewrite the current image prompt with a cinematic style: dramatic lighting, film-like composition, depth of field, and a specific lens or film reference. Output only the final image prompt.",
  },
  {
    id: "photorealistic",
    label: "Photorealistic",
    instruction:
      "Rewrite the current image prompt to be photorealistic: realistic lighting, accurate materials, fine detail, and a photographic camera style. Output only the final image prompt.",
  },
];

const WRITING_ACTIONS: QuickAction[] = [
  {
    id: "more_vivid",
    label: "More vivid",
    instruction:
      "Make the current writing prompt more vivid and evocative with sensory detail and stronger imagery, while preserving the plot and intent.",
  },
  {
    id: "shorten",
    label: "Shorter",
    instruction:
      "Shorten the current writing prompt. Keep the essential narrative and tone, and cut anything unnecessary.",
  },
  {
    id: "formal",
    label: "More formal",
    instruction:
      "Rewrite the current writing prompt in a formal, literary tone. Keep the same intent and constraints.",
  },
  {
    id: "casual",
    label: "Casual",
    instruction:
      "Rewrite the current writing prompt in a casual, conversational tone while keeping the same intent.",
  },
];

const CODE_ACTIONS: QuickAction[] = [
  {
    id: "more_detail",
    label: "More detail",
    instruction:
      "Expand the current coding prompt with clearer requirements, interfaces, and expected inputs/outputs. Keep the same tech stack.",
  },
  {
    id: "simpler",
    label: "Simpler",
    instruction:
      "Simplify the current coding prompt to the essential task and expected result. Remove optional extras while keeping it actionable.",
  },
  {
    id: "edge_cases",
    label: "Add edge cases",
    instruction:
      "Extend the current coding prompt to explicitly cover edge cases, error handling, validation, and failure modes.",
  },
  {
    id: "step_by_step",
    label: "Step-by-step",
    instruction:
      "Rewrite the current coding prompt so it asks for a clear step-by-step implementation plan or breakdown of the solution.",
  },
];

const MARKETING_ACTIONS: QuickAction[] = [
  {
    id: "more_persuasive",
    label: "More persuasive",
    instruction:
      "Make the current marketing prompt more persuasive: sharpen the value proposition, add a clear hook, and strengthen the call to action. Keep the audience and channel.",
  },
  {
    id: "shorten",
    label: "Shorter",
    instruction:
      "Shorten the current marketing prompt while keeping the core message, audience, and call to action.",
  },
  {
    id: "casual",
    label: "Casual",
    instruction:
      "Rewrite the current marketing prompt in a casual, friendly, conversational tone while keeping the intent.",
  },
  {
    id: "formal",
    label: "More formal",
    instruction:
      "Rewrite the current marketing prompt in a polished, professional tone while keeping the intent.",
  },
];

const QUICK_ACTIONS: Record<string, QuickAction[]> = {
  "LLM Prompt": LLM_ACTIONS,
  General: LLM_ACTIONS,
  "Image Generation": IMAGE_ACTIONS,
  "Creative Writing": WRITING_ACTIONS,
  "Technical/Code": CODE_ACTIONS,
  Marketing: MARKETING_ACTIONS,
};

/**
 * The Prompt Generator writes a full prompt from scratch, so it gets its own
 * short list: no "More detail", and tone options that change what the AI will
 * write instead of how the prompt itself is worded.
 */
const GENERATOR_LLM_ACTIONS: QuickAction[] = [
  LLM_ACTIONS[1],
  {
    id: "ask_first",
    label: "Ask me questions first",
    instruction:
      "Make the prompt start by telling the AI to ask the user up to five short questions about anything important that is missing or unclear, then wait for the answers before doing the task. If the prompt already asks questions, turn that into one clear first step instead of repeating it. Keep everything else the same.",
  },
  {
    id: "add_example",
    label: "Add an example",
    instruction:
      "Add one short example of what a good result looks like, two to six lines long, in the format the prompt asks for. Introduce it as a guide to style and format only, not content to copy. Use a made-up situation with invented names and numbers, never facts about the user. Write the example out in full, with no square brackets or placeholders, even if the prompt tells the AI to leave some. Keep everything else the same.",
  },
];

const GENERATOR_ACTIONS: Record<string, QuickAction[]> = {
  "LLM Prompt": GENERATOR_LLM_ACTIONS,
  General: GENERATOR_LLM_ACTIONS,
  "Image Generation": [
    IMAGE_ACTIONS[3],
    IMAGE_ACTIONS[2],
    {
      id: "illustration",
      label: "Illustration",
      instruction:
        "Rewrite the current image prompt as a drawn illustration. Pick one specific style that suits the subject, such as watercolor, flat vector or ink and wash, and describe its lines, colors and texture. Remove photographic terms such as lenses, film and depth of field. Keep the subject and setting. Output only the final image prompt.",
    },
  ],
  "Creative Writing": [
    WRITING_ACTIONS[1],
    WRITING_ACTIONS[0],
    {
      id: "funnier",
      label: "Funnier",
      instruction:
        "Change the prompt so the finished piece is funny. Name the kind of humor that suits the audience and add one or two comic ideas that fit the story. Remove tone instructions that work against it. Keep the characters, the length and the other requirements.",
    },
  ],
  "Technical/Code": [
    {
      id: "core_only",
      label: "Simpler",
      instruction:
        "Cut the current coding prompt to about half its length. Keep the main task, the inputs and outputs, and the few rules the code cannot work without. Remove optional features, extra flags and nice-to-have requirements. Do not add anything new.",
    },
    {
      id: "key_edge_cases",
      label: "Add edge cases",
      instruction:
        "Add the edge cases and errors most likely to break this code, as at most six short bullet points of one line each. Skip any the prompt already covers. Keep everything else the same.",
    },
    CODE_ACTIONS[3],
  ],
  Marketing: [
    MARKETING_ACTIONS[1],
    {
      id: "friendlier_result",
      label: "Friendlier result",
      instruction:
        "Change the tone the prompt asks for, so the finished text the AI writes sounds warm, friendly and conversational. Replace tone words that work against it. Keep the audience, facts, length and structure the same, and keep the prompt's own instructions clear and direct.",
    },
    {
      id: "formal_result",
      label: "More formal result",
      instruction:
        "Change the tone the prompt asks for, so the finished text the AI writes sounds formal, polished and professional. Replace tone words that work against it. Keep the audience, facts, length and structure the same, and keep the prompt's own instructions clear and direct.",
    },
  ],
};

/** Returns the quick actions for a mode, falling back to the General set. */
export function getQuickActions(
  mode: string | null | undefined,
  task: "enhance" | "generate" = "enhance"
): QuickAction[] {
  if (task === "generate") return GENERATOR_ACTIONS[mode ?? "General"] ?? GENERATOR_LLM_ACTIONS;
  return QUICK_ACTIONS[mode ?? "General"] ?? LLM_ACTIONS;
}

/** Finds a quick action by id within a mode, from either tool, or null when unknown. */
export function findQuickAction(
  mode: string | null | undefined,
  actionId: string | null | undefined
): QuickAction | null {
  if (!actionId) return null;
  return (
    [...getQuickActions(mode), ...getQuickActions(mode, "generate")].find((a) => a.id === actionId) ?? null
  );
}
