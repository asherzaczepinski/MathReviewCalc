// Usage: node scripts/count.ts 3   -> practice questions per topic in unit 3 (unit + every extra-* file + drills)
const n = Number(process.argv[2]);
const u = (await import(`../src/content/unit${n}.ts`))[`unit${n}`];
const pools: { topic: string; diagnostic?: boolean }[][] = [u.questions.filter((q: { diagnostic?: boolean }) => !q.diagnostic)];
const { readdirSync } = await import("node:fs");
const extras = readdirSync(new URL("../src/content/", import.meta.url)).filter((f) => /^extra-.*\.ts$/.test(f)).map((f) => f.replace(".ts", ""));
for (const f of [...extras, "drill-derivatives", "drill-integrals"]) {
  try {
    const m = await import(`../src/content/${f}.ts`);
    const v = Object.values(m)[0] as { questions?: unknown[] } | unknown[];
    pools.push((Array.isArray(v) ? v : v.questions) as { topic: string }[]);
  } catch {}
}
for (const t of u.topics) {
  const c = pools.flat().filter((q) => q.topic === t.id).length;
  console.log(`${t.id}\t${c}${c < 5 ? `\tneeds ${5 - c}` : ""}\t${t.title}`);
}
