import type { Unit } from "./types";

export const unit1: Unit = {
  n: 1,
  title: "Limits and Continuity",
  short: "Limits",
  blurb:
    "Limits describe what a function is heading toward, and they are the tool we use to define continuity, asymptotes, and eventually the derivative.",
  topics: [
    {
      id: "1.1",
      title: "Introducing Calculus: Can Change Occur at an Instant?",
      page: 2,
      summary:
        "Calculus asks how fast something is changing right now. An average rate of change uses two points; the instantaneous rate is the value those average rates approach as the interval shrinks to zero.",
      keyIdeas: [
        "Average rate of change on $[a, b]$: $\\dfrac{f(b) - f(a)}{b - a}$, the slope of a secant line.",
        "Instantaneous rate at $x = a$: the value $\\dfrac{f(a+h) - f(a)}{h}$ approaches as $h \\to 0$, the slope of the tangent line.",
        "Limits are what make \"approaches\" precise.",
      ],
      trap: "Forgetting to divide by the length of the interval: the change in $f$ alone is not a rate.",
      example: {
        prompt:
          "A ball's height is $s(t) = t^2$ meters at time $t$ seconds. Find the average velocity on $[2, 2+h]$ and use it to find the velocity at $t = 2$.",
        steps: [
          "Average velocity $= \\dfrac{s(2+h) - s(2)}{h} = \\dfrac{(2+h)^2 - 4}{h}$.",
          "Expand: $\\dfrac{4 + 4h + h^2 - 4}{h} = \\dfrac{4h + h^2}{h}$.",
          "Cancel $h$ (allowed since $h \\ne 0$): $4 + h$.",
          "As $h \\to 0$, $4 + h \\to 4$.",
          "So the instantaneous velocity at $t = 2$ is $4$ m/s.",
        ],
      },
    },
    {
      id: "1.2",
      title: "Defining Limits and Using Limit Notation",
      page: 3,
      summary:
        "$\\lim_{x \\to c} f(x) = L$ means $f(x)$ gets as close as we like to $L$ as $x$ gets close to $c$ from both sides, no matter what happens at $x = c$ itself. One-sided limits look from only the left ($x \\to c^-$) or only the right ($x \\to c^+$).",
      keyIdeas: [
        "$\\lim_{x \\to c} f(x)$ exists exactly when $\\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x)$.",
        "The value $f(c)$ has no effect on the limit; $f(c)$ can even be undefined.",
        "A limit fails to exist because of a jump, unbounded behavior, or oscillation.",
      ],
      trap: "Plugging in $x = c$ and calling $f(c)$ the limit. The limit is about values near $c$, not at $c$.",
      example: {
        prompt: "Find $\\lim_{x \\to 3} \\dfrac{|x - 3|}{x - 3}$.",
        steps: [
          "For $x > 3$: $|x - 3| = x - 3$, so the quotient is $1$. Right limit $= 1$.",
          "For $x < 3$: $|x - 3| = -(x - 3)$, so the quotient is $-1$. Left limit $= -1$.",
          "The one-sided limits are different ($-1 \\ne 1$).",
          "So $\\lim_{x \\to 3} \\dfrac{|x - 3|}{x - 3}$ does not exist.",
        ],
      },
    },
    {
      id: "1.3",
      title: "Estimating Limit Values from Graphs",
      page: 4,
      summary:
        "To read a limit from a graph, trace the curve toward $x = c$ from each side and note the $y$-value it approaches. Open circles and filled dots tell you about $f(c)$, not about the limit.",
      keyIdeas: [
        "Read the left limit and right limit separately, then compare them.",
        "A filled dot shows the function value $f(c)$.",
        "An open circle marks a height the curve approaches but does not reach there.",
      ],
      trap: "Reading the filled dot as the limit. The dot gives $f(c)$; the limit comes from where the curve is heading.",
      example: {
        prompt:
          "For $x < 1$ the graph of $f$ is the line $y = x + 1$, ending at an open circle at $(1, 2)$. For $x > 1$ it is the line $y = 4 - x$, starting at an open circle at $(1, 3)$. There is a filled dot at $(1, 4)$. Find $\\lim_{x \\to 1^-} f(x)$, $\\lim_{x \\to 1^+} f(x)$, $\\lim_{x \\to 1} f(x)$, and $f(1)$.",
        steps: [
          "From the left the curve heads to the open circle at height $2$: $\\lim_{x \\to 1^-} f(x) = 2$.",
          "From the right it heads to the open circle at height $3$: $\\lim_{x \\to 1^+} f(x) = 3$.",
          "$2 \\ne 3$, so $\\lim_{x \\to 1} f(x)$ does not exist.",
          "The filled dot gives the actual value: $f(1) = 4$.",
        ],
      },
    },
    {
      id: "1.4",
      title: "Estimating Limit Values from Tables",
      page: 5,
      summary:
        "A table of values at inputs closer and closer to $c$, from both sides, suggests the limit. A table is evidence, not proof, so look at inputs very close to $c$ on both sides.",
      keyIdeas: [
        "Use inputs on both sides of $c$ that move toward $c$.",
        "If the left and right values head to different numbers, or grow without bound, the limit does not exist.",
        "A table entry at exactly $x = c$ is $f(c)$ and does not affect the limit.",
      ],
      trap: "Using the row at $x = c$ (or the closest single entry) as the answer instead of the trend from both sides.",
      example: {
        prompt: "Use the table to estimate $\\lim_{x \\to 0} \\dfrac{e^x - 1}{x}$.",
        table: {
          head: ["$x$", "$-0.1$", "$-0.01$", "$0.01$", "$0.1$"],
          rows: [["$\\frac{e^x - 1}{x}$", "$0.95163$", "$0.99502$", "$1.00502$", "$1.05171$"]],
        },
        steps: [
          "Left side ($x = -0.1, -0.01$): values $0.95163, 0.99502$ increase toward $1$.",
          "Right side ($x = 0.1, 0.01$): values $1.05171, 1.00502$ decrease toward $1$.",
          "Both sides close in on the same number.",
          "So $\\lim_{x \\to 0} \\dfrac{e^x - 1}{x} \\approx 1$.",
        ],
      },
    },
    {
      id: "1.5",
      title: "Determining Limits Using Algebraic Properties of Limits",
      page: 6,
      summary:
        "When the individual limits exist, you can split a limit across sums, differences, constant multiples, products, quotients (nonzero denominator), and powers. For continuous functions like polynomials, just substitute.",
      keyIdeas: [
        "$\\lim(f \\pm g) = \\lim f \\pm \\lim g$, $\\lim(kf) = k\\lim f$, $\\lim(fg) = \\lim f \\cdot \\lim g$.",
        "$\\lim \\dfrac{f}{g} = \\dfrac{\\lim f}{\\lim g}$ only if $\\lim g \\ne 0$; $\\lim [f]^n = [\\lim f]^n$.",
        "Composites: if $\\lim_{x \\to c} g(x) = L$ and $f$ is continuous at $L$, then $\\lim_{x \\to c} f(g(x)) = f(L)$.",
      ],
      trap: "Sign slips with negative limits, like $-3 \\cdot (-2)$ or $(-1)^2$. Wrap substituted values in parentheses.",
      example: {
        prompt:
          "Given $\\lim_{x \\to 2} f(x) = 3$ and $\\lim_{x \\to 2} g(x) = -1$, find $\\lim_{x \\to 2} \\dfrac{f(x)g(x)}{f(x) + g(x)}$.",
        steps: [
          "Check the denominator first: $3 + (-1) = 2 \\ne 0$, so the quotient rule applies.",
          "Numerator: $\\lim f \\cdot \\lim g = (3)(-1) = -3$.",
          "Limit $= \\dfrac{-3}{2} = -\\dfrac{3}{2}$.",
        ],
      },
    },
    {
      id: "1.6",
      title: "Determining Limits Using Algebraic Manipulation",
      page: 7,
      summary:
        "If direct substitution gives $\\frac{0}{0}$, rewrite the expression into one that matches it everywhere except at $x = c$: factor and cancel, multiply by a conjugate, combine fractions, or use a trig limit. Then substitute.",
      keyIdeas: [
        "$\\frac{0}{0}$ means \"do more work,\" not \"the limit is 0\" and not \"does not exist.\"",
        "Toolkit: factor, conjugate (for square roots), common denominator (for fractions inside fractions), trig limits.",
        "Trig facts: $\\lim_{x \\to 0} \\dfrac{\\sin x}{x} = 1$ and $\\lim_{x \\to 0} \\dfrac{1 - \\cos x}{x} = 0$.",
      ],
      trap: "Seeing $\\frac{0}{0}$ and answering $0$ or \"does not exist\" instead of simplifying first.",
      example: {
        prompt: "Find $\\lim_{x \\to 3} \\dfrac{x^2 - 9}{x^2 - x - 6}$.",
        steps: [
          "Substitute: $\\dfrac{9 - 9}{9 - 3 - 6} = \\dfrac{0}{0}$, so simplify.",
          "Factor: $\\dfrac{(x - 3)(x + 3)}{(x - 3)(x + 2)}$.",
          "Cancel $x - 3$: $\\dfrac{x + 3}{x + 2}$.",
          "Substitute $x = 3$: $\\dfrac{6}{5}$.",
        ],
      },
    },
    {
      id: "1.7",
      title: "Selecting Procedures for Determining Limits",
      page: 8,
      summary:
        "Always start with direct substitution. The form you get tells you which tool to use next.",
      keyIdeas: [
        "You get a number: that is the limit (when the function is continuous there).",
        "You get $\\frac{0}{0}$: factor, rationalize, combine fractions, or use a trig limit (later, L'Hospital's Rule).",
        "You get $\\frac{\\text{nonzero}}{0}$: the function is unbounded; check the sign from each side to decide $+\\infty$, $-\\infty$, or does not exist.",
        "Piecewise or absolute value: compute the one-sided limits.",
      ],
      trap: "With $\\frac{\\text{nonzero}}{0}$, checking only one side. If the sides go to opposite infinities, the limit does not exist.",
      example: {
        prompt: "Find $\\lim_{x \\to 4} \\dfrac{x - 4}{\\sqrt{x} - 2}$.",
        steps: [
          "Substitute: $\\dfrac{0}{0}$, so more work is needed.",
          "Factor the numerator as a difference of squares: $x - 4 = (\\sqrt{x} - 2)(\\sqrt{x} + 2)$.",
          "Cancel: $\\dfrac{(\\sqrt{x} - 2)(\\sqrt{x} + 2)}{\\sqrt{x} - 2} = \\sqrt{x} + 2$.",
          "Substitute: $\\sqrt{4} + 2 = 4$.",
        ],
      },
    },
    {
      id: "1.8",
      title: "Determining Limits Using the Squeeze Theorem",
      page: 9,
      summary:
        "If $g(x) \\le f(x) \\le h(x)$ near $c$ and $g$ and $h$ have the same limit $L$ at $c$, then $\\lim_{x \\to c} f(x) = L$ too. It is the go-to tool when a bounded factor like $\\sin$ or $\\cos$ is multiplied by something going to 0.",
      keyIdeas: [
        "$-1 \\le \\sin(\\text{anything}) \\le 1$ and $-1 \\le \\cos(\\text{anything}) \\le 1$.",
        "Write it out: the inequality, the two outer limits, then the conclusion.",
        "The outer limits must be equal, or you learn nothing.",
      ],
      trap: "Mixing this up with $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$. When the inside of $\\sin$ blows up (like $\\sin\\frac{1}{x}$), that fact does not apply.",
      example: {
        prompt: "Find $\\lim_{x \\to 0} x^2 \\sin\\left(\\dfrac{1}{x}\\right)$.",
        steps: [
          "Start with $-1 \\le \\sin\\left(\\frac{1}{x}\\right) \\le 1$.",
          "Multiply by $x^2 \\ge 0$: $-x^2 \\le x^2\\sin\\left(\\frac{1}{x}\\right) \\le x^2$.",
          "Outer limits: $\\lim_{x \\to 0} (-x^2) = 0$ and $\\lim_{x \\to 0} x^2 = 0$.",
          "By the Squeeze Theorem, $\\lim_{x \\to 0} x^2 \\sin\\left(\\frac{1}{x}\\right) = 0$.",
        ],
      },
    },
    {
      id: "1.9",
      title: "Connecting Multiple Representations of Limits",
      page: 10,
      summary:
        "A limit can come from a graph, a table, a formula, or words, and all of them must agree. AP questions often mix them, like a formula for one function and a table for another.",
      keyIdeas: [
        "A hole in a graph, a $\\frac{0}{0}$ form in a formula, and a table closing in on one value all describe the same situation.",
        "For a composite $f(g(x))$, find the inside limit first, then look at the outside function near that value.",
      ],
      trap: "For $f(g(x))$, evaluating $f$ at the inside limit when $f$ is not continuous there. Use the limit of $f$ near that value instead.",
      example: {
        prompt:
          "The table shows values of $g$ near $x = 1$, and $h(x) = x^2 + 1$. Find $\\lim_{x \\to 1} h(g(x))$.",
        table: {
          head: ["$x$", "$0.9$", "$0.99$", "$1.01$", "$1.1$"],
          rows: [["$g(x)$", "$1.8$", "$1.98$", "$2.02$", "$2.2$"]],
        },
        steps: [
          "Inside limit from the table: $g(x) \\to 2$ from both sides.",
          "$h$ is a polynomial, so it is continuous at $2$.",
          "So $\\lim_{x \\to 1} h(g(x)) = h(2) = 2^2 + 1 = 5$.",
        ],
      },
    },
    {
      id: "1.10",
      title: "Exploring Types of Discontinuities",
      page: 11,
      summary:
        "A discontinuity is a break in the graph. The three AP types are removable (a hole: the limit exists but is not $f(c)$), jump (one-sided limits exist but differ), and infinite (a vertical asymptote).",
      keyIdeas: [
        "Removable: $\\lim_{x \\to c} f(x)$ exists. Jump: left and right limits are different numbers. Infinite: a one-sided limit is $\\pm\\infty$.",
        "Rational functions: a factor that cancels gives a hole; a factor left in the denominator gives a vertical asymptote.",
      ],
      trap: "Calling every zero of the denominator a vertical asymptote. Factor and cancel first; canceled factors are holes.",
      example: {
        prompt: "Classify the discontinuities of $r(x) = \\dfrac{x - 3}{x^2 - 9}$.",
        steps: [
          "Factor: $r(x) = \\dfrac{x - 3}{(x - 3)(x + 3)}$, undefined at $x = 3$ and $x = -3$.",
          "Cancel: $r(x) = \\dfrac{1}{x + 3}$ for $x \\ne 3$.",
          "At $x = 3$: limit $= \\frac{1}{6}$ exists, but $r(3)$ is undefined, so removable.",
          "At $x = -3$: $\\frac{1}{x+3}$ is unbounded, so infinite discontinuity.",
        ],
      },
    },
    {
      id: "1.11",
      title: "Defining Continuity at a Point",
      page: 12,
      summary:
        "$f$ is continuous at $x = c$ when (1) $f(c)$ is defined, (2) $\\lim_{x \\to c} f(x)$ exists, and (3) $\\lim_{x \\to c} f(x) = f(c)$. On free response, state all three.",
      keyIdeas: [
        "All three conditions must hold; if any one fails, $f$ is discontinuous at $c$.",
        "For piecewise functions, condition (2) means checking that the left and right limits match.",
        "To find a constant that makes $f$ continuous, set the left and right limits equal and solve.",
      ],
      trap: "Checking only that the one-sided limits match and forgetting to compare with $f(c)$.",
      example: {
        prompt:
          "Is $f(x) = \\begin{cases} x^2, & x < 2 \\\\ 4, & x = 2 \\\\ 3x - 2, & x > 2 \\end{cases}$ continuous at $x = 2$?",
        steps: [
          "(1) $f(2) = 4$, so $f(2)$ is defined.",
          "(2) Left: $\\lim_{x \\to 2^-} x^2 = 4$. Right: $\\lim_{x \\to 2^+} (3x - 2) = 4$. So $\\lim_{x \\to 2} f(x) = 4$.",
          "(3) $\\lim_{x \\to 2} f(x) = 4 = f(2)$.",
          "All three hold, so $f$ is continuous at $x = 2$.",
        ],
      },
    },
    {
      id: "1.12",
      title: "Confirming Continuity over an Interval",
      page: 13,
      summary:
        "A function is continuous on an interval if it is continuous at every point in it (one-sided at closed endpoints). Polynomial, rational, root, exponential, log, and trig functions are continuous on their domains, and so are their combinations.",
      keyIdeas: [
        "To find where $f$ is continuous: find its domain, then check any piecewise break points.",
        "At a closed endpoint, only the one-sided limit from inside the interval has to match $f$.",
        "Continuity on $[a, b]$ is required before using the IVT or EVT.",
      ],
      trap: "Forgetting a domain restriction, like $\\ln$ needing a positive input or a square root needing a nonnegative one.",
      example: {
        prompt: "Where is $f(x) = \\dfrac{\\ln(x - 1)}{x - 3}$ continuous?",
        steps: [
          "$\\ln(x - 1)$ needs $x - 1 > 0$, so $x > 1$.",
          "The denominator needs $x - 3 \\ne 0$, so $x \\ne 3$.",
          "$f$ is built from continuous functions, so it is continuous on its whole domain.",
          "Answer: $(1, 3) \\cup (3, \\infty)$.",
        ],
      },
    },
    {
      id: "1.13",
      title: "Removing Discontinuities",
      page: 14,
      summary:
        "A removable discontinuity can be fixed by defining (or redefining) the function value at that point to equal the limit. Jump and infinite discontinuities cannot be fixed this way.",
      keyIdeas: [
        "To remove a discontinuity at $c$: find $\\lim_{x \\to c} f(x)$, then set $f(c)$ equal to it.",
        "If the limit does not exist (jump or asymptote), no choice of $f(c)$ works.",
      ],
      trap: "Setting $f(c) = 0$ because the original formula gave $\\frac{0}{0}$. The fix is the limit, not $0$.",
      example: {
        prompt: "Define $f(2)$ so that $f(x) = \\dfrac{x^2 - 5x + 6}{x - 2}$ is continuous at $x = 2$.",
        steps: [
          "Factor: $\\dfrac{(x - 2)(x - 3)}{x - 2} = x - 3$ for $x \\ne 2$.",
          "Limit: $\\lim_{x \\to 2} (x - 3) = -1$.",
          "Define $f(2) = -1$.",
        ],
      },
    },
    {
      id: "1.14",
      title: "Connecting Infinite Limits and Vertical Asymptotes",
      page: 15,
      summary:
        "If $f(x) \\to \\pm\\infty$ as $x \\to c^-$ or $x \\to c^+$, then $x = c$ is a vertical asymptote. For rational functions, this happens where the denominator is 0 but the numerator is not (after canceling common factors).",
      keyIdeas: [
        "Find the sign from each side by testing a value just left or just right of $c$.",
        "Writing $\\lim = \\infty$ describes unbounded behavior; the limit still does not exist as a number.",
        "Other classic asymptotes: $\\ln x$ at $x = 0$, and $\\tan x$ at $x = \\frac{\\pi}{2}$.",
      ],
      trap: "Getting the sign wrong. Check the sign of every factor (numerator and denominator) just to the left or right of $c$.",
      example: {
        prompt: "Find $\\lim_{x \\to 2^-} \\dfrac{x + 1}{x - 2}$ and $\\lim_{x \\to 2^+} \\dfrac{x + 1}{x - 2}$.",
        steps: [
          "Substitute: $\\frac{3}{0}$, a nonzero number over 0, so the function is unbounded.",
          "Left of 2 (try $x = 1.9$): numerator $\\approx 3 > 0$, denominator $-0.1 < 0$, so $-\\infty$.",
          "Right of 2 (try $x = 2.1$): numerator $> 0$, denominator $0.1 > 0$, so $+\\infty$.",
          "So $x = 2$ is a vertical asymptote.",
        ],
      },
    },
    {
      id: "1.15",
      title: "Connecting Limits at Infinity and Horizontal Asymptotes",
      page: 16,
      summary:
        "If $\\lim_{x \\to \\infty} f(x) = L$ or $\\lim_{x \\to -\\infty} f(x) = L$, then $y = L$ is a horizontal asymptote. For rational functions compare degrees; otherwise divide by the dominant term.",
      keyIdeas: [
        "Top degree < bottom: limit $0$. Equal degrees: ratio of leading coefficients. Top > bottom: unbounded.",
        "Growth order as $x \\to \\infty$: $\\ln x \\ll x^n \\ll e^x$.",
        "$\\sqrt{x^2} = |x|$, so with square roots check $x \\to \\infty$ and $x \\to -\\infty$ separately.",
      ],
      trap: "With $\\sqrt{x^2}$, assuming both ends give the same asymptote. As $x \\to -\\infty$, $\\sqrt{x^2} = -x$, which flips the sign.",
      example: {
        prompt: "Find all horizontal asymptotes of $f(x) = \\dfrac{2x + 1}{\\sqrt{x^2 + 4}}$.",
        steps: [
          "Dominant term in the denominator: $\\sqrt{x^2} = |x|$. Divide top and bottom by $|x|$.",
          "As $x \\to \\infty$, $|x| = x$: $\\dfrac{2 + \\frac{1}{x}}{\\sqrt{1 + \\frac{4}{x^2}}} \\to \\dfrac{2}{1} = 2$.",
          "As $x \\to -\\infty$, $|x| = -x$: $\\dfrac{-2 - \\frac{1}{x}}{\\sqrt{1 + \\frac{4}{x^2}}} \\to -2$.",
          "Horizontal asymptotes: $y = 2$ and $y = -2$.",
        ],
      },
    },
    {
      id: "1.16",
      title: "Working with the Intermediate Value Theorem (IVT)",
      page: 17,
      summary:
        "If $f$ is continuous on $[a, b]$ and $k$ is between $f(a)$ and $f(b)$, then $f(c) = k$ for at least one $c$ in $(a, b)$. The IVT guarantees the value is hit, but not where or how many times.",
      keyIdeas: [
        "A justification must say that $f$ is continuous on the closed interval $[a, b]$.",
        "Most common use: a sign change of a continuous function on $[a, b]$ means a zero in $(a, b)$.",
        "To count guaranteed solutions of $f(x) = k$, count the times the values cross $k$.",
      ],
      trap: "Applying the IVT to a function that is not continuous on the interval, like $\\frac{1}{x}$ on $[-1, 1]$.",
      example: {
        prompt: "Show that $f(x) = x^3 + x - 1$ has a zero in $(0, 1)$.",
        steps: [
          "$f$ is a polynomial, so it is continuous on $[0, 1]$.",
          "$f(0) = -1 < 0$ and $f(1) = 1 + 1 - 1 = 1 > 0$.",
          "$0$ is between $f(0) = -1$ and $f(1) = 1$.",
          "By the IVT, there is a $c$ in $(0, 1)$ with $f(c) = 0$.",
        ],
      },
    },
  ],
  questions: [
    {
      id: "u1-q1",
      topic: "1.1",
      prompt:
        "A particle's position is $s(t) = t^2 + 3t$. What is its average velocity on the interval $[1, 3]$?",
      choices: ["$14$", "$5$", "$7$", "$9$"],
      answer: 2,
      hints: [
        "Average velocity is an average rate of change: change in position divided by change in time.",
        "Compute $s(3)$ and $s(1)$, then use $\\dfrac{s(3) - s(1)}{3 - 1}$.",
      ],
      steps: [
        "$s(3) = 9 + 9 = 18$.",
        "$s(1) = 1 + 3 = 4$.",
        "Average velocity $= \\dfrac{18 - 4}{3 - 1} = \\dfrac{14}{2} = 7$.",
      ],
      whyWrong: {
        0: "$14$ is the change in position. You still need to divide by the change in time, $3 - 1 = 2$.",
        1: "$5$ is the instantaneous velocity at $t = 1$ (the tangent slope), not the average over $[1, 3]$.",
      },
    },
    {
      id: "u1-q2",
      topic: "1.2",
      prompt:
        "Let $f(x) = \\begin{cases} x^2 + 1, & x < 1 \\\\ 7, & x = 1 \\\\ 3x - 1, & x > 1 \\end{cases}$. What is $\\lim_{x \\to 1} f(x)$?",
      choices: ["$7$", "$2$", "The limit does not exist", "$4$"],
      answer: 1,
      hints: [
        "A two-sided limit exists when the left and right limits agree. The value at $x = 1$ doesn't matter.",
        "Find $\\lim_{x \\to 1^-} (x^2 + 1)$ and $\\lim_{x \\to 1^+} (3x - 1)$ and compare.",
      ],
      steps: [
        "Left: $\\lim_{x \\to 1^-} (x^2 + 1) = 1 + 1 = 2$.",
        "Right: $\\lim_{x \\to 1^+} (3x - 1) = 3 - 1 = 2$.",
        "The one-sided limits agree, so $\\lim_{x \\to 1} f(x) = 2$.",
        "The value $f(1) = 7$ does not affect the limit.",
      ],
      whyWrong: {
        0: "$7$ is $f(1)$, the function's value. A limit only looks at $x$-values near $1$, not at $1$.",
        2: "The left and right limits are both $2$, so the limit exists. A different value at $x = 1$ doesn't break the limit.",
      },
    },
    {
      id: "u1-q3",
      topic: "1.3",
      prompt:
        "For $x < 3$, the graph of $f$ is the line $y = x - 1$, ending at an open circle at $(3, 2)$. For $x > 3$, the graph is the line $y = 8 - x$, starting at an open circle at $(3, 5)$. There is a filled dot at $(3, 4)$. Which statement is true?",
      choices: [
        "$\\lim_{x \\to 3} f(x)$ does not exist",
        "$\\lim_{x \\to 3} f(x) = 4$",
        "$\\lim_{x \\to 3^+} f(x) = 4$",
        "$\\lim_{x \\to 3^-} f(x) = 5$",
      ],
      answer: 0,
      hints: [
        "Trace toward $x = 3$ from each side separately. Open circles show where the curve is heading.",
        "From the left the curve heads to height $2$; where does it head from the right? Compare those two heights.",
      ],
      steps: [
        "From the left, the curve approaches the open circle at $(3, 2)$: $\\lim_{x \\to 3^-} f(x) = 2$.",
        "From the right, it approaches the open circle at $(3, 5)$: $\\lim_{x \\to 3^+} f(x) = 5$.",
        "$2 \\ne 5$, so $\\lim_{x \\to 3} f(x)$ does not exist.",
        "The filled dot only tells us $f(3) = 4$.",
      ],
      whyWrong: {
        1: "$4$ is $f(3)$, the filled dot. The curve never heads toward height $4$ from either side.",
      },
    },
    {
      id: "u1-q4",
      topic: "1.4",
      prompt: "Use the table of values of $g$ to estimate $\\lim_{x \\to 2} g(x)$.",
      table: {
        head: ["$x$", "$1.9$", "$1.99$", "$1.999$", "$2$", "$2.001$", "$2.01$", "$2.1$"],
        rows: [["$g(x)$", "$3.61$", "$3.9601$", "$3.996001$", "$1$", "$4.004001$", "$4.0401$", "$4.41$"]],
      },
      choices: ["$4$", "$1$", "The limit does not exist", "$2$"],
      answer: 0,
      hints: [
        "Look at the trend in $g(x)$ as $x$ gets closer to $2$ from each side, not at the entry for $x = 2$.",
        "What number are $3.61, 3.9601, 3.996001$ heading toward? What about $4.41, 4.0401, 4.004001$?",
      ],
      steps: [
        "From the left, $g(x)$ goes $3.61 \\to 3.9601 \\to 3.996001$, heading toward $4$.",
        "From the right, $g(x)$ goes $4.41 \\to 4.0401 \\to 4.004001$, also heading toward $4$.",
        "Both sides agree, so $\\lim_{x \\to 2} g(x) \\approx 4$.",
        "The entry $g(2) = 1$ is the function value and does not affect the limit.",
      ],
      whyWrong: {
        1: "$1$ is $g(2)$. The limit depends on values near $2$, which all head toward $4$.",
        2: "Both sides approach the same number, so the limit exists even though $g(2)$ is different.",
      },
    },
    {
      id: "u1-q5",
      topic: "1.5",
      prompt:
        "Given $\\lim_{x \\to 3} f(x) = 4$ and $\\lim_{x \\to 3} g(x) = -2$, find $\\lim_{x \\to 3} \\dfrac{[f(x)]^2 - 3g(x)}{f(x) + g(x)}$.",
      choices: ["$5$", "$7$", "$\\frac{11}{3}$", "$11$"],
      answer: 3,
      hints: [
        "The limit laws let you replace each piece with its limit, as long as the denominator's limit isn't 0.",
        "Substitute $4$ for $f$ and $-2$ for $g$, using parentheses: $\\dfrac{(4)^2 - 3(-2)}{4 + (-2)}$.",
      ],
      steps: [
        "Denominator: $4 + (-2) = 2 \\ne 0$, so the quotient law applies.",
        "Numerator: $(4)^2 - 3(-2) = 16 + 6 = 22$.",
        "Limit $= \\dfrac{22}{2} = 11$.",
      ],
      whyWrong: {
        0: "This comes from $16 - 6$. Since $g \\to -2$, $-3g \\to -3(-2) = +6$.",
        1: "This treats $[f(x)]^2$ as $2f(x)$. Squaring $4$ gives $16$, not $8$.",
      },
    },
    {
      id: "u1-q6",
      topic: "1.6",
      prompt: "Find $\\lim_{x \\to 2} \\dfrac{x^2 + x - 6}{x^2 - 4}$.",
      choices: ["$0$", "$\\frac{5}{4}$", "$1$", "The limit does not exist"],
      answer: 1,
      hints: [
        "Direct substitution gives $\\frac{0}{0}$, which means you need to simplify first.",
        "Factor the top and bottom. Both contain a factor of $x - 2$.",
      ],
      steps: [
        "Substitute: $\\dfrac{4 + 2 - 6}{4 - 4} = \\dfrac{0}{0}$.",
        "Factor: $\\dfrac{(x + 3)(x - 2)}{(x + 2)(x - 2)}$.",
        "Cancel $x - 2$: $\\dfrac{x + 3}{x + 2}$.",
        "Substitute $x = 2$: $\\dfrac{5}{4}$.",
      ],
      whyWrong: {
        0: "$\\frac{0}{0}$ is indeterminate. It does not mean the limit is $0$; it means simplify.",
        3: "$\\frac{0}{0}$ doesn't mean the limit fails to exist. After canceling, the limit is a regular number.",
      },
    },
    {
      id: "u1-q7",
      topic: "1.6",
      prompt: "Find $\\lim_{x \\to 0} \\dfrac{\\sqrt{x + 4} - 2}{x}$.",
      choices: ["$\\frac{1}{2}$", "$0$", "$\\frac{1}{4}$", "The limit does not exist"],
      answer: 2,
      hints: [
        "Substitution gives $\\frac{0}{0}$ and there's a square root. Think conjugate.",
        "Multiply the top and bottom by $\\sqrt{x + 4} + 2$ and simplify the numerator.",
      ],
      steps: [
        "Substitute: $\\dfrac{2 - 2}{0} = \\dfrac{0}{0}$.",
        "Multiply by the conjugate: $\\dfrac{(\\sqrt{x+4} - 2)(\\sqrt{x+4} + 2)}{x(\\sqrt{x+4} + 2)} = \\dfrac{(x + 4) - 4}{x(\\sqrt{x+4} + 2)}$.",
        "Simplify: $\\dfrac{x}{x(\\sqrt{x+4} + 2)} = \\dfrac{1}{\\sqrt{x+4} + 2}$.",
        "Substitute $x = 0$: $\\dfrac{1}{2 + 2} = \\dfrac{1}{4}$.",
      ],
      whyWrong: {
        0: "This drops the $+2$ in the denominator. After canceling you have $\\frac{1}{\\sqrt{x+4} + 2}$, which gives $\\frac{1}{4}$.",
      },
    },
    {
      id: "u1-q8",
      topic: "1.6",
      diagnostic: true,
      prompt: "Find $\\lim_{x \\to 3} \\dfrac{\\frac{1}{x} - \\frac{1}{3}}{x - 3}$.",
      choices: ["$\\frac{1}{9}$", "$0$", "$-\\frac{1}{9}$", "$-\\frac{1}{3}$"],
      answer: 2,
      hints: [
        "Substitution gives $\\frac{0}{0}$. With fractions inside a fraction, combine them first.",
        "Write $\\frac{1}{x} - \\frac{1}{3}$ over a common denominator: $\\frac{3 - x}{3x}$. Then notice how $3 - x$ relates to $x - 3$.",
      ],
      steps: [
        "Combine the top: $\\dfrac{1}{x} - \\dfrac{1}{3} = \\dfrac{3 - x}{3x}$.",
        "Divide by $x - 3$: $\\dfrac{3 - x}{3x(x - 3)}$.",
        "Since $3 - x = -(x - 3)$, cancel to get $\\dfrac{-1}{3x}$.",
        "Substitute $x = 3$: $\\dfrac{-1}{9} = -\\dfrac{1}{9}$.",
      ],
      whyWrong: {
        0: "Sign error: $3 - x = -(x - 3)$, so canceling leaves a factor of $-1$.",
        1: "$\\frac{0}{0}$ is indeterminate, not $0$. Simplify the complex fraction first.",
      },
    },
    {
      id: "u1-q9",
      topic: "1.7",
      prompt: "Find $\\lim_{x \\to 2} \\dfrac{x^2 - 4}{(x - 2)^2}$.",
      choices: ["$1$", "$+\\infty$", "$0$", "The limit does not exist"],
      answer: 3,
      hints: [
        "Start with substitution. You get $\\frac{0}{0}$, so simplify; then substitute again and see what form you get.",
        "After canceling, you have $\\dfrac{x + 2}{x - 2}$, which is $\\frac{4}{0}$ at $x = 2$. Check the sign from each side.",
      ],
      steps: [
        "Substitute: $\\frac{0}{0}$, so factor: $\\dfrac{(x - 2)(x + 2)}{(x - 2)^2} = \\dfrac{x + 2}{x - 2}$.",
        "Now substitution gives $\\frac{4}{0}$: the function is unbounded near $2$.",
        "Left ($x = 1.9$): $\\frac{3.9}{-0.1} < 0$, so $\\to -\\infty$.",
        "Right ($x = 2.1$): $\\frac{4.1}{0.1} > 0$, so $\\to +\\infty$.",
        "The sides go to opposite infinities, so the limit does not exist.",
      ],
      whyWrong: {
        1: "That's only the right-hand limit. From the left, the denominator $x - 2$ is negative, so the left limit is $-\\infty$.",
        0: "Comparing leading coefficients is for limits at infinity, not for $x \\to 2$.",
      },
    },
    {
      id: "u1-q10",
      topic: "1.8",
      prompt: "Find $\\lim_{x \\to 0} x \\sin\\left(\\dfrac{1}{x}\\right)$.",
      choices: ["$0$", "$1$", "The limit does not exist", "$-1$"],
      answer: 0,
      hints: [
        "$\\sin\\left(\\frac{1}{x}\\right)$ wiggles, but it is always between $-1$ and $1$. That's a Squeeze Theorem setup.",
        "Multiply $-1 \\le \\sin\\left(\\frac{1}{x}\\right) \\le 1$ by $|x|$ to trap $x\\sin\\left(\\frac{1}{x}\\right)$ between $-|x|$ and $|x|$.",
      ],
      steps: [
        "$-1 \\le \\sin\\left(\\frac{1}{x}\\right) \\le 1$ for all $x \\ne 0$.",
        "So $\\left|x\\sin\\left(\\frac{1}{x}\\right)\\right| \\le |x|$, i.e. $-|x| \\le x\\sin\\left(\\frac{1}{x}\\right) \\le |x|$.",
        "$\\lim_{x \\to 0} (-|x|) = 0$ and $\\lim_{x \\to 0} |x| = 0$.",
        "By the Squeeze Theorem, the limit is $0$.",
      ],
      whyWrong: {
        1: "This mixes it up with $\\lim_{x \\to 0}\\frac{\\sin x}{x} = 1$. Here the inside of $\\sin$ is $\\frac{1}{x}$, which blows up, so that fact doesn't apply.",
        2: "$\\sin\\left(\\frac{1}{x}\\right)$ alone oscillates, but multiplying by $x \\to 0$ squeezes the oscillation down to $0$.",
      },
    },
    {
      id: "u1-q11",
      topic: "1.9",
      prompt:
        "Let $g(x) = x^2 + 1$. The table gives values of $f$ near $x = 2$. Find $\\lim_{x \\to 1} f(g(x))$.",
      table: {
        head: ["$x$", "$1.9$", "$1.99$", "$2$", "$2.01$", "$2.1$"],
        rows: [["$f(x)$", "$5.8$", "$5.98$", "$1$", "$6.02$", "$6.2$"]],
      },
      choices: ["$6$", "$1$", "$2$", "The limit does not exist"],
      answer: 0,
      hints: [
        "For a composite, find the inside limit first: what does $g(x)$ approach as $x \\to 1$?",
        "$g(x) \\to 2$, and $g(x) \\ne 2$ for $x$ near (but not equal to) $1$. So look at what $f$ approaches near $2$, not $f(2)$.",
      ],
      steps: [
        "Inside: $\\lim_{x \\to 1} g(x) = 1^2 + 1 = 2$, and $g(x) \\ne 2$ for $x$ near $1$, $x \\ne 1$.",
        "Outside: from the table, $f(u) \\to 6$ as $u \\to 2$ from both sides.",
        "So $\\lim_{x \\to 1} f(g(x)) = 6$.",
        "Note $f(2) = 1$ is irrelevant because $f$ is not continuous at $2$.",
      ],
      whyWrong: {
        1: "That's $f(g(1)) = f(2) = 1$. Since $f$ isn't continuous at $2$, use the limit of $f$ near $2$, which is $6$.",
        2: "$2$ is the inside limit, $\\lim_{x \\to 1} g(x)$. You still need to apply $f$.",
      },
    },
    {
      id: "u1-q12",
      topic: "1.10",
      prompt: "Classify the discontinuities of $r(x) = \\dfrac{x^2 - x - 2}{x^2 - 4}$.",
      choices: [
        "Infinite at both $x = 2$ and $x = -2$",
        "Removable at $x = 2$; infinite at $x = -2$",
        "Removable at $x = -2$; infinite at $x = 2$",
        "Jump at $x = 2$; infinite at $x = -2$",
      ],
      answer: 1,
      hints: [
        "Factor the numerator and denominator. Canceled factors give holes; leftover denominator factors give asymptotes.",
        "$x^2 - x - 2 = (x - 2)(x + 1)$ and $x^2 - 4 = (x - 2)(x + 2)$.",
      ],
      steps: [
        "$r(x) = \\dfrac{(x - 2)(x + 1)}{(x - 2)(x + 2)}$, undefined at $x = 2$ and $x = -2$.",
        "For $x \\ne 2$: $r(x) = \\dfrac{x + 1}{x + 2}$.",
        "At $x = 2$: limit $= \\frac{3}{4}$ exists, but $r(2)$ is undefined, so removable.",
        "At $x = -2$: $\\frac{x+1}{x+2} \\to \\frac{-1}{0}$, unbounded, so infinite.",
      ],
      whyWrong: {
        0: "Not every zero of the denominator is an asymptote. The factor $x - 2$ cancels, so $x = 2$ is a hole.",
      },
    },
    {
      id: "u1-q13",
      topic: "1.11",
      prompt:
        "Let $g(x) = \\dfrac{x^2 - 1}{x - 1}$ for $x \\ne 1$, and $g(1) = 3$. Which condition for continuity at $x = 1$ fails?",
      choices: [
        "$g(1)$ is not defined",
        "$\\lim_{x \\to 1} g(x)$ does not exist",
        "$\\lim_{x \\to 1} g(x) \\ne g(1)$",
        "None; $g$ is continuous at $x = 1$",
      ],
      answer: 2,
      hints: [
        "Check the three conditions in order: is $g(1)$ defined, does the limit exist, and do they match?",
        "Simplify $\\dfrac{x^2 - 1}{x - 1}$ by factoring to find $\\lim_{x \\to 1} g(x)$.",
      ],
      steps: [
        "(1) $g(1) = 3$, so it is defined.",
        "(2) $\\dfrac{(x - 1)(x + 1)}{x - 1} = x + 1 \\to 2$, so the limit exists and equals $2$.",
        "(3) $2 \\ne 3$, so the limit does not equal $g(1)$.",
        "Condition (3) fails: $g$ has a removable discontinuity at $x = 1$.",
      ],
      whyWrong: {
        0: "The problem defines $g(1) = 3$. The formula is undefined at $1$, but $g$ itself is not.",
      },
    },
    {
      id: "u1-q14",
      topic: "1.11",
      diagnostic: true,
      prompt:
        "Let $f(x) = \\begin{cases} kx^2 - 1, & x < 2 \\\\ 3x + k, & x \\ge 2 \\end{cases}$. For what value of $k$ is $f$ continuous at $x = 2$?",
      choices: ["$\\frac{7}{4}$", "$\\frac{7}{3}$", "$7$", "$\\frac{5}{3}$"],
      answer: 1,
      hints: [
        "For continuity at $x = 2$, the left-hand limit must equal the right-hand limit (which equals $f(2)$).",
        "Plug $x = 2$ into each piece: $k(2)^2 - 1$ and $3(2) + k$. Set them equal.",
      ],
      steps: [
        "Left: $\\lim_{x \\to 2^-} (kx^2 - 1) = 4k - 1$.",
        "Right (and $f(2)$): $3(2) + k = 6 + k$.",
        "Set equal: $4k - 1 = 6 + k$.",
        "Solve: $3k = 7$, so $k = \\frac{7}{3}$.",
      ],
      whyWrong: {
        0: "The $k$ in the second piece was dropped. The right side is $6 + k$, not $6$.",
        2: "This uses $2k$ instead of $k(2)^2 = 4k$ for the left piece.",
      },
    },
    {
      id: "u1-q15",
      topic: "1.12",
      prompt: "On what set is $f(x) = \\dfrac{\\sqrt{x + 2}}{x - 1}$ continuous?",
      choices: [
        "$(-2, 1) \\cup (1, \\infty)$",
        "$[-2, \\infty)$",
        "$(-\\infty, 1) \\cup (1, \\infty)$",
        "$[-2, 1) \\cup (1, \\infty)$",
      ],
      answer: 3,
      hints: [
        "$f$ is built from continuous pieces, so it is continuous on its domain. Find the domain.",
        "The square root needs $x + 2 \\ge 0$, and the denominator needs $x - 1 \\ne 0$.",
      ],
      steps: [
        "$\\sqrt{x + 2}$ needs $x \\ge -2$.",
        "The denominator needs $x \\ne 1$.",
        "At the endpoint $x = -2$: $f(-2) = 0$ and $\\lim_{x \\to -2^+} f(x) = 0$, so $f$ is continuous from the right there.",
        "So $f$ is continuous on $[-2, 1) \\cup (1, \\infty)$.",
      ],
      whyWrong: {
        0: "$f(-2) = 0$ is defined and matches the right-hand limit, so $x = -2$ is included (one-sided continuity at an endpoint).",
        1: "$f$ is undefined at $x = 1$ (division by $0$), so it can't be continuous there.",
      },
    },
    {
      id: "u1-q16",
      topic: "1.13",
      prompt:
        "Let $f(x) = \\dfrac{x^2 - 3x - 10}{x^2 - 25}$. What value should $f(5)$ be given so that $f$ is continuous at $x = 5$?",
      choices: [
        "$\\frac{7}{10}$",
        "$0$",
        "$1$",
        "No value works; the discontinuity is not removable",
      ],
      answer: 0,
      hints: [
        "A removable discontinuity is fixed by setting $f(5)$ equal to $\\lim_{x \\to 5} f(x)$.",
        "Factor: $x^2 - 3x - 10 = (x - 5)(x + 2)$ and $x^2 - 25 = (x - 5)(x + 5)$.",
      ],
      steps: [
        "Factor: $\\dfrac{(x - 5)(x + 2)}{(x - 5)(x + 5)} = \\dfrac{x + 2}{x + 5}$ for $x \\ne 5$.",
        "Limit: $\\lim_{x \\to 5} \\dfrac{x + 2}{x + 5} = \\dfrac{7}{10}$.",
        "Define $f(5) = \\frac{7}{10}$.",
      ],
      whyWrong: {
        1: "The original formula gives $\\frac{0}{0}$ at $5$, but the fix is the limit, not $0$.",
        3: "The factor $x - 5$ cancels, so $x = 5$ is a hole (removable). The non-removable discontinuity is at $x = -5$.",
      },
    },
    {
      id: "u1-q17",
      topic: "1.14",
      prompt: "Find $\\lim_{x \\to 3^-} \\dfrac{x + 1}{x^2 - 9}$.",
      choices: ["$+\\infty$", "$0$", "$\\frac{2}{3}$", "$-\\infty$"],
      answer: 3,
      hints: [
        "Substitution gives $\\frac{4}{0}$, a nonzero number over $0$, so the answer is $+\\infty$ or $-\\infty$. Find the sign.",
        "Factor the denominator as $(x - 3)(x + 3)$ and check the sign of each factor for $x$ slightly less than $3$.",
      ],
      steps: [
        "Substitute: $\\frac{4}{0}$, so the function is unbounded.",
        "Write it as $\\dfrac{x + 1}{(x - 3)(x + 3)}$.",
        "For $x$ just below $3$: $x + 1 \\approx 4 > 0$, $x - 3 < 0$ (tiny), $x + 3 \\approx 6 > 0$.",
        "Sign: $\\frac{+}{(-)(+)} = -$, so the limit is $-\\infty$.",
      ],
      whyWrong: {
        0: "From the left, $x - 3$ is a small negative number, which makes the whole fraction negative.",
      },
    },
    {
      id: "u1-q18",
      topic: "1.14",
      prompt: "Which lines are vertical asymptotes of $g(x) = \\dfrac{x^2 - 4x}{x^2 - 16}$?",
      choices: [
        "$x = 4$ only",
        "$x = 4$ and $x = -4$",
        "$x = -4$ only",
        "$x = 0$ and $x = -4$",
      ],
      answer: 2,
      hints: [
        "Factor and cancel first. A vertical asymptote needs the denominator to be $0$ while the numerator is not.",
        "$x^2 - 4x = x(x - 4)$ and $x^2 - 16 = (x - 4)(x + 4)$.",
      ],
      steps: [
        "$g(x) = \\dfrac{x(x - 4)}{(x - 4)(x + 4)} = \\dfrac{x}{x + 4}$ for $x \\ne 4$.",
        "At $x = 4$: the factor cancels and the limit is $\\frac{4}{8} = \\frac{1}{2}$, so it's a hole, not an asymptote.",
        "At $x = -4$: $\\frac{x}{x+4} \\to \\frac{-4}{0}$, unbounded.",
        "Only $x = -4$ is a vertical asymptote.",
      ],
      whyWrong: {
        1: "$x = 4$ makes the denominator $0$, but the factor $x - 4$ cancels, so it's a hole.",
        3: "$x = 0$ makes the numerator $0$ (a zero of $g$), not the denominator.",
      },
    },
    {
      id: "u1-q19",
      topic: "1.15",
      prompt: "Find $\\lim_{x \\to \\infty} \\dfrac{5 - 2x^2}{3x^2 + x}$.",
      choices: ["$\\frac{5}{3}$", "$0$", "$\\frac{2}{3}$", "$-\\frac{2}{3}$"],
      answer: 3,
      hints: [
        "Compare the degrees of the top and bottom. When they're equal, use the leading coefficients.",
        "The leading terms are $-2x^2$ on top and $3x^2$ on the bottom. Keep the sign.",
      ],
      steps: [
        "Both top and bottom have degree $2$.",
        "Divide everything by $x^2$: $\\dfrac{\\frac{5}{x^2} - 2}{3 + \\frac{1}{x}}$.",
        "As $x \\to \\infty$: $\\dfrac{0 - 2}{3 + 0} = -\\dfrac{2}{3}$.",
      ],
      whyWrong: {
        0: "$5$ is a constant term, which becomes negligible. Use the highest-degree terms, $-2x^2$ and $3x^2$.",
        2: "The leading coefficient on top is $-2$, not $2$. The sign matters.",
      },
    },
    {
      id: "u1-q20",
      topic: "1.15",
      diagnostic: true,
      prompt: "Find all horizontal asymptotes of $f(x) = \\dfrac{3x + 1}{\\sqrt{4x^2 + 5}}$.",
      choices: [
        "$y = \\frac{3}{2}$ only",
        "$y = \\frac{3}{4}$ only",
        "$y = \\frac{3}{4}$ and $y = -\\frac{3}{4}$",
        "$y = \\frac{3}{2}$ and $y = -\\frac{3}{2}$",
      ],
      answer: 3,
      hints: [
        "For large $|x|$, $\\sqrt{4x^2 + 5}$ behaves like $\\sqrt{4x^2} = 2|x|$. Remember that $|x|$ depends on the sign of $x$.",
        "Find $\\lim_{x \\to \\infty} f(x)$ and $\\lim_{x \\to -\\infty} f(x)$ separately, using $|x| = x$ for the first and $|x| = -x$ for the second.",
      ],
      steps: [
        "Divide top and bottom by $|x| = \\sqrt{x^2}$: the bottom becomes $\\sqrt{4 + \\frac{5}{x^2}} \\to 2$.",
        "As $x \\to \\infty$, $|x| = x$: top $\\to \\frac{3x + 1}{x} \\to 3$, so $f \\to \\frac{3}{2}$.",
        "As $x \\to -\\infty$, $|x| = -x$: top $\\to \\frac{3x + 1}{-x} \\to -3$, so $f \\to -\\frac{3}{2}$.",
        "Horizontal asymptotes: $y = \\frac{3}{2}$ and $y = -\\frac{3}{2}$.",
      ],
      whyWrong: {
        0: "That's only the $x \\to \\infty$ side. As $x \\to -\\infty$, $\\sqrt{x^2} = -x$, so the sign flips.",
        2: "$\\sqrt{4x^2} = 2|x|$, not $4|x|$. The square root applies to the $4$ too.",
      },
    },
    {
      id: "u1-q21",
      topic: "1.16",
      prompt:
        "Let $h(x) = \\dfrac{1}{x - 2}$. We have $h(1) = -1$ and $h(3) = 1$. Does the Intermediate Value Theorem guarantee a $c$ in $(1, 3)$ with $h(c) = 0$?",
      choices: [
        "Yes, because $h(1)$ and $h(3)$ have opposite signs",
        "No, because $h$ is not continuous on $[1, 3]$",
        "Yes, because $h$ is continuous on its domain",
        "No, because $h(1)$ and $h(3)$ are both nonzero",
      ],
      answer: 1,
      hints: [
        "The IVT has a requirement that must be checked before you use the endpoint values.",
        "Is $h$ defined and continuous at every point of $[1, 3]$? Look at $x = 2$.",
      ],
      steps: [
        "The IVT requires $h$ to be continuous on the closed interval $[1, 3]$.",
        "$h(2)$ is undefined (division by $0$), and $h$ has a vertical asymptote at $x = 2$.",
        "So the IVT does not apply, and it guarantees nothing.",
        "In fact $h(x) = \\frac{1}{x-2}$ is never $0$, so no such $c$ exists.",
      ],
      whyWrong: {
        0: "A sign change only guarantees a zero when the function is continuous on the whole interval. $h$ jumps from $-\\infty$ to $+\\infty$ at $x = 2$.",
        2: "Being continuous on its domain isn't enough; the domain has a gap at $x = 2$, inside $[1, 3]$.",
      },
    },
    {
      id: "u1-q22",
      topic: "1.16",
      prompt:
        "Let $f(x) = x^3 - 4x + 1$. On which interval does the Intermediate Value Theorem guarantee a zero of $f$?",
      choices: ["$[0, 1]$", "$[-2, -1]$", "$[-1, 0]$", "$[2, 3]$"],
      answer: 0,
      hints: [
        "$f$ is a polynomial, so it's continuous everywhere. Look for an interval where $f$ changes sign.",
        "Evaluate $f$ at $-2, -1, 0, 1, 2, 3$ and check the endpoints of each interval.",
      ],
      steps: [
        "$f$ is a polynomial, so it is continuous on every interval.",
        "$f(-2) = 1$, $f(-1) = 4$, $f(0) = 1$, $f(1) = -2$, $f(2) = 1$, $f(3) = 16$.",
        "Only $[0, 1]$ has a sign change: $f(0) = 1 > 0$ and $f(1) = -2 < 0$.",
        "By the IVT, $f(c) = 0$ for some $c$ in $(0, 1)$.",
      ],
    },
    {
      id: "u1-q23",
      topic: "1.16",
      diagnostic: true,
      prompt:
        "The function $f$ is continuous on $[0, 4]$ and has the values in the table. What is the minimum number of solutions of $f(x) = 2$ on $[0, 4]$?",
      table: {
        head: ["$x$", "$0$", "$1$", "$2$", "$3$", "$4$"],
        rows: [["$f(x)$", "$1$", "$4$", "$-2$", "$3$", "$0$"]],
      },
      choices: ["$2$", "$4$", "$3$", "$1$"],
      answer: 1,
      hints: [
        "By the IVT, each time the values go from below $2$ to above $2$ (or the reverse) between consecutive points, $f(x) = 2$ has a solution there.",
        "Mark each table value as above or below $2$, then count the switches between neighboring $x$-values.",
      ],
      steps: [
        "Compare each value to $2$: $1$ (below), $4$ (above), $-2$ (below), $3$ (above), $0$ (below).",
        "Switches happen on $(0, 1)$, $(1, 2)$, $(2, 3)$, and $(3, 4)$.",
        "$f$ is continuous on $[0, 4]$, so by the IVT there's a solution of $f(x) = 2$ in each of these 4 intervals.",
        "Minimum number of solutions: $4$.",
      ],
      whyWrong: {
        2: "$3$ counts zeros of $f$ (crossings of $0$). The question asks where $f$ crosses $2$.",
      },
    },
  ],
};
