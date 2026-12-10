import type { Metadata } from "next";
import Link from "next/link";
import { Back } from "@/components/Back";
import { UnitLadder } from "@/components/UnitLadder";

export const metadata: Metadata = { title: "Units · Calc BC Review" };

export default function UnitsPage() {
  return (
    <main className="section">
      <div className="wrap">
        <Back />
        <p className="eyebrow dark">The review</p>
        <h1 className="page-title">Units 1–6</h1>
        <p className="sub">
          Pick a unit to read the condensed review and try the quick checks. Not sure where to start?{" "}
          <Link href="/diagnostic" className="inline-link">
            Take the diagnostic
          </Link>{" "}
          and it&apos;ll tell you.
        </p>
        <UnitLadder />
      </div>
    </main>
  );
}
