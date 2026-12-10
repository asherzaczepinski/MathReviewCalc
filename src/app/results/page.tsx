import type { Metadata } from "next";
import { Results } from "./Results";

export const metadata: Metadata = { title: "My plan · Calc BC Review" };

export default function ResultsPage() {
  return (
    <main>
      <Results />
    </main>
  );
}
