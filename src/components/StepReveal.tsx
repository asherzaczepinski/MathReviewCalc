"use client";

import { useState } from "react";
import { M } from "./M";

// Walks through a worked solution one step at a time.
export function StepReveal({ steps, label = "Show me how", startOpen = false }: { steps: string[]; label?: string; startOpen?: boolean }) {
  const [shown, setShown] = useState(startOpen ? 1 : 0);

  if (shown === 0)
    return (
      <button className="btn ghost" onClick={() => setShown(1)}>
        {label}
      </button>
    );

  return (
    <div className="steps">
      <ol>
        {steps.slice(0, shown).map((s, i) => (
          <li key={i} className="step">
            <span className="step-n">{i + 1}</span>
            <M as="div">{s}</M>
          </li>
        ))}
      </ol>
      {shown < steps.length && (
        <div className="steps-actions">
          <button className="btn small" onClick={() => setShown(shown + 1)}>
            Next step
          </button>
          <button className="link" onClick={() => setShown(steps.length)}>
            Show all {steps.length} steps
          </button>
        </div>
      )}
    </div>
  );
}
