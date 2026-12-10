"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { diagnosticQuestions as qs, getUnit, units, unitOf } from "@/content";
import { M } from "@/components/M";
import { QuestionCard, type Result } from "@/components/QuestionCard";
import { saveResults, useSavedResults, type Answer } from "@/lib/score";

type Phase = { kind: "intro" } | { kind: "unit"; i: number } | { kind: "q"; i: number };

export function Diagnostic() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>({ kind: "intro" });
  const [answers, setAnswers] = useState<(Answer | undefined)[]>([]);
  const hasSaved = !!useSavedResults();
  // Only scroll when the new question would start above the viewport.
  useEffect(() => {
    const el = document.querySelector(".diag, .diag-intro");
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
  }, [phase]);

  const goTo = (i: number) => {
    if (i >= qs.length) {
      saveResults(answers.filter(Boolean) as Answer[]);
      router.push("/results");
      return;
    }
    const newUnit = i === 0 || unitOf(qs[i].topic) !== unitOf(qs[i - 1].topic);
    setPhase(newUnit ? { kind: "unit", i } : { kind: "q", i });
  };

  const record = (i: number, r: Result) => {
    const q = qs[i];
    setAnswers((a) => {
      const next = [...a];
      next[i] = { qid: q.id, topic: q.topic, ...r };
      return next;
    });
  };

  if (phase.kind === "intro") {
    return (
      <div className="diag-intro">
        <p className="eyebrow dark">Diagnostic</p>
        <h1 className="page-title">Let&apos;s see where you&apos;re at.</h1>
        <p className="sub">
          {qs.length} questions, four from each unit, in order from limits to integration. Work them out on paper.
        </p>
        <ul className="rules">
          <li>
            <strong>Hints are allowed.</strong> Each question has two. Using them is fine, it just tells us that topic
            isn&apos;t automatic yet.
          </li>
          <li>
            <strong>Don&apos;t guess.</strong> If you have no idea, hit &ldquo;I&apos;m not sure.&rdquo; An honest miss
            makes your plan better than a lucky guess does.
          </li>
          <li>
            <strong>Read the walkthrough.</strong> After each answer you can step through the full solution.
          </li>
          <li>
            <strong>No calculator</strong> unless the question is marked.
          </li>
        </ul>
        <div className="unit-chips">
          {units.map((u) => (
            <div key={u.n} className="chip">
              <b>Unit {u.n}</b> {u.short}
              <small>Topics {u.topics[0].id}–{u.topics[u.topics.length - 1].id}</small>
            </div>
          ))}
        </div>
        <div className="hero-ctas">
          <button className="btn primary big" onClick={() => goTo(0)}>
            Start question 1
          </button>
          {hasSaved && (
            <Link href="/results" className="btn ghost big">
              See my last results
            </Link>
          )}
        </div>
      </div>
    );
  }

  const i = phase.i;
  const q = qs[i];
  const u = getUnit(unitOf(q.topic))!;

  return (
    <div className="diag">
      <Progress answers={answers} current={i} />

      {phase.kind === "unit" ? (
        <div className="unit-intro">
          <p className="eyebrow dark">
            Up next · Unit {u.n} of 6
          </p>
          <h2>{u.title}</h2>
          <M as="p" className="sub">
            {u.blurb}
          </M>
          <p className="unit-intro-topics">
            4 questions, from Topics{" "}
            {[...new Set(qs.filter((x) => unitOf(x.topic) === u.n).map((x) => x.topic))].join(", ")}
          </p>
          <button className="btn primary big" onClick={() => setPhase({ kind: "q", i })}>
            Let&apos;s go
          </button>
        </div>
      ) : (
        <QuestionCard
          key={q.id}
          q={q}
          counter={`Question ${i + 1} of ${qs.length}`}
          reviewLink={false}
          onResult={(r) => record(i, r)}
          onNext={() => goTo(i + 1)}
          nextLabel={i + 1 === qs.length ? "See my results" : "Next question"}
        />
      )}
    </div>
  );
}

function Progress({ answers, current }: { answers: (Answer | undefined)[]; current: number }) {
  return (
    <div className="progress" aria-label={`Question ${current + 1} of ${qs.length}`}>
      {units.map((u) => (
        <div key={u.n} className="prog-unit">
          <span className="prog-label">U{u.n}</span>
          <div className="prog-ticks">
            {qs.map((q, i) => {
              if (unitOf(q.topic) !== u.n) return null;
              const a = answers[i];
              const cls = a ? (a.correct ? (a.hints ? "hinted" : "right") : "wrong") : i === current ? "now" : "";
              return <span key={q.id} className={`tick ${cls}`} />;
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
