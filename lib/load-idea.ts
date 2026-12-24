/** Lets example cards elsewhere on a page fill in the prompt tool. */
export const LOAD_IDEA_EVENT = "promhance:load-idea";

export type Idea = { prompt: string; mode: string };

export function loadIdea(idea: Idea) {
  window.dispatchEvent(new CustomEvent<Idea>(LOAD_IDEA_EVENT, { detail: idea }));
}
