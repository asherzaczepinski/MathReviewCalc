import { renderMath } from "@/lib/math";

type Props = { children: string; as?: "span" | "div" | "p" | "li"; className?: string };

// Renders a content string that may contain $math$.
export function M({ children, as: Tag = "span", className }: Props) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: renderMath(children) }} />;
}
