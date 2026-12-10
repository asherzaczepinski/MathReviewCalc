"use client";

import Link from "next/link";
import { analyze, useReviewed, useSavedResults } from "@/lib/score";

// Shows up only after a diagnostic has been taken, so results are one click away.
export function ResultsLink({ className = "btn on-dark big" }: { className?: string }) {
  const saved = useSavedResults();
  const [reviewed] = useReviewed();
  if (!saved) return null;
  const todo = analyze(saved.answers).priority.flatMap((r) => r.plan.filter((t) => t.flag));
  const left = todo.filter((t) => !reviewed.has(t.id)).length;
  return (
    <Link href="/results" className={className}>
      My results{left ? ` · ${left} to review` : ""}
    </Link>
  );
}
