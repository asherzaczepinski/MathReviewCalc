import Link from "next/link";
import { practiceFor, units } from "@/content";
import { M } from "./M";

export function UnitLadder() {
  return (
    <ol className="ladder">
      {units.map((u) => (
        <li key={u.n}>
          <Link href={`/units/${u.n}`} className="rung">
            <span className="rung-n">{u.n}</span>
            <span className="rung-body">
              <span className="rung-kicker">
                Unit {u.n} · {u.short}
              </span>
              <span className="rung-title">{u.title}</span>
              <M className="rung-blurb">{u.blurb}</M>
            </span>
            <span className="rung-meta">
              <span>
                Topics {u.topics[0].id}–{u.topics[u.topics.length - 1].id}
              </span>
              <span>{u.topics.reduce((s, t) => s + practiceFor(t.id, true).length, 0)} practice questions</span>
            </span>
            <span className="rung-arrow" aria-hidden>
              →
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
