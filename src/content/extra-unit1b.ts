import type { Question } from "./types";

export const extraUnit1b: Question[] = [
  // ---------- 1.9 Connecting Multiple Representations of Limits ----------
  {
    id: "x1b-q1",
    topic: "1.9",
    prompt:
      "The graph of $f$ is a smooth curve through the point $(2, 3)$, except that at $x = 2$ there is an open dot at $(2, 3)$ and a closed dot at $(2, 5)$. Find $\\lim_{x \\to 2} f(x)$.",
    choices: ["$5$", "$3$", "$8$", "The limit does not exist"],
    answer: 1,
    hints: [
      "A limit asks where the graph is heading as $x$ gets close to $2$, not where the filled-in dot is.",
      "Follow the curve from the left and from the right toward $x = 2$. What height does it approach?",
    ],
    steps: [
      "From both sides, the curve heads toward the height $y = 3$ (the open dot).",
      "The closed dot at $(2, 5)$ only tells us $f(2) = 5$.",
      "The limit ignores the value at $x = 2$ itself.",
      "So $\\lim_{x \\to 2} f(x) = 3$.",
    ],
    whyWrong: {
      0: "$5$ is $f(2)$, the closed dot. The limit is where the curve heads, which is the open dot at height $3$.",
    },
  },
  {
    id: "x1b-q2",
    topic: "1.9",
    prompt:
      "The table gives values of $f$ near $x = 3$. Find $\\lim_{x \\to 3} \\left(f(x) + 2x\\right)$.",
    table: {
      head: ["$x$", "$2.9$", "$2.99$", "$3$", "$3.01$", "$3.1$"],
      rows: [["$f(x)$", "$4.8$", "$4.98$", "$1$", "$5.02$", "$5.2$"]],
    },
    choices: ["$11$", "$7$", "$5$", "The limit does not exist"],
    answer: 0,
    hints: [
      "Use the sum rule: the limit of a sum is the sum of the limits, if each one exists.",
      "Read $\\lim_{x \\to 3} f(x)$ from the values on both sides of $3$ (skip the value at $x = 3$ itself).",
    ],
    steps: [
      "From the table, $f(x) \\to 5$ as $x \\to 3$ from both sides.",
      "$\\lim_{x \\to 3} 2x = 6$.",
      "Sum rule: $\\lim_{x \\to 3} (f(x) + 2x) = 5 + 6 = 11$.",
      "The value $f(3) = 1$ doesn't matter for the limit.",
    ],
    whyWrong: {
      1: "That uses $f(3) = 1$, giving $1 + 6$. The limit uses what $f$ approaches near $3$, which is $5$.",
      2: "$5$ is just $\\lim f(x)$. You still need to add $\\lim 2x = 6$.",
    },
  },
  {
    id: "x1b-q3",
    topic: "1.9",
    prompt:
      "Let $g(x) = 3x - 5$. The table gives values of $f$ near $x = 1$. Find $\\lim_{x \\to 2} f(g(x))$.",
    table: {
      head: ["$x$", "$0.9$", "$0.99$", "$1$", "$1.01$", "$1.1$"],
      rows: [["$f(x)$", "$-2.3$", "$-2.03$", "$4$", "$-1.97$", "$-1.7$"]],
    },
    choices: ["$4$", "$1$", "$-2$", "The limit does not exist"],
    answer: 2,
    hints: [
      "For a composite, find the inside limit first, then see what the outside function approaches near that value.",
      "Compute $\\lim_{x \\to 2} g(x) = 3(2) - 5$. Then look at the table near that input.",
    ],
    steps: [
      "Inside: $\\lim_{x \\to 2} (3x - 5) = 1$, and $g(x) \\ne 1$ for $x$ near $2$, $x \\ne 2$.",
      "Outside: from the table, $f(u) \\to -2$ as $u \\to 1$ from both sides.",
      "So $\\lim_{x \\to 2} f(g(x)) = -2$.",
      "$f(1) = 4$ is not used, because $f$ is not continuous at $1$.",
    ],
    whyWrong: {
      0: "That's $f(g(2)) = f(1) = 4$. Since $f$ jumps at $1$, use the value $f$ approaches near $1$, which is $-2$.",
      1: "$1$ is only the inside limit. You still need to apply $f$.",
    },
  },
  {
    id: "x1b-q4",
    topic: "1.9",
    prompt:
      "The graph of $f$: for $x < 1$, it is a line rising toward an open dot at $(1, -1)$. At $x = 1$ there is a closed dot at $(1, 3)$, and for $x > 1$ the graph is a line starting at that closed dot. Let $g(x) = x^2 + 2$. Find $\\lim_{x \\to 1^-} f(x) \\cdot g(x)$.",
    choices: ["$9$", "$-1$", "The limit does not exist", "$-3$"],
    answer: 3,
    hints: [
      "Use the product rule for limits, with the left-hand limit of each factor.",
      "From the graph, $\\lim_{x \\to 1^-} f(x)$ is the height of the open dot. From the formula, $\\lim_{x \\to 1^-} g(x) = 1^2 + 2$.",
    ],
    steps: [
      "From the left, $f(x)$ heads to the open dot: $\\lim_{x \\to 1^-} f(x) = -1$.",
      "$g$ is a polynomial: $\\lim_{x \\to 1^-} g(x) = 1 + 2 = 3$.",
      "Product rule: $(-1)(3) = -3$.",
    ],
    whyWrong: {
      0: "That uses the closed dot, $f(1) = 3$, which belongs to the right side. From the left, $f$ approaches $-1$.",
      2: "The two-sided limit of $f$ doesn't exist, but this question only asks about the left side, which does exist.",
    },
  },

  // ---------- 1.10 Exploring Types of Discontinuities ----------
  {
    id: "x1b-q5",
    topic: "1.10",
    prompt:
      "The graph of $f$ has an open dot at $(1, 2)$ at the end of the left piece, and a closed dot at $(1, 4)$ where the right piece starts. What type of discontinuity does $f$ have at $x = 1$?",
    choices: ["Removable", "Jump", "Infinite", "None; $f$ is continuous at $x = 1$"],
    answer: 1,
    hints: [
      "Find the left-hand and right-hand limits from the graph and compare them.",
      "From the left, $f$ heads to height $2$. From the right, it heads to height $4$.",
    ],
    steps: [
      "$\\lim_{x \\to 1^-} f(x) = 2$ and $\\lim_{x \\to 1^+} f(x) = 4$.",
      "Both one-sided limits exist but are different numbers.",
      "That is a jump discontinuity.",
    ],
    whyWrong: {
      0: "A removable discontinuity needs the two-sided limit to exist. Here the sides head to $2$ and $4$.",
      3: "$f(1) = 4$ is defined, but the left side approaches $2$, so the graph breaks at $x = 1$.",
    },
  },
  {
    id: "x1b-q6",
    topic: "1.10",
    prompt:
      "What type of discontinuity does $f(x) = \\dfrac{x^2 + 2x - 8}{x - 2}$ have at $x = 2$?",
    choices: ["Removable", "Infinite", "Jump", "None; $f$ is continuous at $x = 2$"],
    answer: 0,
    hints: [
      "Factor the numerator and see if the factor $x - 2$ cancels.",
      "$x^2 + 2x - 8 = (x - 2)(x + 4)$.",
    ],
    steps: [
      "$f(2)$ is undefined ($\\frac{0}{0}$), so $f$ is discontinuous at $x = 2$.",
      "Factor: $\\dfrac{(x - 2)(x + 4)}{x - 2} = x + 4$ for $x \\ne 2$.",
      "$\\lim_{x \\to 2} (x + 4) = 6$, so the limit exists.",
      "The limit exists but $f(2)$ doesn't, so it's removable (a hole at $(2, 6)$).",
    ],
    whyWrong: {
      1: "The denominator is $0$ at $x = 2$, but so is the numerator. The factor cancels, so it's a hole, not an asymptote.",
    },
  },
  {
    id: "x1b-q7",
    topic: "1.10",
    prompt: "Classify the discontinuities of $r(x) = \\dfrac{x^2 + 3x}{x^2 - 9}$.",
    choices: [
      "Removable at $x = 3$; infinite at $x = -3$",
      "Infinite at both $x = 3$ and $x = -3$",
      "Removable at $x = -3$; infinite at $x = 3$",
      "Removable at $x = 0$; infinite at $x = 3$",
    ],
    answer: 2,
    hints: [
      "Factor top and bottom. A canceled factor gives a hole; a factor left in the denominator gives an asymptote.",
      "$x^2 + 3x = x(x + 3)$ and $x^2 - 9 = (x - 3)(x + 3)$.",
    ],
    steps: [
      "$r(x) = \\dfrac{x(x + 3)}{(x - 3)(x + 3)}$, undefined at $x = 3$ and $x = -3$.",
      "For $x \\ne -3$: $r(x) = \\dfrac{x}{x - 3}$.",
      "At $x = -3$: limit $= \\frac{-3}{-6} = \\frac{1}{2}$ exists, so removable.",
      "At $x = 3$: $\\frac{x}{x - 3} \\to \\frac{3}{0}$, unbounded, so infinite.",
    ],
    whyWrong: {
      0: "The factor that cancels is $x + 3$, so the hole is at $x = -3$, not $x = 3$.",
      1: "The factor $x + 3$ cancels, so $x = -3$ is a hole, not an asymptote.",
    },
  },
  {
    id: "x1b-q8",
    topic: "1.10",
    prompt: "What type of discontinuity does $f(x) = \\dfrac{|x - 4|}{x - 4}$ have at $x = 4$?",
    choices: ["Removable", "Infinite", "None; $f$ is continuous at $x = 4$", "Jump"],
    answer: 3,
    hints: [
      "Absolute value behaves differently on each side. Find the left-hand and right-hand limits separately.",
      "For $x > 4$, $|x - 4| = x - 4$. For $x < 4$, $|x - 4| = -(x - 4)$.",
    ],
    steps: [
      "For $x > 4$: $f(x) = \\dfrac{x - 4}{x - 4} = 1$, so $\\lim_{x \\to 4^+} f(x) = 1$.",
      "For $x < 4$: $f(x) = \\dfrac{-(x - 4)}{x - 4} = -1$, so $\\lim_{x \\to 4^-} f(x) = -1$.",
      "Both one-sided limits exist but differ ($-1 \\ne 1$).",
      "That is a jump discontinuity.",
    ],
    whyWrong: {
      1: "The denominator goes to $0$, but so does the numerator, and their ratio stays at $\\pm 1$. Nothing blows up.",
      0: "Removable needs the two-sided limit to exist. Here the left side is $-1$ and the right side is $1$.",
    },
  },

  // ---------- 1.11 Defining Continuity at a Point ----------
  {
    id: "x1b-q9",
    topic: "1.11",
    prompt:
      "Let $f(x) = \\begin{cases} x + 3, & x < 1 \\\\ 4, & x = 1 \\\\ x^2 + 3, & x > 1 \\end{cases}$. Is $f$ continuous at $x = 1$?",
    choices: [
      "Yes; all three conditions hold",
      "No; $f(1)$ is not defined",
      "No; $\\lim_{x \\to 1} f(x)$ does not exist",
      "No; $\\lim_{x \\to 1} f(x) \\ne f(1)$",
    ],
    answer: 0,
    hints: [
      "Check the three conditions: $f(1)$ defined, the limit exists, and the limit equals $f(1)$.",
      "Plug $x = 1$ into the left piece $x + 3$ and the right piece $x^2 + 3$.",
    ],
    steps: [
      "(1) $f(1) = 4$, so $f(1)$ is defined.",
      "(2) Left: $1 + 3 = 4$. Right: $1^2 + 3 = 4$. So $\\lim_{x \\to 1} f(x) = 4$.",
      "(3) $\\lim_{x \\to 1} f(x) = 4 = f(1)$.",
      "All three hold, so $f$ is continuous at $x = 1$.",
    ],
  },
  {
    id: "x1b-q10",
    topic: "1.11",
    prompt:
      "Let $f(x) = \\begin{cases} 2x + 1, & x < 3 \\\\ x^2 - 1, & x \\ge 3 \\end{cases}$. Which condition for continuity at $x = 3$ fails?",
    choices: [
      "$f(3)$ is not defined",
      "$\\lim_{x \\to 3} f(x) \\ne f(3)$, even though the limit exists",
      "$\\lim_{x \\to 3} f(x)$ does not exist",
      "None; $f$ is continuous at $x = 3$",
    ],
    answer: 2,
    hints: [
      "For a piecewise function, the limit at the break point exists only if the left and right limits match.",
      "Compute $\\lim_{x \\to 3^-} (2x + 1)$ and $\\lim_{x \\to 3^+} (x^2 - 1)$.",
    ],
    steps: [
      "(1) $f(3) = 3^2 - 1 = 8$, so it is defined.",
      "(2) Left: $2(3) + 1 = 7$. Right: $3^2 - 1 = 8$.",
      "$7 \\ne 8$, so $\\lim_{x \\to 3} f(x)$ does not exist.",
      "Condition (2) fails (a jump at $x = 3$).",
    ],
    whyWrong: {
      0: "$x \\ge 3$ includes $3$, so $f(3) = 8$ is defined.",
      1: "The limit doesn't exist here, because the left side heads to $7$ and the right side heads to $8$.",
    },
  },
  {
    id: "x1b-q11",
    topic: "1.11",
    prompt:
      "Let $f(x) = \\begin{cases} kx + 3, & x < 2 \\\\ x^2 + k, & x \\ge 2 \\end{cases}$. For what value of $k$ is $f$ continuous at $x = 2$?",
    choices: ["$\\frac{1}{2}$", "$1$", "$7$", "$-1$"],
    answer: 1,
    hints: [
      "For continuity at $x = 2$, the left piece and the right piece must give the same value at $x = 2$.",
      "Plug in $x = 2$: the left gives $2k + 3$ and the right gives $4 + k$. Set them equal.",
    ],
    steps: [
      "Left: $\\lim_{x \\to 2^-} (kx + 3) = 2k + 3$.",
      "Right (and $f(2)$): $2^2 + k = 4 + k$.",
      "Set equal: $2k + 3 = 4 + k$.",
      "Solve: $k = 1$.",
    ],
    whyWrong: {
      0: "The $k$ in the right piece was dropped. The right side is $4 + k$, not $4$.",
      3: "Check the algebra: $2k - k = 4 - 3$ gives $k = 1$, not $-1$.",
    },
  },
  {
    id: "x1b-q12",
    topic: "1.11",
    prompt:
      "Let $f(x) = \\begin{cases} kx^2, & x \\le 3 \\\\ 2x + k, & x > 3 \\end{cases}$. For what value of $k$ is $f$ continuous at $x = 3$?",
    choices: ["$\\frac{2}{3}$", "$3$", "$\\frac{3}{4}$", "$\\frac{3}{5}$"],
    answer: 2,
    hints: [
      "Set the left-hand limit equal to the right-hand limit at $x = 3$.",
      "Plug in $x = 3$: the left gives $k(3)^2 = 9k$ and the right gives $6 + k$.",
    ],
    steps: [
      "Left (and $f(3)$): $k(3)^2 = 9k$.",
      "Right: $\\lim_{x \\to 3^+} (2x + k) = 6 + k$.",
      "Set equal: $9k = 6 + k$.",
      "Solve: $8k = 6$, so $k = \\frac{3}{4}$.",
    ],
    whyWrong: {
      0: "The $k$ in $2x + k$ was dropped. The right side is $6 + k$, not $6$.",
      1: "This uses $3k$ instead of $k(3)^2 = 9k$ for the left piece.",
    },
  },

  // ---------- 1.12 Confirming Continuity over an Interval ----------
  {
    id: "x1b-q13",
    topic: "1.12",
    prompt: "On what set is $f(x) = \\dfrac{x + 1}{x^2 - 4}$ continuous?",
    choices: [
      "All real numbers",
      "All real numbers except $x = 2$",
      "All real numbers except $x = -1$",
      "All real numbers except $x = 2$ and $x = -2$",
    ],
    answer: 3,
    hints: [
      "A rational function is continuous everywhere it is defined.",
      "Find where the denominator $x^2 - 4$ equals $0$.",
    ],
    steps: [
      "$f$ is rational, so it is continuous on its domain.",
      "$x^2 - 4 = 0$ when $x = 2$ or $x = -2$.",
      "So $f$ is continuous for all real $x$ except $x = 2$ and $x = -2$.",
    ],
    whyWrong: {
      1: "$x^2 = 4$ has two solutions: $x = 2$ and $x = -2$.",
      2: "$x = -1$ makes the numerator $0$, which is fine. Only zeros of the denominator break continuity.",
    },
  },
  {
    id: "x1b-q14",
    topic: "1.12",
    prompt: "On what set is $f(x) = \\sqrt{5 - x}$ continuous?",
    choices: ["$(-\\infty, 5)$", "$(-\\infty, 5]$", "$[5, \\infty)$", "All real numbers"],
    answer: 1,
    hints: [
      "A square root function is continuous on its domain. Find the domain.",
      "The inside must be nonnegative: solve $5 - x \\ge 0$.",
    ],
    steps: [
      "Need $5 - x \\ge 0$, so $x \\le 5$.",
      "At the endpoint $x = 5$: $f(5) = 0$ and $\\lim_{x \\to 5^-} f(x) = 0$, so $f$ is continuous from the left there.",
      "So $f$ is continuous on $(-\\infty, 5]$.",
    ],
    whyWrong: {
      0: "$f(5) = \\sqrt{0} = 0$ is defined and matches the limit from the left, so $x = 5$ is included.",
      2: "Solving $5 - x \\ge 0$ gives $x \\le 5$. The inequality flips when you move $x$.",
    },
  },
  {
    id: "x1b-q15",
    topic: "1.12",
    prompt: "On what set is $f(x) = \\ln x + \\sqrt{4 - x}$ continuous?",
    choices: ["$[0, 4]$", "$(0, 4)$", "$(0, 4]$", "$(4, \\infty)$"],
    answer: 2,
    hints: [
      "Each piece is continuous on its own domain, so $f$ is continuous where both pieces are defined.",
      "$\\ln x$ needs $x > 0$. $\\sqrt{4 - x}$ needs $4 - x \\ge 0$.",
    ],
    steps: [
      "$\\ln x$ needs $x > 0$ (strictly).",
      "$\\sqrt{4 - x}$ needs $x \\le 4$.",
      "Both: $0 < x \\le 4$.",
      "At $x = 4$, $f$ is defined and continuous from the left, so $f$ is continuous on $(0, 4]$.",
    ],
    whyWrong: {
      0: "$\\ln 0$ is undefined. The log needs a strictly positive input, so $0$ is excluded.",
      1: "$\\sqrt{4 - 4} = 0$ is fine, and $\\ln 4$ is defined, so $x = 4$ is included.",
    },
  },
  {
    id: "x1b-q16",
    topic: "1.12",
    prompt: "Which function is continuous on the whole interval $[-1, 1]$?",
    choices: [
      "$\\dfrac{1}{x}$",
      "$\\sqrt{x}$",
      "$\\tan(2x)$",
      "$\\ln(x + 2)$",
    ],
    answer: 3,
    hints: [
      "For each function, look for a point in $[-1, 1]$ where it is undefined.",
      "Check $x = 0$ for $\\frac{1}{x}$, negative $x$ for $\\sqrt{x}$, and where $2x = \\frac{\\pi}{2}$ for $\\tan(2x)$.",
    ],
    steps: [
      "$\\frac{1}{x}$ is undefined at $x = 0$, which is in $[-1, 1]$.",
      "$\\sqrt{x}$ is undefined for $x < 0$.",
      "$\\tan(2x)$ is undefined at $x = \\frac{\\pi}{4} \\approx 0.785$, which is in $[-1, 1]$.",
      "$\\ln(x + 2)$ needs $x > -2$, and every $x$ in $[-1, 1]$ satisfies that. So it is continuous on $[-1, 1]$.",
    ],
    whyWrong: {
      2: "$\\tan(2x)$ has a vertical asymptote where $2x = \\frac{\\pi}{2}$, that is $x = \\frac{\\pi}{4} \\approx 0.785$, inside $[-1, 1]$.",
    },
  },

  // ---------- 1.13 Removing Discontinuities ----------
  {
    id: "x1b-q17",
    topic: "1.13",
    prompt:
      "Let $f(x) = \\dfrac{x^2 - 16}{x - 4}$. What value should $f(4)$ be given so that $f$ is continuous at $x = 4$?",
    choices: ["$0$", "$4$", "$8$", "No value works"],
    answer: 2,
    hints: [
      "Set $f(4)$ equal to $\\lim_{x \\to 4} f(x)$.",
      "Factor the numerator as a difference of squares: $x^2 - 16 = (x - 4)(x + 4)$.",
    ],
    steps: [
      "$\\dfrac{(x - 4)(x + 4)}{x - 4} = x + 4$ for $x \\ne 4$.",
      "$\\lim_{x \\to 4} (x + 4) = 8$.",
      "Define $f(4) = 8$.",
    ],
    whyWrong: {
      0: "The formula gives $\\frac{0}{0}$ at $4$, but the fix is the limit, not $0$.",
    },
  },
  {
    id: "x1b-q18",
    topic: "1.13",
    prompt:
      "Let $f(x) = \\dfrac{x^2 + x - 6}{x + 3}$. What value should $f(-3)$ be given so that $f$ is continuous at $x = -3$?",
    choices: ["$-5$", "$5$", "$0$", "$-1$"],
    answer: 0,
    hints: [
      "A removable discontinuity is fixed by setting the function value equal to the limit.",
      "Factor: $x^2 + x - 6 = (x + 3)(x - 2)$.",
    ],
    steps: [
      "$\\dfrac{(x + 3)(x - 2)}{x + 3} = x - 2$ for $x \\ne -3$.",
      "$\\lim_{x \\to -3} (x - 2) = -3 - 2 = -5$.",
      "Define $f(-3) = -5$.",
    ],
    whyWrong: {
      1: "After canceling, plug in $x = -3$: $-3 - 2 = -5$. Watch the sign.",
      2: "$\\frac{0}{0}$ at $x = -3$ means simplify first; it doesn't mean the value is $0$.",
    },
  },
  {
    id: "x1b-q19",
    topic: "1.13",
    prompt:
      "Let $f(x) = \\dfrac{\\sqrt{x} - 3}{x - 9}$. What value should $f(9)$ be given so that $f$ is continuous at $x = 9$?",
    choices: ["$0$", "$\\frac{1}{3}$", "$6$", "$\\frac{1}{6}$"],
    answer: 3,
    hints: [
      "Find $\\lim_{x \\to 9} f(x)$. Substitution gives $\\frac{0}{0}$, so simplify first.",
      "Multiply top and bottom by the conjugate $\\sqrt{x} + 3$, or note that $x - 9 = (\\sqrt{x} - 3)(\\sqrt{x} + 3)$.",
    ],
    steps: [
      "$x - 9 = (\\sqrt{x} - 3)(\\sqrt{x} + 3)$ for $x \\ge 0$.",
      "So $f(x) = \\dfrac{\\sqrt{x} - 3}{(\\sqrt{x} - 3)(\\sqrt{x} + 3)} = \\dfrac{1}{\\sqrt{x} + 3}$ for $x \\ne 9$.",
      "$\\lim_{x \\to 9} \\dfrac{1}{\\sqrt{x} + 3} = \\dfrac{1}{3 + 3} = \\dfrac{1}{6}$.",
      "Define $f(9) = \\frac{1}{6}$.",
    ],
    whyWrong: {
      2: "That's the denominator $\\sqrt{9} + 3 = 6$. The simplified function is $\\frac{1}{\\sqrt{x} + 3}$, so the limit is $\\frac{1}{6}$.",
    },
  },
  {
    id: "x1b-q20",
    topic: "1.13",
    prompt:
      "The function $f(x) = \\dfrac{x^2 - x - 6}{x^2 - 4x + 3}$ is discontinuous at $x = 1$ and $x = 3$. Which statement is true?",
    choices: [
      "Both discontinuities can be removed",
      "Only $x = 3$ can be removed, by defining $f(3) = \\frac{5}{2}$",
      "Only $x = 3$ can be removed, by defining $f(3) = 0$",
      "Neither discontinuity can be removed",
    ],
    answer: 1,
    hints: [
      "Factor top and bottom. Only a factor that cancels gives a removable discontinuity.",
      "$x^2 - x - 6 = (x - 3)(x + 2)$ and $x^2 - 4x + 3 = (x - 3)(x - 1)$.",
    ],
    steps: [
      "$f(x) = \\dfrac{(x - 3)(x + 2)}{(x - 3)(x - 1)} = \\dfrac{x + 2}{x - 1}$ for $x \\ne 3$.",
      "At $x = 3$: limit $= \\frac{3 + 2}{3 - 1} = \\frac{5}{2}$, so defining $f(3) = \\frac{5}{2}$ removes it.",
      "At $x = 1$: $\\frac{x + 2}{x - 1} \\to \\frac{3}{0}$, a vertical asymptote. No value can fix that.",
    ],
    whyWrong: {
      0: "At $x = 1$ the factor $x - 1$ stays in the denominator, so it's an asymptote, which can't be removed.",
      2: "The fix is the limit, $\\frac{5}{2}$, not $0$.",
    },
  },

  // ---------- 1.14 Connecting Infinite Limits and Vertical Asymptotes ----------
  {
    id: "x1b-q21",
    topic: "1.14",
    prompt: "Find $\\lim_{x \\to 1^+} \\dfrac{x + 2}{x - 1}$.",
    choices: ["$-\\infty$", "$3$", "$+\\infty$", "$0$"],
    answer: 2,
    hints: [
      "Substitution gives $\\frac{3}{0}$, so the function is unbounded. You just need the sign.",
      "Try a value just to the right of $1$, like $x = 1.1$, and check the sign of the top and bottom.",
    ],
    steps: [
      "Substitute: $\\frac{3}{0}$, so the answer is $+\\infty$ or $-\\infty$.",
      "For $x$ just above $1$: $x + 2 \\approx 3 > 0$ and $x - 1 > 0$ (tiny).",
      "Sign: $\\frac{+}{+} = +$, so the limit is $+\\infty$.",
    ],
    whyWrong: {
      0: "From the right, $x - 1$ is a small positive number, so the fraction is positive.",
      1: "$3$ is only the numerator. Dividing $3$ by a number near $0$ gives something huge.",
    },
  },
  {
    id: "x1b-q22",
    topic: "1.14",
    prompt: "Find $\\lim_{x \\to -2^-} \\dfrac{x - 1}{x + 2}$.",
    choices: ["$-\\infty$", "$1$", "$0$", "$+\\infty$"],
    answer: 3,
    hints: [
      "Substitution gives $\\frac{-3}{0}$, so the limit is $\\pm\\infty$. Check signs on the left of $-2$.",
      "Try $x = -2.1$: find the sign of $x - 1$ and the sign of $x + 2$.",
    ],
    steps: [
      "Substitute: $\\frac{-3}{0}$, so the function is unbounded.",
      "For $x$ just below $-2$ (like $-2.1$): $x - 1 \\approx -3 < 0$ and $x + 2 = -0.1 < 0$.",
      "Sign: $\\frac{-}{-} = +$, so the limit is $+\\infty$.",
    ],
    whyWrong: {
      0: "Both the numerator and the denominator are negative just left of $-2$, and a negative over a negative is positive.",
      1: "$1$ is the horizontal asymptote (the limit as $x \\to \\pm\\infty$), not the behavior near $x = -2$.",
    },
  },
  {
    id: "x1b-q23",
    topic: "1.14",
    prompt: "Which lines are vertical asymptotes of $g(x) = \\dfrac{x^2 + 2x - 3}{x^2 - x}$?",
    choices: [
      "$x = 0$ and $x = 1$",
      "$x = 0$ only",
      "$x = 1$ only",
      "$x = -3$ and $x = 1$",
    ],
    answer: 1,
    hints: [
      "Factor and cancel first. A vertical asymptote needs the denominator to be $0$ while the numerator is not.",
      "$x^2 + 2x - 3 = (x + 3)(x - 1)$ and $x^2 - x = x(x - 1)$.",
    ],
    steps: [
      "$g(x) = \\dfrac{(x + 3)(x - 1)}{x(x - 1)} = \\dfrac{x + 3}{x}$ for $x \\ne 1$.",
      "At $x = 1$: the factor cancels and the limit is $\\frac{4}{1} = 4$, so it's a hole.",
      "At $x = 0$: $\\frac{x + 3}{x} \\to \\frac{3}{0}$, unbounded.",
      "Only $x = 0$ is a vertical asymptote.",
    ],
    whyWrong: {
      0: "$x = 1$ makes the denominator $0$, but the factor $x - 1$ cancels, so it's a hole.",
      3: "$x = -3$ makes the numerator $0$, which gives a zero of $g$, not an asymptote.",
    },
  },

  // ---------- 1.15 Connecting Limits at Infinity and Horizontal Asymptotes ----------
  {
    id: "x1b-q24",
    topic: "1.15",
    prompt: "Find $\\lim_{x \\to \\infty} \\dfrac{4x^2 - 1}{2x^2 + 3x}$.",
    choices: ["$0$", "$2$", "$\\infty$", "$-\\frac{1}{3}$"],
    answer: 1,
    hints: [
      "Compare the degrees of the top and bottom.",
      "Both have degree $2$, so look at the leading coefficients $4$ and $2$.",
    ],
    steps: [
      "Top and bottom both have degree $2$.",
      "Divide everything by $x^2$: $\\dfrac{4 - \\frac{1}{x^2}}{2 + \\frac{3}{x}}$.",
      "As $x \\to \\infty$: $\\dfrac{4 - 0}{2 + 0} = 2$.",
    ],
    whyWrong: {
      3: "That's $\\frac{-1}{3}$, using the low-order terms. For $x \\to \\infty$, the highest-degree terms win.",
    },
  },
  {
    id: "x1b-q25",
    topic: "1.15",
    prompt: "Find $\\lim_{x \\to \\infty} \\dfrac{3x + 7}{x^2 - 5}$.",
    choices: ["$3$", "$\\infty$", "$-\\frac{7}{5}$", "$0$"],
    answer: 3,
    hints: [
      "Compare degrees: the top has degree $1$ and the bottom has degree $2$.",
      "Divide top and bottom by $x^2$, the highest power in the denominator.",
    ],
    steps: [
      "Degree of top ($1$) is less than degree of bottom ($2$).",
      "Divide by $x^2$: $\\dfrac{\\frac{3}{x} + \\frac{7}{x^2}}{1 - \\frac{5}{x^2}}$.",
      "As $x \\to \\infty$: $\\dfrac{0 + 0}{1 - 0} = 0$.",
    ],
    whyWrong: {
      0: "Leading coefficients only give the answer when the degrees are equal. Here the bottom grows faster, so the limit is $0$.",
    },
  },
  {
    id: "x1b-q26",
    topic: "1.15",
    prompt: "Find all horizontal asymptotes of $f(x) = \\dfrac{x^3 + 1}{2x^2 + 5}$.",
    choices: [
      "$y = \\frac{1}{2}$",
      "$y = 0$",
      "There is no horizontal asymptote",
      "$y = \\frac{1}{5}$",
    ],
    answer: 2,
    hints: [
      "Compare degrees. What happens when the top's degree is bigger than the bottom's?",
      "Divide top and bottom by $x^2$ and see what the top does as $x \\to \\pm\\infty$.",
    ],
    steps: [
      "Top degree $3$ is greater than bottom degree $2$.",
      "Dividing by $x^2$: $\\dfrac{x + \\frac{1}{x^2}}{2 + \\frac{5}{x^2}}$, which behaves like $\\frac{x}{2}$.",
      "As $x \\to \\infty$, $f \\to \\infty$; as $x \\to -\\infty$, $f \\to -\\infty$.",
      "Neither end approaches a number, so there is no horizontal asymptote.",
    ],
    whyWrong: {
      0: "$\\frac{1}{2}$ is the ratio of leading coefficients, but that rule only works when the degrees are equal.",
      1: "$y = 0$ happens when the bottom has the higher degree. Here the top does.",
    },
  },
  {
    id: "x1b-q27",
    topic: "1.15",
    prompt: "Find $\\lim_{x \\to -\\infty} \\dfrac{5x}{\\sqrt{x^2 + 1}}$.",
    choices: ["$5$", "$-5$", "$0$", "$-\\infty$"],
    answer: 1,
    hints: [
      "For large $|x|$, $\\sqrt{x^2 + 1}$ behaves like $\\sqrt{x^2} = |x|$. What is $|x|$ when $x$ is negative?",
      "Divide top and bottom by $|x|$, using $|x| = -x$ since $x \\to -\\infty$.",
    ],
    steps: [
      "Bottom: $\\dfrac{\\sqrt{x^2 + 1}}{|x|} = \\sqrt{1 + \\frac{1}{x^2}} \\to 1$.",
      "Top: since $x < 0$, $|x| = -x$, so $\\dfrac{5x}{-x} = -5$.",
      "So the limit is $\\dfrac{-5}{1} = -5$.",
    ],
    whyWrong: {
      0: "That's the limit as $x \\to +\\infty$. For negative $x$, $\\sqrt{x^2} = -x$, which flips the sign.",
    },
  },

  // ---------- 1.16 Working with the Intermediate Value Theorem (IVT) ----------
  {
    id: "x1b-q28",
    topic: "1.16",
    prompt:
      "Let $f(x) = x^3 + 2x - 5$. Then $f(1) = -2$ and $f(2) = 7$. Which statement does the Intermediate Value Theorem guarantee?",
    choices: [
      "$f(1.5) = 0$",
      "$f(c) = -3$ for some $c$ in $(1, 2)$",
      "$f(c) = 8$ for some $c$ in $(1, 2)$",
      "$f(c) = 0$ for some $c$ in $(1, 2)$",
    ],
    answer: 3,
    hints: [
      "$f$ is a polynomial, so it's continuous on $[1, 2]$. The IVT guarantees every value between $f(1)$ and $f(2)$.",
      "Which of the listed values lies between $-2$ and $7$? Also, does the IVT tell you exactly where?",
    ],
    steps: [
      "$f$ is a polynomial, so it is continuous on $[1, 2]$.",
      "$f(1) = -2$ and $f(2) = 7$, so every value between $-2$ and $7$ is hit somewhere in $(1, 2)$.",
      "$0$ is between $-2$ and $7$, so $f(c) = 0$ for some $c$ in $(1, 2)$.",
      "$-3$ and $8$ are outside that range, and the IVT never says exactly where $c$ is.",
    ],
    whyWrong: {
      0: "The IVT says a $c$ exists but not where. Nothing guarantees it's the midpoint.",
      2: "$8$ is not between $f(1) = -2$ and $f(2) = 7$, so the IVT says nothing about it.",
    },
  },
  {
    id: "x1b-q29",
    topic: "1.16",
    prompt:
      "The function $g$ is continuous on $[0, 3]$ and has the values in the table. What is the minimum number of zeros of $g$ on $[0, 3]$?",
    table: {
      head: ["$x$", "$0$", "$1$", "$2$", "$3$"],
      rows: [["$g(x)$", "$3$", "$-1$", "$2$", "$5$"]],
    },
    choices: ["$1$", "$2$", "$3$", "$0$"],
    answer: 1,
    hints: [
      "By the IVT, each sign change between neighboring $x$-values guarantees a zero in between.",
      "Mark each value as positive or negative, then count the sign changes.",
    ],
    steps: [
      "Signs: $3$ (+), $-1$ (−), $2$ (+), $5$ (+).",
      "Sign changes on $(0, 1)$ and on $(1, 2)$.",
      "$g$ is continuous on $[0, 3]$, so by the IVT there's a zero in each of those intervals.",
      "Minimum number of zeros: $2$.",
    ],
    whyWrong: {
      0: "Comparing only the endpoints ($3$ and $5$) misses the dip below zero in the middle. Check every neighboring pair.",
    },
  },
  {
    id: "x1b-q30",
    topic: "1.16",
    prompt:
      "The function $f$ is continuous on $[2, 6]$ with $f(2) = -4$ and $f(6) = 10$. Which statement must be true?",
    choices: [
      "$f(4) = 3$",
      "$f(c) = 12$ for some $c$ in $(2, 6)$",
      "$f(c) = 7$ for some $c$ in $(2, 6)$",
      "$f(c) = -5$ for some $c$ in $(2, 6)$",
    ],
    answer: 2,
    hints: [
      "Since $f$ is continuous on $[2, 6]$, the IVT applies: any value between $f(2)$ and $f(6)$ is hit.",
      "Check which value is between $-4$ and $10$, and remember the IVT doesn't say where.",
    ],
    steps: [
      "$f$ is continuous on $[2, 6]$, with $f(2) = -4$ and $f(6) = 10$.",
      "$7$ is between $-4$ and $10$.",
      "By the IVT, $f(c) = 7$ for some $c$ in $(2, 6)$.",
      "$12$ and $-5$ are outside $[-4, 10]$, and $f(4) = 3$ assumes $f$ is a straight line, which we don't know.",
    ],
    whyWrong: {
      0: "$3$ is the average of $-4$ and $10$, but $f$ doesn't have to be linear. The IVT never pins down where a value happens.",
    },
  },
];
