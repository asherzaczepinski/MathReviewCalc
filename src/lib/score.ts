import { useMemo, useSyncExternalStore } from "react";
import { diagnosticQuestions, getTopic, getUnit, units, unitOf, type TopicRef } from "@/content";

export type Answer = { qid: string; topic: string; correct: boolean; hints: number; skipped: boolean };
export type Saved = { answers: Answer[]; finishedAt: number };

const KEY = "calcbc.diagnostic.v1";
const REVIEWED_KEY = "calcbc.reviewed.v1";
const EVENT = "calcbc-storage"; // same-tab updates; "storage" only fires across tabs

function read(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}

// A localStorage value as React state: undefined on the server, string | null in the browser.
function useStored(key: string) {
  return useSyncExternalStore(subscribe, () => read(key), () => undefined);
}

export function saveResults(answers: Answer[]) {
  write(KEY, JSON.stringify({ answers, finishedAt: Date.now() } satisfies Saved));
  write(REVIEWED_KEY, null); // a new test means a fresh checklist
}

// Testing aid: a finished diagnostic with about half right (r = right, h = right with a hint, w = wrong, s = not sure).
const DEMO = "rrwrwwrshrwhwwswrrrhrwrw";
export function saveDemoResults() {
  saveResults(
    diagnosticQuestions.map((q, i) => {
      const p = DEMO[i % DEMO.length];
      return { qid: q.id, topic: q.topic, correct: p === "r" || p === "h", hints: p === "h" ? 1 : 0, skipped: p === "s" };
    }),
  );
}

export function useSavedResults(): Saved | null | undefined {
  const raw = useStored(KEY);
  return useMemo(() => (raw === undefined ? undefined : parse(raw)), [raw]);
}

// Topic ids the student has ticked off in their review checklist.
export function useReviewed(): [Set<string>, (id: string, done: boolean) => void] {
  const raw = useStored(REVIEWED_KEY);
  const set = useMemo(() => {
    try {
      return new Set<string>(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set<string>();
    }
  }, [raw]);
  const toggle = (id: string, done: boolean) => {
    const next = new Set(set);
    if (done) next.add(id);
    else next.delete(id);
    write(REVIEWED_KEY, JSON.stringify([...next]));
  };
  return [set, toggle];
}

function parse(raw: string | null): Saved | null {
  try {
    if (!raw) return null;
    const s = JSON.parse(raw) as Saved;
    // Ignore stale saves whose questions no longer exist.
    const ids = new Set(diagnosticQuestions.map((q) => q.id));
    return s.answers.every((a) => ids.has(a.qid)) ? s : null;
  } catch {
    return null;
  }
}

// A right answer is worth less the more hints it took.
export const credit = (a: Answer) => (!a.correct ? 0 : a.hints === 0 ? 1 : a.hints === 1 ? 0.75 : 0.5);

export type Level = "strong" | "shaky" | "weak";
export const levelOf = (score: number): Level => (score >= 0.8 ? "strong" : score >= 0.5 ? "shaky" : "weak");
export const levelLabel: Record<Level, string> = {
  strong: "Strong",
  shaky: "Shaky",
  weak: "Needs work",
};

export type Readiness = { label: string; note: string };
export function readiness(pct: number): Readiness {
  if (pct >= 85) return { label: "Exam ready", note: "You're solid across Units 1–6. Polish the few spots below and keep your speed up." };
  if (pct >= 65) return { label: "Almost there", note: "The foundation is there. A focused pass on your weak topics should close the gap." };
  if (pct >= 40) return { label: "Building up", note: "Some units are clicking, others aren't yet. Work the plan from the top down." };
  return { label: "Starting point", note: "Lots of room to grow, and that's fine. Start at the first unit in your plan and go topic by topic." };
}

export type TopicFlag = "missed" | "hinted";
export type PlanTopic = TopicRef & { flag?: TopicFlag };
export type UnitReport = {
  n: number;
  title: string;
  short: string;
  score: number; // 0..1
  level: Level;
  correct: number;
  total: number;
  hints: number;
  plan: PlanTopic[]; // topics to review, most urgent first
};

export function analyze(answers: Answer[]) {
  const reports: UnitReport[] = units.map((u) => {
    const mine = answers.filter((a) => unitOf(a.topic) === u.n);
    const score = mine.length ? mine.reduce((s, a) => s + credit(a), 0) / mine.length : 0;
    const level = levelOf(score);

    const flags = new Map<string, TopicFlag>();
    for (const a of mine) {
      if (!a.correct) flags.set(a.topic, "missed");
      else if (a.hints > 0 && !flags.has(a.topic)) flags.set(a.topic, "hinted");
    }
    const flagged: PlanTopic[] = [...flags].map(([id, flag]) => ({ ...getTopic(id)!, flag }));
    flagged.sort((a, b) => (a.flag === b.flag ? 0 : a.flag === "missed" ? -1 : 1));
    const tested = new Set(mine.map((a) => a.topic));

    // Weak unit: review everything. Shaky: flagged topics plus the untested ones.
    // Strong: only what was actually missed or needed hints.
    const rest = u.topics
      .filter((t) => !flags.has(t.id) && (level === "weak" || (level === "shaky" && !tested.has(t.id))))
      .map((t) => ({ ...getTopic(t.id)! }));

    return {
      n: u.n,
      title: u.title,
      short: u.short,
      score,
      level,
      correct: mine.filter((a) => a.correct).length,
      total: mine.length,
      hints: mine.reduce((s, a) => s + a.hints, 0),
      plan: [...flagged, ...rest],
    };
  });

  const overall = answers.length ? answers.reduce((s, a) => s + credit(a), 0) / answers.length : 0;
  const pct = Math.round(overall * 100);
  const priority = [...reports].filter((r) => r.plan.length).sort((a, b) => a.score - b.score || a.n - b.n);
  return { reports, pct, readiness: readiness(pct), priority };
}

export const unitTitle = (n: number) => getUnit(n)?.title ?? "";
