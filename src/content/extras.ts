import type { Question } from "./types";
import { extraUnit1a } from "./extra-unit1a";
import { extraUnit1b } from "./extra-unit1b";
import { extraUnit23 } from "./extra-unit23";
import { extraUnit4 } from "./extra-unit4";
import { extraUnit5 } from "./extra-unit5";
import { extraUnit6 } from "./extra-unit6";

// Extra confidence-building reps, so every topic has at least five practice problems.
export const extraQuestions: Question[] = [
  ...extraUnit1a,
  ...extraUnit1b,
  ...extraUnit23,
  ...extraUnit4,
  ...extraUnit5,
  ...extraUnit6,
];
