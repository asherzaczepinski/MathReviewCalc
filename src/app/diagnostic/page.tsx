import type { Metadata } from "next";
import { Back } from "@/components/Back";
import { Diagnostic } from "./Diagnostic";

export const metadata: Metadata = { title: "Diagnostic · Calc BC Review" };

export default function DiagnosticPage() {
  return (
    <main className="section narrow-section">
      <div className="wrap narrow">
        <Back />
        <Diagnostic />
      </div>
    </main>
  );
}
