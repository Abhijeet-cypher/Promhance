import type { Element, Root } from "hast";

/** Shorter articles only get the ad at the end. */
const MIN_SECTIONS = 4;

/**
 * Inserts an empty <aside> before the middle <h2> of an article; the blog page
 * renders it as an ad. Working on the parsed tree keeps code blocks, footnotes
 * and heading ids intact. Markdown itself never produces an <aside>.
 */
export default function rehypeMidArticleAd() {
  return (tree: Root) => {
    const sections = tree.children.flatMap((node, index) =>
      node.type === "element" && node.tagName === "h2" ? [index] : []
    );
    if (sections.length < MIN_SECTIONS) return;

    const marker: Element = { type: "element", tagName: "aside", properties: {}, children: [] };
    tree.children.splice(sections[Math.floor(sections.length / 2)], 0, marker);
  };
}
