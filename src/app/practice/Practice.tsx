"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getTopic, getUnit, practiceFor } from "@/content";
import { QuestionRun } from "@/components/QuestionRun";

export function Practice() {
  const params = useSearchParams();
  const unit = getUnit(Number(params.get("unit")));
  const topicIds = unit
    ? unit.topics.map((t) => t.id)
    : (params.get("topics") ?? "").split(",").filter((id) => getTopic(id));
  const qs = topicIds.flatMap((id) => practiceFor(id, true));

  const title = unit
    ? `Unit ${unit.n}: ${unit.title}`
    : topicIds.length === 1
      ? `Topic ${topicIds[0]}: ${getTopic(topicIds[0])!.title}`
      : `${topicIds.length} flagged topics`;

  if (!qs.length)
    return (
      <>
        <h1 className="page-title">Nothing to practice here.</h1>
        <p className="sub">
          Pick a unit from{" "}
          <Link href="/units" className="inline-link">
            the review
          </Link>{" "}
          or take the diagnostic to get a list of topics.
        </p>
      </>
    );

  return <QuestionRun key={params.toString()} questions={qs} label={`Practice · ${title}`} />;
}
