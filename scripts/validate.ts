// Usage: node scripts/validate.ts 3     (or no arg for all units)
// Checks structure and that every $...$ / $$...$$ segment renders in KaTeX.
import katex from "katex";

const arg = process.argv[2];
const drillArg = arg && isNaN(Number(arg)) && arg !== "extras" ? arg : null; // e.g. "drill-derivatives"
const units = drillArg || arg === "extras" ? [] : arg ? [Number(arg)] : [1, 2, 3, 4, 5, 6];
let errors = 0;
const fail = (where: string, msg: string) => {
  errors++;
  console.log(`✗ ${where}: ${msg}`);
};

function checkMath(where: string, s: string) {
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
  const stripped = s.replace(re, "");
  if (stripped.includes("$")) fail(where, `unbalanced $ in: ${s}`);
  for (const m of s.matchAll(re)) {
    const tex = m[1] ?? m[2];
    try {
      katex.renderToString(tex, { throwOnError: true, displayMode: !!m[1] });
    } catch (e) {
      fail(where, `KaTeX: ${(e as Error).message.split("\n")[0]} in "${tex}"`);
    }
  }
}

function walk(where: string, v: unknown) {
  if (typeof v === "string") checkMath(where, v);
  else if (Array.isArray(v)) v.forEach((x, i) => walk(`${where}[${i}]`, x));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(`${where}.${k}`, x);
}

for (const n of units) {
  const mod = await import(`../src/content/unit${n}.ts`);
  const u = mod[`unit${n}`];
  if (!u) { fail(`unit${n}`, "missing export"); continue; }
  walk(`unit${n}`, u);
  const ids = new Set(u.topics.map((t: { id: string }) => t.id));
  for (const t of u.topics) {
    if (!t.id.startsWith(`${n}.`)) fail(t.id, "topic id wrong unit");
    if (!t.example?.steps?.length) fail(t.id, "example needs steps");
    if (t.keyIdeas.length < 2) fail(t.id, "need 2+ key ideas");
    const qs = u.questions.filter((q: { topic: string; diagnostic?: boolean }) => q.topic === t.id && !q.diagnostic);
    if (!qs.length) fail(t.id, "no practice (non-diagnostic) question for topic");
  }
  const diag = u.questions.filter((q: { diagnostic?: boolean }) => q.diagnostic);
  if (diag.length !== 4) fail(`unit${n}`, `expected 4 diagnostic questions, got ${diag.length}`);
  const seen = new Set<string>();
  for (const q of u.questions) {
    if (seen.has(q.id)) fail(q.id, "duplicate id");
    seen.add(q.id);
    if (!ids.has(q.topic)) fail(q.id, `unknown topic ${q.topic}`);
    if (q.choices.length !== 4) fail(q.id, "need exactly 4 choices");
    if (new Set(q.choices).size !== 4) fail(q.id, "duplicate choices");
    if (!(q.answer >= 0 && q.answer < 4)) fail(q.id, "answer index out of range");
    if (q.hints.length !== 2) fail(q.id, "need exactly 2 hints");
    if (!q.steps.length) fail(q.id, "need solution steps");
  }
  console.log(`unit${n}: ${u.topics.length} topics, ${u.questions.length} questions (${diag.length} diagnostic)`);
}
const drillFiles = drillArg ? [drillArg] : arg ? [] : ["drill-derivatives", "drill-integrals"];
const topicIds = new Set<string>();
for (const n of [1, 2, 3, 4, 5, 6]) {
  try {
    const u = (await import(`../src/content/unit${n}.ts`))[`unit${n}`];
    u.topics.forEach((t: { id: string }) => topicIds.add(t.id));
  } catch {}
}
for (const f of drillFiles) {
  const mod = await import(`../src/content/${f}.ts`);
  const d = Object.values(mod)[0] as { slug: string; groups: { topic: string; rules: unknown[] }[]; questions: { id: string; topic: string; diagnostic?: boolean; choices: string[]; answer: number; hints: string[]; steps: string[] }[] };
  walk(f, d);
  for (const g of d.groups) {
    if (!topicIds.has(g.topic)) fail(f, `group topic ${g.topic} unknown`);
    if (!g.rules.length) fail(f, "empty rule group");
  }
  const seen = new Set<string>();
  for (const q of d.questions) {
    if (seen.has(q.id)) fail(q.id, "duplicate id");
    seen.add(q.id);
    if (q.diagnostic) fail(q.id, "drill questions must not be diagnostic");
    if (!topicIds.has(q.topic)) fail(q.id, `unknown topic ${q.topic}`);
    if (q.choices.length !== 4 || new Set(q.choices).size !== 4) fail(q.id, "need 4 distinct choices");
    if (!(q.answer >= 0 && q.answer < 4)) fail(q.id, "answer index out of range");
    if (q.hints.length !== 2) fail(q.id, "need exactly 2 hints");
    if (!q.steps.length) fail(q.id, "need solution steps");
  }
  console.log(`${f}: ${d.groups.length} rule groups, ${d.questions.length} questions`);
}

if (!arg || arg === "extras") {
  const { readdirSync } = await import("node:fs");
  const files = readdirSync(new URL("../src/content/", import.meta.url)).filter((f) => /^extra-.*\.ts$/.test(f));
  for (const f of files) {
    try {
      const qs = Object.values(await import(`../src/content/${f}`))[0] as { id: string; topic: string; diagnostic?: boolean; choices: string[]; answer: number; hints: string[]; steps: string[] }[];
      walk(f, qs);
      const seen = new Set<string>();
      for (const q of qs) {
        if (seen.has(q.id)) fail(q.id, "duplicate id");
        seen.add(q.id);
        if (q.diagnostic) fail(q.id, "extra questions must not be diagnostic");
        if (!topicIds.has(q.topic)) fail(q.id, `unknown topic ${q.topic}`);
        if (q.choices.length !== 4 || new Set(q.choices).size !== 4) fail(q.id, "need 4 distinct choices");
        if (!(q.answer >= 0 && q.answer < 4)) fail(q.id, "answer index out of range");
        if (q.hints.length !== 2) fail(q.id, "need exactly 2 hints");
        if (!q.steps.length) fail(q.id, "need solution steps");
      }
      console.log(`${f}: ${qs.length} questions`);
    } catch (e) {
      fail(f, `failed to load: ${(e as Error).message.split("\n")[0]}`);
    }
  }
}

if (!arg) {
  const g = await import("../src/content/rules-general.ts");
  walk("rules-general", g);
  console.log("rules-general: checked");
}

console.log(errors ? `\n${errors} problem(s)` : "\nall good");
process.exit(errors ? 1 : 0);
