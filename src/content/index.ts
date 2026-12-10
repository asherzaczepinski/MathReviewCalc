import type { Drill, Question, RuleGroup, Topic, Unit } from "./types";
import { extraQuestions } from "./extras";
import { limitRules, theoremRules } from "./rules-general";
import { derivativeDrill } from "./drill-derivatives";
import { integralDrill } from "./drill-integrals";
import { unit1 } from "./unit1";
import { unit2 } from "./unit2";
import { unit3 } from "./unit3";
import { unit4 } from "./unit4";
import { unit5 } from "./unit5";
import { unit6 } from "./unit6";

export const units: Unit[] = [unit1, unit2, unit3, unit4, unit5, unit6];

// Extra mechanics reps (derivatives, integrals); folded into each topic's practice.
export const drills: Drill[] = [derivativeDrill, integralDrill];

// The one reference page, in course order.
export const ruleSections: { id: string; title: string; groups: RuleGroup[] }[] = [
  { id: "limits", title: "Limits & continuity", groups: limitRules },
  { id: "derivatives", title: "Derivative rules", groups: derivativeDrill.groups },
  { id: "theorems", title: "Theorems & applications", groups: theoremRules },
  { id: "integrals", title: "Integral rules", groups: integralDrill.groups },
];

export type TopicRef = Topic & { unit: number };

export const topics: TopicRef[] = units.flatMap((u) => u.topics.map((t) => ({ ...t, unit: u.n })));

const topicMap = new Map(topics.map((t) => [t.id, t]));
export const getTopic = (id: string) => topicMap.get(id);

export const getUnit = (n: number) => units.find((u) => u.n === n);

export const unitOf = (topicId: string) => Number(topicId.split(".")[0]);

export const diagnosticQuestions: Question[] = units.flatMap((u) => u.questions.filter((q) => q.diagnostic));

// Practice for a topic: the unit's own questions, then (optionally) the extra mechanics reps.
export const practiceFor = (topicId: string, withDrills = false) => [
  ...getUnit(unitOf(topicId))!.questions.filter((q) => q.topic === topicId && !q.diagnostic),
  ...extraQuestions.filter((q) => q.topic === topicId),
  ...(withDrills ? drills.flatMap((d) => d.questions.filter((q) => q.topic === topicId)) : []),
];

export const topicAnchor = (id: string) => `t-${id.replace(".", "-")}`;
export const topicHref = (id: string) => `/units/${unitOf(id)}#${topicAnchor(id)}`;
