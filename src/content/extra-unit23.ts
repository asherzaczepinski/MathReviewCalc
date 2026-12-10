import type { Question } from "./types";

// Extra practice for Units 2 and 3: easy-to-medium variations to build confidence.
export const extraUnit23: Question[] = [
  // ---------- 2.1 ----------
  {
    id: "x23-q1",
    topic: "2.1",
    prompt: "What is the average rate of change of $f(x)=x^2+3x$ on the interval $[0,2]$?",
    choices: ["$10$", "$5$", "$7$", "$\\frac{1}{5}$"],
    answer: 1,
    hints: [
      "Average rate of change is the slope of the secant line: $\\dfrac{f(b)-f(a)}{b-a}$.",
      "Compute $f(2)$ and $f(0)$ first.",
    ],
    steps: [
      "$f(2)=4+6=10$.",
      "$f(0)=0$.",
      "$\\dfrac{f(2)-f(0)}{2-0}=\\dfrac{10-0}{2}=5$.",
    ],
    whyWrong: {
      0: "That's $f(2)-f(0)$, the total change. Divide by the change in $x$, which is $2$.",
      2: "That's $f'(2)$, the instantaneous rate at the right endpoint. The question asks for the average over the interval.",
    },
  },
  {
    id: "x23-q2",
    topic: "2.1",
    prompt:
      "The temperature of a cup of soup is $T(t)$ degrees, where $t$ is in minutes. Using the table, what is the average rate of change of $T$ on $5\\le t\\le 15$?",
    table: {
      head: ["$t$ (min)", "$0$", "$5$", "$10$", "$15$"],
      rows: [["$T(t)$ (degrees)", "$72$", "$80$", "$95$", "$101$"]],
    },
    choices: [
      "$21$ degrees",
      "$3$ degrees per minute",
      "$\\frac{10}{21}$ minutes per degree",
      "$2.1$ degrees per minute",
    ],
    answer: 3,
    hints: [
      "Rate of change = (change in temperature) divided by (change in time). The units follow the same pattern.",
      "Use only the endpoints: compute $\\dfrac{T(15)-T(5)}{15-5}$.",
    ],
    steps: [
      "$T(15)-T(5)=101-80=21$ degrees.",
      "$15-5=10$ minutes.",
      "$\\dfrac{21}{10}=2.1$ degrees per minute.",
    ],
    whyWrong: {
      0: "$21$ degrees is the total change. A rate divides by the $10$ minutes that passed.",
      1: "That's the rate from $t=5$ to $t=10$ only. The interval goes all the way to $t=15$.",
    },
  },
  {
    id: "x23-q3",
    topic: "2.1",
    prompt:
      "For $f(x)=x^2-4x$, the instantaneous rate of change at $x=3$ is $\\displaystyle\\lim_{h\\to 0}\\frac{f(3+h)-f(3)}{h}$. What is its value?",
    choices: ["$-3$", "$6$", "$2$", "$-1$"],
    answer: 2,
    hints: [
      "Plug $3+h$ into $f$, subtract $f(3)$, and simplify until the $h$ on the bottom cancels.",
      "$f(3+h)=(3+h)^2-4(3+h)$ and $f(3)=-3$. Expand the first one.",
    ],
    steps: [
      "$f(3+h)=9+6h+h^2-12-4h=-3+2h+h^2$.",
      "$f(3+h)-f(3)=(-3+2h+h^2)-(-3)=2h+h^2$.",
      "Divide by $h$: $\\dfrac{2h+h^2}{h}=2+h$.",
      "Let $h\\to 0$: the instantaneous rate is $2$.",
    ],
    whyWrong: {
      0: "That's $f(3)$, the output. The rate of change is the slope at $x=3$.",
      1: "You dropped the $-4h$ from $-4(3+h)$. Distribute the $-4$ to both terms.",
      3: "That's the average rate of change on $[0,3]$, not the instantaneous rate at $x=3$.",
    },
  },
  // ---------- 2.2 ----------
  {
    id: "x23-q4",
    topic: "2.2",
    prompt: "Evaluate $\\displaystyle\\lim_{h\\to 0}\\frac{(3+h)^2-9}{h}$.",
    choices: ["$9$", "$0$", "$6$", "The limit does not exist"],
    answer: 2,
    hints: [
      "This has the shape $\\dfrac{f(a+h)-f(a)}{h}$. Which function $f$ and which point $a$?",
      "With $f(x)=x^2$ and $a=3$ (note $3^2=9$), the limit equals $f'(3)$.",
    ],
    steps: [
      "Match $\\displaystyle\\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h}$ with $f(x)=x^2$, $a=3$.",
      "So the limit is $f'(3)$.",
      "$f'(x)=2x$, so $f'(3)=6$.",
      "Check by algebra: $\\dfrac{9+6h+h^2-9}{h}=6+h\\to 6$.",
    ],
    whyWrong: {
      0: "$9$ is $f(3)$. The limit is the derivative $f'(3)$.",
      1: "Plugging in $h=0$ gives $\\frac{0}{0}$, which is indeterminate, not $0$.",
    },
  },
  {
    id: "x23-q5",
    topic: "2.2",
    prompt: "Evaluate $\\displaystyle\\lim_{h\\to 0}\\frac{\\sqrt{9+h}-3}{h}$.",
    choices: ["$\\frac{1}{6}$", "$\\frac{1}{3}$", "$3$", "$0$"],
    answer: 0,
    hints: [
      "Since $\\sqrt{9}=3$, this is $\\dfrac{f(9+h)-f(9)}{h}$ for some function $f$.",
      "It's $f'(9)$ for $f(x)=\\sqrt{x}=x^{1/2}$. Use the power rule.",
    ],
    steps: [
      "Recognize the limit as $f'(9)$ with $f(x)=\\sqrt{x}$.",
      "$f'(x)=\\frac{1}{2}x^{-1/2}=\\dfrac{1}{2\\sqrt{x}}$.",
      "$f'(9)=\\dfrac{1}{2\\cdot 3}=\\dfrac{1}{6}$.",
    ],
    whyWrong: {
      1: "That's $\\frac{1}{\\sqrt{9}}$. The power rule brings down a $\\frac{1}{2}$: $f'(x)=\\frac{1}{2\\sqrt{x}}$.",
      2: "$3$ is $f(9)=\\sqrt{9}$. The limit is the derivative $f'(9)$.",
    },
  },
  {
    id: "x23-q6",
    topic: "2.2",
    prompt: "Evaluate $\\displaystyle\\lim_{x\\to 2}\\frac{x^3-8}{x-2}$.",
    choices: ["$8$", "$6$", "$0$", "$12$"],
    answer: 3,
    hints: [
      "This is the other form of the definition: $\\displaystyle\\lim_{x\\to a}\\frac{f(x)-f(a)}{x-a}=f'(a)$.",
      "Here $f(x)=x^3$ and $a=2$ (since $2^3=8$). Find $f'(x)$.",
    ],
    steps: [
      "Match $\\displaystyle\\lim_{x\\to a}\\frac{f(x)-f(a)}{x-a}$ with $f(x)=x^3$, $a=2$.",
      "So the limit is $f'(2)$.",
      "$f'(x)=3x^2$, so $f'(2)=3(4)=12$.",
    ],
    whyWrong: {
      0: "$8$ is $f(2)=2^3$. The limit is the derivative $f'(2)$.",
      1: "The power rule gives $3x^2$, not $3x$. At $x=2$ that's $3\\cdot 4=12$.",
    },
  },
  // ---------- 2.3 ----------
  {
    id: "x23-q7",
    topic: "2.3",
    prompt:
      "Selected values of a differentiable function $f$ are shown. Using the data, what is the best estimate of $f'(4)$?",
    table: {
      head: ["$x$", "$1$", "$3$", "$6$", "$8$"],
      rows: [["$f(x)$", "$5$", "$9$", "$15$", "$11$"]],
    },
    choices: ["$6$", "$\\frac{1}{2}$", "$2$", "$\\frac{6}{7}$"],
    answer: 2,
    hints: [
      "Use the slope of a secant line through the closest table points on either side of $x=4$.",
      "The closest points around $4$ are $x=3$ and $x=6$. Find $\\dfrac{f(6)-f(3)}{6-3}$.",
    ],
    steps: [
      "$x=4$ lies between the table values $x=3$ and $x=6$.",
      "$f'(4)\\approx\\dfrac{f(6)-f(3)}{6-3}=\\dfrac{15-9}{3}$.",
      "$=\\dfrac{6}{3}=2$.",
    ],
    whyWrong: {
      0: "That's $f(6)-f(3)$. Divide by the change in $x$, which is $3$.",
      1: "That's upside down: slope is change in $f$ over change in $x$.",
      3: "That uses the endpoints $x=1$ and $x=8$. The best estimate uses the closest points bracketing $4$.",
    },
  },
  {
    id: "x23-q8",
    topic: "2.3",
    prompt:
      "A cart's velocity $v(t)$, in meters per second, is shown for selected times $t$ in seconds. Using the data, what is the best estimate of the cart's acceleration $v'(3)$?",
    table: {
      head: ["$t$ (sec)", "$0$", "$2$", "$5$", "$9$"],
      rows: [["$v(t)$ (m/sec)", "$10$", "$14$", "$23$", "$31$"]],
    },
    choices: [
      "$9$ meters per second per second",
      "$3$ meters per second per second",
      "$2$ meters per second per second",
      "$\\frac{7}{3}$ meters per second per second",
    ],
    answer: 1,
    hints: [
      "Acceleration is the derivative of velocity, so estimate $v'(3)$ with a secant slope from the table.",
      "The closest times around $t=3$ are $t=2$ and $t=5$. Compute $\\dfrac{v(5)-v(2)}{5-2}$.",
    ],
    steps: [
      "$t=3$ lies between $t=2$ and $t=5$.",
      "$v'(3)\\approx\\dfrac{v(5)-v(2)}{5-2}=\\dfrac{23-14}{3}$.",
      "$=\\dfrac{9}{3}=3$ meters per second per second.",
    ],
    whyWrong: {
      0: "That's $v(5)-v(2)$. Divide by the $3$ seconds between them.",
      2: "That uses $t=0$ and $t=2$, which are both on the same side of $t=3$.",
    },
  },
  {
    id: "x23-q9",
    topic: "2.3",
    prompt: "Using the table, what is the best estimate of $g'(5)$?",
    table: {
      head: ["$x$", "$0$", "$4$", "$7$", "$10$"],
      rows: [["$g(x)$", "$20$", "$12$", "$3$", "$1$"]],
    },
    choices: ["$3$", "$-9$", "$-2$", "$-3$"],
    answer: 3,
    hints: [
      "Find the closest table values on either side of $x=5$ and use the secant slope between them.",
      "Use $x=4$ and $x=7$: compute $\\dfrac{g(7)-g(4)}{7-4}$. Watch the sign.",
    ],
    steps: [
      "$x=5$ lies between $x=4$ and $x=7$.",
      "$g'(5)\\approx\\dfrac{g(7)-g(4)}{7-4}=\\dfrac{3-12}{3}$.",
      "$=\\dfrac{-9}{3}=-3$.",
    ],
    whyWrong: {
      0: "$g$ is going down from $12$ to $3$, so the slope must be negative.",
      1: "That's $g(7)-g(4)$. You still need to divide by $3$.",
    },
  },
  {
    id: "x23-q10",
    topic: "2.3",
    prompt:
      "The graph of a differentiable function $f$ is drawn along with the line tangent to it at $x=3$. The tangent line passes through the points $(1,7)$ and $(5,-1)$. What is $f'(3)$?",
    choices: ["$-2$", "$2$", "$-\\frac{1}{2}$", "$-8$"],
    answer: 0,
    hints: [
      "$f'(3)$ is the slope of the tangent line at $x=3$.",
      "Find the slope of the line through $(1,7)$ and $(5,-1)$: $\\dfrac{\\Delta y}{\\Delta x}$.",
    ],
    steps: [
      "$f'(3)$ equals the slope of the tangent line.",
      "Slope $=\\dfrac{-1-7}{5-1}=\\dfrac{-8}{4}$.",
      "So $f'(3)=-2$.",
    ],
    whyWrong: {
      1: "The line drops from $y=7$ to $y=-1$ as $x$ increases, so the slope is negative.",
      2: "That's $\\frac{\\Delta x}{\\Delta y}$, upside down. Slope is rise over run.",
      3: "That's just the change in $y$. Divide by the change in $x$, which is $4$.",
    },
  },
  // ---------- 2.4 ----------
  {
    id: "x23-q11",
    topic: "2.4",
    prompt: "Let $f(x)=|x-3|$. Which statement is true at $x=3$?",
    choices: [
      "$f$ is continuous and differentiable at $x=3$",
      "$f$ is neither continuous nor differentiable at $x=3$",
      "$f$ is continuous but not differentiable at $x=3$",
      "$f$ is differentiable but not continuous at $x=3$",
    ],
    answer: 2,
    hints: [
      "The graph of $|x-3|$ is a V shape. Where is its vertex?",
      "The vertex is at $(3,0)$. Compare the slope just to the left ($-1$) with the slope just to the right ($+1$).",
    ],
    steps: [
      "The graph is a V with its vertex at $(3,0)$, with no gaps or jumps, so $f$ is continuous at $x=3$.",
      "Left of $3$ the slope is $-1$; right of $3$ the slope is $+1$.",
      "The slopes don't match, so there's a corner: $f$ is not differentiable at $x=3$.",
    ],
    whyWrong: {
      0: "A corner means the one-sided slopes ($-1$ and $1$) disagree, so there is no single tangent slope.",
      3: "Differentiable always implies continuous, so this combination is impossible for any function.",
    },
  },
  {
    id: "x23-q12",
    topic: "2.4",
    prompt:
      "Let $f(x)=\\begin{cases}x^2+2, & x\\le 1\\\\ 2x+1, & x>1\\end{cases}$. Which statement is true at $x=1$?",
    choices: [
      "$f$ is continuous and differentiable at $x=1$",
      "$f$ is continuous but not differentiable at $x=1$",
      "$f$ is differentiable but not continuous at $x=1$",
      "$f$ is neither continuous nor differentiable at $x=1$",
    ],
    answer: 0,
    hints: [
      "Check two things separately: do the pieces meet at $x=1$, and do their slopes match there?",
      "Plug $x=1$ into both pieces. Then compare the left slope $2x$ at $x=1$ with the right slope $2$.",
    ],
    steps: [
      "Values: left piece gives $1+2=3$, right piece gives $2+1=3$. They match, so $f$ is continuous.",
      "Slopes: left derivative is $2x\\to 2$; right derivative is $2$.",
      "The slopes match too, so $f$ is differentiable at $x=1$.",
    ],
    whyWrong: {
      1: "Check the slopes again: $2x$ at $x=1$ is $2$, and the right piece also has slope $2$. No corner.",
    },
  },
  {
    id: "x23-q13",
    topic: "2.4",
    prompt:
      "Let $f(x)=\\begin{cases}x^3, & x\\le 1\\\\ ax+b, & x>1\\end{cases}$. For what values of $a$ and $b$ is $f$ differentiable at $x=1$?",
    choices: [
      "$a=3,\\ b=2$",
      "$a=1,\\ b=0$",
      "No values of $a$ and $b$ work",
      "$a=3,\\ b=-2$",
    ],
    answer: 3,
    hints: [
      "You need the pieces to meet (continuity) and the slopes to match at $x=1$.",
      "Slopes first: the derivative of $x^3$ at $x=1$ is $3$, and the right piece has slope $a$.",
    ],
    steps: [
      "Match slopes: $\\frac{d}{dx}x^3=3x^2$, which is $3$ at $x=1$. So $a=3$.",
      "Match values: $1^3=a(1)+b$, so $1=a+b$.",
      "With $a=3$: $1=3+b$, so $b=-2$.",
    ],
    whyWrong: {
      0: "Sign slip: from $1=3+b$, you get $b=1-3=-2$.",
      1: "Those make the pieces meet, but the slopes don't match: the left slope is $3x^2=3$ at $x=1$, not $1$.",
    },
  },
  // ---------- 2.5 ----------
  {
    id: "x23-q14",
    topic: "2.5",
    prompt: "If $f(x)=\\dfrac{8}{x^2}$, what is $f'(2)$?",
    choices: ["$-8$", "$2$", "$-2$", "$-4$"],
    answer: 2,
    hints: [
      "Rewrite as a power of $x$ before using the power rule: $f(x)=8x^{-2}$.",
      "Bring down the $-2$ and subtract 1 from the exponent: $-2-1=-3$.",
    ],
    steps: [
      "Rewrite: $f(x)=8x^{-2}$.",
      "Power rule: $f'(x)=8(-2)x^{-3}=-16x^{-3}=-\\dfrac{16}{x^3}$.",
      "$f'(2)=-\\dfrac{16}{8}=-2$.",
    ],
    whyWrong: {
      0: "Subtracting 1 from $-2$ gives $-3$, not $-1$. The exponent goes more negative.",
      1: "Check the sign: bringing down the $-2$ makes the derivative negative.",
      3: "You kept the exponent at $-2$. After bringing it down, subtract 1: $x^{-3}$.",
    },
  },
  {
    id: "x23-q15",
    topic: "2.5",
    prompt: "If $y=\\dfrac{x^3-2\\sqrt{x}}{x}$, then $\\dfrac{dy}{dx}=$",
    choices: [
      "$2x-x^{-3/2}$",
      "$2x+x^{-3/2}$",
      "$3x^2-x^{-1/2}$",
      "$2x+x^{-1/2}$",
    ],
    answer: 1,
    hints: [
      "The denominator is a single term, so split the fraction and rewrite each piece as a power of $x$.",
      "$\\dfrac{x^3}{x}-\\dfrac{2x^{1/2}}{x}=x^2-2x^{-1/2}$. Now use the power rule on each piece.",
    ],
    steps: [
      "Split: $y=\\dfrac{x^3}{x}-\\dfrac{2x^{1/2}}{x}=x^2-2x^{-1/2}$.",
      "$\\frac{d}{dx}x^2=2x$.",
      "$\\frac{d}{dx}(-2x^{-1/2})=-2\\cdot\\left(-\\frac{1}{2}\\right)x^{-3/2}=x^{-3/2}$.",
      "So $y'=2x+x^{-3/2}$.",
    ],
    whyWrong: {
      0: "Watch the signs: $-2$ times $-\\frac{1}{2}$ is $+1$.",
      2: "That's the derivative of the top divided by the derivative of the bottom. Simplify first instead.",
      3: "After bringing down the $-\\frac{1}{2}$, subtract 1 from the exponent: $-\\frac{1}{2}-1=-\\frac{3}{2}$.",
    },
  },
  // ---------- 2.6 ----------
  {
    id: "x23-q16",
    topic: "2.6",
    prompt: "If $f(x)=2x^3-5x^2+4$, what is $f'(2)$?",
    choices: ["$0$", "$14$", "$44$", "$4$"],
    answer: 3,
    hints: [
      "Differentiate term by term. The constant $4$ has derivative $0$.",
      "$f'(x)=6x^2-10x$. Now plug in $x=2$.",
    ],
    steps: [
      "$f'(x)=6x^2-10x$.",
      "$f'(2)=6(4)-10(2)=24-20$.",
      "$f'(2)=4$.",
    ],
    whyWrong: {
      0: "That's $f(2)=16-20+4$. The question asks for the derivative at $2$.",
      1: "The derivative of $5x^2$ is $10x$, not $10$. Keep the $x$.",
      2: "Keep the minus sign: the derivative of $-5x^2$ is $-10x$.",
    },
  },
  {
    id: "x23-q17",
    topic: "2.6",
    prompt: "Which is an equation of the line tangent to $f(x)=x^2-3x+5$ at $x=1$?",
    choices: [
      "$y=-x+4$",
      "$y=-x+3$",
      "$y=x+2$",
      "$y-3=(2x-3)(x-1)$",
    ],
    answer: 0,
    hints: [
      "You need a point $(1,f(1))$ and a slope $f'(1)$. Then use $y-f(a)=f'(a)(x-a)$.",
      "$f(1)=3$ and $f'(x)=2x-3$. Evaluate the slope at $x=1$.",
    ],
    steps: [
      "Point: $f(1)=1-3+5=3$, so $(1,3)$.",
      "Slope: $f'(x)=2x-3$, so $f'(1)=-1$.",
      "Line: $y-3=-1(x-1)$.",
      "Solve for $y$: $y=-x+1+3=-x+4$.",
    ],
    whyWrong: {
      1: "The $y$-intercept isn't $f(1)$. Start from $y-3=-1(x-1)$ and simplify.",
      2: "That's the normal line (slope $1$). The tangent line uses slope $f'(1)=-1$.",
      3: "The slope must be a number, $f'(1)$, not the formula $f'(x)$. Plug in $x=1$ first.",
    },
  },
  {
    id: "x23-q18",
    topic: "2.6",
    prompt:
      "At which $x$-values is the tangent line to $f(x)=x^3-3x^2+2$ parallel to the line $y=9x-1$?",
    choices: [
      "$x=-3$ and $x=1$",
      "$x=0$ and $x=2$",
      "$x=-1$ and $x=3$",
      "$x=3$ only",
    ],
    answer: 2,
    hints: [
      "Parallel lines have equal slopes, so set $f'(x)$ equal to $9$.",
      "$f'(x)=3x^2-6x$. Solve $3x^2-6x=9$ by moving everything to one side and factoring.",
    ],
    steps: [
      "$f'(x)=3x^2-6x$.",
      "Set $3x^2-6x=9$, so $3x^2-6x-9=0$.",
      "Divide by $3$: $x^2-2x-3=0$, which factors as $(x-3)(x+1)=0$.",
      "So $x=3$ or $x=-1$.",
    ],
    whyWrong: {
      0: "Sign error when factoring: $x^2-2x-3=(x-3)(x+1)$, which gives $x=3$ and $x=-1$.",
      1: "Those are where $f'(x)=0$ (horizontal tangents). Parallel to $y=9x-1$ means slope $9$.",
      3: "The quadratic has two roots. Don't forget $x=-1$.",
    },
  },
  // ---------- 2.9 ----------
  {
    id: "x23-q19",
    topic: "2.9",
    prompt: "If $y=\\dfrac{x}{x+2}$, then $y'=$",
    choices: [
      "$-\\dfrac{2}{(x+2)^2}$",
      "$\\dfrac{2}{(x+2)^2}$",
      "$1$",
      "$\\dfrac{2x+2}{(x+2)^2}$",
    ],
    answer: 1,
    hints: [
      "Use the quotient rule: low d-high minus high d-low, over low squared.",
      "Top $=x$ (derivative $1$), bottom $=x+2$ (derivative $1$). Set up $\\dfrac{1\\cdot(x+2)-x\\cdot 1}{(x+2)^2}$.",
    ],
    steps: [
      "$y'=\\dfrac{1\\cdot(x+2)-x\\cdot 1}{(x+2)^2}$.",
      "Numerator: $x+2-x=2$.",
      "So $y'=\\dfrac{2}{(x+2)^2}$.",
    ],
    whyWrong: {
      0: "The numerator order is reversed. Start with the derivative of the top times the bottom.",
      2: "You can't just divide the derivative of the top by the derivative of the bottom ($\\frac{1}{1}$).",
      3: "The quotient rule has a minus sign in the numerator, not a plus.",
    },
  },
  {
    id: "x23-q20",
    topic: "2.9",
    prompt: "If $f(x)=\\dfrac{x^2}{x+1}$, what is $f'(1)$?",
    choices: ["$2$", "$\\frac{5}{4}$", "$-\\frac{3}{4}$", "$\\frac{3}{4}$"],
    answer: 3,
    hints: [
      "Use the quotient rule: $\\left(\\dfrac{f}{g}\\right)'=\\dfrac{f'g-fg'}{g^2}$.",
      "Top $=x^2$ (derivative $2x$), bottom $=x+1$ (derivative $1$). Set it up, then plug in $x=1$.",
    ],
    steps: [
      "$f'(x)=\\dfrac{2x(x+1)-x^2(1)}{(x+1)^2}$.",
      "At $x=1$: numerator $=2(1)(2)-1=4-1=3$.",
      "Denominator $=(1+1)^2=4$.",
      "$f'(1)=\\dfrac{3}{4}$.",
    ],
    whyWrong: {
      0: "That's the derivative of the top over the derivative of the bottom, $\\frac{2x}{1}$ at $x=1$. Use the quotient rule.",
      1: "The quotient rule has a minus sign: $4-1$, not $4+1$.",
      2: "The numerator order is reversed. It's (derivative of top)(bottom) minus (top)(derivative of bottom).",
    },
  },
  // ---------- 2.10 ----------
  {
    id: "x23-q21",
    topic: "2.10",
    prompt: "If $f(x)=\\tan x$, what is $f'\\left(\\frac{\\pi}{3}\\right)$?",
    choices: ["$\\sqrt{3}$", "$2\\sqrt{3}$", "$4$", "$\\frac{1}{4}$"],
    answer: 2,
    hints: [
      "Recall: $\\frac{d}{dx}\\tan x=\\sec^2 x$.",
      "At $x=\\frac{\\pi}{3}$: $\\cos\\frac{\\pi}{3}=\\frac{1}{2}$, so $\\sec\\frac{\\pi}{3}=2$. Now square it.",
    ],
    steps: [
      "$f'(x)=\\sec^2 x$.",
      "$\\sec\\frac{\\pi}{3}=\\dfrac{1}{\\cos(\\pi/3)}=2$.",
      "$f'\\left(\\frac{\\pi}{3}\\right)=2^2=4$.",
    ],
    whyWrong: {
      0: "That's $\\tan\\frac{\\pi}{3}$ itself. You need the derivative, $\\sec^2 x$.",
      1: "That's $\\sec x\\tan x$, the derivative of $\\sec x$. The derivative of $\\tan x$ is $\\sec^2 x$.",
      3: "That's $\\cos^2\\frac{\\pi}{3}$. Secant is the reciprocal of cosine, so $\\sec^2\\frac{\\pi}{3}=4$.",
    },
  },
  {
    id: "x23-q22",
    topic: "2.10",
    prompt: "If $f(x)=\\csc x$, what is $f'\\left(\\frac{\\pi}{6}\\right)$?",
    choices: ["$2\\sqrt{3}$", "$-2\\sqrt{3}$", "$-4$", "$-\\frac{2}{3}$"],
    answer: 1,
    hints: [
      "Recall: $\\frac{d}{dx}\\csc x=-\\csc x\\cot x$. The \"co\" functions get a minus sign.",
      "At $x=\\frac{\\pi}{6}$: $\\sin\\frac{\\pi}{6}=\\frac{1}{2}$, so $\\csc\\frac{\\pi}{6}=2$. Now find $\\cot\\frac{\\pi}{6}$.",
    ],
    steps: [
      "$f'(x)=-\\csc x\\cot x$.",
      "$\\csc\\frac{\\pi}{6}=\\dfrac{1}{\\sin(\\pi/6)}=2$ and $\\cot\\frac{\\pi}{6}=\\dfrac{\\cos(\\pi/6)}{\\sin(\\pi/6)}=\\sqrt{3}$.",
      "$f'\\left(\\frac{\\pi}{6}\\right)=-(2)(\\sqrt{3})=-2\\sqrt{3}$.",
    ],
    whyWrong: {
      0: "Right size, wrong sign: $\\frac{d}{dx}\\csc x=-\\csc x\\cot x$.",
      2: "That's $-\\csc^2\\frac{\\pi}{6}$, the derivative of $\\cot x$. For $\\csc x$ it's $-\\csc x\\cot x$.",
    },
  },
  {
    id: "x23-q23",
    topic: "2.10",
    prompt: "Which is an equation of the line tangent to $y=\\cot x$ at $x=\\frac{\\pi}{4}$?",
    choices: [
      "$y-1=2\\left(x-\\frac{\\pi}{4}\\right)$",
      "$y-1=-\\sqrt{2}\\left(x-\\frac{\\pi}{4}\\right)$",
      "$y-1=\\frac{1}{2}\\left(x-\\frac{\\pi}{4}\\right)$",
      "$y-1=-2\\left(x-\\frac{\\pi}{4}\\right)$",
    ],
    answer: 3,
    hints: [
      "You need the point $\\left(\\frac{\\pi}{4},\\cot\\frac{\\pi}{4}\\right)$ and the slope from $\\frac{d}{dx}\\cot x=-\\csc^2 x$.",
      "$\\cot\\frac{\\pi}{4}=1$ and $\\csc\\frac{\\pi}{4}=\\sqrt{2}$. Square it for the slope, and keep the minus sign.",
    ],
    steps: [
      "Point: $\\cot\\frac{\\pi}{4}=1$, so $\\left(\\frac{\\pi}{4},1\\right)$.",
      "Derivative: $y'=-\\csc^2 x$.",
      "Slope: $-\\csc^2\\frac{\\pi}{4}=-(\\sqrt{2})^2=-2$.",
      "Tangent line: $y-1=-2\\left(x-\\frac{\\pi}{4}\\right)$.",
    ],
    whyWrong: {
      0: "The \"co\" functions get a minus sign: $\\frac{d}{dx}\\cot x=-\\csc^2 x$.",
      1: "That slope is $-\\csc x\\cot x$, the derivative of $\\csc x$. For $\\cot x$ use $-\\csc^2 x$.",
      2: "Slope $\\frac{1}{2}$ is the normal line. The tangent line uses $y'=-2$.",
    },
  },
  // ---------- 3.2 ----------
  {
    id: "x23-q24",
    topic: "3.2",
    prompt:
      "The point $(3,4)$ lies on the circle $x^2+y^2=25$. What is $\\frac{dy}{dx}$ at that point?",
    choices: ["$-\\frac{3}{4}$", "$\\frac{3}{4}$", "$-\\frac{4}{3}$", "$\\frac{4}{3}$"],
    answer: 0,
    hints: [
      "Differentiate both sides with respect to $x$. The $y^2$ term needs the chain rule: $2y\\frac{dy}{dx}$.",
      "You should get $2x+2y\\frac{dy}{dx}=0$. Solve for $\\frac{dy}{dx}$, then plug in the point.",
    ],
    steps: [
      "Differentiate: $2x+2yy'=0$.",
      "Solve: $y'=-\\dfrac{2x}{2y}=-\\dfrac{x}{y}$.",
      "Plug in $(3,4)$: $y'=-\\dfrac{3}{4}$.",
    ],
    whyWrong: {
      1: "Sign slip: moving $2x$ to the other side makes it $-2x$.",
      2: "That's $-\\frac{y}{x}$. The $x$ goes on top: $y'=-\\frac{x}{y}$.",
    },
  },
  {
    id: "x23-q25",
    topic: "3.2",
    prompt:
      "The point $(2,1)$ lies on the curve $x^3+y^3=9$. What is the slope of the tangent line to the curve at that point?",
    choices: ["$4$", "$-2$", "$-4$", "$-\\frac{1}{4}$"],
    answer: 2,
    hints: [
      "Differentiate each term with respect to $x$. The $y^3$ term picks up a factor of $\\frac{dy}{dx}$.",
      "You should get $3x^2+3y^2\\frac{dy}{dx}=0$. Solve for $\\frac{dy}{dx}$.",
    ],
    steps: [
      "Differentiate: $3x^2+3y^2y'=0$.",
      "Solve: $y'=-\\dfrac{3x^2}{3y^2}=-\\dfrac{x^2}{y^2}$.",
      "Plug in $(2,1)$: $y'=-\\dfrac{4}{1}=-4$.",
    ],
    whyWrong: {
      0: "Sign slip: when $3x^2$ moves to the other side, it becomes negative.",
      1: "The powers matter: $y'=-\\frac{x^2}{y^2}$, so square both coordinates.",
      3: "That's the reciprocal. The $x^2$ goes on top.",
    },
  },
  {
    id: "x23-q26",
    topic: "3.2",
    prompt:
      "The point $(2,2)$ lies on the curve $xy^2+x=10$. What is $\\frac{dy}{dx}$ at that point?",
    choices: ["$-\\frac{1}{8}$", "$-\\frac{5}{8}$", "$\\frac{5}{8}$", "$-\\frac{1}{2}$"],
    answer: 1,
    hints: [
      "The term $xy^2$ is a product, so use the product rule. The $y^2$ also needs the chain rule.",
      "$\\frac{d}{dx}[xy^2]=y^2+2xy\\frac{dy}{dx}$. Differentiate the whole equation, then plug in $x=2$, $y=2$.",
    ],
    steps: [
      "Differentiate: $y^2+2xyy'+1=0$.",
      "Plug in $(2,2)$: $4+8y'+1=0$.",
      "So $8y'=-5$.",
      "$y'=-\\dfrac{5}{8}$.",
    ],
    whyWrong: {
      0: "You dropped the $y^2$ from the product rule. $\\frac{d}{dx}[xy^2]=y^2+2xyy'$.",
      2: "Sign slip: $8y'=-5$, so $y'$ is negative.",
      3: "You forgot to differentiate the $+x$ term, which gives $+1$.",
    },
  },
  // ---------- 3.3 ----------
  {
    id: "x23-q27",
    topic: "3.3",
    prompt:
      "The function $f$ is differentiable and one-to-one, with values in the table below. If $g=f^{-1}$, what is $g'(3)$?",
    table: {
      head: ["$x$", "$f(x)$", "$f'(x)$"],
      rows: [
        ["$1$", "$2$", "$1$"],
        ["$2$", "$3$", "$4$"],
        ["$3$", "$5$", "$2$"],
        ["$5$", "$8$", "$3$"],
      ],
    },
    choices: ["$\\frac{1}{2}$", "$4$", "$\\frac{1}{4}$", "$2$"],
    answer: 2,
    hints: [
      "$g'(3)=\\dfrac{1}{f'(g(3))}$. First figure out $g(3)$.",
      "Look for $3$ in the $f(x)$ column, not the $x$ column. Which $x$ gives $f(x)=3$?",
    ],
    steps: [
      "$f(2)=3$, so $g(3)=2$.",
      "$f'(2)=4$ from the table.",
      "$g'(3)=\\dfrac{1}{f'(2)}=\\dfrac{1}{4}$.",
    ],
    whyWrong: {
      0: "That's $\\frac{1}{f'(3)}$. You looked up $3$ in the $x$ column instead of the $f(x)$ column.",
      1: "That's $f'(2)$. Don't forget to take the reciprocal.",
    },
  },
  {
    id: "x23-q28",
    topic: "3.3",
    prompt:
      "Let $f(x)=x^3+2x+3$, and let $g$ be the inverse function of $f$. What is $g'(6)$?",
    choices: ["$5$", "$\\frac{1}{110}$", "$1$", "$\\frac{1}{5}$"],
    answer: 3,
    hints: [
      "Use $g'(a)=\\dfrac{1}{f'(g(a))}$. You need $g(6)$ first.",
      "$g(6)$ is the $x$-value where $f(x)=6$. Try small integers in $x^3+2x+3=6$.",
    ],
    steps: [
      "Find $g(6)$: $x=1$ gives $1+2+3=6$, so $g(6)=1$.",
      "$f'(x)=3x^2+2$, so $f'(1)=5$.",
      "$g'(6)=\\dfrac{1}{f'(1)}=\\dfrac{1}{5}$.",
    ],
    whyWrong: {
      0: "That's $f'(1)$ itself. The inverse's slope is the reciprocal.",
      1: "That's $\\frac{1}{f'(6)}$. You need $f'$ at $g(6)=1$, not at $6$.",
      2: "That's $g(6)$, the value of the inverse. The question asks for its derivative.",
    },
  },
  // ---------- 3.5 ----------
  {
    id: "x23-q29",
    topic: "3.5",
    prompt: "If $y=\\ln\\left(x^4\\sqrt{x+1}\\right)$ for $x>0$, then $\\frac{dy}{dx}=$",
    choices: [
      "$\\dfrac{1}{x^4\\sqrt{x+1}}$",
      "$\\dfrac{4}{x}+\\dfrac{1}{2(x+1)}$",
      "$\\dfrac{4}{x}+\\dfrac{1}{x+1}$",
      "$\\dfrac{4}{x}\\cdot\\dfrac{1}{2(x+1)}$",
    ],
    answer: 1,
    hints: [
      "Use log properties before differentiating: a log of a product is a sum of logs, and powers come out front.",
      "$y=\\ln x^4+\\ln(x+1)^{1/2}=4\\ln x+\\frac{1}{2}\\ln(x+1)$. Now differentiate each piece.",
    ],
    steps: [
      "Rewrite: $y=4\\ln x+\\frac{1}{2}\\ln(x+1)$.",
      "$\\frac{d}{dx}(4\\ln x)=\\dfrac{4}{x}$.",
      "$\\frac{d}{dx}\\left(\\frac{1}{2}\\ln(x+1)\\right)=\\dfrac{1}{2}\\cdot\\dfrac{1}{x+1}$.",
      "So $y'=\\dfrac{4}{x}+\\dfrac{1}{2(x+1)}$.",
    ],
    whyWrong: {
      0: "That's only $\\frac{1}{u}$. The chain rule also needs $u'$ on top. Splitting with log properties is easier.",
      2: "$\\sqrt{x+1}=(x+1)^{1/2}$, so a $\\frac{1}{2}$ comes out in front of $\\ln(x+1)$.",
      3: "Log of a product turns into a sum of logs, so the derivatives add, not multiply.",
    },
  },
  {
    id: "x23-q30",
    topic: "3.5",
    prompt: "If $y=\\dfrac{e^{3x}}{x}$, then $\\frac{dy}{dx}=$",
    choices: [
      "$\\dfrac{e^{3x}(1-3x)}{x^2}$",
      "$3e^{3x}$",
      "$\\dfrac{e^{3x}(x-1)}{x^2}$",
      "$\\dfrac{e^{3x}(3x-1)}{x^2}$",
    ],
    answer: 3,
    hints: [
      "The last operation is division, so start with the quotient rule. The top, $e^{3x}$, needs the chain rule.",
      "Top$'=3e^{3x}$ and bottom$'=1$. Set up $\\dfrac{3e^{3x}\\cdot x-e^{3x}\\cdot 1}{x^2}$.",
    ],
    steps: [
      "Quotient rule: $y'=\\dfrac{3e^{3x}\\cdot x-e^{3x}\\cdot 1}{x^2}$.",
      "Factor $e^{3x}$ out of the numerator: $e^{3x}(3x-1)$.",
      "So $y'=\\dfrac{e^{3x}(3x-1)}{x^2}$.",
    ],
    whyWrong: {
      0: "The numerator order is reversed. Start with the derivative of the top times the bottom.",
      1: "That's the derivative of the top over the derivative of the bottom. Use the quotient rule.",
      2: "You forgot the chain-rule factor $3$ when differentiating $e^{3x}$.",
    },
  },
  // ---------- 3.6 ----------
  {
    id: "x23-q31",
    topic: "3.6",
    prompt: "If $f(x)=x^4-3x^2+5x$, what is $f''(1)$?",
    choices: ["$3$", "$6$", "$24$", "$18$"],
    answer: 1,
    hints: [
      "Find $f'(x)$, then differentiate again to get $f''(x)$.",
      "$f'(x)=4x^3-6x+5$. Differentiate that, then plug in $x=1$.",
    ],
    steps: [
      "$f'(x)=4x^3-6x+5$.",
      "$f''(x)=12x^2-6$.",
      "$f''(1)=12-6=6$.",
    ],
    whyWrong: {
      0: "That's $f'(1)$. You need to differentiate one more time.",
      2: "That's $f'''(1)$. You differentiated one time too many.",
      3: "Keep the minus sign: the derivative of $-6x$ is $-6$, so $12-6=6$.",
    },
  },
  {
    id: "x23-q32",
    topic: "3.6",
    prompt: "If $y=\\sin(2x)$, then $\\frac{d^2y}{dx^2}=$",
    choices: [
      "$4\\sin(2x)$",
      "$-2\\sin(2x)$",
      "$-4\\sin(2x)$",
      "$-\\sin(2x)$",
    ],
    answer: 2,
    hints: [
      "Differentiate twice. Each time, the chain rule brings out a factor of $2$ from the inside $2x$.",
      "$y'=2\\cos(2x)$. Now differentiate $2\\cos(2x)$, remembering $\\frac{d}{dx}\\cos u=-\\sin u\\cdot u'$.",
    ],
    steps: [
      "$y'=\\cos(2x)\\cdot 2=2\\cos(2x)$.",
      "$y''=2\\cdot(-\\sin(2x))\\cdot 2$.",
      "$y''=-4\\sin(2x)$.",
    ],
    whyWrong: {
      0: "The derivative of $\\cos$ is $-\\sin$, so the second derivative is negative.",
      1: "You only used the chain-rule factor $2$ once. Each derivative brings out another $2$.",
      3: "You forgot both chain-rule factors of $2$ from the inside $2x$.",
    },
  },
];
