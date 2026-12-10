import type { Question } from "./types";

export const extraUnit5: Question[] = [
  // ---------- 5.1 Mean Value Theorem ----------
  {
    id: "x5-q1",
    topic: "5.1",
    prompt:
      "Let $f(x)=x^3$. Find the value of $c$ in $(0,3)$ guaranteed by the Mean Value Theorem on $[0,3]$.",
    choices: ["$c=9$", "$c=\\sqrt{3}$", "$c=\\frac{3}{2}$", "$c=3$"],
    answer: 1,
    hints: [
      "The MVT says $f'(c)$ equals the average rate of change $\\frac{f(b)-f(a)}{b-a}$.",
      "The average rate is $\\frac{27-0}{3-0}=9$. Now set $f'(c)=3c^2$ equal to $9$.",
    ],
    steps: [
      "$f$ is a polynomial, so it is continuous on $[0,3]$ and differentiable on $(0,3)$.",
      "Average rate: $\\frac{f(3)-f(0)}{3-0}=\\frac{27}{3}=9$.",
      "$f'(c)=3c^2=9$, so $c^2=3$.",
      "$c=\\sqrt{3}\\approx 1.732$, which is in $(0,3)$. (Reject $-\\sqrt{3}$.)",
    ],
    whyWrong: {
      0: "$9$ is the average rate of change (the slope), not the $x$-value $c$.",
      3: "Don't drop the $3$ in $f'(c)=3c^2$. Solving $3c^2=9$ gives $c^2=3$, not $c^2=9$.",
    },
  },
  {
    id: "x5-q2",
    topic: "5.1",
    prompt:
      "Let $f(x)=\\frac{1}{x}$. Find the value of $c$ guaranteed by the Mean Value Theorem on $[1,4]$.",
    choices: [
      "$c=-\\frac{1}{4}$",
      "$c=\\frac{5}{2}$",
      "$c=-2$ and $c=2$",
      "$c=2$",
    ],
    answer: 3,
    hints: [
      "Find the average rate of change $\\frac{f(4)-f(1)}{4-1}$, then set $f'(c)$ equal to it.",
      "The average rate is $\\frac{\\frac{1}{4}-1}{3}=-\\frac{1}{4}$, and $f'(c)=-\\frac{1}{c^2}$.",
    ],
    steps: [
      "$f$ is continuous on $[1,4]$ and differentiable on $(1,4)$ (the break at $x=0$ is outside).",
      "Average rate: $\\frac{\\frac{1}{4}-1}{4-1}=\\frac{-\\frac{3}{4}}{3}=-\\frac{1}{4}$.",
      "$-\\frac{1}{c^2}=-\\frac{1}{4}$, so $c^2=4$ and $c=\\pm 2$.",
      "Only $c=2$ is in $(1,4)$.",
    ],
    whyWrong: {
      2: "$c=-2$ is not in the interval $(1,4)$. The MVT only promises a $c$ inside the interval.",
      1: "$\\frac{5}{2}$ is the midpoint. The MVT point is where the slope matches, which usually isn't the midpoint.",
    },
  },
  {
    id: "x5-q3",
    topic: "5.1",
    prompt:
      "The function $h$ is differentiable for all real numbers. Selected values are shown in the table. Which statement is guaranteed by the Mean Value Theorem?",
    table: {
      head: ["$x$", "$1$", "$3$", "$4$", "$7$"],
      rows: [["$h(x)$", "$2$", "$10$", "$4$", "$13$"]],
    },
    choices: [
      "$h'(c)=3$ for some $c$ in $(4,7)$",
      "$h'(c)=9$ for some $c$ in $(4,7)$",
      "$h'(c)=4$ for some $c$ in $(3,4)$",
      "$h'(c)=0$ for some $c$ in $(1,3)$",
    ],
    answer: 0,
    hints: [
      "On each subinterval, the MVT guarantees $h'(c)$ equals the difference quotient $\\frac{\\Delta h}{\\Delta x}$.",
      "Compute the difference quotient on $[1,3]$, $[3,4]$, and $[4,7]$, then compare with the choices.",
    ],
    steps: [
      "$h$ is differentiable, so it is continuous too; the MVT applies on every subinterval.",
      "On $[1,3]$: $\\frac{10-2}{3-1}=4$.",
      "On $[3,4]$: $\\frac{4-10}{4-3}=-6$.",
      "On $[4,7]$: $\\frac{13-4}{7-4}=\\frac{9}{3}=3$.",
      "So $h'(c)=3$ for some $c$ in $(4,7)$.",
    ],
    whyWrong: {
      1: "$9$ is the change in $h$. You still need to divide by the change in $x$, which is $3$.",
      2: "The slope $4$ belongs to the interval $[1,3]$. On $[3,4]$ the average rate is $-6$.",
    },
  },
  {
    id: "x5-q4",
    topic: "5.1",
    prompt:
      "For which function do the hypotheses of the Mean Value Theorem hold on the given interval?",
    choices: [
      "$f(x)=|x-2|$ on $[0,4]$",
      "$f(x)=\\frac{1}{x-1}$ on $[0,3]$",
      "$f(x)=\\sqrt{x+1}$ on $[0,3]$",
      "$f(x)=x^{2/3}$ on $[-1,1]$",
    ],
    answer: 2,
    hints: [
      "The MVT needs two things: continuous on the closed interval and differentiable on the open interval.",
      "Look for a break, a corner, or a cusp inside each interval.",
    ],
    steps: [
      "$|x-2|$ has a corner at $x=2$, inside $(0,4)$: not differentiable there.",
      "$\\frac{1}{x-1}$ has a vertical asymptote at $x=1$, inside $[0,3]$: not continuous.",
      "$x^{2/3}$ has a cusp at $x=0$, inside $(-1,1)$: $f'(x)=\\frac{2}{3x^{1/3}}$ is undefined there.",
      "$\\sqrt{x+1}$ is continuous on $[0,3]$ and $f'(x)=\\frac{1}{2\\sqrt{x+1}}$ exists on $(0,3)$.",
      "So the MVT applies to $\\sqrt{x+1}$ on $[0,3]$.",
    ],
    whyWrong: {
      3: "$x^{2/3}$ is continuous, but it has a cusp at $x=0$, so it isn't differentiable on all of $(-1,1)$.",
      0: "$|x-2|$ is continuous, but its corner at $x=2$ means it isn't differentiable on all of $(0,4)$.",
    },
  },

  // ---------- 5.2 EVT, extrema, critical points ----------
  {
    id: "x5-q5",
    topic: "5.2",
    prompt: "Find all critical points of $f(x)=x^3-12x+5$.",
    choices: [
      "$x=2$ only",
      "$x=0$ only",
      "$x=-2$ and $x=2$",
      "$x=-4$ and $x=4$",
    ],
    answer: 2,
    hints: [
      "Critical points are where $f'(x)=0$ or $f'(x)$ does not exist. This $f$ is a polynomial, so $f'$ always exists.",
      "$f'(x)=3x^2-12$. Set it equal to $0$ and solve.",
    ],
    steps: [
      "$f'(x)=3x^2-12$.",
      "$3x^2-12=0 \\Rightarrow x^2=4$.",
      "$x=-2$ or $x=2$.",
      "$f'$ exists everywhere, so those are the only critical points.",
    ],
    whyWrong: {
      0: "$x^2=4$ has two solutions. Don't forget $x=-2$.",
      3: "From $x^2=4$, take the square root: $x=\\pm 2$, not $\\pm 4$.",
    },
  },
  {
    id: "x5-q6",
    topic: "5.2",
    prompt: "Find all critical points of $f(x)=x-3x^{1/3}$.",
    choices: [
      "$x=1$ only",
      "$x=-1$, $x=0$, and $x=1$",
      "$x=-1$ and $x=1$ only",
      "$x=0$ only",
    ],
    answer: 1,
    hints: [
      "Check both kinds of critical points: where $f'=0$ and where $f'$ does not exist (but $f$ does).",
      "$f'(x)=1-x^{-2/3}=\\frac{x^{2/3}-1}{x^{2/3}}$. Look at the numerator and the denominator separately.",
    ],
    steps: [
      "$f'(x)=1-x^{-2/3}=\\frac{x^{2/3}-1}{x^{2/3}}$.",
      "Numerator $0$: $x^{2/3}=1$, so $x^2=1$ and $x=\\pm 1$.",
      "Denominator $0$: $x=0$, where $f'$ is undefined but $f(0)=0$ is defined.",
      "Critical points: $x=-1$, $x=0$, $x=1$.",
    ],
    whyWrong: {
      2: "You missed $x=0$. There $f'$ is undefined (vertical tangent) while $f(0)=0$ exists, so it counts.",
      0: "$x^{2/3}=1$ also works for $x=-1$, since $(-1)^{2/3}=\\left((-1)^2\\right)^{1/3}=1$. And $x=0$ counts too.",
    },
  },
  {
    id: "x5-q7",
    topic: "5.2",
    prompt:
      "On which interval does the Extreme Value Theorem guarantee that $f(x)=\\frac{1}{x}$ has both an absolute maximum and an absolute minimum?",
    choices: [
      "$[-1,1]$",
      "$(0,2]$",
      "$[2,\\infty)$",
      "$[1,4]$",
    ],
    answer: 3,
    hints: [
      "The EVT needs a function that is continuous on a closed, bounded interval $[a,b]$.",
      "$\\frac{1}{x}$ is discontinuous only at $x=0$. Which choice avoids $0$ and is a closed interval with two finite endpoints?",
    ],
    steps: [
      "$[-1,1]$ contains $x=0$, where $\\frac{1}{x}$ is undefined: not continuous.",
      "$(0,2]$ is not closed; $\\frac{1}{x}$ grows without bound near $0$, so there is no max.",
      "$[2,\\infty)$ is not bounded; $\\frac{1}{x}$ approaches $0$ but never reaches it, so no min.",
      "$[1,4]$ is closed and bounded, and $\\frac{1}{x}$ is continuous there. EVT applies.",
    ],
    whyWrong: {
      2: "$[2,\\infty)$ has no right endpoint. The values get closer and closer to $0$ but never reach a smallest value.",
      0: "$\\frac{1}{x}$ has a vertical asymptote at $x=0$, which is inside $[-1,1]$.",
    },
  },

  // ---------- 5.3 Increasing / decreasing ----------
  {
    id: "x5-q8",
    topic: "5.3",
    prompt: "On which interval is $f(x)=x^2-6x+2$ increasing?",
    choices: [
      "$(3,\\infty)$",
      "$(-\\infty,3)$",
      "$(3-\\sqrt{7},\\,3+\\sqrt{7})$",
      "$(-\\infty,3-\\sqrt{7})$ and $(3+\\sqrt{7},\\infty)$",
    ],
    answer: 0,
    hints: [
      "$f$ is increasing where $f'(x)>0$. Look at the derivative, not at $f$ itself.",
      "$f'(x)=2x-6$. Where is that positive?",
    ],
    steps: [
      "$f'(x)=2x-6$.",
      "$f'(x)=0$ at $x=3$.",
      "$f'(4)=2>0$ and $f'(0)=-6<0$.",
      "$f$ is increasing on $(3,\\infty)$ because $f'>0$ there.",
    ],
    whyWrong: {
      3: "That's where $f(x)>0$. Whether $f$ is positive says nothing about increasing; use the sign of $f'$.",
      1: "On $(-\\infty,3)$, $f'<0$, so $f$ is decreasing there.",
    },
  },
  {
    id: "x5-q9",
    topic: "5.3",
    prompt: "On which interval is $f(x)=2x^3-3x^2-36x$ decreasing?",
    choices: [
      "$(-\\infty,-2)$ and $(3,\\infty)$",
      "$(-3,2)$",
      "$\\left(-\\infty,\\frac{1}{2}\\right)$",
      "$(-2,3)$",
    ],
    answer: 3,
    hints: [
      "$f$ is decreasing where $f'(x)<0$. Find $f'$ and factor it.",
      "$f'(x)=6x^2-6x-36=6(x^2-x-6)$. Factor the quadratic, then test a point in each interval.",
    ],
    steps: [
      "$f'(x)=6x^2-6x-36=6(x-3)(x+2)$.",
      "Critical points: $x=-2$ and $x=3$.",
      "Test: $f'(-3)=36>0$, $f'(0)=-36<0$, $f'(4)=36>0$.",
      "$f'<0$ on $(-2,3)$, so $f$ is decreasing there.",
    ],
    whyWrong: {
      0: "Those intervals have $f'>0$, so $f$ is increasing there.",
      1: "Check the factoring: $x^2-x-6=(x-3)(x+2)$, so the zeros are $x=3$ and $x=-2$.",
      2: "That's where $f''(x)=12x-6<0$, which is about concavity, not decreasing.",
    },
  },
  {
    id: "x5-q10",
    topic: "5.3",
    prompt: "On which interval is $f(x)=xe^{-x}$ increasing?",
    choices: [
      "$(1,\\infty)$",
      "$(-\\infty,1)$",
      "$(-\\infty,2)$",
      "$(0,\\infty)$",
    ],
    answer: 1,
    hints: [
      "Use the product rule to find $f'$, then decide where $f'>0$.",
      "$f'(x)=e^{-x}-xe^{-x}=(1-x)e^{-x}$. Since $e^{-x}>0$ always, only $1-x$ matters.",
    ],
    steps: [
      "$f'(x)=e^{-x}+x(-e^{-x})=(1-x)e^{-x}$.",
      "$e^{-x}>0$ for all $x$, so the sign of $f'$ follows $1-x$.",
      "$1-x>0$ when $x<1$.",
      "$f$ is increasing on $(-\\infty,1)$ because $f'>0$ there.",
    ],
    whyWrong: {
      0: "For $x>1$, $1-x<0$, so $f'<0$ and $f$ is decreasing.",
      3: "$(0,\\infty)$ is where $f(x)>0$. Use the sign of $f'$, not $f$.",
    },
  },
  {
    id: "x5-q11",
    topic: "5.3",
    prompt: "On which interval(s) is $f(x)=x+\\frac{4}{x}$ decreasing?",
    choices: [
      "$(-2,2)$",
      "$(-\\infty,-2)$ and $(2,\\infty)$",
      "$(-2,0)$ and $(0,2)$",
      "$(0,2)$ only",
    ],
    answer: 2,
    hints: [
      "Find $f'$ and write it as one fraction. Remember $x=0$ is not in the domain.",
      "$f'(x)=1-\\frac{4}{x^2}=\\frac{x^2-4}{x^2}$. The denominator is always positive, so look at $x^2-4$.",
    ],
    steps: [
      "$f'(x)=1-\\frac{4}{x^2}=\\frac{(x-2)(x+2)}{x^2}$.",
      "Split points: $x=-2$, $x=0$ (not in domain), $x=2$.",
      "$x^2>0$, so the sign of $f'$ follows $(x-2)(x+2)$, which is negative for $-2<x<2$.",
      "Leaving out $x=0$: $f$ is decreasing on $(-2,0)$ and $(0,2)$.",
    ],
    whyWrong: {
      0: "$f$ isn't defined at $x=0$, so you can't use one interval across it. In fact $f(-1)=-5<f(1)=5$.",
      3: "$f'<0$ on $(-2,0)$ too. Test $x=-1$: $f'(-1)=1-4=-3<0$.",
    },
  },

  // ---------- 5.4 First derivative test ----------
  {
    id: "x5-q12",
    topic: "5.4",
    prompt:
      "The derivative of $f$ is $f'(x)=(x-1)(x+3)$. At what value of $x$ does $f$ have a relative maximum?",
    choices: ["$x=1$", "$x=-1$", "$x=3$", "$x=-3$"],
    answer: 3,
    hints: [
      "A relative max happens where $f'$ changes from positive to negative.",
      "The critical points are $x=-3$ and $x=1$. Test the sign of $f'$ on each side of them.",
    ],
    steps: [
      "Critical points: $x=-3$ and $x=1$.",
      "Test: $f'(-4)=5>0$, $f'(0)=-3<0$, $f'(2)=5>0$.",
      "At $x=-3$: $f'$ changes $+$ to $-$, so relative maximum.",
      "At $x=1$: $f'$ changes $-$ to $+$, so relative minimum.",
    ],
    whyWrong: {
      0: "At $x=1$, $f'$ goes from $-$ to $+$, which is a relative minimum.",
      2: "Watch the sign: $x+3=0$ gives $x=-3$, not $3$.",
    },
  },
  {
    id: "x5-q13",
    topic: "5.4",
    prompt: "What is the relative maximum value of $f(x)=x^3-6x^2+9x+2$?",
    choices: ["$1$", "$6$", "$2$", "$3$"],
    answer: 1,
    hints: [
      "Find the critical points, then use the sign of $f'$ to see which one is a max.",
      "$f'(x)=3x^2-12x+9=3(x-1)(x-3)$. After finding which $x$ gives the max, plug it into $f$.",
    ],
    steps: [
      "$f'(x)=3(x-1)(x-3)$, so critical points $x=1$ and $x=3$.",
      "$f'>0$ for $x<1$, $f'<0$ on $(1,3)$, $f'>0$ for $x>3$.",
      "At $x=1$, $f'$ changes $+$ to $-$: relative maximum.",
      "$f(1)=1-6+9+2=6$.",
    ],
    whyWrong: {
      0: "$x=1$ is where the max happens. The question asks for the max value, $f(1)$.",
      2: "$2=f(3)$ is the relative minimum value.",
    },
  },
  {
    id: "x5-q14",
    topic: "5.4",
    prompt:
      "The derivative of $f$ is $f'(x)=x^2(x-4)$. Which statement about the relative extrema of $f$ is true?",
    choices: [
      "Relative maximum at $x=0$ and relative minimum at $x=4$",
      "Relative minimum at $x=4$ only",
      "Relative minima at $x=0$ and $x=4$",
      "Relative maximum at $x=4$ only",
    ],
    answer: 1,
    hints: [
      "Use the first derivative test: an extremum needs a sign change in $f'$.",
      "$x^2\\ge 0$, so the sign of $f'$ only depends on $x-4$. What happens to the sign at $x=0$?",
    ],
    steps: [
      "Critical points: $x=0$ and $x=4$.",
      "$x^2\\ge 0$, so the sign of $f'$ follows $x-4$.",
      "$x<0$: $-$. $\\ 0<x<4$: $-$. $\\ x>4$: $+$.",
      "At $x=0$: no sign change, so no extremum.",
      "At $x=4$: $-$ to $+$, so relative minimum.",
    ],
    whyWrong: {
      0: "$f'(0)=0$, but $f'$ is negative on both sides of $0$. No sign change means no extremum.",
      3: "At $x=4$, $f'$ goes from $-$ to $+$, which is a minimum.",
    },
  },
  {
    id: "x5-q15",
    topic: "5.4",
    prompt:
      "The derivative of $f$ is $f'(x)=(x+1)(x-2)(x-5)$. Which statement is true?",
    choices: [
      "$f$ has relative maxima at $x=-1$ and $x=5$ and a relative minimum at $x=2$.",
      "$f$ has a relative minimum at $x=2$ only.",
      "$f$ has relative minima at $x=-1$ and $x=5$ and a relative maximum at $x=2$.",
      "$f$ has relative maxima at $x=-1$ and $x=2$ and a relative minimum at $x=5$.",
    ],
    answer: 2,
    hints: [
      "Make a sign chart of $f'$ using the zeros $x=-1$, $x=2$, $x=5$.",
      "Test one point in each of the four intervals, for example $x=-2$, $0$, $3$, $6$.",
    ],
    steps: [
      "$f'(-2)=(-1)(-4)(-7)=-28<0$.",
      "$f'(0)=(1)(-2)(-5)=10>0$.",
      "$f'(3)=(4)(1)(-2)=-8<0$.",
      "$f'(6)=(7)(4)(1)=28>0$.",
      "At $x=-1$: $-$ to $+$, min. At $x=2$: $+$ to $-$, max. At $x=5$: $-$ to $+$, min.",
    ],
    whyWrong: {
      0: "These are reversed. $f'$ goes from negative to positive at $x=-1$ and $x=5$, which gives minima.",
    },
  },

  // ---------- 5.5 Candidates test ----------
  {
    id: "x5-q16",
    topic: "5.5",
    prompt:
      "What are the absolute maximum and absolute minimum values of $f(x)=x^2-4x+1$ on $[0,5]$?",
    choices: [
      "max $1$, min $-3$",
      "max $6$, min $1$",
      "max $5$, min $2$",
      "max $6$, min $-3$",
    ],
    answer: 3,
    hints: [
      "Candidates test: evaluate $f$ at the critical points inside the interval and at both endpoints.",
      "$f'(x)=2x-4=0$ at $x=2$. Your candidates are $x=0$, $x=2$, and $x=5$.",
    ],
    steps: [
      "$f'(x)=2x-4=0 \\Rightarrow x=2$, which is in $[0,5]$.",
      "$f(0)=1$.",
      "$f(2)=4-8+1=-3$.",
      "$f(5)=25-20+1=6$.",
      "Absolute max $6$ (at $x=5$), absolute min $-3$ (at $x=2$).",
    ],
    whyWrong: {
      0: "You skipped the right endpoint: $f(5)=6$ is bigger than $f(0)=1$.",
      2: "Those are $x$-values. The question asks for the max and min values of $f$.",
    },
  },
  {
    id: "x5-q17",
    topic: "5.5",
    prompt:
      "What are the absolute maximum and absolute minimum values of $f(x)=x^3-3x$ on $[0,3]$?",
    choices: [
      "max $18$, min $-2$",
      "max $2$, min $-2$",
      "max $18$, min $0$",
      "max $3$, min $1$",
    ],
    answer: 0,
    hints: [
      "Find the critical points, keep only those in $[0,3]$, and add the endpoints.",
      "$f'(x)=3x^2-3=0$ gives $x=\\pm 1$. Only $x=1$ is in the interval.",
    ],
    steps: [
      "$f'(x)=3x^2-3=3(x-1)(x+1)$; only $x=1$ is in $[0,3]$.",
      "$f(0)=0$.",
      "$f(1)=1-3=-2$.",
      "$f(3)=27-9=18$.",
      "Absolute max $18$, absolute min $-2$.",
    ],
    whyWrong: {
      1: "$f(-1)=2$, but $x=-1$ is outside $[0,3]$. Also don't forget the endpoint $x=3$.",
      2: "You missed the critical point $x=1$, where $f(1)=-2$ is lower than either endpoint.",
    },
  },
  {
    id: "x5-q18",
    topic: "5.5",
    prompt:
      "What is the absolute maximum value of $f(x)=x-\\ln x$ on $\\left[\\frac{1}{2},2\\right]$?",
    choices: [
      "$1$",
      "$\\frac{1}{2}-\\ln 2$",
      "$2-\\ln 2$",
      "$\\frac{1}{2}+\\ln 2$",
    ],
    answer: 2,
    hints: [
      "Candidates test: the critical point inside the interval plus both endpoints.",
      "$f'(x)=1-\\frac{1}{x}=0$ at $x=1$. Evaluate $f$ at $\\frac{1}{2}$, $1$, and $2$. Recall $\\ln\\frac{1}{2}=-\\ln 2$.",
    ],
    steps: [
      "$f'(x)=1-\\frac{1}{x}=0 \\Rightarrow x=1$, which is in the interval.",
      "$f\\left(\\frac{1}{2}\\right)=\\frac{1}{2}-\\ln\\frac{1}{2}=\\frac{1}{2}+\\ln 2\\approx 1.193$.",
      "$f(1)=1-0=1$.",
      "$f(2)=2-\\ln 2\\approx 1.307$.",
      "The largest is $2-\\ln 2$.",
    ],
    whyWrong: {
      0: "$f(1)=1$ is the smallest value here: the absolute minimum, not the maximum.",
      1: "$\\ln\\frac{1}{2}=-\\ln 2$, so $\\frac{1}{2}-\\ln\\frac{1}{2}=\\frac{1}{2}+\\ln 2$.",
      3: "$\\frac{1}{2}+\\ln 2\\approx 1.193$ is a candidate, but $2-\\ln 2\\approx 1.307$ is larger.",
    },
  },
  {
    id: "x5-q19",
    topic: "5.5",
    prompt:
      "What is the absolute minimum value of $f(x)=x+2\\cos x$ on $[0,\\pi]$?",
    choices: [
      "$\\pi-2$",
      "$\\frac{5\\pi}{6}-\\sqrt{3}$",
      "$\\frac{\\pi}{6}+\\sqrt{3}$",
      "$2$",
    ],
    answer: 1,
    hints: [
      "Candidates test: solve $f'(x)=0$ on $[0,\\pi]$, then evaluate $f$ at those points and the endpoints.",
      "$f'(x)=1-2\\sin x=0$ means $\\sin x=\\frac{1}{2}$. There are two solutions in $[0,\\pi]$.",
    ],
    steps: [
      "$f'(x)=1-2\\sin x=0 \\Rightarrow \\sin x=\\frac{1}{2} \\Rightarrow x=\\frac{\\pi}{6}$ or $x=\\frac{5\\pi}{6}$.",
      "$f(0)=0+2=2$.",
      "$f\\left(\\frac{\\pi}{6}\\right)=\\frac{\\pi}{6}+2\\cdot\\frac{\\sqrt{3}}{2}=\\frac{\\pi}{6}+\\sqrt{3}\\approx 2.256$.",
      "$f\\left(\\frac{5\\pi}{6}\\right)=\\frac{5\\pi}{6}-\\sqrt{3}\\approx 0.886$.",
      "$f(\\pi)=\\pi-2\\approx 1.142$.",
      "The smallest is $\\frac{5\\pi}{6}-\\sqrt{3}$.",
    ],
    whyWrong: {
      0: "$\\pi-2$ is the smaller endpoint value, but the critical point $x=\\frac{5\\pi}{6}$ gives something even smaller.",
      2: "$\\frac{\\pi}{6}+\\sqrt{3}$ is the absolute maximum.",
    },
  },

  // ---------- 5.6 Concavity ----------
  {
    id: "x5-q20",
    topic: "5.6",
    prompt: "On which interval is $f(x)=x^3-6x^2+4$ concave up?",
    choices: [
      "$(2,\\infty)$",
      "$(-\\infty,2)$",
      "$(0,4)$",
      "$(4,\\infty)$",
    ],
    answer: 0,
    hints: [
      "Concave up means $f''(x)>0$. Take two derivatives.",
      "$f'(x)=3x^2-12x$, so $f''(x)=6x-12$. Where is that positive?",
    ],
    steps: [
      "$f'(x)=3x^2-12x$.",
      "$f''(x)=6x-12$.",
      "$f''(x)>0$ when $x>2$.",
      "Concave up on $(2,\\infty)$.",
    ],
    whyWrong: {
      2: "$(0,4)$ is where $f'<0$, so that's where $f$ is decreasing, not about concavity.",
      3: "On $(4,\\infty)$, $f'>0$, so $f$ is increasing there. Concavity comes from $f''$.",
    },
  },
  {
    id: "x5-q21",
    topic: "5.6",
    prompt: "Find the point of inflection of $f(x)=x^3+3x^2-x+1$.",
    choices: ["$(1,4)$", "$(-1,0)$", "$(0,1)$", "$(-1,4)$"],
    answer: 3,
    hints: [
      "An inflection point is where $f''$ changes sign. Find $f''$ and its zero.",
      "$f''(x)=6x+6$, which is $0$ at $x=-1$. Then find the $y$-coordinate using $f$, not $f''$.",
    ],
    steps: [
      "$f'(x)=3x^2+6x-1$, so $f''(x)=6x+6$.",
      "$f''(x)=0$ at $x=-1$; $f''<0$ for $x<-1$ and $f''>0$ for $x>-1$, so the sign changes.",
      "$f(-1)=-1+3+1+1=4$.",
      "Inflection point: $(-1,4)$.",
    ],
    whyWrong: {
      1: "The $y$-coordinate comes from $f(-1)$, not $f''(-1)$. Plug $x=-1$ into the original function.",
      0: "$6x+6=0$ gives $x=-1$, not $x=1$.",
    },
  },
  {
    id: "x5-q22",
    topic: "5.6",
    prompt: "On which interval(s) is $f(x)=x^4-6x^2$ concave down?",
    choices: [
      "$(-\\infty,-1)$ and $(1,\\infty)$",
      "$(-1,1)$",
      "$(-\\sqrt{6},0)$ and $(0,\\sqrt{6})$",
      "$(-\\infty,-\\sqrt{3})$ and $(0,\\sqrt{3})$",
    ],
    answer: 1,
    hints: [
      "Concave down means $f''(x)<0$. Find $f''$ and factor it.",
      "$f'(x)=4x^3-12x$, so $f''(x)=12x^2-12=12(x-1)(x+1)$. Make a sign chart.",
    ],
    steps: [
      "$f'(x)=4x^3-12x$.",
      "$f''(x)=12x^2-12=12(x-1)(x+1)$.",
      "Test: $f''(-2)=36>0$, $f''(0)=-12<0$, $f''(2)=36>0$.",
      "Concave down on $(-1,1)$.",
    ],
    whyWrong: {
      0: "Those intervals have $f''>0$, which means concave up.",
      3: "Those are where $f'<0$, so $f$ is decreasing there. Concavity needs the sign of $f''$.",
      2: "That's where $f(x)<0$. The sign of $f$ doesn't tell you concavity.",
    },
  },
  {
    id: "x5-q23",
    topic: "5.6",
    prompt:
      "The derivative of a function $f$ is $f'(x)=x^3-6x^2+20$. At what value(s) of $x$ does the graph of $f$ have a point of inflection?",
    choices: [
      "$x=2$ only",
      "$x=4$ only",
      "$x=0$ and $x=4$",
      "$x=-4$ and $x=0$",
    ],
    answer: 2,
    hints: [
      "Inflection points of $f$ are where $f''$ changes sign. Here $f''$ is the derivative of the given $f'$.",
      "$f''(x)=3x^2-12x=3x(x-4)$. Check the sign on each side of each zero.",
    ],
    steps: [
      "$f''(x)=3x^2-12x=3x(x-4)$.",
      "Zeros: $x=0$ and $x=4$.",
      "Test: $f''(-1)=15>0$, $f''(1)=-9<0$, $f''(5)=15>0$.",
      "$f''$ changes sign at both, so inflection points at $x=0$ and $x=4$.",
    ],
    whyWrong: {
      1: "Don't divide away the factor $x$. $3x(x-4)=0$ also when $x=0$, and $f''$ changes sign there.",
      0: "$x=2$ is where $f''$ itself has its minimum ($f'''=0$), not where $f''$ changes sign.",
    },
  },

  // ---------- 5.7 Second derivative test ----------
  {
    id: "x5-q24",
    topic: "5.7",
    prompt:
      "A twice-differentiable function $f$ has $f'(3)=0$ and $f''(3)=-5$. Which statement is true?",
    choices: [
      "$f$ has a relative minimum at $x=3$.",
      "$f$ has a relative maximum at $x=3$.",
      "$f$ has a point of inflection at $x=3$.",
      "The second derivative test gives no information at $x=3$.",
    ],
    answer: 1,
    hints: [
      "$f'(3)=0$ means $x=3$ is a critical point. The sign of $f''(3)$ tells you the shape there.",
      "$f''(3)<0$ means the graph is concave down at $x=3$. Picture a hill or a cup.",
    ],
    steps: [
      "$f'(3)=0$, so $x=3$ is a critical point.",
      "$f''(3)=-5<0$, so $f$ is concave down there (a hill shape).",
      "By the second derivative test, $f$ has a relative maximum at $x=3$.",
    ],
    whyWrong: {
      0: "Concave down ($f''<0$) at a critical point gives a maximum, not a minimum.",
      3: "The test is only inconclusive when $f''(c)=0$. Here $f''(3)=-5$, so it works.",
    },
  },
  {
    id: "x5-q25",
    topic: "5.7",
    prompt:
      "Let $f(x)=x^3-12x$. Use the second derivative test to classify the critical points of $f$.",
    choices: [
      "Relative minimum at $x=-2$ and relative maximum at $x=2$",
      "Relative minima at both $x=-2$ and $x=2$",
      "The test is inconclusive at both points",
      "Relative maximum at $x=-2$ and relative minimum at $x=2$",
    ],
    answer: 3,
    hints: [
      "Find where $f'(x)=0$, then plug each critical point into $f''$.",
      "$f'(x)=3x^2-12$ gives $x=\\pm 2$, and $f''(x)=6x$.",
    ],
    steps: [
      "$f'(x)=3x^2-12=0 \\Rightarrow x=\\pm 2$.",
      "$f''(x)=6x$.",
      "$f''(-2)=-12<0$: relative maximum at $x=-2$.",
      "$f''(2)=12>0$: relative minimum at $x=2$.",
    ],
    whyWrong: {
      0: "These are reversed. $f''(2)>0$ means concave up, which is a minimum.",
    },
  },
  {
    id: "x5-q26",
    topic: "5.7",
    prompt:
      "Let $f(x)=x^4-2x^2$. Use the second derivative test to classify the critical points of $f$.",
    choices: [
      "Relative maximum at $x=0$; relative minima at $x=-1$ and $x=1$",
      "Relative minimum at $x=0$; relative maxima at $x=-1$ and $x=1$",
      "Relative maximum at $x=0$; the test is inconclusive at $x=\\pm 1$",
      "Relative minima at $x=-1$, $x=0$, and $x=1$",
    ],
    answer: 0,
    hints: [
      "Factor $f'(x)$ to find all three critical points, then plug each into $f''$.",
      "$f'(x)=4x^3-4x=4x(x-1)(x+1)$ and $f''(x)=12x^2-4$.",
    ],
    steps: [
      "$f'(x)=4x^3-4x=4x(x-1)(x+1)$, so $x=-1$, $0$, $1$.",
      "$f''(x)=12x^2-4$.",
      "$f''(0)=-4<0$: relative maximum at $x=0$.",
      "$f''(\\pm 1)=12-4=8>0$: relative minima at $x=-1$ and $x=1$.",
    ],
    whyWrong: {
      1: "Signs are flipped: $f''(0)<0$ means concave down, which is a maximum.",
      2: "$f''(\\pm 1)=8$, not $0$, so the test does give an answer there.",
    },
  },
  {
    id: "x5-q27",
    topic: "5.7",
    prompt:
      "Let $f(x)=e^x-2x$. Which statement about the critical point of $f$ is true?",
    choices: [
      "Relative maximum value $2-2\\ln 2$ at $x=\\ln 2$",
      "Relative minimum value $1$ at $x=0$",
      "Relative minimum value $2-2\\ln 2$ at $x=\\ln 2$",
      "Relative minimum value $2$ at $x=\\ln 2$",
    ],
    answer: 2,
    hints: [
      "Solve $f'(x)=0$, then check the sign of $f''$ there.",
      "$f'(x)=e^x-2=0$ gives $e^x=2$, so $x=\\ln 2$. And $f''(x)=e^x$.",
    ],
    steps: [
      "$f'(x)=e^x-2=0 \\Rightarrow x=\\ln 2$.",
      "$f''(x)=e^x$, so $f''(\\ln 2)=2>0$: relative minimum.",
      "$f(\\ln 2)=e^{\\ln 2}-2\\ln 2=2-2\\ln 2$.",
      "Relative minimum value $2-2\\ln 2$ at $x=\\ln 2$.",
    ],
    whyWrong: {
      0: "$f''(\\ln 2)=2>0$ means concave up, which gives a minimum.",
      3: "$2$ is just $e^{\\ln 2}$. Don't forget the $-2x$ term: $f(\\ln 2)=2-2\\ln 2$.",
    },
  },

  // ---------- 5.8 Graphs of f and f' ----------
  {
    id: "x5-q28",
    topic: "5.8",
    prompt:
      "The graph of $f'$, the derivative of $f$, is a straight line with positive slope that crosses the $x$-axis at $x=2$. Which statement about $f$ is true?",
    choices: [
      "$f$ has a relative maximum at $x=2$.",
      "$f$ has a point of inflection at $x=2$.",
      "$f$ is decreasing for $x>2$.",
      "$f$ has a relative minimum at $x=2$.",
    ],
    answer: 3,
    hints: [
      "You're reading the graph of $f'$. Below the axis means $f$ decreases; above means $f$ increases.",
      "A line with positive slope through $(2,0)$ is below the axis for $x<2$ and above it for $x>2$.",
    ],
    steps: [
      "$f'<0$ for $x<2$: $f$ is decreasing.",
      "$f'>0$ for $x>2$: $f$ is increasing.",
      "At $x=2$, $f'$ changes from $-$ to $+$, so $f$ has a relative minimum.",
      "(Since $f'$ is always increasing, $f$ is concave up everywhere: no inflection point.)",
    ],
    whyWrong: {
      0: "$f'$ goes from negative to positive at $x=2$. That's a minimum of $f$.",
      1: "An inflection point of $f$ needs $f'$ to switch from rising to falling (or back). A straight line with positive slope always rises.",
    },
  },
  {
    id: "x5-q29",
    topic: "5.8",
    prompt:
      "The graph of $f$ is an upward-opening parabola with vertex at $(1,-4)$. Which best describes the graph of $f'$?",
    choices: [
      "A line with positive slope that crosses the $x$-axis at $x=1$",
      "A line with negative slope that crosses the $x$-axis at $x=1$",
      "An upward-opening parabola with vertex at $(1,0)$",
      "The horizontal line $y=-4$",
    ],
    answer: 0,
    hints: [
      "The derivative of a quadratic is linear. At the vertex the tangent line is horizontal.",
      "Left of the vertex $f$ is decreasing ($f'<0$); right of it $f$ is increasing ($f'>0$).",
    ],
    steps: [
      "$f$ is quadratic, so $f'$ is a line.",
      "At the vertex $x=1$, the slope of $f$ is $0$: $f'(1)=0$.",
      "$f$ decreases for $x<1$ ($f'<0$) and increases for $x>1$ ($f'>0$).",
      "So $f'$ is a line with positive slope crossing the $x$-axis at $x=1$.",
    ],
    whyWrong: {
      1: "A negative slope would mean $f'$ goes from positive to negative, giving a maximum. This parabola opens up, so it has a minimum.",
      3: "$-4$ is the $y$-value of the vertex. The derivative is about slopes, which change along the parabola.",
    },
  },
  {
    id: "x5-q30",
    topic: "5.8",
    prompt:
      "The graph of $f'$ crosses the $x$-axis at $x=-3$, $x=1$, and $x=5$. It has a relative maximum at $x=-1$ and a relative minimum at $x=3$, and no other turning points. At which $x$-values does the graph of $f$ have points of inflection?",
    choices: [
      "$x=-3$, $x=1$, and $x=5$",
      "$x=1$ only",
      "$x=-1$ and $x=3$",
      "$x=-3$ and $x=5$",
    ],
    answer: 2,
    hints: [
      "Inflection points of $f$ are where $f'$ switches from increasing to decreasing, or back.",
      "Where does the graph of $f'$ turn around (peak or valley)?",
    ],
    steps: [
      "$f'$ increases up to $x=-1$, then decreases until $x=3$, then increases again.",
      "So $f$ is concave up, then concave down, then concave up.",
      "Concavity changes at the turning points of $f'$: $x=-1$ and $x=3$.",
      "(The zeros of $f'$, $x=-3,1,5$, are candidates for extrema of $f$, not inflection points.)",
    ],
    whyWrong: {
      0: "Zeros of $f'$ are where $f$ may have a max or min. Inflection points come from the peaks and valleys of $f'$.",
    },
  },
  {
    id: "x5-q31",
    topic: "5.8",
    prompt:
      "On $[0,6]$, the graph of $f'$ consists of two line segments: one from $(0,2)$ to $(3,-1)$ and one from $(3,-1)$ to $(6,2)$. On which interval is $f$ both decreasing and concave up?",
    choices: [
      "$(2,3)$",
      "$(2,4)$",
      "$(3,6)$",
      "$(3,4)$",
    ],
    answer: 3,
    hints: [
      "$f$ is decreasing where $f'<0$ (graph below the axis), and concave up where $f'$ is increasing (segment going up).",
      "Find where each segment crosses the $x$-axis. The first segment has slope $-1$ and the second has slope $1$.",
    ],
    steps: [
      "First segment: $f'(x)=2-x$, which is $0$ at $x=2$.",
      "Second segment: $f'(x)=-1+(x-3)$, which is $0$ at $x=4$.",
      "$f'<0$ on $(2,4)$, so $f$ is decreasing there.",
      "$f'$ is increasing on $(3,6)$, so $f$ is concave up there.",
      "Both at once: $(3,4)$.",
    ],
    whyWrong: {
      0: "On $(2,3)$, $f$ is decreasing, but $f'$ is also decreasing there, so $f$ is concave down.",
      1: "$(2,4)$ is where $f$ is decreasing, but only part of it is concave up.",
    },
  },

  // ---------- 5.9 Connecting f, f', f'' ----------
  {
    id: "x5-q32",
    topic: "5.9",
    prompt:
      "On an interval, $f'(x)>0$ and $f''(x)<0$. Which best describes the graph of $f$ on that interval?",
    choices: [
      "Increasing at an increasing rate",
      "Decreasing and concave down",
      "Increasing at a decreasing rate",
      "Decreasing at a decreasing rate",
    ],
    answer: 2,
    hints: [
      "$f'$ tells you direction (up or down). $f''$ tells you whether the slope is growing or shrinking.",
      "$f'>0$ means increasing. $f''<0$ means $f'$ is decreasing, so the slopes are getting smaller.",
    ],
    steps: [
      "$f'>0$: $f$ is increasing.",
      "$f''<0$: $f'$ is decreasing, so the rate of increase is getting smaller.",
      "The graph rises but levels off: increasing at a decreasing rate (concave down).",
    ],
    whyWrong: {
      0: "Increasing at an increasing rate needs $f''>0$ (concave up).",
      1: "$f'>0$ means $f$ is increasing, not decreasing.",
    },
  },
  {
    id: "x5-q33",
    topic: "5.9",
    prompt:
      "$f(1)=4$, $f'(1)=-2$, and $f''(x)>0$ for all $x$. The tangent line to $f$ at $x=1$ is used to approximate $f(1.2)$. Which is true?",
    choices: [
      "The approximation is $3.6$, and it is an overestimate.",
      "The approximation is $3.6$, and it is an underestimate.",
      "The approximation is $4.4$, and it is an underestimate.",
      "The approximation is $4.4$, and it is an overestimate.",
    ],
    answer: 1,
    hints: [
      "Tangent line: $y=f(1)+f'(1)(x-1)$. For over or under, think about concavity.",
      "$f''>0$ means concave up. Does a concave-up curve sit above or below its tangent lines?",
    ],
    steps: [
      "Tangent line: $y=4-2(x-1)$.",
      "At $x=1.2$: $y=4-2(0.2)=3.6$.",
      "$f''>0$, so $f$ is concave up.",
      "A concave-up graph lies above its tangent lines, so the tangent value is too small.",
      "$3.6$ is an underestimate.",
    ],
    whyWrong: {
      0: "Overestimate goes with concave down. Here $f''>0$, so the curve bends up above the tangent line.",
      2: "The slope is $-2$, so the tangent line goes down: $4-2(0.2)=3.6$, not $4.4$.",
    },
  },
  {
    id: "x5-q34",
    topic: "5.9",
    prompt:
      "A continuous, twice-differentiable function $f$ has the sign information below. Which statement is true?",
    table: {
      head: ["$x$", "$x<-1$", "$x=-1$", "$-1<x<1$", "$x=1$", "$x>1$"],
      rows: [
        ["$f'$", "$-$", "$0$", "$+$", "$+$", "$+$"],
        ["$f''$", "$+$", "$+$", "$+$", "$0$", "$-$"],
      ],
    },
    choices: [
      "$f$ has a relative maximum at $x=-1$ and an inflection point at $x=1$.",
      "$f$ has a relative minimum at $x=-1$ and a relative maximum at $x=1$.",
      "$f$ has an inflection point at $x=-1$ and a relative minimum at $x=1$.",
      "$f$ has a relative minimum at $x=-1$ and an inflection point at $x=1$.",
    ],
    answer: 3,
    hints: [
      "Use the $f'$ row for extrema and the $f''$ row for inflection points. Look for sign changes in each row.",
      "In the $f'$ row the sign goes $-$ to $+$ at $x=-1$. In the $f''$ row it goes $+$ to $-$ at $x=1$.",
    ],
    steps: [
      "$f'$ changes $-$ to $+$ at $x=-1$: relative minimum.",
      "$f'$ is positive on both sides of $x=1$: no extremum there.",
      "$f''$ changes $+$ to $-$ at $x=1$: inflection point.",
      "$f''$ is positive on both sides of $x=-1$: no inflection there.",
    ],
    whyWrong: {
      1: "$f''(1)=0$ is about concavity. Since $f'>0$ on both sides of $x=1$, $f$ keeps increasing there.",
      0: "$f'$ goes from negative to positive at $x=-1$, which is a minimum.",
    },
  },

  // ---------- 5.10 Intro optimization ----------
  {
    id: "x5-q35",
    topic: "5.10",
    prompt:
      "Two nonnegative numbers add up to $30$. What is the largest possible value of their product?",
    choices: ["$15$", "$200$", "$225$", "$900$"],
    answer: 2,
    hints: [
      "Call one number $x$; then the other is $30-x$. Write the product as a function of $x$.",
      "$P(x)=x(30-x)=30x-x^2$ on $[0,30]$. Set $P'(x)=0$.",
    ],
    steps: [
      "$P(x)=x(30-x)=30x-x^2$ on $[0,30]$.",
      "$P'(x)=30-2x=0 \\Rightarrow x=15$.",
      "Candidates: $P(0)=0$, $P(15)=225$, $P(30)=0$.",
      "Maximum product $225$ (both numbers are $15$).",
    ],
    whyWrong: {
      0: "$15$ is the number that gives the max. The question asks for the max product.",
      1: "$200$ comes from $10\\cdot 20$, which isn't the best split. Check $P(15)$.",
    },
  },
  {
    id: "x5-q36",
    topic: "5.10",
    prompt:
      "A rectangle has area $64$ square inches. What is the smallest possible perimeter?",
    choices: ["$8$ in", "$32$ in", "$16$ in", "$64$ in"],
    answer: 1,
    hints: [
      "If one side is $x$, the other side is $\\frac{64}{x}$. Write the perimeter in terms of $x$.",
      "$P(x)=2x+\\frac{128}{x}$ for $x>0$. Find where $P'(x)=0$.",
    ],
    steps: [
      "Sides $x$ and $\\frac{64}{x}$, so $P(x)=2x+\\frac{128}{x}$, $x>0$.",
      "$P'(x)=2-\\frac{128}{x^2}=0 \\Rightarrow x^2=64 \\Rightarrow x=8$.",
      "$P'<0$ for $0<x<8$ and $P'>0$ for $x>8$, so $x=8$ gives the absolute minimum.",
      "$P(8)=16+16=32$ in.",
    ],
    whyWrong: {
      0: "$8$ is the side length. The question asks for the perimeter.",
      2: "$16$ is $x+\\frac{64}{x}$, half the perimeter. A rectangle has two of each side.",
    },
  },
  {
    id: "x5-q37",
    topic: "5.10",
    prompt:
      "Positive numbers $x$ and $y$ satisfy $x+2y=20$. What is the maximum possible value of $xy$?",
    choices: ["$5$", "$\\frac{400}{9}$", "$100$", "$50$"],
    answer: 3,
    hints: [
      "Solve the constraint for $x$ and substitute into $xy$ to get one variable.",
      "$x=20-2y$, so $P(y)=(20-2y)y=20y-2y^2$. Set $P'(y)=0$.",
    ],
    steps: [
      "$x=20-2y$, so $P(y)=20y-2y^2$ for $0<y<10$.",
      "$P'(y)=20-4y=0 \\Rightarrow y=5$.",
      "$P''(y)=-4<0$, so this is a maximum.",
      "$x=20-2(5)=10$.",
      "$xy=10\\cdot 5=50$.",
    ],
    whyWrong: {
      0: "$5$ is the value of $y$. The question asks for the max of $xy$.",
      1: "That comes from guessing $x=y=\\frac{20}{3}$. Equal numbers don't maximize here because $y$ is counted twice.",
      2: "$x=y=10$ would give $x+2y=30$, which breaks the constraint.",
    },
  },
  {
    id: "x5-q38",
    topic: "5.10",
    prompt:
      "Two numbers differ by $10$ (so $x-y=10$). What is the smallest possible value of their product?",
    choices: ["$-25$", "$0$", "$5$", "$25$"],
    answer: 0,
    hints: [
      "Write $y=x-10$ and express the product as a function of $x$ alone.",
      "$P(x)=x(x-10)=x^2-10x$. Find where $P'(x)=0$.",
    ],
    steps: [
      "$y=x-10$, so $P(x)=x(x-10)=x^2-10x$.",
      "$P'(x)=2x-10=0 \\Rightarrow x=5$.",
      "$P''(x)=2>0$, so $x=5$ gives the minimum.",
      "$y=5-10=-5$.",
      "$P=5(-5)=-25$.",
    ],
    whyWrong: {
      1: "$0$ happens when one number is $0$, but a negative product is smaller. Let one number be negative.",
      3: "Watch the sign: $5\\cdot(-5)=-25$.",
    },
  },

  // ---------- 5.11 Applied optimization ----------
  {
    id: "x5-q39",
    topic: "5.11",
    prompt:
      "A farmer has 600 meters of fencing to build a rectangular pen and split it into two equal parts with one extra fence parallel to two of the sides. What is the largest total area?",
    choices: [
      "$22{,}500$ m$^2$",
      "$14{,}400$ m$^2$",
      "$15{,}000$ m$^2$",
      "$45{,}000$ m$^2$",
    ],
    answer: 2,
    hints: [
      "Let $x$ be the length of the three parallel pieces (two sides plus the divider) and $y$ the other two sides. Then $3x+2y=600$.",
      "$y=300-\\frac{3}{2}x$, so $A(x)=x\\left(300-\\frac{3}{2}x\\right)$ on $[0,200]$. Maximize it.",
    ],
    steps: [
      "Fencing: $3x+2y=600$, so $y=300-\\frac{3}{2}x$.",
      "$A(x)=x\\left(300-\\frac{3}{2}x\\right)=300x-\\frac{3}{2}x^2$ on $[0,200]$.",
      "$A'(x)=300-3x=0 \\Rightarrow x=100$.",
      "Candidates: $A(0)=0$, $A(100)=100(150)=15{,}000$, $A(200)=0$.",
      "Maximum area $15{,}000$ m$^2$ ($100$ m by $150$ m).",
    ],
    whyWrong: {
      0: "That's a $150\\times 150$ square with no divider. The divider uses fencing too.",
      1: "That's what you get with all sides equal ($x=y=120$). Equal sides aren't optimal here: $A'(120)=-60\\neq 0$.",
    },
  },
  {
    id: "x5-q40",
    topic: "5.11",
    prompt:
      "An open-top box with a square base must hold $32$ ft$^3$. What is the least total surface area (base plus four sides)?",
    choices: [
      "$16$ ft$^2$",
      "$48$ ft$^2$",
      "$32$ ft$^2$",
      "$64$ ft$^2$",
    ],
    answer: 1,
    hints: [
      "Let the base be $x$ by $x$ and the height $h$. Use $x^2h=32$ to replace $h$.",
      "$S=x^2+4xh$ and $h=\\frac{32}{x^2}$, so $S(x)=x^2+\\frac{128}{x}$. Set $S'(x)=0$.",
    ],
    steps: [
      "Volume: $x^2h=32$, so $h=\\frac{32}{x^2}$.",
      "Surface area: $S=x^2+4xh=x^2+\\frac{128}{x}$, $x>0$.",
      "$S'(x)=2x-\\frac{128}{x^2}=0 \\Rightarrow x^3=64 \\Rightarrow x=4$.",
      "$S'<0$ for $0<x<4$ and $S'>0$ for $x>4$, so this is the absolute minimum.",
      "$h=\\frac{32}{16}=2$, and $S(4)=16+32=48$ ft$^2$.",
    ],
    whyWrong: {
      3: "$64$ counts a top as well. The box is open, so there's only one $x^2$ term.",
      0: "$16$ is only the base. Add the four sides: $4xh=4(4)(2)=32$.",
    },
  },
  {
    id: "x5-q41",
    topic: "5.11",
    prompt:
      "What is the minimum distance from the point $(4,0)$ to the curve $y=\\sqrt{x}$?",
    choices: [
      "$\\frac{15}{4}$",
      "$\\frac{7}{2}$",
      "$2$",
      "$\\frac{\\sqrt{15}}{2}$",
    ],
    answer: 3,
    hints: [
      "A point on the curve is $(x,\\sqrt{x})$. Minimize the squared distance to avoid a square root.",
      "$D(x)=(x-4)^2+(\\sqrt{x})^2=x^2-7x+16$. Find $D'(x)=0$.",
    ],
    steps: [
      "Squared distance: $D(x)=(x-4)^2+x=x^2-7x+16$, $x\\ge 0$.",
      "$D'(x)=2x-7=0 \\Rightarrow x=\\frac{7}{2}$.",
      "$D''=2>0$, so this is the minimum.",
      "$D\\left(\\frac{7}{2}\\right)=\\frac{49}{4}-\\frac{49}{2}+16=\\frac{15}{4}$.",
      "Minimum distance $=\\sqrt{\\frac{15}{4}}=\\frac{\\sqrt{15}}{2}\\approx 1.94$.",
    ],
    whyWrong: {
      0: "$\\frac{15}{4}$ is the minimum squared distance. Take the square root at the end.",
      2: "$2$ is the distance straight up to $(4,2)$, but a point slightly to the left is closer.",
    },
  },
  {
    id: "x5-q42",
    topic: "5.11",
    prompt:
      "Squares of side $x$ inches are cut from the corners of an $8$ by $15$ inch sheet, and the sides are folded up to make an open box. Which value of $x$ gives the largest volume?",
    choices: [
      "$x=6$",
      "$x=\\frac{5}{3}$",
      "$x=4$",
      "$x=2$",
    ],
    answer: 1,
    hints: [
      "The box is $(15-2x)$ by $(8-2x)$ by $x$. The short side limits the domain to $0\\le x\\le 4$.",
      "$V(x)=x(8-2x)(15-2x)=4x^3-46x^2+120x$. Set $V'(x)=12x^2-92x+120=0$ and divide by $4$.",
    ],
    steps: [
      "$V(x)=x(8-2x)(15-2x)=4x^3-46x^2+120x$ on $[0,4]$.",
      "$V'(x)=12x^2-92x+120=4(3x^2-23x+30)=4(3x-5)(x-6)$.",
      "$x=\\frac{5}{3}$ or $x=6$; only $\\frac{5}{3}$ is in $[0,4]$.",
      "Candidates: $V(0)=0$, $V\\left(\\frac{5}{3}\\right)=\\frac{2450}{27}\\approx 90.7$, $V(4)=0$.",
      "The largest volume comes from $x=\\frac{5}{3}$ in.",
    ],
    whyWrong: {
      0: "$x=6$ solves $V'=0$, but you can't cut $6$-inch squares from an $8$-inch side. It's outside $[0,4]$.",
      3: "$V(2)=88$, a bit less than $V\\left(\\frac{5}{3}\\right)\\approx 90.7$.",
    },
  },

  // ---------- 5.12 Implicit relations ----------
  {
    id: "x5-q43",
    topic: "5.12",
    prompt: "At which points does the circle $x^2+y^2=25$ have horizontal tangent lines?",
    choices: [
      "$(5,0)$ and $(-5,0)$",
      "$(0,5)$ and $(0,-5)$",
      "$(0,0)$ only",
      "$(3,4)$ and $(-3,-4)$",
    ],
    answer: 1,
    hints: [
      "Find $\\frac{dy}{dx}$ implicitly. A horizontal tangent is where the numerator is $0$ and the denominator isn't.",
      "$\\frac{dy}{dx}=-\\frac{x}{y}$. Set $x=0$, then plug into the original equation.",
    ],
    steps: [
      "Differentiate: $2x+2yy'=0 \\Rightarrow y'=-\\frac{x}{y}$.",
      "Horizontal: $x=0$.",
      "Substitute: $0+y^2=25 \\Rightarrow y=\\pm 5$.",
      "Denominator $y=\\pm 5\\neq 0$, so horizontal tangents at $(0,5)$ and $(0,-5)$.",
    ],
    whyWrong: {
      0: "At $(\\pm 5,0)$ the denominator $y$ is $0$. Those are vertical tangents.",
      2: "$(0,0)$ isn't on the circle: $0+0\\neq 25$.",
    },
  },
  {
    id: "x5-q44",
    topic: "5.12",
    prompt: "At which points does the ellipse $x^2+4y^2=16$ have vertical tangent lines?",
    choices: [
      "$(0,2)$ and $(0,-2)$",
      "$(2,0)$ and $(-2,0)$",
      "$(0,4)$ and $(0,-4)$",
      "$(4,0)$ and $(-4,0)$",
    ],
    answer: 3,
    hints: [
      "Find $\\frac{dy}{dx}$. A vertical tangent is where the denominator is $0$ and the numerator isn't.",
      "$\\frac{dy}{dx}=-\\frac{x}{4y}$. Set $y=0$ and substitute into the original equation.",
    ],
    steps: [
      "Differentiate: $2x+8yy'=0 \\Rightarrow y'=-\\frac{x}{4y}$.",
      "Vertical: $4y=0$, so $y=0$.",
      "Substitute: $x^2=16 \\Rightarrow x=\\pm 4$.",
      "Numerator $-x=\\mp 4\\neq 0$, so vertical tangents at $(4,0)$ and $(-4,0)$.",
    ],
    whyWrong: {
      0: "At $(0,\\pm 2)$ the numerator is $0$, giving horizontal tangents.",
      1: "With $y=0$, the equation is $x^2=16$, so $x=\\pm 4$, not $\\pm 2$.",
    },
  },
  {
    id: "x5-q45",
    topic: "5.12",
    prompt: "Find all points on the curve $x^2-xy+y^2=3$ where the tangent line is horizontal.",
    choices: [
      "$(1,2)$ and $(-1,-2)$",
      "$(2,1)$ and $(-2,-1)$",
      "$(1,2)$ only",
      "$(0,\\sqrt{3})$ and $(0,-\\sqrt{3})$",
    ],
    answer: 0,
    hints: [
      "Differentiate implicitly (product rule on $xy$), solve for $\\frac{dy}{dx}$, and set the numerator equal to $0$.",
      "$\\frac{dy}{dx}=\\frac{y-2x}{2y-x}$. Horizontal means $y=2x$. Substitute that into the original equation.",
    ],
    steps: [
      "Differentiate: $2x-y-xy'+2yy'=0$.",
      "Solve: $y'(2y-x)=y-2x \\Rightarrow y'=\\frac{y-2x}{2y-x}$.",
      "Horizontal: $y=2x$.",
      "Substitute: $x^2-2x^2+4x^2=3x^2=3 \\Rightarrow x=\\pm 1$.",
      "Points $(1,2)$ and $(-1,-2)$; the denominator $2y-x=\\pm 3\\neq 0$ there.",
    ],
    whyWrong: {
      1: "Those come from $x=2y$, where the denominator is $0$. Those are vertical tangents.",
      2: "$3x^2=3$ gives $x=\\pm 1$. Don't forget $x=-1$, which gives $(-1,-2)$.",
    },
  },
  {
    id: "x5-q46",
    topic: "5.12",
    prompt:
      "For the circle $x^2+y^2=25$, $\\frac{dy}{dx}=-\\frac{x}{y}$. What is $\\frac{d^2y}{dx^2}$ at the point $(3,4)$?",
    choices: [
      "$-\\frac{3}{4}$",
      "$\\frac{25}{64}$",
      "$-\\frac{25}{64}$",
      "$-\\frac{1}{4}$",
    ],
    answer: 2,
    hints: [
      "Differentiate $-\\frac{x}{y}$ with the quotient rule, remembering that $y$ is a function of $x$ (so $\\frac{d}{dx}y=y'$).",
      "$\\frac{d^2y}{dx^2}=-\\frac{y-xy'}{y^2}$. At $(3,4)$, first find $y'=-\\frac{3}{4}$, then plug in.",
    ],
    steps: [
      "Quotient rule: $\\frac{d^2y}{dx^2}=-\\frac{y\\cdot 1-x\\cdot y'}{y^2}$.",
      "At $(3,4)$: $y'=-\\frac{3}{4}$.",
      "Numerator: $4-3\\left(-\\frac{3}{4}\\right)=4+\\frac{9}{4}=\\frac{25}{4}$.",
      "$\\frac{d^2y}{dx^2}=-\\frac{25/4}{16}=-\\frac{25}{64}$.",
      "It's negative, so the circle is concave down at $(3,4)$, which makes sense on the top half.",
    ],
    whyWrong: {
      0: "$-\\frac{3}{4}$ is the first derivative $\\frac{dy}{dx}$ at $(3,4)$, not the second.",
      3: "That treats $y$ as a constant. Since $y$ depends on $x$, the quotient rule brings in a $y'$ term.",
    },
  },
];
