"use client";

import Link from "next/link";
import { useState } from "react";
import { getTopic, topicHref } from "@/content";
import type { Question } from "@/content/types";
import { CalcButton } from "./Calculator";
import { DataTable } from "./DataTable";
import { M } from "./M";
import { StepReveal } from "./StepReveal";

export type Result = { correct: boolean; hints: number; skipped: boolean };

const LETTERS = ["A", "B", "C", "D"];

type Props = {
  q: Question;
  counter?: string; // "Question 3 of 24"
  showSource?: boolean;
  reviewLink?: boolean;
  onResult?: (r: Result) => void;
  onNext?: () => void;
  nextLabel?: string;
};

// Use key={q.id} at the call site so state resets between questions.
export function QuestionCard({ q, counter, showSource = true, reviewLink = true, onResult, onNext, nextLabel = "Next question" }: Props) {
  const [picked, setPicked] = useState<number | null>(null);
  const [hints, setHints] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const topic = getTopic(q.topic);

  const finish = (r: Result) => {
    setResult(r);
    onResult?.(r);
  };

  const done = result !== null;

  return (
    <article className="qcard">
      <header className="qmeta">
          {counter && <span className="qcount">{counter}</span>}
          {showSource && topic && (
            <span className="qsource">
              Unit {topic.unit} · Topic {topic.id} · {topic.title}
            </span>
          )}
          {q.calc && <span className="tag calc">Calculator allowed</span>}
          <CalcButton />
        </header>

      <M as="div" className="qprompt">
        {q.prompt}
      </M>
      {q.table && <DataTable table={q.table} />}

      <div className="choices" role="radiogroup">
        {q.choices.map((c, i) => {
          let state = "";
          if (done) {
            if (i === q.answer) state = "right";
            else if (i === picked) state = "wrong";
            else state = "dim";
          } else if (i === picked) state = "picked";
          return (
            <button
              key={i}
              role="radio"
              aria-checked={picked === i}
              className={`choice ${state}`}
              disabled={done}
              onClick={() => setPicked(i)}
            >
              <span className="letter">{LETTERS[i]}</span>
              <M>{c}</M>
            </button>
          );
        })}
      </div>

      {hints > 0 && (
        <div className="hints">
          {q.hints.slice(0, hints).map((h, i) => (
            <div key={i} className="hint">
              <span className="hint-label">Hint {i + 1}</span>
              <M as="div">{h}</M>
            </div>
          ))}
        </div>
      )}

      {!done ? (
        <div className="qactions">
          <button className="btn ghost" disabled={hints >= q.hints.length} onClick={() => setHints(hints + 1)}>
            {hints === 0 ? "Give me a hint" : hints < q.hints.length ? "Another hint" : "No more hints"}
          </button>
          <button className="link" onClick={() => finish({ correct: false, hints, skipped: true })}>
            I&apos;m not sure
          </button>
          <button
            className="btn primary"
            disabled={picked === null}
            onClick={() => finish({ correct: picked === q.answer, hints, skipped: false })}
          >
            Check answer
          </button>
        </div>
      ) : (
        <div className="feedback">
          <div className={`verdict ${result.correct ? "ok" : "no"}`}>
            <strong>
              {result.correct
                ? hints
                  ? "Correct, with a little help."
                  : "Correct."
                : result.skipped
                  ? `No problem. The answer is ${LETTERS[q.answer]}.`
                  : `Not quite. The answer is ${LETTERS[q.answer]}.`}
            </strong>
            {!result.correct && picked !== null && q.whyWrong?.[picked] && (
              <M as="p" className="whywrong">
                {q.whyWrong[picked]}
              </M>
            )}
            {!result.correct && topic && (
              <p className="verdict-sub">
                This is Topic {topic.id}, {topic.title}.{" "}
                {reviewLink ? (
                  <Link href={topicHref(topic.id)} className="inline-link">
                    Review it →
                  </Link>
                ) : (
                  "It'll go in your review plan."
                )}
              </p>
            )}
          </div>
          <StepReveal steps={q.steps} startOpen={!result.correct} label="Show me how to do it" />
          {onNext && (
            <div className="qactions end">
              <button className="btn primary" onClick={onNext}>
                {nextLabel} →
              </button>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
