import type { Unit } from "./types";

export const unit5: Unit = {
  n: 5,
  title: "Analytical Applications of Differentiation",
  short: "Curve Analysis",
  blurb:
    "Use the first and second derivatives to find where a function rises, falls, and bends, locate its extrema, and solve optimization problems.",
  topics: [
    {
      id: "5.1",
      title: "Using the Mean Value Theorem",
      page: 41,
      summary:
        "If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, then some $c$ in $(a,b)$ has $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Somewhere the instantaneous rate equals the average rate (tangent parallel to secant).",
      keyIdeas: [
        "Two hypotheses: continuous on the **closed** interval, differentiable on the **open** interval. State both on an FRQ.",
        "Differentiable implies continuous, so \"$f$ is differentiable\" covers both hypotheses.",
        "With a table: the MVT guarantees $f'(c)$ equals the difference quotient on each subinterval.",
        "A corner or a break inside the interval (like $|x|$ at $0$) means the MVT does not apply.",
      ],
      trap: "Forgetting to divide by $b-a$: the MVT promises $f'(c)$ equals the average rate of change, not just the change $f(b)-f(a)$.",
      example: {
        prompt: "Find the value of $c$ guaranteed by the MVT for $f(x)=x^3-x$ on $[0,2]$.",
        steps: [
          "$f$ is a polynomial, so it is continuous on $[0,2]$ and differentiable on $(0,2)$.",
          "Average rate: $\\frac{f(2)-f(0)}{2-0}=\\frac{6-0}{2}=3$.",
          "Set $f'(c)=3c^2-1=3$, so $c^2=\\frac{4}{3}$.",
          "$c=\\frac{2}{\\sqrt{3}}\\approx 1.155$, which is in $(0,2)$. (Reject the negative root.)",
        ],
      },
    },
    {
      id: "5.2",
      title: "Extreme Value Theorem, Global Versus Local Extrema, and Critical Points",
      page: 42,
      summary:
        "EVT: a function continuous on a closed interval $[a,b]$ has both an absolute max and an absolute min there. A critical point is an interior $x=c$ in the domain where $f'(c)=0$ or $f'(c)$ does not exist.",
      keyIdeas: [
        "EVT needs continuity and a **closed** interval. Differentiability is not required.",
        "Local (relative) extrema can only happen at critical points.",
        "Absolute extrema happen at critical points or at endpoints.",
        "Critical points include where $f'$ is undefined, as long as $f$ itself is defined there.",
      ],
      trap: "Only solving $f'(x)=0$ and missing critical points where $f'$ does not exist (like a cusp from a fractional power).",
      example: {
        prompt: "Find the critical points of $g(x)=x^{2/3}(x-5)$.",
        steps: [
          "Expand first: $g(x)=x^{5/3}-5x^{2/3}$.",
          "$g'(x)=\\frac{5}{3}x^{2/3}-\\frac{10}{3}x^{-1/3}=\\frac{5(x-2)}{3x^{1/3}}$.",
          "$g'(x)=0$ when $x=2$.",
          "$g'(x)$ is undefined at $x=0$, but $g(0)=0$ is defined.",
          "Critical points: $x=0$ and $x=2$.",
        ],
      },
    },
    {
      id: "5.3",
      title: "Determining Intervals on Which a Function Is Increasing or Decreasing",
      page: 43,
      summary:
        "$f$ is increasing where $f'(x)>0$ and decreasing where $f'(x)<0$. Find the critical points, make a sign chart of $f'$, and justify each interval by the sign of $f'$.",
      keyIdeas: [
        "Critical points split the number line; test one value in each piece.",
        "Factors that are always positive (like $e^{-x}$ or $(x-1)^2$) don't affect the sign.",
        "Justify with the derivative: \"increasing because $f'>0$,\" not \"because the graph goes up.\"",
      ],
      trap: "Giving the sign of $f$ instead of the sign of $f'$. Whether $f$ is positive or negative says nothing about increasing or decreasing.",
      example: {
        prompt: "Find where $f(x)=x^3-3x^2-9x+1$ is increasing and decreasing.",
        steps: [
          "$f'(x)=3x^2-6x-9=3(x-3)(x+1)$.",
          "Critical points: $x=-1$ and $x=3$.",
          "Test: $f'(-2)=15>0$, $f'(0)=-9<0$, $f'(4)=15>0$.",
          "Increasing on $(-\\infty,-1)$ and $(3,\\infty)$ because $f'>0$.",
          "Decreasing on $(-1,3)$ because $f'<0$.",
        ],
      },
    },
    {
      id: "5.4",
      title: "Using the First Derivative Test to Determine Relative (Local) Extrema",
      page: 44,
      summary:
        "At a critical point $c$: if $f'$ changes from $+$ to $-$, $f$ has a relative max; from $-$ to $+$, a relative min; no sign change means no extremum.",
      keyIdeas: [
        "Justify with the sign change of $f'$, not with the value of $f$.",
        "A squared factor like $(x-2)^2$ in $f'$ usually means no sign change at that point.",
        "The extremum is the $y$-value $f(c)$; the location is $x=c$. Read the question to see which it wants.",
      ],
      trap: "Calling every critical point an extremum. If $f'$ doesn't change sign (like at a double root), there is no max or min there.",
      example: {
        prompt: "$f'(x)=(x-2)^2(x+1)$. Find all relative extrema of $f$.",
        table: {
          head: ["$x$", "$x<-1$", "$-1<x<2$", "$x>2$"],
          rows: [["$f'(x)$", "$-$", "$+$", "$+$"]],
        },
        steps: [
          "Critical points: $x=-1$ and $x=2$.",
          "$(x-2)^2\\ge 0$, so the sign of $f'$ follows $x+1$.",
          "At $x=-1$, $f'$ changes $-$ to $+$: relative minimum.",
          "At $x=2$, $f'$ stays positive: no extremum.",
        ],
      },
    },
    {
      id: "5.5",
      title: "Using the Candidates Test to Determine Absolute (Global) Extrema",
      page: 45,
      summary:
        "For a continuous function on $[a,b]$: find the critical points inside $(a,b)$, evaluate $f$ at each one and at both endpoints, then pick the largest and smallest values.",
      keyIdeas: [
        "Always include both endpoints as candidates.",
        "Throw out critical points that lie outside the interval.",
        "Show a table of candidates on an FRQ; that table is your justification.",
      ],
      trap: "Forgetting the endpoints. The absolute max or min is often at an endpoint, not at a critical point.",
      example: {
        prompt: "Find the absolute extrema of $g(x)=x-2\\sin x$ on $[0,\\pi]$.",
        steps: [
          "$g'(x)=1-2\\cos x=0 \\Rightarrow \\cos x=\\frac{1}{2} \\Rightarrow x=\\frac{\\pi}{3}$ (the only one in $[0,\\pi]$).",
          "$g(0)=0$.",
          "$g\\left(\\frac{\\pi}{3}\\right)=\\frac{\\pi}{3}-\\sqrt{3}\\approx -0.685$.",
          "$g(\\pi)=\\pi-2(0)=\\pi$.",
          "Absolute max $\\pi$ at $x=\\pi$; absolute min $\\frac{\\pi}{3}-\\sqrt{3}$ at $x=\\frac{\\pi}{3}$.",
        ],
      },
    },
    {
      id: "5.6",
      title: "Determining Concavity of Functions over Their Domains",
      page: 46,
      summary:
        "$f$ is concave up where $f''>0$ ($f'$ increasing) and concave down where $f''<0$ ($f'$ decreasing). A point of inflection is where $f$ is continuous and $f''$ changes sign.",
      keyIdeas: [
        "Make a sign chart of $f''$, just like a sign chart of $f'$ for increasing/decreasing.",
        "Inflection point = concavity changes, which means $f''$ changes sign.",
        "If you only know $f'$: $f'$ increasing means concave up; $f'$ decreasing means concave down.",
      ],
      trap: "Saying $f''(c)=0$ automatically gives an inflection point. $g(x)=x^4$ has $g''(0)=0$ but $g''\\ge 0$ on both sides, so no inflection.",
      example: {
        prompt: "Find the intervals of concavity and the inflection points of $f(x)=x^4-4x^3$.",
        steps: [
          "$f'(x)=4x^3-12x^2$, so $f''(x)=12x^2-24x=12x(x-2)$.",
          "Sign of $f''$: $+$ on $(-\\infty,0)$, $-$ on $(0,2)$, $+$ on $(2,\\infty)$.",
          "Concave up on $(-\\infty,0)$ and $(2,\\infty)$; concave down on $(0,2)$.",
          "$f''$ changes sign at both, so inflection points at $(0,0)$ and $(2,-16)$.",
        ],
      },
    },
    {
      id: "5.7",
      title: "Using the Second Derivative Test to Determine Extrema",
      page: 47,
      summary:
        "If $f'(c)=0$ and $f''(c)>0$, relative min (concave up, a cup). If $f'(c)=0$ and $f''(c)<0$, relative max. If $f''(c)=0$, the test says nothing; use the first derivative test.",
      keyIdeas: [
        "Plug the critical point into $f''$; only the sign matters.",
        "$f''(c)=0$ means inconclusive, not \"inflection point\" and not \"no extremum.\"",
        "If a continuous function has only one critical point on an interval and it's a relative extremum, it's also the absolute extremum there.",
      ],
      trap: "Mixing up the signs: $f''(c)>0$ (concave up) gives a **minimum**, not a maximum.",
      example: {
        prompt: "Classify the critical points of $f(x)=2x^3-3x^2-12x$.",
        steps: [
          "$f'(x)=6x^2-6x-12=6(x-2)(x+1)$, so $x=2$ and $x=-1$.",
          "$f''(x)=12x-6$.",
          "$f''(2)=18>0$: relative minimum at $x=2$.",
          "$f''(-1)=-18<0$: relative maximum at $x=-1$.",
        ],
      },
    },
    {
      id: "5.8",
      title: "Sketching Graphs of Functions and Their Derivatives",
      page: 48,
      summary:
        "The graph of $f'$ tells you about $f$: where $f'$ is above the axis, $f$ increases; where $f'$ crosses the axis, $f$ has an extremum; where $f'$ turns around (a peak or valley), $f$ has an inflection point.",
      keyIdeas: [
        "$f'$ above / below the $x$-axis $\\Rightarrow$ $f$ increasing / decreasing.",
        "$f'$ crosses the axis going up $\\Rightarrow$ relative min of $f$; going down $\\Rightarrow$ relative max.",
        "$f'$ rising / falling $\\Rightarrow$ $f$ concave up / down. Peaks and valleys of $f'$ are inflection points of $f$.",
      ],
      trap: "Reading the graph of $f'$ as if it were $f$: a peak on the $f'$ graph is an inflection point of $f$, not a maximum.",
      example: {
        prompt:
          "The graph of $f'$ is an upward-opening parabola crossing the $x$-axis at $x=-1$ and $x=2$, with its vertex at $x=\\frac{1}{2}$. Describe $f$.",
        steps: [
          "$f'>0$ for $x<-1$ and $x>2$: $f$ increasing there; $f'<0$ on $(-1,2)$: $f$ decreasing.",
          "At $x=-1$, $f'$ goes $+$ to $-$: relative max of $f$.",
          "At $x=2$, $f'$ goes $-$ to $+$: relative min of $f$.",
          "$f'$ is decreasing left of $x=\\frac{1}{2}$ and increasing right of it.",
          "So $f$ is concave down on $\\left(-\\infty,\\frac{1}{2}\\right)$, concave up on $\\left(\\frac{1}{2},\\infty\\right)$, inflection at $x=\\frac{1}{2}$.",
        ],
      },
    },
    {
      id: "5.9",
      title: "Connecting a Function, Its First Derivative, and Its Second Derivative",
      page: 49,
      summary:
        "Use $f'$ for direction (increasing/decreasing, extrema) and $f''$ for bending (concavity, inflection points). Together they pin down the shape of the graph and whether a tangent line over- or underestimates.",
      keyIdeas: [
        "$f'>0$ and $f''<0$: increasing at a decreasing rate (rising and leveling off).",
        "Concave up ($f''>0$): tangent line lies below the curve, so it **underestimates**.",
        "Concave down ($f''<0$): tangent line lies above the curve, so it **overestimates**.",
      ],
      trap: "Using $f'$ to decide over/underestimate. The tangent line's accuracy depends on concavity ($f''$), not on whether $f$ is increasing.",
      example: {
        prompt: "A continuous function $f$ has the properties below. Describe the graph.",
        table: {
          head: ["$x$", "$x<1$", "$x=1$", "$1<x<2$", "$x=2$", "$x>2$"],
          rows: [
            ["$f'$", "$+$", "$0$", "$-$", "$-$", "$-$"],
            ["$f''$", "$-$", "$-$", "$-$", "$0$", "$+$"],
          ],
        },
        steps: [
          "$x<1$: $f'>0$, $f''<0$, so increasing and concave down.",
          "$x=1$: $f'$ changes $+$ to $-$, so relative maximum.",
          "$1<x<2$: decreasing and concave down.",
          "$x=2$: $f''$ changes sign, so inflection point.",
          "$x>2$: decreasing and concave up.",
        ],
      },
    },
    {
      id: "5.10",
      title: "Introduction to Optimization Problems",
      page: 50,
      summary:
        "Optimization means finding the largest or smallest value of a quantity. Write it as a function of one variable, state the domain, find critical points, and justify with the candidates test or a derivative test.",
      keyIdeas: [
        "Use the given condition (sum, perimeter, product) to get down to one variable.",
        "State the domain; on a closed interval, check the endpoints too.",
        "Answer the actual question: the dimensions, the numbers, or the max/min value.",
      ],
      trap: "Stopping at the critical $x$-value and reporting it as the answer when the question asks for the maximum or minimum **value** of the quantity.",
      example: {
        prompt: "A rectangle has perimeter 40 ft. What dimensions give the largest area?",
        steps: [
          "If one side is $x$, the other is $20-x$.",
          "$A(x)=x(20-x)=20x-x^2$ on $[0,20]$.",
          "$A'(x)=20-2x=0 \\Rightarrow x=10$.",
          "Candidates: $A(0)=0$, $A(10)=100$, $A(20)=0$.",
          "A $10\\times 10$ square, with area $100$ ft$^2$.",
        ],
      },
    },
    {
      id: "5.11",
      title: "Solving Optimization Problems",
      page: 51,
      summary:
        "For applied problems: draw a picture, write the quantity to optimize and the constraint, eliminate a variable, find the domain, differentiate, and justify the absolute extremum.",
      keyIdeas: [
        "Justify with the candidates test, a sign chart of the derivative, or the second derivative test when there's only one critical point.",
        "For distance, minimize the **squared** distance; it has the same minimizer and no square root.",
        "The physical setup sets the domain (lengths can't be negative, cuts can't exceed half the side).",
      ],
      trap: "Skipping the justification. Finding a critical point isn't enough; you must show it actually gives the absolute max or min.",
      example: {
        prompt:
          "Squares of side $x$ are cut from the corners of a $12\\times 12$ inch sheet and the sides are folded up into an open box. Find the maximum volume.",
        steps: [
          "The base is $(12-2x)$ by $(12-2x)$ and the height is $x$.",
          "$V(x)=x(12-2x)^2$ on $[0,6]$.",
          "$V'(x)=(12-2x)^2-4x(12-2x)=(12-2x)(12-6x)$.",
          "$V'=0$ at $x=2$ or $x=6$.",
          "Candidates: $V(0)=0$, $V(2)=2(8)^2=128$, $V(6)=0$.",
          "Maximum volume $128$ in$^3$ when $x=2$ in.",
        ],
      },
    },
    {
      id: "5.12",
      title: "Exploring Behaviors of Implicit Relations",
      page: 52,
      summary:
        "For an implicit curve, $\\frac{dy}{dx}$ (in terms of $x$ and $y$) gives slopes at points. Horizontal tangent: numerator of $\\frac{dy}{dx}$ is $0$ (denominator isn't). Vertical tangent: denominator is $0$ (numerator isn't).",
      keyIdeas: [
        "Find $\\frac{dy}{dx}$ by implicit differentiation and write it as one fraction.",
        "Set numerator (or denominator) equal to $0$, then substitute back into the **original** equation to find actual points.",
        "Every candidate point must lie on the curve.",
      ],
      trap: "Stopping at a condition like $y=-2x$ without substituting into the original equation, or listing points that aren't on the curve.",
      example: {
        prompt: "Find all points on $x^2+xy+y^2=27$ with horizontal tangent lines.",
        steps: [
          "Differentiate: $2x+y+xy'+2yy'=0$.",
          "Solve: $y'=-\\frac{2x+y}{x+2y}$.",
          "Horizontal: $2x+y=0$, so $y=-2x$.",
          "Substitute: $x^2-2x^2+4x^2=3x^2=27 \\Rightarrow x=\\pm 3$.",
          "Points $(3,-6)$ and $(-3,6)$; the denominator $x+2y=\\mp 9\\neq 0$ there.",
        ],
      },
    },
  ],
  questions: [
    // ---------- practice ----------
    {
      id: "u5-q1",
      topic: "5.1",
      prompt:
        "Let $f(x)=\\sqrt{x}$. Find the value of $c$ in $(0,4)$ guaranteed by the Mean Value Theorem on $[0,4]$.",
      choices: ["$c=2$", "$c=\\frac{1}{4}$", "$c=1$", "$c=\\frac{1}{2}$"],
      answer: 2,
      hints: [
        "The MVT says $f'(c)$ equals the average rate of change $\\frac{f(b)-f(a)}{b-a}$.",
        "The average rate is $\\frac{\\sqrt{4}-\\sqrt{0}}{4-0}=\\frac{1}{2}$. Now set $f'(c)=\\frac{1}{2\\sqrt{c}}$ equal to that.",
      ],
      steps: [
        "$f$ is continuous on $[0,4]$ and differentiable on $(0,4)$.",
        "Average rate: $\\frac{f(4)-f(0)}{4-0}=\\frac{2}{4}=\\frac{1}{2}$.",
        "$f'(c)=\\frac{1}{2\\sqrt{c}}=\\frac{1}{2}$, so $\\sqrt{c}=1$.",
        "$c=1$, which is in $(0,4)$.",
      ],
      whyWrong: {
        0: "$c=2$ is just the midpoint of the interval. The MVT point is where the slope matches, which is not usually the midpoint.",
        3: "$\\frac{1}{2}$ is the average rate of change (the slope), not the $x$-value $c$.",
      },
    },
    {
      id: "u5-q2",
      topic: "5.2",
      prompt: "Find all critical points of $f(x)=x^{1/3}(x-4)$.",
      choices: [
        "$x=1$ only",
        "$x=0$ and $x=1$",
        "$x=0$ and $x=4$",
        "$x=1$ and $x=4$",
      ],
      answer: 1,
      hints: [
        "Critical points are where $f'=0$ **or** where $f'$ does not exist (but $f$ does). Expand $f$ first to make differentiating easier.",
        "$f(x)=x^{4/3}-4x^{1/3}$, so $f'(x)=\\frac{4}{3}x^{1/3}-\\frac{4}{3}x^{-2/3}$. Factor out $\\frac{4}{3}x^{-2/3}$.",
      ],
      steps: [
        "Expand: $f(x)=x^{4/3}-4x^{1/3}$.",
        "$f'(x)=\\frac{4}{3}x^{1/3}-\\frac{4}{3}x^{-2/3}=\\frac{4(x-1)}{3x^{2/3}}$.",
        "$f'(x)=0$ when $x=1$.",
        "$f'(x)$ is undefined at $x=0$, and $f(0)=0$ is defined.",
        "Critical points: $x=0$ and $x=1$.",
      ],
      whyWrong: {
        0: "You found where $f'=0$ but missed $x=0$, where $f'$ is undefined (a vertical tangent) while $f$ is still defined.",
        2: "$x=0$ and $x=4$ are the zeros of $f$, not of $f'$.",
      },
    },
    {
      id: "u5-q3",
      topic: "5.2",
      prompt:
        "For which function does the Extreme Value Theorem guarantee both an absolute maximum and an absolute minimum on the given interval?",
      choices: [
        "$f(x)=\\frac{1}{x-2}$ on $[0,3]$",
        "$f(x)=x^2$ on $(0,4)$",
        "$f(x)=\\tan x$ on $[0,\\pi]$",
        "$f(x)=|x-1|$ on $[0,3]$",
      ],
      answer: 3,
      hints: [
        "The EVT has two requirements: the function must be continuous, and the interval must be closed.",
        "Check each choice for a discontinuity inside the interval or an open endpoint. Being non-differentiable at a point is allowed.",
      ],
      steps: [
        "$\\frac{1}{x-2}$ has a vertical asymptote at $x=2$, inside $[0,3]$: not continuous.",
        "$x^2$ on $(0,4)$: the interval is open, so EVT doesn't apply (it never reaches $0$ or $16$).",
        "$\\tan x$ is undefined at $x=\\frac{\\pi}{2}$, inside $[0,\\pi]$: not continuous.",
        "$|x-1|$ is continuous everywhere and $[0,3]$ is closed, so EVT applies.",
        "The corner at $x=1$ doesn't matter; EVT doesn't need differentiability.",
      ],
      whyWrong: {
        1: "$x^2$ is continuous, but the interval $(0,4)$ is open. The function gets close to $0$ and $16$ without ever reaching them.",
      },
    },
    {
      id: "u5-q4",
      topic: "5.3",
      prompt: "On which interval(s) is $f(x)=x^4-8x^2$ decreasing?",
      choices: [
        "$(-\\infty,-2)$ and $(0,2)$",
        "$(-2,0)$ and $(2,\\infty)$",
        "$(-2,2)$",
        "$(-\\infty,0)$",
      ],
      answer: 0,
      hints: [
        "$f$ is decreasing where $f'(x)<0$. Find $f'$, factor it, and make a sign chart.",
        "$f'(x)=4x^3-16x=4x(x-2)(x+2)$. Test one point in each of the four intervals made by $x=-2,0,2$.",
      ],
      steps: [
        "$f'(x)=4x^3-16x=4x(x-2)(x+2)$.",
        "Critical points: $x=-2,0,2$.",
        "Test: $f'(-3)=-60<0$, $f'(-1)=12>0$, $f'(1)=-12<0$, $f'(3)=60>0$.",
        "$f'<0$ on $(-\\infty,-2)$ and $(0,2)$, so $f$ is decreasing there.",
      ],
      whyWrong: {
        1: "Those are the intervals where $f'>0$, which is where $f$ is increasing.",
      },
    },
    {
      id: "u5-q5",
      topic: "5.4",
      prompt:
        "The derivative of $f$ is $f'(x)=x(x-3)^2(x+2)$. At which value(s) of $x$ does $f$ have a relative minimum?",
      choices: [
        "$x=-2$ only",
        "$x=0$ and $x=3$",
        "$x=0$ only",
        "$x=-2$ and $x=3$",
      ],
      answer: 2,
      hints: [
        "First derivative test: a relative min happens where $f'$ changes from negative to positive.",
        "The critical points are $x=-2,0,3$. Since $(x-3)^2\\ge 0$, the sign of $f'$ only depends on $x(x+2)$.",
      ],
      steps: [
        "Critical points: $x=-2$, $x=0$, $x=3$.",
        "$(x-3)^2\\ge 0$, so the sign of $f'$ follows $x(x+2)$.",
        "$x<-2$: $+$. $\\ -2<x<0$: $-$. $\\ 0<x<3$: $+$. $\\ x>3$: $+$.",
        "At $x=-2$: $+$ to $-$, relative max. At $x=0$: $-$ to $+$, relative min.",
        "At $x=3$: no sign change, so no extremum.",
        "Relative minimum only at $x=0$.",
      ],
      whyWrong: {
        1: "$f'(3)=0$, but $(x-3)^2$ doesn't change sign, so $f'$ stays positive on both sides of $x=3$. No extremum there.",
        0: "At $x=-2$, $f'$ changes from $+$ to $-$, which is a relative maximum.",
      },
    },
    {
      id: "u5-q6",
      topic: "5.5",
      prompt:
        "What are the absolute maximum and absolute minimum values of $f(x)=\\sin x+\\cos x$ on $[0,\\pi]$?",
      choices: [
        "max $1$, min $-1$",
        "max $\\sqrt{2}$, min $-1$",
        "max $\\sqrt{2}$, min $1$",
        "max $\\sqrt{2}$, min $-\\sqrt{2}$",
      ],
      answer: 1,
      hints: [
        "Use the candidates test: critical points inside the interval, plus both endpoints.",
        "$f'(x)=\\cos x-\\sin x=0$ when $\\tan x=1$. Only one such $x$ is in $[0,\\pi]$. Evaluate $f$ there and at $0$ and $\\pi$.",
      ],
      steps: [
        "$f'(x)=\\cos x-\\sin x=0 \\Rightarrow \\tan x=1 \\Rightarrow x=\\frac{\\pi}{4}$ in $[0,\\pi]$.",
        "$f(0)=0+1=1$.",
        "$f\\left(\\frac{\\pi}{4}\\right)=\\frac{\\sqrt{2}}{2}+\\frac{\\sqrt{2}}{2}=\\sqrt{2}$.",
        "$f(\\pi)=0+(-1)=-1$.",
        "Absolute max $\\sqrt{2}$, absolute min $-1$.",
      ],
      whyWrong: {
        3: "$-\\sqrt{2}$ happens at $x=\\frac{5\\pi}{4}$, which is outside $[0,\\pi]$. Only use critical points inside the interval.",
        2: "You skipped the right endpoint $x=\\pi$, where $f(\\pi)=-1$.",
      },
    },
    {
      id: "u5-q7",
      topic: "5.6",
      prompt: "On which interval is $f(x)=xe^x$ concave down?",
      choices: [
        "$(-\\infty,-1)$",
        "$(-2,\\infty)$",
        "$(-1,\\infty)$",
        "$(-\\infty,-2)$",
      ],
      answer: 3,
      hints: [
        "Concave down means $f''(x)<0$. You need the second derivative, not the first.",
        "By the product rule, $f'(x)=e^x+xe^x=(x+1)e^x$. Differentiate once more and factor out $e^x$.",
      ],
      steps: [
        "$f'(x)=e^x+xe^x=(x+1)e^x$.",
        "$f''(x)=e^x+(x+1)e^x=(x+2)e^x$.",
        "$e^x>0$ always, so the sign of $f''$ follows $x+2$.",
        "$f''<0$ when $x<-2$: concave down on $(-\\infty,-2)$.",
      ],
      whyWrong: {
        0: "$(-\\infty,-1)$ is where $f'<0$, so that's where $f$ is decreasing, not concave down.",
        1: "That's where $f''>0$, which means concave up.",
      },
    },
    {
      id: "u5-q8",
      topic: "5.7",
      prompt:
        "Let $f(x)=x^4-4x^3$. Apply the second derivative test at each critical point of $f$. Which statement is correct?",
      choices: [
        "Relative minimum at $x=3$; the test is inconclusive at $x=0$.",
        "Relative minimum at $x=3$ and relative maximum at $x=0$.",
        "Relative maximum at $x=3$; the test is inconclusive at $x=0$.",
        "Relative minimum at both $x=0$ and $x=3$.",
      ],
      answer: 0,
      hints: [
        "Find where $f'(x)=0$, then plug each of those $x$-values into $f''$ and look at the sign.",
        "$f'(x)=4x^3-12x^2=4x^2(x-3)$ and $f''(x)=12x^2-24x$. Evaluate $f''(0)$ and $f''(3)$.",
      ],
      steps: [
        "$f'(x)=4x^3-12x^2=4x^2(x-3)$, so critical points $x=0$ and $x=3$.",
        "$f''(x)=12x^2-24x$.",
        "$f''(3)=108-72=36>0$: relative minimum at $x=3$.",
        "$f''(0)=0$: the second derivative test is inconclusive at $x=0$.",
        "(The first derivative test shows $f'<0$ on both sides of $0$, so there's actually no extremum there.)",
      ],
      whyWrong: {
        1: "$f''(0)=0$ doesn't tell you there's a maximum. The test simply gives no information when $f''(c)=0$.",
        2: "$f''(3)>0$ means concave up at $x=3$, which is a minimum, not a maximum.",
      },
    },
    {
      id: "u5-q9",
      topic: "5.8",
      prompt:
        "The graph of $f'$, the derivative of $f$, is a downward-opening parabola that crosses the $x$-axis at $x=-1$ and $x=3$ and has its vertex at $x=1$. Which statement about $f$ is true?",
      choices: [
        "$f$ has a relative maximum at $x=1$.",
        "$f$ has a relative minimum at $x=-1$ and a relative maximum at $x=3$.",
        "$f$ has a relative maximum at $x=-1$ and a relative minimum at $x=3$.",
        "$f$ is concave up on $(-1,3)$.",
      ],
      answer: 1,
      hints: [
        "You're looking at the graph of $f'$, not $f$. Where the graph is above or below the $x$-axis tells you whether $f$ increases or decreases.",
        "A downward parabola with zeros at $-1$ and $3$ is negative for $x<-1$, positive on $(-1,3)$, and negative for $x>3$. Now apply the first derivative test.",
      ],
      steps: [
        "$f'<0$ for $x<-1$, $f'>0$ on $(-1,3)$, $f'<0$ for $x>3$.",
        "At $x=-1$: $f'$ changes $-$ to $+$, so $f$ has a relative minimum.",
        "At $x=3$: $f'$ changes $+$ to $-$, so $f$ has a relative maximum.",
        "(At $x=1$, $f'$ peaks, so $f$ has an inflection point there, not a max.)",
        "($f'$ is increasing only on $(-\\infty,1)$, so $f$ is concave up there and concave down on $(1,\\infty)$.)",
      ],
      whyWrong: {
        0: "$x=1$ is the peak of $f'$. A peak of $f'$ is where $f$ switches concavity: an inflection point, not a max of $f$.",
        2: "These are reversed. $f'$ goes from negative to positive at $x=-1$, which makes it a minimum of $f$.",
      },
    },
    {
      id: "u5-q10",
      topic: "5.9",
      prompt:
        "A continuous, twice-differentiable function $f$ has the sign information below. Which statement is true?",
      table: {
        head: ["$x$", "$x<0$", "$x=0$", "$0<x<3$", "$x=3$", "$x>3$"],
        rows: [
          ["$f'$", "$+$", "$0$", "$-$", "$-$", "$-$"],
          ["$f''$", "$-$", "$-$", "$-$", "$0$", "$+$"],
        ],
      },
      choices: [
        "$f$ has a relative minimum at $x=0$ and an inflection point at $x=3$.",
        "$f$ has a relative maximum at $x=0$ and a relative minimum at $x=3$.",
        "$f$ has a relative maximum at $x=0$ and an inflection point at $x=3$.",
        "$f$ has inflection points at both $x=0$ and $x=3$.",
      ],
      answer: 2,
      hints: [
        "Use the $f'$ row for extrema (look for sign changes) and the $f''$ row for inflection points (look for sign changes).",
        "In the $f'$ row, the sign goes $+$ to $-$ at $x=0$. In the $f''$ row, the sign goes $-$ to $+$ at $x=3$.",
      ],
      steps: [
        "$f'$ changes from $+$ to $-$ at $x=0$: relative maximum at $x=0$.",
        "$f'$ is negative on both sides of $x=3$: no extremum at $x=3$.",
        "$f''$ changes from $-$ to $+$ at $x=3$: inflection point at $x=3$.",
        "$f''$ is negative on both sides of $x=0$: no inflection at $x=0$.",
      ],
      whyWrong: {
        1: "$f''(3)=0$ is about concavity, not extrema. Since $f'<0$ on both sides of $x=3$, $f$ keeps decreasing there.",
      },
    },
    {
      id: "u5-q11",
      topic: "5.9",
      prompt:
        "$f(2)=5$, $f'(2)=3$, and $f''(x)<0$ for all $x$. The tangent line to $f$ at $x=2$ is used to approximate $f(2.1)$. Which is true?",
      choices: [
        "The approximation is $5.3$, and it is an underestimate.",
        "The approximation is $4.7$, and it is an overestimate.",
        "The approximation is $5.3$, and it is exact since $f$ is increasing.",
        "The approximation is $5.3$, and it is an overestimate.",
      ],
      answer: 3,
      hints: [
        "The tangent line is $y=f(2)+f'(2)(x-2)$. For over/under, think about which side of the curve the tangent line sits on.",
        "$f''<0$ means $f$ is concave down. Does a concave-down curve sit above or below its tangent lines?",
      ],
      steps: [
        "Tangent line: $y=5+3(x-2)$.",
        "At $x=2.1$: $y=5+3(0.1)=5.3$.",
        "$f''<0$, so $f$ is concave down.",
        "A concave-down graph lies below its tangent lines, so the tangent line value is too big.",
        "$5.3$ is an overestimate.",
      ],
      whyWrong: {
        0: "Underestimate goes with concave up ($f''>0$). Here $f''<0$, so the curve bends below the tangent line.",
      },
    },
    {
      id: "u5-q12",
      topic: "5.10",
      prompt:
        "Two positive numbers $x$ and $y$ have product $xy=50$. What is the minimum possible value of $S=x+2y$?",
      choices: ["$20$", "$10$", "$25$", "$15\\sqrt{2}$"],
      answer: 0,
      hints: [
        "Use the constraint $xy=50$ to write $S$ in terms of one variable.",
        "$y=\\frac{50}{x}$, so $S(x)=x+\\frac{100}{x}$ for $x>0$. Set $S'(x)=0$.",
      ],
      steps: [
        "$y=\\frac{50}{x}$, so $S(x)=x+\\frac{100}{x}$ for $x>0$.",
        "$S'(x)=1-\\frac{100}{x^2}=0 \\Rightarrow x^2=100 \\Rightarrow x=10$.",
        "$S'<0$ for $0<x<10$ and $S'>0$ for $x>10$, so $x=10$ gives the absolute minimum.",
        "$y=\\frac{50}{10}=5$.",
        "$S=10+2(5)=20$.",
      ],
      whyWrong: {
        1: "$10$ is the $x$-value where the minimum happens. The question asks for the minimum value of $S$.",
        3: "That's what you get by guessing $x=y=\\sqrt{50}$. The two terms aren't weighted equally, so equal numbers don't minimize $S$.",
      },
    },
    {
      id: "u5-q13",
      topic: "5.11",
      prompt: "What is the minimum distance from the point $(0,2)$ to the parabola $y=x^2$?",
      choices: [
        "$2$",
        "$\\frac{7}{4}$",
        "$\\frac{\\sqrt{7}}{2}$",
        "$\\frac{\\sqrt{6}}{2}$",
      ],
      answer: 2,
      hints: [
        "A point on the parabola is $(x,x^2)$. Minimize the **squared** distance to avoid a square root.",
        "$D(x)=x^2+(x^2-2)^2=x^4-3x^2+4$. Find $D'(x)$ and its zeros.",
      ],
      steps: [
        "Squared distance: $D(x)=(x-0)^2+(x^2-2)^2=x^4-3x^2+4$.",
        "$D'(x)=4x^3-6x=2x(2x^2-3)$, so $x=0$ or $x^2=\\frac{3}{2}$.",
        "$D(0)=4$.",
        "$D=\\frac{9}{4}-\\frac{9}{2}+4=\\frac{7}{4}$ when $x^2=\\frac{3}{2}$.",
        "$D\\to\\infty$ as $|x|\\to\\infty$, so the minimum of $D$ is $\\frac{7}{4}$.",
        "Minimum distance $=\\sqrt{\\frac{7}{4}}=\\frac{\\sqrt{7}}{2}$.",
      ],
      whyWrong: {
        1: "$\\frac{7}{4}$ is the minimum **squared** distance. Take the square root at the end.",
        0: "$2$ is the distance to the vertex $(0,0)$, which is a critical point of $D$ but a relative max, not the minimum.",
      },
    },
    {
      id: "u5-q14",
      topic: "5.12",
      prompt: "At which point(s) does the curve $y^3-3y=x^2$ have a vertical tangent line?",
      choices: [
        "$(0,0)$, $(0,\\sqrt{3})$, and $(0,-\\sqrt{3})$",
        "$(\\sqrt{2},-1)$ and $(-\\sqrt{2},-1)$",
        "$(\\sqrt{2},1)$, $(-\\sqrt{2},1)$, $(\\sqrt{2},-1)$, and $(-\\sqrt{2},-1)$",
        "$(0,1)$ and $(0,-1)$",
      ],
      answer: 1,
      hints: [
        "Find $\\frac{dy}{dx}$ implicitly. A vertical tangent is where the denominator is $0$ but the numerator isn't.",
        "$\\frac{dy}{dx}=\\frac{2x}{3y^2-3}$. The denominator is $0$ when $y=\\pm 1$. Plug each into the original equation to see which actually give points on the curve.",
      ],
      steps: [
        "Differentiate: $3y^2y'-3y'=2x \\Rightarrow y'=\\frac{2x}{3y^2-3}$.",
        "Denominator $0$: $y^2=1$, so $y=1$ or $y=-1$.",
        "$y=1$: $1-3=-2=x^2$, no real $x$. Not on the curve.",
        "$y=-1$: $-1+3=2=x^2$, so $x=\\pm\\sqrt{2}$.",
        "Numerator $2x=\\pm 2\\sqrt{2}\\neq 0$, so the tangent is vertical at $(\\sqrt{2},-1)$ and $(-\\sqrt{2},-1)$.",
      ],
      whyWrong: {
        0: "These are where the numerator $2x$ is $0$, which gives horizontal tangents.",
        2: "$y=1$ gives $x^2=-2$, which has no real solution. Always check that the point is on the curve.",
      },
    },
    // ---------- diagnostic ----------
    {
      id: "u5-q15",
      topic: "5.1",
      diagnostic: true,
      prompt:
        "The function $g$ is differentiable for all real numbers. Selected values are shown in the table. Which statement is guaranteed by the Mean Value Theorem?",
      table: {
        head: ["$x$", "$0$", "$2$", "$5$", "$8$"],
        rows: [["$g(x)$", "$4$", "$8$", "$2$", "$5$"]],
      },
      choices: [
        "$g'(c)=-6$ for some $c$ in $(2,5)$",
        "$g'(c)=0$ for some $c$ in $(0,2)$",
        "$g'(c)=-2$ for some $c$ in $(2,5)$",
        "$g'(c)=\\frac{1}{2}$ for some $c$ in $(0,2)$",
      ],
      answer: 2,
      hints: [
        "On each subinterval, the MVT guarantees $g'(c)$ equals the average rate of change $\\frac{\\Delta g}{\\Delta x}$.",
        "Compute the difference quotient on $[0,2]$ and on $[2,5]$, and compare with the choices.",
      ],
      steps: [
        "$g$ is differentiable, so it is also continuous; MVT applies on every subinterval.",
        "On $[0,2]$: $\\frac{8-4}{2-0}=2$, so $g'(c)=2$ somewhere in $(0,2)$.",
        "On $[2,5]$: $\\frac{2-8}{5-2}=\\frac{-6}{3}=-2$, so $g'(c)=-2$ somewhere in $(2,5)$.",
        "That matches: $g'(c)=-2$ for some $c$ in $(2,5)$.",
      ],
      whyWrong: {
        0: "$-6$ is the change in $g$. You still need to divide by the change in $x$, which is $3$.",
        1: "Nothing forces a horizontal tangent on $(0,2)$; $g$ could increase the whole time from $4$ to $8$.",
      },
    },
    {
      id: "u5-q16",
      topic: "5.5",
      diagnostic: true,
      prompt:
        "What is the absolute minimum value of $f(x)=2x^3-3x^2-12x+1$ on the interval $[-2,3]$?",
      choices: ["$-8$", "$-3$", "$8$", "$-19$"],
      answer: 3,
      hints: [
        "Use the candidates test: evaluate $f$ at the critical points in the interval and at both endpoints.",
        "$f'(x)=6x^2-6x-12=6(x-2)(x+1)$. Your candidates are $x=-2,-1,2,3$.",
      ],
      steps: [
        "$f'(x)=6x^2-6x-12=6(x-2)(x+1)$: critical points $x=-1$ and $x=2$, both in $[-2,3]$.",
        "$f(-2)=-16-12+24+1=-3$.",
        "$f(-1)=-2-3+12+1=8$.",
        "$f(2)=16-12-24+1=-19$.",
        "$f(3)=54-27-36+1=-8$.",
        "The smallest value is $-19$ (at $x=2$).",
      ],
      whyWrong: {
        0: "$-8$ is the smaller endpoint value, but the critical point $x=2$ gives an even smaller value.",
        2: "$8$ is the absolute maximum, not the minimum.",
      },
    },
    {
      id: "u5-q17",
      topic: "5.6",
      diagnostic: true,
      prompt:
        "The derivative of a function $f$ is $f'(x)=x^4-2x^3$. At what value(s) of $x$ does the graph of $f$ have a point of inflection?",
      choices: [
        "$x=\\frac{3}{2}$ only",
        "$x=0$ and $x=\\frac{3}{2}$",
        "$x=0$ and $x=2$",
        "$x=0$ only",
      ],
      answer: 0,
      hints: [
        "Inflection points of $f$ are where $f''$ changes sign. Differentiate $f'$ to get $f''$.",
        "$f''(x)=4x^3-6x^2=2x^2(2x-3)$. Check whether the sign really changes at each zero.",
      ],
      steps: [
        "$f''(x)=4x^3-6x^2=2x^2(2x-3)$.",
        "$f''=0$ at $x=0$ and $x=\\frac{3}{2}$.",
        "$2x^2\\ge 0$, so the sign of $f''$ follows $2x-3$.",
        "$f''<0$ for $x<\\frac{3}{2}$ (on both sides of $0$) and $f''>0$ for $x>\\frac{3}{2}$.",
        "Only $x=\\frac{3}{2}$ is a sign change, so it's the only inflection point.",
      ],
      whyWrong: {
        1: "$f''(0)=0$, but $f''$ is negative on both sides of $0$, so concavity doesn't change there.",
        2: "$x=0$ and $x=2$ are where $f'=0$, which are candidates for extrema of $f$, not inflection points.",
      },
    },
    {
      id: "u5-q18",
      topic: "5.11",
      diagnostic: true,
      prompt:
        "A farmer has 600 meters of fencing to enclose a rectangular field along a straight river. No fence is needed along the river. What is the largest area the field can have?",
      choices: [
        "$22{,}500$ m$^2$",
        "$45{,}000$ m$^2$",
        "$40{,}000$ m$^2$",
        "$90{,}000$ m$^2$",
      ],
      answer: 1,
      hints: [
        "Only three sides need fence: two sides perpendicular to the river (call each $x$) and one side parallel to it.",
        "The parallel side is $600-2x$, so $A(x)=x(600-2x)$ on $[0,300]$. Maximize it.",
      ],
      steps: [
        "Let $x$ be each side perpendicular to the river; the parallel side is $600-2x$.",
        "$A(x)=x(600-2x)=600x-2x^2$ on $[0,300]$.",
        "$A'(x)=600-4x=0 \\Rightarrow x=150$.",
        "Candidates: $A(0)=0$, $A(150)=150(300)=45{,}000$, $A(300)=0$.",
        "Maximum area $45{,}000$ m$^2$ (a $150$ by $300$ field).",
      ],
      whyWrong: {
        0: "That's a square using fence on all four sides. The river side needs no fence, so you can do better.",
        2: "A $200\\times 200$ square uses all three sides equally, but equal sides aren't optimal here: $A'(200)=-200\\neq 0$.",
      },
    },
  ],
};
