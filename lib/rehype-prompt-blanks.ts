import type { Element, ElementContent, Root } from "hast";
import { splitBlanks, type BlankValues } from "@/lib/prompt-blanks";

/** Wraps blanks in <mark> so the output shows what is missing or filled in. */
export default function rehypePromptBlanks(values: BlankValues) {
  const visit = (node: Root | Element) => {
    node.children = (node.children as ElementContent[]).flatMap((child): ElementContent[] => {
      if (child.type === "element") {
        if (child.tagName !== "code" && child.tagName !== "a") visit(child);
        return [child];
      }
      if (child.type !== "text") return [child];
      return splitBlanks(child.value, values).map((part) =>
        typeof part === "string"
          ? { type: "text", value: part }
          : {
              type: "element",
              tagName: "mark",
              properties: { dataFilled: part.value ? "true" : "false" },
              children: [{ type: "text", value: part.value || part.raw }],
            }
      );
    });
  };
  return (tree: Root) => visit(tree);
}
