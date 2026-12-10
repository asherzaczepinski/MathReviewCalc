import katex from "katex";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Plain text with **bold**, $inline$ and $$display$$ math -> HTML string.
export function renderMath(src: string): string {
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
  let out = "";
  let last = 0;
  for (const m of src.matchAll(re)) {
    out += text(src.slice(last, m.index));
    const display = m[1] !== undefined;
    out += katex.renderToString(display ? m[1] : m[2], {
      displayMode: display,
      throwOnError: false,
      output: "html",
    });
    last = m.index! + m[0].length;
  }
  return out + text(src.slice(last));
}

function text(s: string) {
  return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}
