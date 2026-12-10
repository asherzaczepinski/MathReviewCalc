import type { Question } from "./types";

export const extraUnit6: Question[] = [
  // ---------- 6.1 ----------
  {
    id: "x6-q1",
    topic: "6.1",
    prompt:
      "Water flows into a tank at a constant rate of $4$ gallons per minute for $3$ minutes, then at a constant rate of $2$ gallons per minute for the next $5$ minutes. How much water flows into the tank during these $8$ minutes?",
    choices: ["$6$ gallons", "$48$ gallons", "$22$ gallons", "$16$ gallons"],
    answer: 2,
    hints: [
      "Amount = rate $\\times$ time. On a rate graph, that's the area of each rectangle.",
      "Find the amount for each time period separately: $4 \\cdot 3$ and $2 \\cdot 5$.",
    ],
    steps: [
      "First $3$ minutes: $4 \\cdot 3 = 12$ gallons.",
      "Next $5$ minutes: $2 \\cdot 5 = 10$ gallons.",
      "Total: $12 + 10 = 22$ gallons.",
    ],
    whyWrong: {
      0: "That adds the two rates. You need rate times time for each piece.",
      1: "That uses the sum of the rates for all $8$ minutes. Each rate only lasts for its own time period.",
    },
  },
  {
    id: "x6-q2",
    topic: "6.1",
    prompt:
      "A car moves along a straight road with velocity $v(t)$ feet per second, where $t$ is in seconds. Which best describes $\\displaystyle\\int_0^{10} |v(t)|\\,dt$?",
    choices: [
      "The total distance, in feet, the car travels from $t = 0$ to $t = 10$",
      "The car's position, in feet, at $t = 10$",
      "The car's average velocity, in feet per second, from $t = 0$ to $t = 10$",
      "The car's displacement, in feet, from $t = 0$ to $t = 10$",
    ],
    answer: 0,
    hints: [
      "Integrating a velocity gives feet. The absolute value changes how negative velocity counts.",
      "With $|v(t)|$, area below the axis is counted as positive, so nothing cancels.",
    ],
    steps: [
      "Units: (feet per second) $\\times$ (seconds) $=$ feet, so it's an amount, not a rate.",
      "$\\int_0^{10} v(t)\\,dt$ would be displacement (backward motion cancels forward motion).",
      "The absolute value makes every piece count as positive.",
      "So $\\int_0^{10}|v(t)|\\,dt$ is the total distance traveled.",
    ],
    whyWrong: {
      3: "Displacement is $\\int_0^{10} v(t)\\,dt$ without the absolute value. With $|v|$, backward motion adds instead of cancels.",
      1: "The integral only counts change from $t = 0$ to $t = 10$; it doesn't know the starting position.",
    },
  },
  {
    id: "x6-q3",
    topic: "6.1",
    prompt:
      "A particle moves along a line with velocity $v(t) = 6 - 2t$ meters per second for $0 \\le t \\le 5$. What is the particle's displacement on this interval?",
    choices: ["$13$ m", "$5$ m", "$9$ m", "$-5$ m"],
    answer: 1,
    hints: [
      "Displacement is the signed area: area above the axis minus area below. Where is $v(t) = 0$?",
      "$v(t) = 0$ at $t = 3$. Find the triangle area on $[0, 3]$ and on $[3, 5]$.",
    ],
    steps: [
      "$v(t) = 0$ at $t = 3$: positive on $[0, 3)$, negative on $(3, 5]$.",
      "Area above the axis: $\\tfrac12(3)(6) = 9$.",
      "Area below the axis: $\\tfrac12(2)(4) = 4$, since $v(5) = -4$.",
      "Displacement $= 9 - 4 = 5$ m.",
    ],
    whyWrong: {
      0: "That's the total distance, $9 + 4$. Displacement lets the area below the axis subtract.",
      2: "That only counts $[0, 3]$. The particle moves backward on $[3, 5]$, which subtracts $4$.",
    },
  },
  // ---------- 6.2 ----------
  {
    id: "x6-q4",
    topic: "6.2",
    prompt:
      "Values of a continuous function $f$ are given in the table. Using a left Riemann sum with the three subintervals shown, what is the approximation of $\\displaystyle\\int_0^6 f(x)\\,dx$?",
    table: {
      head: ["$x$", "$0$", "$2$", "$4$", "$6$"],
      rows: [["$f(x)$", "$3$", "$5$", "$9$", "$4$"]],
    },
    choices: ["$36$", "$17$", "$42$", "$34$"],
    answer: 3,
    hints: [
      "A left sum uses the function value at the left end of each subinterval.",
      "Each width is $2$. The left endpoints are $x = 0$, $2$, and $4$.",
    ],
    steps: [
      "Widths: all equal to $2$.",
      "Left endpoints: $f(0) = 3$, $f(2) = 5$, $f(4) = 9$.",
      "Sum: $2(3) + 2(5) + 2(9) = 6 + 10 + 18$.",
      "Total: $34$.",
    ],
    whyWrong: {
      0: "That's the right sum, using $f(2)$, $f(4)$, $f(6)$.",
      1: "You added the heights but forgot to multiply by the width $2$.",
    },
  },
  {
    id: "x6-q5",
    topic: "6.2",
    prompt:
      "Use a midpoint Riemann sum with $2$ equal subintervals to approximate $\\displaystyle\\int_0^4 x^2\\,dx$.",
    choices: ["$24$", "$20$", "$8$", "$40$"],
    answer: 1,
    hints: [
      "Split $[0, 4]$ into two pieces of width $2$. Use the height at the middle of each piece.",
      "The subintervals are $[0, 2]$ and $[2, 4]$, with midpoints $x = 1$ and $x = 3$.",
    ],
    steps: [
      "$\\Delta x = \\frac{4 - 0}{2} = 2$.",
      "Midpoints: $x = 1$ and $x = 3$.",
      "Heights: $1^2 = 1$ and $3^2 = 9$.",
      "Sum: $2(1) + 2(9) = 20$.",
    ],
    whyWrong: {
      0: "That's the trapezoidal sum. Midpoint uses the height at the center of each subinterval.",
      2: "That's the left sum, using heights at $x = 0$ and $x = 2$.",
      3: "That's the right sum, using heights at $x = 2$ and $x = 4$.",
    },
  },
  {
    id: "x6-q6",
    topic: "6.2",
    prompt:
      "Values of a continuous function $g$ are given in the table. Using a trapezoidal sum with the three subintervals shown, what is the approximation of $\\displaystyle\\int_0^6 g(x)\\,dx$?",
    table: {
      head: ["$x$", "$0$", "$1$", "$4$", "$6$"],
      rows: [["$g(x)$", "$2$", "$6$", "$4$", "$8$"]],
    },
    choices: ["$28$", "$30$", "$34$", "$31$"],
    answer: 3,
    hints: [
      "Each trapezoid's area is width $\\times$ the average of its two heights. The widths aren't equal.",
      "The widths are $1$, $3$, and $2$. The first trapezoid is $1\\cdot\\frac{2 + 6}{2}$.",
    ],
    steps: [
      "$[0, 1]$: $1\\cdot\\frac{2 + 6}{2} = 4$.",
      "$[1, 4]$: $3\\cdot\\frac{6 + 4}{2} = 15$.",
      "$[4, 6]$: $2\\cdot\\frac{4 + 8}{2} = 12$.",
      "Total: $4 + 15 + 12 = 31$.",
    ],
    whyWrong: {
      0: "That's the left Riemann sum. A trapezoid averages the left and right heights.",
      1: "That assumes every width is $2$. Use the actual widths $1$, $3$, and $2$.",
      2: "That's the right Riemann sum. A trapezoid averages the left and right heights.",
    },
  },
  // ---------- 6.3 ----------
  {
    id: "x6-q7",
    topic: "6.3",
    prompt:
      "Which definite integral equals $\\displaystyle\\lim_{n\\to\\infty}\\sum_{i=1}^n \\frac{1}{n}\\left(\\frac{i}{n}\\right)^3$?",
    choices: [
      "$\\displaystyle\\int_0^1 x^3\\,dx$",
      "$\\displaystyle\\int_1^2 x^3\\,dx$",
      "$\\displaystyle\\int_0^1 x^4\\,dx$",
      "$\\displaystyle\\int_0^n x^3\\,dx$",
    ],
    answer: 0,
    hints: [
      "The factor out front is $\\Delta x$, and the expression being cubed is $x_i$.",
      "$\\Delta x = \\frac1n$ means the interval has width $1$. Where does $x_i = \\frac{i}{n}$ start?",
    ],
    steps: [
      "$\\Delta x = \\frac1n$, so $b - a = 1$.",
      "$x_i = \\frac{i}{n}$ starts at $a = 0$, so $b = 0 + 1 = 1$.",
      "The function applied to $x_i$ is cubing: $f(x) = x^3$.",
      "The limit is $\\int_0^1 x^3\\,dx$.",
    ],
    whyWrong: {
      2: "The $\\frac1n$ is $\\Delta x$, not part of the function. Don't fold it into the power.",
      3: "The limits of integration can't depend on $n$. Width $\\frac1n$ per piece times $n$ pieces is $1$.",
    },
  },
  {
    id: "x6-q8",
    topic: "6.3",
    prompt:
      "Which of the following is a right Riemann sum with $n$ equal subintervals that approximates $\\displaystyle\\int_0^2 e^x\\,dx$?",
    choices: [
      "$\\displaystyle\\sum_{i=1}^n \\frac{1}{n}\\,e^{2i/n}$",
      "$\\displaystyle\\sum_{i=1}^n \\frac{2}{n}\\,e^{i/n}$",
      "$\\displaystyle\\sum_{i=1}^n \\frac{2}{n}\\,e^{2i/n}$",
      "$\\displaystyle\\sum_{i=1}^n \\frac{2}{n}\\,e^{2 + 2i/n}$",
    ],
    answer: 2,
    hints: [
      "Compute $\\Delta x = \\frac{b - a}{n}$ and the right endpoints $x_i = a + i\\,\\Delta x$.",
      "Here $\\Delta x = \\frac2n$, and $x_i$ starts at $a = 0$.",
    ],
    steps: [
      "$\\Delta x = \\frac{2 - 0}{n} = \\frac2n$.",
      "Right endpoints: $x_i = 0 + \\frac{2i}{n} = \\frac{2i}{n}$.",
      "Sum of $f(x_i)\\,\\Delta x$: $\\sum_{i=1}^n \\frac2n\\,e^{2i/n}$.",
    ],
    whyWrong: {
      0: "The width of each rectangle is $\\Delta x = \\frac2n$, not $\\frac1n$.",
      1: "Each step should move by $\\frac2n$, so $x_i = \\frac{2i}{n}$, not $\\frac{i}{n}$.",
      3: "The interval starts at $a = 0$, not $2$, so don't add $2$ inside the exponent.",
    },
  },
  {
    id: "x6-q9",
    topic: "6.3",
    prompt:
      "What is the value of $\\displaystyle\\lim_{n\\to\\infty}\\sum_{i=1}^n \\frac{2}{n}\\left(1 + \\frac{2i}{n}\\right)^2$?",
    choices: ["$\\dfrac{8}{3}$", "$\\dfrac{13}{3}$", "$9$", "$\\dfrac{26}{3}$"],
    answer: 3,
    hints: [
      "First turn the limit into a definite integral: find $\\Delta x$, the starting point, and the function.",
      "$\\Delta x = \\frac2n$ and $x_i = 1 + \\frac{2i}{n}$, so the interval is $[1, 3]$ and $f(x) = x^2$.",
    ],
    steps: [
      "$\\Delta x = \\frac2n$, so the width is $2$; $x_i$ starts at $1$, so the interval is $[1, 3]$.",
      "The limit equals $\\int_1^3 x^2\\,dx$.",
      "$\\left[\\frac{x^3}{3}\\right]_1^3 = \\frac{27}{3} - \\frac13$.",
      "$= \\frac{26}{3}$.",
    ],
    whyWrong: {
      0: "That's $\\int_0^2 x^2\\,dx$. The interval starts at $1$, not $0$.",
      1: "That's $\\int_0^1 (1 + 2x)^2\\,dx$, which would need $\\frac1n$ out front. With $\\frac2n$, the limit is twice that.",
      2: "That's $\\int_0^3 x^2\\,dx$. The interval is $[1, 3]$, so subtract the value at $x = 1$.",
    },
  },
  // ---------- 6.4 ----------
  {
    id: "x6-q10",
    topic: "6.4",
    prompt: "Find $\\dfrac{d}{dx}\\displaystyle\\int_1^{x}\\cos\\left(t^2\\right)dt$.",
    choices: [
      "$\\cos\\left(x^2\\right) - \\cos 1$",
      "$\\cos\\left(x^2\\right)$",
      "$2x\\cos\\left(x^2\\right)$",
      "$-2x\\sin\\left(x^2\\right)$",
    ],
    answer: 1,
    hints: [
      "This is FTC Part 1: the derivative of $\\int_a^x f(t)\\,dt$ is $f(x)$.",
      "The upper limit is just $x$, so there's no chain-rule factor. Plug $x$ in for $t$.",
    ],
    steps: [
      "FTC Part 1: $\\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)$.",
      "Here $f(t) = \\cos(t^2)$.",
      "Answer: $\\cos(x^2)$.",
    ],
    whyWrong: {
      0: "The lower limit is a constant, so it contributes nothing to the derivative.",
      2: "The upper limit is $x$, whose derivative is $1$. The $2x$ would only appear if the limit were $x^2$.",
      3: "That differentiates $\\cos(x^2)$. FTC just plugs $x$ into the integrand; don't differentiate it.",
    },
  },
  {
    id: "x6-q11",
    topic: "6.4",
    prompt:
      "Let $F(x) = \\displaystyle\\int_0^{x^3}\\sqrt{t + 1}\\,dt$. What is $F'(2)$?",
    choices: ["$3$", "$12\\sqrt3$", "$\\dfrac{52}{3}$", "$36$"],
    answer: 3,
    hints: [
      "FTC with the chain rule: plug the upper limit into the integrand, then multiply by its derivative.",
      "$F'(x) = \\sqrt{x^3 + 1}\\cdot 3x^2$. Now plug in $x = 2$.",
    ],
    steps: [
      "$F'(x) = \\sqrt{x^3 + 1}\\cdot 3x^2$.",
      "At $x = 2$: $x^3 = 8$ and $3x^2 = 12$.",
      "$F'(2) = \\sqrt{9}\\cdot 12 = 3 \\cdot 12$.",
      "$F'(2) = 36$.",
    ],
    whyWrong: {
      0: "Missing the chain-rule factor $3x^2 = 12$ from the upper limit $x^3$.",
      1: "Plug $x^3 = 8$ in for $t$, not $x = 2$: $\\sqrt{8 + 1} = 3$.",
      2: "That's $F(2) = \\int_0^8\\sqrt{t+1}\\,dt$. The question asks for the derivative.",
    },
  },
  {
    id: "x6-q12",
    topic: "6.4",
    prompt: "Find $\\dfrac{d}{dx}\\displaystyle\\int_x^{2x} t^2\\,dt$.",
    choices: ["$3x^2$", "$7x^2$", "$9x^2$", "$\\dfrac{7x^3}{3}$"],
    answer: 1,
    hints: [
      "Both limits depend on $x$. Use upper-limit term minus lower-limit term, each with its chain-rule factor.",
      "Upper: $(2x)^2 \\cdot 2$. Lower: $x^2 \\cdot 1$. Subtract.",
    ],
    steps: [
      "$\\frac{d}{dx}\\int_{a(x)}^{b(x)} f(t)\\,dt = f(b(x))\\,b'(x) - f(a(x))\\,a'(x)$.",
      "Upper: $(2x)^2 \\cdot 2 = 8x^2$.",
      "Lower: $x^2 \\cdot 1 = x^2$.",
      "Answer: $8x^2 - x^2 = 7x^2$.",
      "Check: $\\int_x^{2x} t^2\\,dt = \\frac{8x^3 - x^3}{3} = \\frac{7x^3}{3}$, whose derivative is $7x^2$.",
    ],
    whyWrong: {
      0: "Missing the chain-rule factor $2$ from the upper limit $2x$: it's $(2x)^2 \\cdot 2$, not just $(2x)^2$.",
      2: "The lower-limit term is subtracted, not added.",
      3: "That's the integral itself. The question asks for its derivative.",
    },
  },
  // ---------- 6.5 ----------
  {
    id: "x6-q13",
    topic: "6.5",
    prompt:
      "The graph of a continuous function $f$ on $[0, 6]$ consists of line segments connecting $(0, -2)$, $(2, 2)$, $(4, 2)$, and $(6, 0)$. Let $g(x) = \\displaystyle\\int_0^x f(t)\\,dt$. What is $g(4)$?",
    choices: ["$2$", "$6$", "$4$", "$5$"],
    answer: 2,
    hints: [
      "$g(4)$ is the signed area under $f$ from $0$ to $4$. Area below the axis counts as negative.",
      "The first segment crosses zero at $t = 1$. Find the areas on $[0, 1]$, $[1, 2]$, and $[2, 4]$.",
    ],
    steps: [
      "The segment from $(0, -2)$ to $(2, 2)$ crosses zero at $t = 1$.",
      "$[0, 1]$: triangle below the axis, $-\\tfrac12(1)(2) = -1$.",
      "$[1, 2]$: triangle above the axis, $\\tfrac12(1)(2) = 1$.",
      "$[2, 4]$: rectangle, $2 \\cdot 2 = 4$.",
      "$g(4) = -1 + 1 + 4 = 4$.",
    ],
    whyWrong: {
      0: "That's $f(4)$. The value of $g$ is an area, not a height of $f$.",
      1: "The triangle on $[0, 1]$ is below the axis, so it subtracts $1$ instead of adding.",
    },
  },
  {
    id: "x6-q14",
    topic: "6.5",
    prompt:
      "The graph of a continuous function $f$ on $[0, 6]$ consists of line segments connecting $(0, -2)$, $(2, 2)$, $(4, 2)$, and $(6, 0)$. Let $g(x) = \\displaystyle\\int_0^x f(t)\\,dt$. At what value of $x$ does $g$ have a relative minimum?",
    choices: ["$x = 2$", "$x = 1$", "$x = 4$", "$x = 6$"],
    answer: 1,
    hints: [
      "$g' = f$. A relative minimum of $g$ happens where $g'$ changes from negative to positive.",
      "Look for where the graph of $f$ crosses from below the $t$-axis to above it.",
    ],
    steps: [
      "$g'(x) = f(x)$.",
      "The segment from $(0, -2)$ to $(2, 2)$ crosses zero at $x = 1$.",
      "$f < 0$ on $(0, 1)$ and $f > 0$ on $(1, 6)$.",
      "$g'$ changes from negative to positive at $x = 1$, so $g$ has a relative minimum there.",
    ],
    whyWrong: {
      0: "At $x = 2$ the graph of $f$ has a corner, but $f$ stays positive, so $g$ keeps increasing.",
      3: "$f > 0$ right up to $x = 6$, so $g$ is increasing there. That endpoint is where $g$ is largest.",
    },
  },
  {
    id: "x6-q15",
    topic: "6.5",
    prompt:
      "The graph of a continuous function $f$ on $[0, 6]$ consists of line segments connecting $(0, -2)$, $(2, 2)$, $(4, 2)$, and $(6, 0)$. Let $g(x) = \\displaystyle\\int_0^x f(t)\\,dt$. On which interval is $g$ concave up?",
    choices: ["$(1, 6)$", "$(2, 4)$", "$(4, 6)$", "$(0, 2)$"],
    answer: 3,
    hints: [
      "Concavity of $g$ depends on $g'' = f'$. Look at whether $f$ is increasing or decreasing.",
      "$g$ is concave up where $f$ is increasing. Check the slope of each segment.",
    ],
    steps: [
      "$g'' = f'$, so $g$ is concave up where $f$ is increasing.",
      "On $(0, 2)$, the segment rises from $-2$ to $2$: slope $2$, so $f$ is increasing.",
      "On $(2, 4)$, $f$ is constant; on $(4, 6)$, $f$ is decreasing.",
      "So $g$ is concave up on $(0, 2)$.",
    ],
    whyWrong: {
      0: "That's where $f > 0$, which tells you where $g$ is increasing, not its concavity.",
      2: "$f$ is decreasing on $(4, 6)$, so $g$ is concave down there.",
    },
  },
  // ---------- 6.6 ----------
  {
    id: "x6-q16",
    topic: "6.6",
    prompt:
      "If $\\displaystyle\\int_2^5 f(x)\\,dx = 7$, what is $\\displaystyle\\int_5^2 3f(x)\\,dx$?",
    choices: ["$21$", "$-21$", "$-7$", "$10$"],
    answer: 1,
    hints: [
      "Two properties: constants pull out, and swapping the limits flips the sign.",
      "$\\int_5^2 f(x)\\,dx = -\\int_2^5 f(x)\\,dx = -7$.",
    ],
    steps: [
      "Swap the limits: $\\int_5^2 f(x)\\,dx = -7$.",
      "Pull out the constant: $\\int_5^2 3f(x)\\,dx = 3\\int_5^2 f(x)\\,dx$.",
      "$3(-7) = -21$.",
    ],
    whyWrong: {
      0: "The limits are reversed ($5$ to $2$), which flips the sign.",
      2: "You flipped the sign but forgot to multiply by $3$.",
    },
  },
  {
    id: "x6-q17",
    topic: "6.6",
    prompt:
      "If $\\displaystyle\\int_0^3 f(x)\\,dx = 4$ and $\\displaystyle\\int_0^7 f(x)\\,dx = 10$, what is $\\displaystyle\\int_3^7 \\big(f(x) + 1\\big)\\,dx$?",
    choices: ["$7$", "$18$", "$6$", "$10$"],
    answer: 3,
    hints: [
      "Split the integral into $\\int_3^7 f(x)\\,dx + \\int_3^7 1\\,dx$.",
      "$\\int_3^7 f = \\int_0^7 f - \\int_0^3 f$. And $\\int_3^7 1\\,dx$ is just the width of the interval.",
    ],
    steps: [
      "$\\int_3^7 f(x)\\,dx = 10 - 4 = 6$.",
      "$\\int_3^7 1\\,dx = 7 - 3 = 4$.",
      "Total: $6 + 4 = 10$.",
    ],
    whyWrong: {
      0: "The constant integrates to $1 \\cdot (7 - 3) = 4$, not just $1$.",
      2: "Don't forget the $+1$ in the integrand. It adds $\\int_3^7 1\\,dx = 4$.",
    },
  },
  {
    id: "x6-q18",
    topic: "6.6",
    prompt:
      "Let $f$ be an even function with $\\displaystyle\\int_0^4 f(x)\\,dx = 6$. What is $\\displaystyle\\int_{-4}^{4}\\left(f(x) + x^3\\right)dx$?",
    choices: ["$12$", "$0$", "$6$", "$140$"],
    answer: 0,
    hints: [
      "Split it into two integrals and use symmetry on each. Is $x^3$ even or odd?",
      "An even function's area on $[-4, 4]$ is double its area on $[0, 4]$. An odd function's areas cancel.",
    ],
    steps: [
      "$f$ is even: $\\int_{-4}^4 f(x)\\,dx = 2\\int_0^4 f(x)\\,dx = 2(6) = 12$.",
      "$x^3$ is odd: $\\int_{-4}^4 x^3\\,dx = 0$.",
      "Total: $12 + 0 = 12$.",
    ],
    whyWrong: {
      1: "It's the odd part, $x^3$, that cancels. The even function $f$ doubles instead.",
      2: "An even function is symmetric about the $y$-axis, so the area on $[-4, 0]$ matches $[0, 4]$. Double it.",
      3: "$x^3$ is odd, so its areas on $[-4, 0]$ and $[0, 4]$ cancel; they don't double.",
    },
  },
  // ---------- 6.7 ----------
  {
    id: "x6-q19",
    topic: "6.7",
    prompt: "Evaluate $\\displaystyle\\int_1^3 (2x + 1)\\,dx$.",
    choices: ["$12$", "$14$", "$10$", "$7$"],
    answer: 2,
    hints: [
      "FTC Part 2: find an antiderivative $F$, then compute $F(3) - F(1)$.",
      "An antiderivative of $2x + 1$ is $x^2 + x$.",
    ],
    steps: [
      "Antiderivative: $F(x) = x^2 + x$.",
      "$F(3) = 9 + 3 = 12$.",
      "$F(1) = 1 + 1 = 2$.",
      "$F(3) - F(1) = 12 - 2 = 10$.",
    ],
    whyWrong: {
      0: "That's only $F(3)$. Subtract $F(1) = 2$.",
      1: "Subtract the lower-limit value, don't add it: $F(3) - F(1)$.",
      3: "That's the integrand at $x = 3$. You need to integrate first.",
    },
  },
  {
    id: "x6-q20",
    topic: "6.7",
    prompt: "Evaluate $\\displaystyle\\int_1^4 \\sqrt{x}\\,dx$.",
    choices: ["$\\dfrac{16}{3}$", "$\\dfrac{14}{3}$", "$\\dfrac{21}{2}$", "$1$"],
    answer: 1,
    hints: [
      "Rewrite $\\sqrt x = x^{1/2}$ and use the power rule for integrals.",
      "$\\int x^{1/2}\\,dx = \\frac{x^{3/2}}{3/2} = \\frac23 x^{3/2}$. Now evaluate from $1$ to $4$.",
    ],
    steps: [
      "Antiderivative: $\\frac23 x^{3/2}$.",
      "At $x = 4$: $\\frac23(4)^{3/2} = \\frac23(8) = \\frac{16}{3}$.",
      "At $x = 1$: $\\frac23(1) = \\frac23$.",
      "$\\frac{16}{3} - \\frac23 = \\frac{14}{3}$.",
    ],
    whyWrong: {
      0: "That forgets to subtract the value at the lower limit, $\\frac23$.",
      2: "Dividing by $\\frac32$ means multiplying by $\\frac23$, not $\\frac32$.",
      3: "That's $\\sqrt4 - \\sqrt1$. You need to plug into the antiderivative, not the original function.",
    },
  },
  {
    id: "x6-q21",
    topic: "6.7",
    prompt:
      "Water flows into a tank at a rate of $R(t) = 6t + 4$ liters per minute, where $t$ is in minutes. At $t = 0$ the tank holds $20$ liters. How much water is in the tank at $t = 3$?",
    choices: ["$59$ liters", "$39$ liters", "$42$ liters", "$47$ liters"],
    answer: 0,
    hints: [
      "Net change: amount at $t = 3$ = starting amount $+ \\int_0^3 R(t)\\,dt$.",
      "An antiderivative of $6t + 4$ is $3t^2 + 4t$.",
    ],
    steps: [
      "Amount at $t = 3$: $20 + \\int_0^3 (6t + 4)\\,dt$.",
      "$\\left[3t^2 + 4t\\right]_0^3 = 27 + 12 - 0 = 39$.",
      "$20 + 39 = 59$ liters.",
    ],
    whyWrong: {
      1: "$39$ liters is only the water added. Include the $20$ liters already in the tank.",
      2: "That adds the rate $R(3) = 22$. You need the accumulated amount, $\\int_0^3 R(t)\\,dt$.",
    },
  },
  // ---------- 6.12 ----------
  {
    id: "x6-q22",
    topic: "6.12",
    prompt: "Find $\\displaystyle\\int \\frac{4}{(x - 3)(x + 1)}\\,dx$.",
    choices: [
      "$\\ln|x + 1| - \\ln|x - 3| + C$",
      "$4\\ln|x - 3| - 4\\ln|x + 1| + C$",
      "$\\ln|x - 3| - \\ln|x + 1| + C$",
      "$4\\ln\\left|(x - 3)(x + 1)\\right| + C$",
    ],
    answer: 2,
    hints: [
      "Write $\\frac{4}{(x-3)(x+1)} = \\frac{A}{x - 3} + \\frac{B}{x + 1}$.",
      "Clear denominators: $4 = A(x + 1) + B(x - 3)$. Now plug in $x = 3$ and $x = -1$.",
    ],
    steps: [
      "$4 = A(x + 1) + B(x - 3)$.",
      "$x = 3$: $4 = 4A$, so $A = 1$.",
      "$x = -1$: $4 = -4B$, so $B = -1$.",
      "$\\int\\left(\\frac{1}{x - 3} - \\frac{1}{x + 1}\\right)dx = \\ln|x - 3| - \\ln|x + 1| + C$.",
    ],
    whyWrong: {
      0: "The signs are swapped. $A = 1$ goes with $x - 3$; check by plugging in $x = 3$.",
      1: "The $4$ is already used up in finding $A$ and $B$. Don't multiply by it again.",
      3: "You can't integrate the denominator as one log. Split into partial fractions first.",
    },
  },
  // ---------- 6.14 ----------
  {
    id: "x6-q23",
    topic: "6.14",
    prompt: "Which of these integrals is best done with integration by parts?",
    choices: [
      "$\\displaystyle\\int x e^{x^2}\\,dx$",
      "$\\displaystyle\\int \\frac{dx}{x^2 + 9}$",
      "$\\displaystyle\\int e^{3x}\\,dx$",
      "$\\displaystyle\\int x e^{3x}\\,dx$",
    ],
    answer: 3,
    hints: [
      "Parts is for a product of two different kinds of functions, like a polynomial times an exponential, when u-substitution won't work.",
      "Check each one: is there an inside function whose derivative is sitting out front? If so, u-substitution wins.",
    ],
    steps: [
      "$\\int x e^{x^2}\\,dx$: $x$ is half the derivative of $x^2$, so use $u = x^2$.",
      "$\\int \\frac{dx}{x^2 + 9}$: an arctan form, $\\frac13\\arctan\\frac x3 + C$.",
      "$\\int e^{3x}\\,dx$: a basic rule, $\\frac13 e^{3x} + C$.",
      "$\\int x e^{3x}\\,dx$: a polynomial times an exponential with no inside derivative. Use parts with $u = x$.",
    ],
    whyWrong: {
      0: "It looks like a product, but $x$ is (half) the derivative of the exponent $x^2$, so u-substitution is much faster.",
    },
  },
  {
    id: "x6-q24",
    topic: "6.14",
    prompt: "Find $\\displaystyle\\int \\frac{x - 2}{x^2 + 4}\\,dx$.",
    choices: [
      "$\\dfrac12\\ln\\left(x^2 + 4\\right) - 2\\arctan\\dfrac{x}{2} + C$",
      "$\\dfrac12\\ln\\left(x^2 + 4\\right) - \\arctan\\dfrac{x}{2} + C$",
      "$\\ln\\left(x^2 + 4\\right) - \\arctan\\dfrac{x}{2} + C$",
      "$\\dfrac12\\ln\\left(x^2 + 4\\right) + \\arctan\\dfrac{x}{2} + C$",
    ],
    answer: 1,
    hints: [
      "Split the fraction: $\\frac{x}{x^2 + 4} - \\frac{2}{x^2 + 4}$. Each piece needs a different technique.",
      "The first piece is a u-substitution with $u = x^2 + 4$. The second is an arctan: $\\int\\frac{dx}{x^2 + a^2} = \\frac1a\\arctan\\frac xa$.",
    ],
    steps: [
      "Split: $\\int\\frac{x}{x^2 + 4}\\,dx - \\int\\frac{2}{x^2 + 4}\\,dx$.",
      "First piece: $u = x^2 + 4$, $x\\,dx = \\tfrac12\\,du$, giving $\\tfrac12\\ln(x^2 + 4)$.",
      "Second piece: $2\\cdot\\tfrac12\\arctan\\frac x2 = \\arctan\\frac x2$.",
      "Answer: $\\tfrac12\\ln(x^2 + 4) - \\arctan\\frac x2 + C$.",
    ],
    whyWrong: {
      0: "Missing the $\\frac1a = \\frac12$ from the arctan formula: $2\\cdot\\frac12 = 1$.",
      2: "Missing the $\\frac12$ from $x\\,dx = \\tfrac12\\,du$.",
    },
  },
];
