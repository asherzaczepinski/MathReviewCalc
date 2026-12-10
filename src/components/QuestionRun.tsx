"use client";

import Link from "next/link";
import { useState } from "react";
import { getTopic, topicHref } from "@/content";
import type { Question } from "@/content/types";
import { QuestionCard, type Result } from "./QuestionCard";

// Runs a list of questions one at a time, then summarizes what still needs work.
export function QuestionRun({ questions, label, scrollTo }: { questions: Question[]; label: string; scrollTo?: string }) {
  const [i, setI] = useState(0);
  const [results, setResults] = useState<Record<string, Result>>({});

  const go = (next: number) => {
    setI(next);
    const el = scrollTo ? document.getElementById(scrollTo) : document.querySelector(".qcard");
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
  };

  if (i >= questions.length) {
    const right = questions.filter((q) => results[q.id]?.correct).length;
    const missed = [...new Set(questions.filter((q) => !results[q.id]?.correct).map((q) => q.topic))];
    return (
      <div className="practice-done">
        <p className="eyebrow dark">{label}</p>
        <h2 className="page-title">
          {right} of {questions.length} right.
        </h2>
        {missed.length ? (
          <>
            <p className="sub">These topics still tripped you up. Reread the summary and step through the example:</p>
            <div className="struggle-list">
              {missed.map((id) => (
                <Link key={id} href={topicHref(id)} className="struggle">
                  <span>{id}</span> {getTopic(id)!.title}
                </Link>
              ))}
            </div>
          </>
        ) : (
          <p className="sub">Everything landed. Nice work.</p>
        )}
        <div className="hero-ctas">
          <button
            className="btn primary"
            onClick={() => {
              setResults({});
              go(0);
            }}
          >
            Go again
          </button>
          <Link href="/" className="btn ghost">
            Back home
          </Link>
        </div>
      </div>
    );
  }

  const q = questions[i];
  return (
    <>
      <p className="eyebrow dark">{label}</p>
      <div className="bar">
        <span style={{ width: `${(i / questions.length) * 100}%` }} />
      </div>
      <QuestionCard
        key={q.id}
        q={q}
        counter={`${i + 1} of ${questions.length}`}
        onResult={(r) => setResults((s) => ({ ...s, [q.id]: r }))}
        onNext={() => go(i + 1)}
        nextLabel={i + 1 === questions.length ? "Finish" : "Next"}
      />
    </>
  );
}
