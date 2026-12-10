"use client";

import Link from "next/link";
import { useEffect } from "react";
import { topicHref } from "@/content";
import { Back } from "@/components/Back";
import { analyze, levelLabel, saveDemoResults, useReviewed, useSavedResults, type PlanTopic } from "@/lib/score";

export function Results() {
  const saved = useSavedResults();
  const [reviewed, setReviewed] = useReviewed();

  // /results?demo fills in a sample finished diagnostic, for testing.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("demo")) {
      saveDemoResults();
      window.history.replaceState(null, "", "/results");
    }
  }, []);

  if (saved === undefined) return <div className="section" />;

  if (!saved)
    return (
      <section className="section">
        <div className="wrap narrow">
          <Back />
          <h1 className="page-title">No results yet.</h1>
          <p className="sub">Take the diagnostic and your results and review checklist will show up here.</p>
          <Link href="/diagnostic" className="btn primary big">
            Start the diagnostic
          </Link>
        </div>
      </section>
    );

  const { reports, pct, readiness, priority } = analyze(saved.answers);
  const correct = saved.answers.filter((a) => a.correct).length;

  // Must-review: what was missed or needed hints, weakest unit first.
  const todo = priority.flatMap((r) => r.plan.filter((t) => t.flag));
  // Optional: the rest of any unit that needs a full pass.
  const extra = priority.filter((r) => r.level === "weak").flatMap((r) => r.plan.filter((t) => !t.flag));
  const done = todo.filter((t) => reviewed.has(t.id)).length;
  const left = todo.filter((t) => !reviewed.has(t.id));

  return (
    <>
      <header className="results-hero">
        <div className="wrap">
          <Back dark />
          <div className="score-line">
            <span className="score-big">{pct}%</span>
            <div>
              <h1>{readiness.label}</h1>
              <p>
                {correct} of {saved.answers.length} right · taken {new Date(saved.finishedAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="section tight">
        <div className="wrap narrow">
          <h2>By unit</h2>
          <div className="unit-bars">
            {reports.map((r) => (
              <Link key={r.n} href={`/units/${r.n}`} className="ubar">
                <span className="ubar-name">
                  <b>Unit {r.n}</b> {r.short}
                </span>
                <span className="ubar-track">
                  <span className={`ubar-fill ${r.level}`} style={{ width: `${Math.max(4, r.score * 100)}%` }} />
                </span>
                <span className={`pill ${r.level}`}>{levelLabel[r.level]}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft tight">
        <div className="wrap narrow">
          <div className="todo-head">
            <h2>What to review</h2>
            {todo.length > 0 && (
              <span className="todo-count">
                {done} of {todo.length} done
              </span>
            )}
          </div>

          {todo.length === 0 ? (
            <p className="sub">Nothing missed, no hints needed. You&apos;re in great shape.</p>
          ) : (
            <>
              <div className="bar">
                <span style={{ width: `${(done / todo.length) * 100}%` }} />
              </div>
              <p className="todo-help">Click a topic to review it. Check the box when you&apos;re done.</p>
              <ul className="todo">
                {todo.map((t) => (
                  <TodoRow key={t.id} t={t} done={reviewed.has(t.id)} onToggle={setReviewed} />
                ))}
              </ul>
              <div className="hero-ctas">
                {left.length > 0 && (
                  <Link href={`/practice?topics=${left.map((t) => t.id).join(",")}`} className="btn primary">
                    Practice the {left.length} left
                  </Link>
                )}
                <Link href="/diagnostic" className="btn ghost">
                  Retake the test
                </Link>
              </div>
            </>
          )}

          {extra.length > 0 && (
            <details className="plan-more">
              <summary>
                Extra credit: the rest of your weakest unit{extra.length > 1 ? "s" : ""} ({extra.length} topics)
              </summary>
              <ul className="todo">
                {extra.map((t) => (
                  <TodoRow key={t.id} t={t} done={reviewed.has(t.id)} onToggle={setReviewed} />
                ))}
              </ul>
            </details>
          )}
        </div>
      </section>
    </>
  );
}

const flagText = { missed: "Missed", hinted: "Needed a hint" } as const;

function TodoRow({ t, done, onToggle }: { t: PlanTopic; done: boolean; onToggle: (id: string, done: boolean) => void }) {
  return (
    <li className={`todo-row ${done ? "done" : ""}`}>
      <label className="todo-box">
        <input
          type="checkbox"
          checked={done}
          onChange={(e) => onToggle(t.id, e.target.checked)}
          aria-label={`Mark ${t.id} reviewed`}
        />
      </label>
      <Link href={topicHref(t.id)} className="todo-main">
        <span className="todo-id">{t.id}</span>
        <span className="todo-title">{t.title}</span>
        {t.flag && <span className={`todo-flag ${t.flag}`}>{flagText[t.flag]}</span>}
        <span className="todo-go" aria-hidden>
          →
        </span>
      </Link>
    </li>
  );
}
