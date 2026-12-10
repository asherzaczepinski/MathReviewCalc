import type { Question } from "./types";

export const extraUnit1a: Question[] = [
  // ---------- 1.1 ----------
  {
    id: "x1a-q1",
    topic: "1.1",
    prompt: "What is the average rate of change of $f(x) = x^3$ on the interval $[0, 2]$?",
    choices: ["$8$", "$4$", "$12$", "$2$"],
    answer: 1,
    hints: [
      "Average rate of change is the slope of the secant line: change in $f$ divided by change in $x$.",
      "Compute $f(2)$ and $f(0)$, then use $\\dfrac{f(2) - f(0)}{2 - 0}$.",
    ],
    steps: [
      "$f(2) = 2^3 = 8$.",
      "$f(0) = 0^3 = 0$.",
      "Average rate $= \\dfrac{8 - 0}{2 - 0} = \\dfrac{8}{2} = 4$.",
    ],
    whyWrong: {
      0: "$8$ is the change in $f$. A rate also divides by the change in $x$, which is $2$.",
      2: "$12$ is the instantaneous rate at $x = 2$ (the tangent slope), not the average over $[0, 2]$.",
    },
  },
  {
    id: "x1a-q2",
    topic: "1.1",
    prompt:
      "The temperature of a cup of soup, in degrees, is shown at a few times $t$ in minutes. What is the average rate of change of the temperature on $4 \\le t \\le 10$?",
    table: {
      head: ["$t$ (min)", "$0$", "$4$", "$10$"],
      rows: [["$T(t)$ (degrees)", "$40$", "$52$", "$70$"]],
    },
    choices: [
      "$18$ degrees per minute",
      "$7$ degrees per minute",
      "$\\frac{1}{3}$ degree per minute",
      "$3$ degrees per minute",
    ],
    answer: 3,
    hints: [
      "Average rate of change = (change in temperature) divided by (change in time).",
      "Use the two endpoints: $\\dfrac{T(10) - T(4)}{10 - 4}$.",
    ],
    steps: [
      "Change in temperature: $T(10) - T(4) = 70 - 52 = 18$ degrees.",
      "Change in time: $10 - 4 = 6$ minutes.",
      "Average rate $= \\dfrac{18}{6} = 3$ degrees per minute.",
    ],
    whyWrong: {
      0: "$18$ is the total change in temperature. Divide by the $6$ minutes it took.",
      2: "This is the fraction upside down. Put the change in $T$ on top and the change in $t$ on the bottom.",
    },
  },
  {
    id: "x1a-q3",
    topic: "1.1",
    prompt:
      "A particle's position is $s(t) = t^2 + t$. Its average velocity on $[3, 3 + h]$ simplifies to $7 + h$. What is its instantaneous velocity at $t = 3$?",
    choices: ["$12$", "$6$", "$7$", "$0$"],
    answer: 2,
    hints: [
      "Instantaneous velocity is what the average velocity approaches as the interval shrinks, that is, as $h \\to 0$.",
      "Find $\\lim_{h \\to 0} (7 + h)$.",
    ],
    steps: [
      "Average velocity on $[3, 3+h]$: $\\dfrac{s(3+h) - s(3)}{h} = \\dfrac{(3+h)^2 + (3+h) - 12}{h}$.",
      "Expand: $\\dfrac{9 + 6h + h^2 + 3 + h - 12}{h} = \\dfrac{7h + h^2}{h} = 7 + h$.",
      "Let the interval shrink: as $h \\to 0$, $7 + h \\to 7$.",
      "So the instantaneous velocity at $t = 3$ is $7$.",
    ],
    whyWrong: {
      0: "$12$ is the position $s(3)$, not a velocity. Velocity is a rate of change of position.",
      1: "$6$ comes from only the $t^2$ part. The $+t$ term adds $1$ more to the rate.",
    },
  },
  {
    id: "x1a-q4",
    topic: "1.1",
    prompt:
      "Let $f(x) = 3x^2 - x$. Use $\\lim_{h \\to 0} \\dfrac{f(1 + h) - f(1)}{h}$ to find the instantaneous rate of change of $f$ at $x = 1$.",
    choices: ["$5$", "$2$", "$6$", "$0$"],
    answer: 0,
    hints: [
      "This limit is the slope of the tangent line at $x = 1$. Build the difference quotient, simplify, then let $h \\to 0$.",
      "First find $f(1) = 2$ and expand $f(1 + h) = 3(1 + h)^2 - (1 + h)$.",
    ],
    steps: [
      "$f(1) = 3 - 1 = 2$.",
      "$f(1+h) = 3(1 + 2h + h^2) - 1 - h = 2 + 5h + 3h^2$.",
      "$\\dfrac{f(1+h) - f(1)}{h} = \\dfrac{5h + 3h^2}{h} = 5 + 3h$.",
      "As $h \\to 0$, $5 + 3h \\to 5$.",
    ],
    whyWrong: {
      1: "$2$ is the function value $f(1)$, not the rate of change at $x = 1$.",
      2: "$6$ leaves out the $-x$ term. It changes the rate by $-1$, giving $5$.",
      3: "Plugging $h = 0$ before simplifying gives $\\frac{0}{0}$, not $0$. Cancel the $h$ first.",
    },
  },

  // ---------- 1.2 ----------
  {
    id: "x1a-q5",
    topic: "1.2",
    prompt:
      "Let $f(x) = \\begin{cases} x + 4, & x < 2 \\\\ x^2, & x \\ge 2 \\end{cases}$. What is $\\lim_{x \\to 2^-} f(x)$?",
    choices: ["$4$", "$6$", "The limit does not exist", "$5$"],
    answer: 1,
    hints: [
      "$x \\to 2^-$ means $x$ approaches $2$ from the left, so only values with $x < 2$ matter.",
      "For $x < 2$ the formula is $x + 4$. What does that approach as $x \\to 2$?",
    ],
    steps: [
      "From the left, $x < 2$, so $f(x) = x + 4$.",
      "$\\lim_{x \\to 2^-} (x + 4) = 2 + 4 = 6$.",
      "(The right-hand limit is $4$, but the question only asks about the left.)",
    ],
    whyWrong: {
      0: "$4$ comes from the $x^2$ piece, which is for $x \\ge 2$. A left-hand limit uses the piece for $x < 2$.",
      2: "The two-sided limit does not exist, but a one-sided limit only needs one side. The left side heads to $6$.",
    },
  },
  {
    id: "x1a-q6",
    topic: "1.2",
    prompt:
      "Suppose $\\lim_{x \\to 4^-} f(x) = 2$, $\\lim_{x \\to 4^+} f(x) = 2$, and $f(4) = 6$. Which statement is true?",
    choices: [
      "$\\lim_{x \\to 4} f(x) = 6$",
      "$\\lim_{x \\to 4} f(x)$ does not exist",
      "$\\lim_{x \\to 4} f(x) = 4$",
      "$\\lim_{x \\to 4} f(x) = 2$",
    ],
    answer: 3,
    hints: [
      "A two-sided limit exists when the left and right limits are the same number.",
      "Compare the two one-sided limits. Does $f(4)$ play any role in the limit?",
    ],
    steps: [
      "Left limit $= 2$ and right limit $= 2$.",
      "They match, so $\\lim_{x \\to 4} f(x) = 2$.",
      "$f(4) = 6$ is the value at $x = 4$, which a limit ignores.",
    ],
    whyWrong: {
      0: "$6$ is $f(4)$. The limit is about values near $4$, not at $4$.",
      1: "Both one-sided limits equal $2$, so the limit exists. A different value at $x = 4$ doesn't change that.",
      2: "$4$ is the average of $2$ and $6$. Limits don't average anything; the sides both head to $2$.",
    },
  },
  {
    id: "x1a-q7",
    topic: "1.2",
    prompt: "Find $\\lim_{x \\to -2^-} \\dfrac{x + 2}{|x + 2|}$.",
    choices: ["$-1$", "$1$", "$0$", "The limit does not exist"],
    answer: 0,
    hints: [
      "Rewrite $|x + 2|$ without the absolute value. Its form depends on whether $x + 2$ is positive or negative.",
      "For $x < -2$, $x + 2$ is negative, so $|x + 2| = -(x + 2)$.",
    ],
    steps: [
      "From the left, $x < -2$, so $x + 2 < 0$.",
      "Then $|x + 2| = -(x + 2)$.",
      "$\\dfrac{x + 2}{-(x + 2)} = -1$ for every $x < -2$.",
      "So $\\lim_{x \\to -2^-} \\dfrac{x + 2}{|x + 2|} = -1$.",
    ],
    whyWrong: {
      1: "$1$ is the right-hand limit. For $x < -2$ the absolute value flips the sign, giving $-1$.",
      3: "The two-sided limit does not exist, but this one-sided limit does: it is $-1$.",
    },
  },
  {
    id: "x1a-q8",
    topic: "1.2",
    prompt: "Find $\\lim_{x \\to 1} \\dfrac{x^2 - x}{|x - 1|}$.",
    choices: ["$1$", "$-1$", "$0$", "The limit does not exist"],
    answer: 3,
    hints: [
      "There's an absolute value, so find the left and right limits separately.",
      "Factor the top as $x(x - 1)$. For $x > 1$, $|x - 1| = x - 1$; for $x < 1$, $|x - 1| = -(x - 1)$.",
    ],
    steps: [
      "Factor: $\\dfrac{x(x - 1)}{|x - 1|}$.",
      "Right ($x > 1$): $\\dfrac{x(x - 1)}{x - 1} = x \\to 1$.",
      "Left ($x < 1$): $\\dfrac{x(x - 1)}{-(x - 1)} = -x \\to -1$.",
      "$1 \\ne -1$, so the two-sided limit does not exist.",
    ],
    whyWrong: {
      0: "$1$ is only the right-hand limit. From the left the expression heads to $-1$.",
      2: "Substitution gives $\\frac{0}{0}$, which is not $0$. Check each side.",
    },
  },

  // ---------- 1.3 ----------
  {
    id: "x1a-q9",
    topic: "1.3",
    prompt:
      "For $x < 2$, the graph of $f$ is the line $y = 2x - 1$, ending at an open circle at $(2, 3)$. For $x > 2$, the graph is the line $y = 7 - 2x$, starting at the same open circle at $(2, 3)$. There is a filled dot at $(2, 1)$. What is $\\lim_{x \\to 2} f(x)$?",
    choices: ["$1$", "$3$", "The limit does not exist", "$2$"],
    answer: 1,
    hints: [
      "Trace the graph toward $x = 2$ from the left and from the right. Where is it heading?",
      "Both pieces head to the open circle at $(2, 3)$. The filled dot is the function value, not the limit.",
    ],
    steps: [
      "From the left, the line heads to the open circle at height $3$.",
      "From the right, the line also heads to height $3$.",
      "Both sides agree, so $\\lim_{x \\to 2} f(x) = 3$.",
      "The filled dot just says $f(2) = 1$.",
    ],
    whyWrong: {
      0: "$1$ is $f(2)$, the filled dot. The curve heads toward height $3$ from both sides.",
      2: "The left and right sides head to the same height, so the limit exists. A hole doesn't stop a limit.",
    },
  },
  {
    id: "x1a-q10",
    topic: "1.3",
    prompt:
      "For $x \\le -1$, the graph of $f$ is the curve $y = x^2$, ending at a filled dot at $(-1, 1)$. For $x > -1$, the graph is the line $y = x + 3$, starting at an open circle at $(-1, 2)$. What is $\\lim_{x \\to -1^+} f(x)$?",
    choices: ["$1$", "The limit does not exist", "$2$", "$\\frac{3}{2}$"],
    answer: 2,
    hints: [
      "$x \\to -1^+$ means come in from the right, so only look at the piece for $x > -1$.",
      "The right piece starts at an open circle. What height is that circle at?",
    ],
    steps: [
      "From the right, the graph is $y = x + 3$.",
      "It heads toward the open circle at $(-1, 2)$.",
      "So $\\lim_{x \\to -1^+} f(x) = 2$.",
    ],
    whyWrong: {
      0: "$1$ is $f(-1)$ and also the left-hand limit. The question asks about the right side.",
      1: "The two-sided limit doesn't exist ($1 \\ne 2$), but the right-hand limit does: it's $2$.",
    },
  },
  {
    id: "x1a-q11",
    topic: "1.3",
    prompt:
      "For $x < 0$, the graph of $g$ is the line $y = -x$, ending at an open circle at $(0, 0)$. For $x > 0$, the graph is the curve $y = x^2$, starting at the same open circle at $(0, 0)$. There is no point on the graph at $x = 0$. Which statement is true?",
    choices: [
      "$\\lim_{x \\to 0} g(x)$ does not exist because $g(0)$ is undefined",
      "$\\lim_{x \\to 0} g(x) = 0$",
      "$\\lim_{x \\to 0} g(x) = 1$",
      "Only the right-hand limit exists at $x = 0$",
    ],
    answer: 1,
    hints: [
      "A limit only cares where the graph is heading, not whether there is a point at $x = 0$.",
      "Trace each piece toward $x = 0$. What height does each one approach?",
    ],
    steps: [
      "From the left, $y = -x$ heads to height $0$.",
      "From the right, $y = x^2$ heads to height $0$.",
      "Both sides agree, so $\\lim_{x \\to 0} g(x) = 0$.",
      "$g(0)$ being undefined doesn't matter for the limit.",
    ],
    whyWrong: {
      0: "A limit can exist even when the function is undefined at that point. Both sides head to $0$.",
    },
  },
  {
    id: "x1a-q12",
    topic: "1.3",
    prompt:
      "For $x < 1$, the graph of $f$ is the line $y = x + 2$, ending at an open circle at $(1, 3)$. For $x \\ge 1$, the graph is the line $y = 5 - x$, starting at a filled dot at $(1, 4)$. What is $\\lim_{x \\to 1^-} f(x) + f(1)$?",
    choices: ["$6$", "$8$", "The value does not exist", "$7$"],
    answer: 3,
    hints: [
      "Find the two numbers separately: the left-hand limit (where the left piece is heading) and $f(1)$ (the filled dot).",
      "The left piece heads to the open circle at height $3$. Which point is filled at $x = 1$?",
    ],
    steps: [
      "Left-hand limit: the line $y = x + 2$ heads to the open circle at height $3$, so $\\lim_{x \\to 1^-} f(x) = 3$.",
      "Function value: the filled dot is at $(1, 4)$, so $f(1) = 4$.",
      "Sum: $3 + 4 = 7$.",
    ],
    whyWrong: {
      0: "This uses $3$ for $f(1)$. The open circle at $(1, 3)$ is not on the graph; the filled dot at $(1, 4)$ is.",
      1: "This uses $4$ for the left-hand limit. From the left the line heads to height $3$.",
      2: "The two-sided limit doesn't exist, but this only uses the left-hand limit, which does exist.",
    },
  },

  // ---------- 1.4 ----------
  {
    id: "x1a-q13",
    topic: "1.4",
    prompt: "Use the table of values of $f$ to estimate $\\lim_{x \\to 1} f(x)$.",
    table: {
      head: ["$x$", "$0.9$", "$0.99$", "$0.999$", "$1.001$", "$1.01$", "$1.1$"],
      rows: [["$f(x)$", "$2.71$", "$2.9701$", "$2.997001$", "$3.003001$", "$3.0301$", "$3.31$"]],
    },
    choices: ["$1$", "$2.997$", "$3$", "The limit does not exist"],
    answer: 2,
    hints: [
      "Look at the trend as $x$ gets closer to $1$ from each side.",
      "What number are the left values $2.71, 2.9701, 2.997001$ closing in on? And the right values?",
    ],
    steps: [
      "From the left: $2.71 \\to 2.9701 \\to 2.997001$, heading toward $3$.",
      "From the right: $3.31 \\to 3.0301 \\to 3.003001$, also heading toward $3$.",
      "Both sides agree, so $\\lim_{x \\to 1} f(x) \\approx 3$.",
    ],
    whyWrong: {
      0: "$1$ is the $x$-value being approached, not the value $f(x)$ approaches.",
      1: "$2.997$ is just one table entry. The limit is the number the entries are heading toward.",
    },
  },
  {
    id: "x1a-q14",
    topic: "1.4",
    prompt: "Based on the table, what is the best conclusion about $\\lim_{x \\to 4} f(x)$?",
    table: {
      head: ["$x$", "$3.9$", "$3.99$", "$3.999$", "$4.001$", "$4.01$", "$4.1$"],
      rows: [["$f(x)$", "$1.9$", "$1.99$", "$1.999$", "$5.001$", "$5.01$", "$5.1$"]],
    },
    choices: [
      "$\\lim_{x \\to 4} f(x) = 2$",
      "$\\lim_{x \\to 4} f(x) = 5$",
      "$\\lim_{x \\to 4} f(x)$ does not exist",
      "$\\lim_{x \\to 4} f(x) = 3.5$",
    ],
    answer: 2,
    hints: [
      "Read the left side and the right side of the table separately.",
      "The left values head toward $2$. Where do the right values head? Are those the same?",
    ],
    steps: [
      "From the left: $1.9 \\to 1.99 \\to 1.999$, heading toward $2$.",
      "From the right: $5.1 \\to 5.01 \\to 5.001$, heading toward $5$.",
      "$2 \\ne 5$, so the one-sided limits disagree.",
      "So $\\lim_{x \\to 4} f(x)$ does not exist.",
    ],
    whyWrong: {
      0: "$2$ is only the left-hand limit. The right side heads to $5$.",
      3: "$3.5$ averages the two sides. When the sides disagree, the limit does not exist.",
    },
  },
  {
    id: "x1a-q15",
    topic: "1.4",
    prompt: "Use the table to estimate $\\lim_{x \\to 0} \\dfrac{\\sin(3x)}{x}$.",
    table: {
      head: ["$x$", "$-0.1$", "$-0.01$", "$0.01$", "$0.1$"],
      rows: [["$\\frac{\\sin(3x)}{x}$", "$2.95520$", "$2.99955$", "$2.99955$", "$2.95520$"]],
    },
    choices: ["$1$", "$3$", "$2.9552$", "$0$"],
    answer: 1,
    hints: [
      "There's no entry at $x = 0$ (the formula gives $\\frac{0}{0}$ there). Use the trend from both sides.",
      "As $x$ moves from $\\pm 0.1$ to $\\pm 0.01$, the values go from $2.95520$ to $2.99955$. What are they approaching?",
    ],
    steps: [
      "Left side: $2.95520 \\to 2.99955$ as $x$ goes $-0.1 \\to -0.01$.",
      "Right side: $2.95520 \\to 2.99955$ as $x$ goes $0.1 \\to 0.01$.",
      "Both sides close in on $3$.",
      "So $\\lim_{x \\to 0} \\dfrac{\\sin(3x)}{x} \\approx 3$.",
    ],
    whyWrong: {
      0: "$1$ is $\\lim_{x \\to 0} \\frac{\\sin x}{x}$. With $\\sin(3x)$ the table clearly heads toward $3$.",
      3: "Plugging in $x = 0$ gives $\\frac{0}{0}$, not $0$. The table shows values near $3$.",
    },
  },
  {
    id: "x1a-q16",
    topic: "1.4",
    prompt: "Based on the table, which best describes $f(x)$ as $x \\to 2$?",
    table: {
      head: ["$x$", "$1.9$", "$1.99$", "$2.01$", "$2.1$"],
      rows: [["$f(x)$", "$100$", "$10000$", "$10000$", "$100$"]],
    },
    choices: [
      "$\\lim_{x \\to 2} f(x) = 10000$",
      "$f(x)$ increases without bound, so $\\lim_{x \\to 2} f(x) = \\infty$",
      "$\\lim_{x \\to 2} f(x) = 0$",
      "$\\lim_{x \\to 2} f(x) = 100$",
    ],
    answer: 1,
    hints: [
      "Watch what happens to the values as $x$ gets closer to $2$. Are they settling down or growing?",
      "Going from $1.9$ to $1.99$, the values jump from $100$ to $10000$. Same on the right side.",
    ],
    steps: [
      "As $x$ moves closer to $2$ from either side, $f(x)$ jumps from $100$ to $10000$.",
      "The values keep getting larger, not closing in on a number.",
      "Both sides grow without bound in the positive direction.",
      "So $\\lim_{x \\to 2} f(x) = \\infty$ (unbounded; not a finite limit).",
    ],
    whyWrong: {
      0: "$10000$ is just the largest entry shown. Closer to $2$ the values keep growing past it.",
    },
  },

  // ---------- 1.5 ----------
  {
    id: "x1a-q17",
    topic: "1.5",
    prompt:
      "Given $\\lim_{x \\to 2} f(x) = 5$ and $\\lim_{x \\to 2} g(x) = 3$, find $\\lim_{x \\to 2} [2f(x) - g(x)]$.",
    choices: ["$13$", "$2$", "$7$", "$4$"],
    answer: 2,
    hints: [
      "Limit laws: a limit of a difference is the difference of limits, and constants pull out.",
      "Replace $f$ with $5$ and $g$ with $3$: $2(5) - 3$.",
    ],
    steps: [
      "$\\lim [2f(x) - g(x)] = 2\\lim f(x) - \\lim g(x)$.",
      "$= 2(5) - 3$.",
      "$= 10 - 3 = 7$.",
    ],
    whyWrong: {
      0: "This adds $g$ instead of subtracting it: $10 + 3 = 13$.",
      3: "This multiplies the $2$ by both terms: $2(5 - 3) = 4$. The $2$ only multiplies $f$.",
    },
  },
  {
    id: "x1a-q18",
    topic: "1.5",
    prompt: "Find $\\lim_{x \\to -1} (x^3 - 2x^2 + 4)$.",
    choices: ["$5$", "$1$", "$3$", "$7$"],
    answer: 1,
    hints: [
      "Polynomials are continuous, so you can just substitute $x = -1$.",
      "Wrap the $-1$ in parentheses: $(-1)^3 - 2(-1)^2 + 4$.",
    ],
    steps: [
      "Substitute: $(-1)^3 - 2(-1)^2 + 4$.",
      "$(-1)^3 = -1$ and $(-1)^2 = 1$.",
      "$-1 - 2(1) + 4 = -1 - 2 + 4 = 1$.",
    ],
    whyWrong: {
      0: "This treats $(-1)^2$ as $-1$. Squaring a negative gives a positive: $(-1)^2 = 1$.",
      2: "This treats $(-1)^3$ as $+1$. An odd power of a negative stays negative.",
    },
  },
  {
    id: "x1a-q19",
    topic: "1.5",
    prompt:
      "Given $\\lim_{x \\to 1} f(x) = -3$ and $\\lim_{x \\to 1} g(x) = 2$, find $\\lim_{x \\to 1} \\left(f(x)g(x) + [g(x)]^3\\right)$.",
    choices: ["$-14$", "$0$", "$14$", "$2$"],
    answer: 3,
    hints: [
      "Use the product law and the power law: replace each function by its limit.",
      "Substitute with parentheses: $(-3)(2) + (2)^3$.",
    ],
    steps: [
      "Product: $\\lim f \\cdot \\lim g = (-3)(2) = -6$.",
      "Power: $[\\lim g]^3 = 2^3 = 8$.",
      "Sum: $-6 + 8 = 2$.",
    ],
    whyWrong: {
      1: "This treats $[g(x)]^3$ as $3g(x)$, giving $-6 + 6$. Cubing $2$ gives $8$.",
      2: "Sign slip: $(-3)(2) = -6$, not $+6$.",
    },
  },
  {
    id: "x1a-q20",
    topic: "1.5",
    prompt:
      "Given $\\lim_{x \\to 3} f(x) = 10$ and $\\lim_{x \\to 3} g(x) = 3$, find $\\lim_{x \\to 3} \\sqrt{f(x) - 2g(x)}$.",
    choices: ["$4$", "$2$", "$\\sqrt{7}$", "$\\sqrt{10} - \\sqrt{6}$"],
    answer: 1,
    hints: [
      "Find the limit of the inside first. The square root is continuous there, so you can apply it afterward.",
      "Inside: $10 - 2(3)$. Then take the square root of that.",
    ],
    steps: [
      "Inside limit: $\\lim [f(x) - 2g(x)] = 10 - 2(3) = 4$.",
      "$\\sqrt{\\ }$ is continuous at $4$, so the root passes through the limit.",
      "Limit $= \\sqrt{4} = 2$.",
    ],
    whyWrong: {
      0: "$4$ is the inside limit. You still need to take the square root.",
      2: "This forgets the $2$ in front of $g$: $10 - 3 = 7$. It should be $10 - 2(3) = 4$.",
      3: "A square root doesn't split over subtraction: $\\sqrt{a - b} \\ne \\sqrt{a} - \\sqrt{b}$.",
    },
  },

  // ---------- 1.6 ----------
  {
    id: "x1a-q21",
    topic: "1.6",
    prompt: "Find $\\lim_{x \\to -3} \\dfrac{x^2 + 5x + 6}{x + 3}$.",
    choices: ["$0$", "The limit does not exist", "$1$", "$-1$"],
    answer: 3,
    hints: [
      "Substitution gives $\\frac{0}{0}$, so simplify first.",
      "Factor the numerator. One factor should be $x + 3$.",
    ],
    steps: [
      "Substitute: $\\dfrac{9 - 15 + 6}{0} = \\dfrac{0}{0}$.",
      "Factor: $\\dfrac{(x + 2)(x + 3)}{x + 3}$.",
      "Cancel $x + 3$: $x + 2$.",
      "Substitute $x = -3$: $-3 + 2 = -1$.",
    ],
    whyWrong: {
      0: "$\\frac{0}{0}$ is indeterminate, not $0$. Factor and cancel first.",
      1: "$\\frac{0}{0}$ doesn't mean the limit fails to exist. After canceling it's a regular number.",
      2: "Sign slip: $-3 + 2 = -1$, not $1$.",
    },
  },
  {
    id: "x1a-q22",
    topic: "1.6",
    prompt: "Find $\\lim_{x \\to 9} \\dfrac{\\sqrt{x} - 3}{x - 9}$.",
    choices: ["$\\frac{1}{6}$", "$\\frac{1}{3}$", "$0$", "$6$"],
    answer: 0,
    hints: [
      "Substitution gives $\\frac{0}{0}$ and there's a square root. Try the conjugate.",
      "Multiply top and bottom by $\\sqrt{x} + 3$. The top becomes $x - 9$.",
    ],
    steps: [
      "Substitute: $\\dfrac{3 - 3}{0} = \\dfrac{0}{0}$.",
      "Multiply by the conjugate: $\\dfrac{(\\sqrt{x} - 3)(\\sqrt{x} + 3)}{(x - 9)(\\sqrt{x} + 3)} = \\dfrac{x - 9}{(x - 9)(\\sqrt{x} + 3)}$.",
      "Cancel $x - 9$: $\\dfrac{1}{\\sqrt{x} + 3}$.",
      "Substitute $x = 9$: $\\dfrac{1}{3 + 3} = \\dfrac{1}{6}$.",
    ],
    whyWrong: {
      1: "This drops the $+3$ in the denominator. After canceling you have $\\frac{1}{\\sqrt{x} + 3}$, which gives $\\frac{1}{6}$.",
      3: "This is the reciprocal. The $\\sqrt{x} + 3$ ends up in the denominator.",
    },
  },
  {
    id: "x1a-q23",
    topic: "1.6",
    prompt: "Find $\\lim_{x \\to 0} \\dfrac{\\sin(4x)}{2x}$.",
    choices: ["$1$", "$4$", "$2$", "$\\frac{1}{2}$"],
    answer: 2,
    hints: [
      "Use $\\lim_{u \\to 0} \\dfrac{\\sin u}{u} = 1$. You need the bottom to match the inside of $\\sin$.",
      "Write $\\dfrac{\\sin(4x)}{2x} = 2 \\cdot \\dfrac{\\sin(4x)}{4x}$.",
    ],
    steps: [
      "Substitute: $\\dfrac{\\sin 0}{0} = \\dfrac{0}{0}$.",
      "Make the denominator match: $\\dfrac{\\sin(4x)}{2x} = 2 \\cdot \\dfrac{\\sin(4x)}{4x}$.",
      "As $x \\to 0$, $4x \\to 0$, so $\\dfrac{\\sin(4x)}{4x} \\to 1$.",
      "Limit $= 2 \\cdot 1 = 2$.",
    ],
    whyWrong: {
      0: "$\\frac{\\sin u}{u} \\to 1$ only when the bottom matches the inside of $\\sin$. Here it's $4x$ over $2x$, so a factor of $2$ is left.",
      1: "This ignores the $2$ in the denominator. $\\frac{4}{2} = 2$.",
    },
  },

  // ---------- 1.7 ----------
  {
    id: "x1a-q24",
    topic: "1.7",
    prompt: "Find $\\lim_{x \\to 1} \\dfrac{x^2 + 3}{x + 1}$.",
    choices: ["$4$", "$0$", "The limit does not exist", "$2$"],
    answer: 3,
    hints: [
      "Always try direct substitution first.",
      "Plug in $x = 1$. Is the denominator $0$?",
    ],
    steps: [
      "Substitute: $\\dfrac{1 + 3}{1 + 1} = \\dfrac{4}{2}$.",
      "The denominator isn't $0$, so this is the limit.",
      "Limit $= 2$.",
    ],
    whyWrong: {
      0: "$4$ is just the numerator. Divide by the denominator $1 + 1 = 2$.",
      1: "Substitution gives a real number here, not $\\frac{0}{0}$. No extra work is needed.",
    },
  },
  {
    id: "x1a-q25",
    topic: "1.7",
    prompt: "Find $\\lim_{x \\to 3^-} \\dfrac{x + 2}{x - 3}$.",
    choices: ["$+\\infty$", "$-\\infty$", "$0$", "$5$"],
    answer: 1,
    hints: [
      "Substitution gives $\\frac{5}{0}$, a nonzero number over $0$, so the function is unbounded. You need the sign.",
      "Test a value just left of $3$, like $x = 2.9$. What are the signs of the top and bottom?",
    ],
    steps: [
      "Substitute: $\\dfrac{5}{0}$, so the function is unbounded near $3$.",
      "Left of $3$ (try $x = 2.9$): numerator $4.9 > 0$, denominator $-0.1 < 0$.",
      "Positive over a tiny negative is a huge negative number.",
      "So $\\lim_{x \\to 3^-} \\dfrac{x + 2}{x - 3} = -\\infty$.",
    ],
    whyWrong: {
      0: "That's the right-hand side. Just left of $3$, $x - 3$ is negative, so the quotient is negative.",
      2: "A nonzero number over something near $0$ gets huge, not small.",
    },
  },
  {
    id: "x1a-q26",
    topic: "1.7",
    prompt: "Find $\\lim_{x \\to 1} \\dfrac{x^2 - 1}{x^2 - 3x + 2}$.",
    choices: ["$2$", "$-2$", "$0$", "The limit does not exist"],
    answer: 1,
    hints: [
      "Substitute first. You get $\\frac{0}{0}$, which tells you to factor.",
      "Factor: $x^2 - 1 = (x - 1)(x + 1)$ and $x^2 - 3x + 2 = (x - 1)(x - 2)$.",
    ],
    steps: [
      "Substitute: $\\dfrac{1 - 1}{1 - 3 + 2} = \\dfrac{0}{0}$, so factor.",
      "$\\dfrac{(x - 1)(x + 1)}{(x - 1)(x - 2)}$.",
      "Cancel $x - 1$: $\\dfrac{x + 1}{x - 2}$.",
      "Substitute $x = 1$: $\\dfrac{2}{-1} = -2$.",
    ],
    whyWrong: {
      0: "Sign slip: $1 - 2 = -1$, so the answer is $\\frac{2}{-1} = -2$.",
      2: "$\\frac{0}{0}$ is indeterminate, not $0$. Factor and cancel first.",
    },
  },
  {
    id: "x1a-q27",
    topic: "1.7",
    prompt: "Find $\\lim_{x \\to -1} \\dfrac{x^2 + 1}{(x + 1)^2}$.",
    choices: [
      "$-\\infty$",
      "$0$",
      "$+\\infty$",
      "The limit does not exist because the sides go to opposite infinities",
    ],
    answer: 2,
    hints: [
      "Substitution gives $\\frac{2}{0}$, a nonzero number over $0$. Check the sign on each side.",
      "The numerator $x^2 + 1$ is always positive. What about $(x + 1)^2$ just left and just right of $-1$?",
    ],
    steps: [
      "Substitute: $\\dfrac{2}{0}$, so the function is unbounded near $-1$.",
      "Numerator: $x^2 + 1 > 0$ on both sides.",
      "Denominator: $(x + 1)^2$ is a square, so it is a tiny positive number on both sides.",
      "Positive over tiny positive gives $+\\infty$ from both sides, so the limit is $+\\infty$.",
    ],
    whyWrong: {
      0: "The denominator is squared, so it's never negative. Both sides are positive.",
      3: "The sides only go to opposite infinities if the sign changes. Here $(x + 1)^2 > 0$ on both sides.",
    },
  },

  // ---------- 1.8 ----------
  {
    id: "x1a-q28",
    topic: "1.8",
    prompt:
      "Suppose $2x + 1 \\le f(x) \\le x^2 + 2$ for all $x$ near $1$. What is $\\lim_{x \\to 1} f(x)$?",
    choices: ["$2$", "$3$", "The limit does not exist", "$1$"],
    answer: 1,
    hints: [
      "$f$ is trapped between two functions. If the outer two have the same limit, $f$ is squeezed to it.",
      "Find $\\lim_{x \\to 1} (2x + 1)$ and $\\lim_{x \\to 1} (x^2 + 2)$.",
    ],
    steps: [
      "Lower function: $\\lim_{x \\to 1} (2x + 1) = 3$.",
      "Upper function: $\\lim_{x \\to 1} (x^2 + 2) = 3$.",
      "The outer limits match, and $f$ is between them.",
      "By the Squeeze Theorem, $\\lim_{x \\to 1} f(x) = 3$.",
    ],
    whyWrong: {
      2: "We don't need a formula for $f$. Since both outer functions head to $3$, $f$ must too.",
    },
  },
  {
    id: "x1a-q29",
    topic: "1.8",
    prompt: "Find $\\lim_{x \\to 0} x^2 \\cos\\left(\\dfrac{2}{x}\\right)$.",
    choices: ["$1$", "The limit does not exist", "$2$", "$0$"],
    answer: 3,
    hints: [
      "$\\cos\\left(\\frac{2}{x}\\right)$ wiggles, but it always stays between $-1$ and $1$.",
      "Start with $-1 \\le \\cos\\left(\\frac{2}{x}\\right) \\le 1$ and multiply every part by $x^2$.",
    ],
    steps: [
      "Start with $-1 \\le \\cos\\left(\\frac{2}{x}\\right) \\le 1$.",
      "Multiply by $x^2 \\ge 0$: $-x^2 \\le x^2\\cos\\left(\\frac{2}{x}\\right) \\le x^2$.",
      "Outer limits: $\\lim_{x \\to 0} (-x^2) = 0$ and $\\lim_{x \\to 0} x^2 = 0$.",
      "By the Squeeze Theorem, the limit is $0$.",
    ],
    whyWrong: {
      1: "$\\cos\\left(\\frac{2}{x}\\right)$ alone has no limit, but multiplying by $x^2 \\to 0$ squeezes the product to $0$.",
    },
  },
  {
    id: "x1a-q30",
    topic: "1.8",
    prompt: "Find $\\lim_{x \\to 1} \\left[4 + (x - 1)^2 \\sin\\left(\\dfrac{1}{x - 1}\\right)\\right]$.",
    choices: ["$4$", "$5$", "$0$", "The limit does not exist"],
    answer: 0,
    hints: [
      "Handle the tricky piece $(x - 1)^2 \\sin\\left(\\frac{1}{x - 1}\\right)$ with the Squeeze Theorem, then add $4$.",
      "Since $-1 \\le \\sin\\left(\\frac{1}{x - 1}\\right) \\le 1$, multiply by $(x - 1)^2 \\ge 0$.",
    ],
    steps: [
      "$-(x - 1)^2 \\le (x - 1)^2 \\sin\\left(\\frac{1}{x - 1}\\right) \\le (x - 1)^2$.",
      "Both outer functions go to $0$ as $x \\to 1$.",
      "By the Squeeze Theorem, $(x - 1)^2 \\sin\\left(\\frac{1}{x - 1}\\right) \\to 0$.",
      "So the limit is $4 + 0 = 4$.",
    ],
    whyWrong: {
      1: "This treats the $\\sin$ part as going to $1$. It's multiplied by $(x - 1)^2 \\to 0$, so that whole piece goes to $0$.",
      2: "The squeezed piece goes to $0$, but don't forget the $+4$.",
    },
  },
  {
    id: "x1a-q31",
    topic: "1.8",
    prompt:
      "Suppose $x \\le h(x) \\le x + 2$ for all $x$ near $0$. What can you conclude about $\\lim_{x \\to 0} h(x)$?",
    choices: [
      "$\\lim_{x \\to 0} h(x) = 0$",
      "$\\lim_{x \\to 0} h(x) = 1$",
      "The Squeeze Theorem does not determine the limit from this information",
      "$\\lim_{x \\to 0} h(x) = 2$",
    ],
    answer: 2,
    hints: [
      "The Squeeze Theorem only works when the two outer limits are equal.",
      "Find $\\lim_{x \\to 0} x$ and $\\lim_{x \\to 0} (x + 2)$. Are they the same?",
    ],
    steps: [
      "Lower function: $\\lim_{x \\to 0} x = 0$.",
      "Upper function: $\\lim_{x \\to 0} (x + 2) = 2$.",
      "$0 \\ne 2$, so $h$ is only trapped between $0$ and $2$ near $x = 0$, not squeezed to one value.",
      "The limit could be any number from $0$ to $2$, or might not exist, so we can't conclude it.",
    ],
    whyWrong: {
      0: "$0$ is only the lower bound's limit. With an upper bound heading to $2$, $h$ has room to be anywhere in between.",
      1: "$1$ is the midpoint, but nothing forces $h$ to be there. The outer limits must match to squeeze.",
    },
  },
];
