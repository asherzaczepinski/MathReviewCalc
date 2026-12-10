"use client";

import { useState } from "react";
import type { Question } from "@/content/types";
import { QuestionCard } from "./QuestionCard";

// Quick-check questions for one topic, one at a time.
export function TopicPractice({ questions }: { questions: Question[] }) {
  const [i, setI] = useState(0);
  if (!questions.length) return null;
  const q = questions[i];
  const more = questions.length > 1;
  return (
    <QuestionCard
      key={q.id}
      q={q}
      showSource={false}
      reviewLink={false}
      counter={more ? `Practice ${i + 1} of ${questions.length}` : "Practice"}
      onNext={more ? () => setI((i + 1) % questions.length) : undefined}
      nextLabel={i + 1 < questions.length ? "Try another" : "Back to the first one"}
    />
  );
}
