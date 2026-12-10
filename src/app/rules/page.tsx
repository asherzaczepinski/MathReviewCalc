import type { Metadata } from "next";
import Link from "next/link";
import { getTopic, ruleSections, topicHref } from "@/content";
import type { RuleGroup } from "@/content/types";
import { Back } from "@/components/Back";
import { M } from "@/components/M";
import { Toc } from "@/components/Toc";

export const metadata: Metadata = { title: "Rules & formulas · Calc BC Review" };

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function RulesPage() {
  return (
    <main>
      <header className="unit-hero">
        <div className="wrap">
          <Back dark />
          <p className="eyebrow">Reference</p>
          <h1>Rules &amp; formulas</h1>
          <p className="lead">
            Everything you need to have memorized for Units 1–6. Most rules show two versions: the plain one, and the
            chain-rule version for when the inside isn&apos;t just <M>{"$x$"}</M> (which is almost always).
          </p>
        </div>
      </header>

      <div className="wrap unit-layout">
        <Toc
          collapse
          groups={ruleSections.map((s) => ({
            title: s.title,
            href: `#${s.id}`,
            items: s.groups.map((g) => ({ id: slug(g.title), label: g.title })),
          }))}
        />
        <div>
          {ruleSections.map((s) => (
            <section key={s.id} id={s.id} className="rsection">
              <h2>{s.title}</h2>
              {s.groups.map((g) => (
                <Group key={g.title} g={g} />
              ))}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

function Group({ g }: { g: RuleGroup }) {
  const t = getTopic(g.topic);
  return (
    <div id={slug(g.title)} className="rgroup">
      <div className="rgroup-head">
        <h3>{g.title}</h3>
        {t && (
          <Link href={topicHref(t.id)} className="rgroup-src">
            Review Topic {t.id} →
          </Link>
        )}
      </div>
      <div className="rules-grid">
        {g.rules.map((r) => (
          <div key={r.name} className="rule">
            <M as="p" className="rule-name">
              {r.name}
            </M>
            <M as="div" className="rule-main">
              {r.rule}
            </M>
            {r.chain && <Row label="Chain">{r.chain}</Row>}
            {r.example && <Row label="e.g.">{r.example}</Row>}
            {r.note && <Row label="Note">{r.note}</Row>}
          </div>
        ))}
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: string }) {
  return (
    <div className="rule-row">
      <span>{label}</span>
      <M as="div">{children}</M>
    </div>
  );
}
