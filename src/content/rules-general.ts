import type { RuleGroup } from "./types";

// Non-mechanics reference: limits, the big theorems, and the analysis toolkit.
export const limitRules: RuleGroup[] = [
  {
    title: "Limits",
    topic: "1.5",
    rules: [
      {
        name: "When a limit exists",
        rule: "$\\lim_{x\\to c} f(x)=L \\iff \\lim_{x\\to c^-} f(x)=\\lim_{x\\to c^+} f(x)=L$",
        note: "The value $f(c)$ has nothing to do with the limit.",
      },
      {
        name: "Try direct substitution first",
        rule: "Plug in. A number means you're done. $\\frac{0}{0}$ means factor, rationalize, or simplify. $\\frac{k}{0}$ with $k\\ne 0$ means a vertical asymptote.",
      },
      {
        name: "Special trig limits",
        rule: "$\\lim_{x\\to 0}\\frac{\\sin x}{x}=1 \\qquad \\lim_{x\\to 0}\\frac{1-\\cos x}{x}=0$",
        example: "$\\lim_{x\\to 0}\\frac{\\sin 5x}{x}=5$",
      },
      {
        name: "Limits at infinity (rational functions)",
        rule: "Compare degrees of top and bottom: top smaller gives $0$; equal gives the ratio of leading coefficients; top bigger gives no horizontal asymptote.",
        example: "$\\lim_{x\\to\\infty}\\frac{3x^2-x}{5x^2+2}=\\frac35$",
      },
      {
        name: "Squeeze theorem",
        rule: "If $g(x)\\le f(x)\\le h(x)$ near $c$ and $\\lim g=\\lim h=L$, then $\\lim f=L$.",
        example: "$\\lim_{x\\to 0}x^2\\sin\\frac1x=0$",
      },
      {
        name: "L'Hospital's Rule",
        rule: "If the limit is $\\frac00$ or $\\frac{\\infty}{\\infty}$, then $\\lim\\frac{f(x)}{g(x)}=\\lim\\frac{f'(x)}{g'(x)}$.",
        note: "Check the form first, every time. Differentiate top and bottom separately (not the quotient rule).",
      },
    ],
  },
  {
    title: "Continuity",
    topic: "1.11",
    rules: [
      {
        name: "Continuous at x = c",
        rule: "1) $f(c)$ is defined, 2) $\\lim_{x\\to c}f(x)$ exists, 3) they are equal.",
      },
      {
        name: "Differentiable implies continuous",
        rule: "If $f'(c)$ exists, $f$ is continuous at $c$. The reverse is false: corners, cusps, and vertical tangents are continuous but not differentiable.",
        example: "$|x|$ at $x=0$",
      },
    ],
  },
];

export const theoremRules: RuleGroup[] = [
  {
    title: "The big theorems",
    topic: "5.1",
    rules: [
      {
        name: "Intermediate Value Theorem (IVT)",
        rule: "If $f$ is continuous on $[a,b]$ and $k$ is between $f(a)$ and $f(b)$, then $f(c)=k$ for some $c$ in $(a,b)$.",
        note: "Always state that $f$ is continuous on the closed interval.",
      },
      {
        name: "Extreme Value Theorem (EVT)",
        rule: "If $f$ is continuous on $[a,b]$, it has an absolute max and an absolute min on $[a,b]$.",
      },
      {
        name: "Mean Value Theorem (MVT)",
        rule: "If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, then $f'(c)=\\frac{f(b)-f(a)}{b-a}$ for some $c$ in $(a,b)$.",
        note: "In words: somewhere the instantaneous rate equals the average rate.",
      },
      {
        name: "Fundamental Theorem, part 1",
        rule: "$\\frac{d}{dx}\\int_a^{x}f(t)\\,dt=f(x)$",
        chain: "$\\frac{d}{dx}\\int_a^{g(x)}f(t)\\,dt=f(g(x))\\cdot g'(x)$",
        example: "$\\frac{d}{dx}\\int_1^{x^2}\\cos t\\,dt=2x\\cos(x^2)$",
      },
      {
        name: "Fundamental Theorem, part 2",
        rule: "$\\int_a^b f(x)\\,dx=F(b)-F(a)$ where $F'=f$.",
        example: "$f(b)=f(a)+\\int_a^b f'(x)\\,dx$ (net change)",
      },
    ],
  },
  {
    title: "Analyzing a function",
    topic: "5.4",
    rules: [
      {
        name: "Critical points",
        rule: "$f'(c)=0$ or $f'(c)$ undefined (with $c$ in the domain).",
      },
      {
        name: "First derivative test",
        rule: "$f'$ changes $+\\to-$: relative max. $f'$ changes $-\\to+$: relative min. No sign change: neither.",
      },
      {
        name: "Second derivative test",
        rule: "If $f'(c)=0$: $f''(c)<0$ means relative max, $f''(c)>0$ means relative min, $f''(c)=0$ means the test is inconclusive.",
      },
      {
        name: "Concavity and inflection",
        rule: "$f''>0$: concave up ($f'$ increasing). $f''<0$: concave down. Inflection point where $f''$ changes sign.",
      },
      {
        name: "Absolute extrema (candidates test)",
        rule: "On $[a,b]$: evaluate $f$ at every critical point and both endpoints. Biggest is the max, smallest is the min.",
      },
    ],
  },
  {
    title: "Motion and rates",
    topic: "4.2",
    rules: [
      {
        name: "Position, velocity, acceleration",
        rule: "$v(t)=x'(t) \\qquad a(t)=v'(t)=x''(t)$",
      },
      {
        name: "Speeding up or slowing down",
        rule: "Speeding up when $v$ and $a$ have the same sign; slowing down when the signs differ.",
      },
      {
        name: "Displacement vs. distance",
        rule: "Displacement $=\\int_a^b v(t)\\,dt$. Total distance $=\\int_a^b |v(t)|\\,dt$.",
      },
      {
        name: "Linearization",
        rule: "$L(x)=f(a)+f'(a)(x-a)$",
        note: "Concave up: the tangent line underestimates. Concave down: it overestimates.",
      },
      {
        name: "Related rates",
        rule: "Write an equation relating the quantities, differentiate both sides with respect to $t$, then plug in the values at that instant.",
        note: "Differentiate first, plug in second. Plugging in a changing value too early turns it into a constant.",
      },
    ],
  },
  {
    title: "Riemann sums",
    topic: "6.2",
    rules: [
      {
        name: "Left, right, midpoint",
        rule: "Sum of (width) $\\times$ (height at left end, right end, or middle) of each subinterval.",
        note: "Increasing $f$: left underestimates, right overestimates.",
      },
      {
        name: "Trapezoidal sum",
        rule: "$\\sum \\frac{\\Delta x_i}{2}\\big(f(x_{i-1})+f(x_i)\\big)$",
        note: "Concave up: trapezoids overestimate. Concave down: they underestimate.",
      },
      {
        name: "Definite integral as a limit",
        rule: "$\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^{n} f(x_i)\\,\\Delta x$, with $\\Delta x=\\frac{b-a}{n}$.",
      },
    ],
  },
];
