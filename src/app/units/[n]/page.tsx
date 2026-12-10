import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getUnit, topicAnchor, units } from "@/content";
import { Back } from "@/components/Back";
import { M } from "@/components/M";
import { ResultsLink } from "@/components/ResultsLink";
import { Toc } from "@/components/Toc";
import { TopicSection } from "@/components/TopicSection";

export function generateStaticParams() {
  return units.map((u) => ({ n: String(u.n) }));
}

export async function generateMetadata({ params }: PageProps<"/units/[n]">): Promise<Metadata> {
  const u = getUnit(Number((await params).n));
  return { title: u ? `Unit ${u.n}: ${u.short} · Calc BC Review` : "Calc BC Review" };
}

export default async function UnitPage({ params }: PageProps<"/units/[n]">) {
  const u = getUnit(Number((await params).n));
  if (!u) notFound();
  const prev = getUnit(u.n - 1);
  const next = getUnit(u.n + 1);

  return (
    <main>
      <header className="unit-hero">
        <div className="wrap">
          <div className="hero-top">
            <Back href="/units" label="All units" dark />
            <ResultsLink className="back on-dark" />
          </div>
          <p className="eyebrow">
            Unit {u.n} of 6 · Topics {u.topics[0].id}–{u.topics[u.topics.length - 1].id}
          </p>
          <h1>{u.title}</h1>
          <M as="p" className="lead">
            {u.blurb}
          </M>
          <div className="hero-ctas">
            <Link href={`/practice?unit=${u.n}`} className="btn primary">
              Practice all of Unit {u.n}
            </Link>
          </div>
        </div>
      </header>

      <div className="wrap unit-layout">
        <Toc
          groups={[
            {
              title: "In this unit",
              items: u.topics.map((t) => ({ id: topicAnchor(t.id), num: t.id, label: t.title })),
            },
          ]}
        />
        <div className="topics">
          {u.topics.map((t) => (
            <TopicSection key={t.id} topic={t} unit={u.n} />
          ))}

          <nav className="unit-pager">
            {prev ? (
              <Link href={`/units/${prev.n}`}>
                <small>← Unit {prev.n}</small>
                {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link href={`/units/${next.n}`} className="right">
                <small>Unit {next.n} →</small>
                {next.title}
              </Link>
            ) : (
              <Link href="/diagnostic" className="right">
                <small>Done reading?</small>
                Take the diagnostic
              </Link>
            )}
          </nav>
        </div>
      </div>
    </main>
  );
}
