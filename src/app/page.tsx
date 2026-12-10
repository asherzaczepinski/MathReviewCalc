import Link from "next/link";
import { diagnosticQuestions, topics } from "@/content";
import { M } from "@/components/M";
import { ResultsLink } from "@/components/ResultsLink";
import { UnitLadder } from "@/components/UnitLadder";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <HeroArt />
        <div className="wrap hero-in">
          <p className="eyebrow">AP Calculus BC · Units 1–6</p>
          <h1>Find out exactly where you stand.</h1>
          <p className="lead">
            A {diagnosticQuestions.length}-question diagnostic across all six units. Hints when you&apos;re stuck, a
            step-by-step walkthrough after every answer, and a review plan built from what you actually missed.
          </p>
          <div className="hero-ctas">
            <Link href="/diagnostic" className="btn primary big">
              Start the diagnostic
            </Link>
            <a href="#review" className="btn on-dark big">
              Browse the review
            </a>
            <ResultsLink />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow dark">How it works</p>
          <h2>Test, find the gaps, review the right things.</h2>
          <div className="how">
            <div>
              <span className="how-n">01</span>
              <h3>Take the diagnostic</h3>
              <p>
                Four questions from each unit. Every question tells you which unit and topic it&apos;s from.
              </p>
            </div>
            <div>
              <span className="how-n">02</span>
              <h3>Use hints, see the method</h3>
              <p>
                Stuck? Take a hint (or two). After you answer, step through the full solution one line at a time so
                you see how to do it, not just the answer.
              </p>
            </div>
            <div>
              <span className="how-n">03</span>
              <h3>Get your review plan</h3>
              <p>
                You get a score for each unit and a list of topics to review, most urgent first, each linked to a
                condensed summary, worked example, and practice.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="wrap">
          <p className="eyebrow dark">The review</p>
          <h2>Six units, {topics.length} topics, condensed.</h2>
          <p className="sub">
            Each topic gets the short version: what it is, what to remember, the mistake everyone makes, and one worked
            example you can step through.
          </p>
          <div id="review" className="review-anchor">
            <UnitLadder />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Link href="/rules" className="rules-banner">
            <span>
              <span className="eyebrow dark">Reference</span>
              <span className="rules-banner-title">Rules &amp; formulas</span>
              <span className="rules-banner-text">
                Every derivative and integral rule with its chain-rule version (like <M>{"$\\frac{d}{dx}5^{x^2}$"}</M> or{" "}
                <M>{"$\\arctan(3x)$"}</M>), plus the big theorems, on one page.
              </span>
            </span>
            <span className="rung-arrow">→</span>
          </Link>
        </div>
      </section>
      <footer className="footer">
        <div className="wrap">Remember Ultra-Violet Voo Doo 💩 · credit to Max, 1st Period</div>
      </footer>
    </main>
  );
}

// A curve with a secant sliding into a tangent: the whole course in one picture.
function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 800 500" aria-hidden preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="currentColor" strokeOpacity=".08" />
        </pattern>
      </defs>
      <rect width="800" height="500" fill="url(#grid)" />
      <path
        d="M40 420 C 200 400, 260 120, 420 160 S 640 380, 780 90"
        fill="none"
        stroke="#7ea2ff"
        strokeWidth="3"
      />
      <path d="M240 195 L 780 90" stroke="#ffffff" strokeOpacity=".3" strokeWidth="1.5" strokeDasharray="6 6" />
      <path d="M280 125 L 560 195" stroke="#ffd27a" strokeWidth="2" />
      <circle cx="420" cy="160" r="6" fill="#ffd27a" />
    </svg>
  );
}
