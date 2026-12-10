import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import { CalcShell } from "@/components/Calculator";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const serif = Source_Serif_4({ variable: "--font-serif", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Calc BC Review · Units 1–6",
  description: "Take a diagnostic, see where you stand, and get a review plan for AP Calculus BC Units 1–6.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      <body>
        <CalcShell>
          {children}
        </CalcShell>
      </body>
    </html>
  );
}
