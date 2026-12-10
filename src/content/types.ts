// Shared shape for all course content.
//
// Math strings: write LaTeX inside $...$ (inline) or $$...$$ (display).
// Everything outside dollars is plain text. Use **bold** sparingly for emphasis.
// In TS string literals remember to escape backslashes: "$\\frac{1}{x}$".

export type Table = { head: string[]; rows: string[][] };

export type Example = {
  prompt: string;
  table?: Table;
  steps: string[]; // each step is one short line, shown in order as "how to do it"
};

export type Topic = {
  id: string; // "3.2"
  title: string; // exact CED title, e.g. "Implicit Differentiation"
  page: number; // page in the review packet PDF
  bcOnly?: boolean;
  summary: string; // 1–2 sentences, condensed
  keyIdeas: string[]; // 2–4 bullets, the things to actually remember
  trap: string; // the single most common mistake on this topic
  example: Example; // one worked example, step by step
};

export type Question = {
  id: string; // "u3-q1"
  topic: string; // topic id this question tests, e.g. "3.2"
  diagnostic?: boolean; // true = part of the placement test
  calc?: boolean; // calculator-active
  prompt: string;
  table?: Table;
  choices: string[]; // exactly 4
  answer: number; // index into choices
  hints: string[]; // exactly 2, progressive: nudge first, then a bigger push. Never give the answer away.
  steps: string[]; // worked solution, step by step (the "show me how" walkthrough)
  whyWrong?: Record<number, string>; // optional: for a tempting wrong choice index, why it's wrong
};

// Drills: a rules sheet plus lots of mechanics practice (e.g. every derivative rule).
export type Rule = {
  name: string; // "Exponential, any base"
  rule: string; // "$\\frac{d}{dx}a^x = a^x\\ln a$"
  chain?: string; // chain-rule version: "$\\frac{d}{dx}a^{u} = a^{u}\\ln a\\cdot u'$"
  example?: string; // one quick instance: "$\\frac{d}{dx}5^{x^2} = 5^{x^2}\\ln 5\\cdot 2x$"
  note?: string; // a short caveat or tip
};

export type RuleGroup = { title: string; topic: string; rules: Rule[] };

export type Drill = {
  slug: string; // "derivatives"
  title: string;
  blurb: string;
  groups: RuleGroup[];
  questions: Question[]; // `topic` must be a real topic id (e.g. "3.1"); never `diagnostic`
};

export type Unit = {
  n: number;
  title: string;
  short: string; // 1–3 word nickname, e.g. "Limits"
  blurb: string; // one sentence on what the unit is about
  topics: Topic[];
  questions: Question[];
};
