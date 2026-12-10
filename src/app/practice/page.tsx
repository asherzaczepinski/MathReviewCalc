import type { Metadata } from "next";
import { Suspense } from "react";
import { Back } from "@/components/Back";
import { Practice } from "./Practice";

export const metadata: Metadata = { title: "Practice · Calc BC Review" };

export default function PracticePage() {
  return (
    <main className="section narrow-section">
      <div className="wrap narrow">
        <Back />
        <Suspense>
          <Practice />
        </Suspense>
      </div>
    </main>
  );
}
