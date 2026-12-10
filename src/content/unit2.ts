import type { Unit } from "./types";

export const unit2: Unit = {
  n: 2,
  title: "Differentiation: Definition and Fundamental Properties",
  short: "Derivatives",
  blurb:
    "What a derivative actually is (the limit of a difference quotient), when it exists, and the core rules for finding one fast.",
  topics: [
    {
      id: "2.1",
      title: "Defining Average and Instantaneous Rates of Change at a Point",
      page: 18,
      summary:
        "Average rate of change on $[a,b]$ is the slope of the secant line. Instantaneous rate of change at $x=a$ is what that slope approaches as the second point slides into the first: the slope of the tangent line.",
      keyIdeas: [
        "Average rate of change: $\\dfrac{f(b)-f(a)}{b-a}$.",
        "Instantaneous rate of change: $\\displaystyle\\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h}$ or $\\displaystyle\\lim_{x\\to a}\\frac{f(x)-f(a)}{x-a}$.",
        "Units are (units of $f$) per (units of $x$), e.g. degrees per minute.",
      ],
      trap: "Don't average the two outputs, $\\frac{f(a)+f(b)}{2}$. A rate of change is change in output divided by change in input.",
      example: {
        prompt:
          "For $f(x)=x^2+1$, find the average rate of change on $[1,3]$ and the instantaneous rate of change at $x=1$.",
        steps: [
          "Average: $\\dfrac{f(3)-f(1)}{3-1}=\\dfrac{10-2}{2}=4$.",
          "Instantaneous: set up $\\dfrac{f(1+h)-f(1)}{h}=\\dfrac{(1+h)^2+1-2}{h}$.",
          "Expand: $\\dfrac{2h+h^2}{h}=2+h$.",
          "Let $h\\to 0$: the instantaneous rate is $2$.",
        ],
      },
    },
    {
      id: "2.2",
      title: "Defining the Derivative of a Function and Using Derivative Notation",
      page: 19,
      summary:
        "The derivative is the function $f'(x)=\\displaystyle\\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}$ (when the limit exists). It gives the tangent-line slope and instantaneous rate of change at each $x$.",
      keyIdeas: [
        "Notation: $f'(x)$, $y'$, $\\dfrac{dy}{dx}$, $\\dfrac{d}{dx}f(x)$. At a point: $f'(a)$ or $\\left.\\dfrac{dy}{dx}\\right|_{x=a}$.",
        "Spot a derivative in disguise: $\\displaystyle\\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h}=f'(a)$. Identify $f$ and $a$, then just differentiate.",
        "Using the definition directly: plug in, simplify until the $h$ cancels, then let $h\\to 0$.",
      ],
      trap: "Once you recognize the limit as $f'(a)$, the answer is the derivative at $a$, not $f(a)$. For example, $\\displaystyle\\lim_{h\\to 0}\\frac{\\sin(\\frac{\\pi}{3}+h)-\\sin\\frac{\\pi}{3}}{h}=\\cos\\frac{\\pi}{3}$, not $\\sin\\frac{\\pi}{3}$.",
      example: {
        prompt: "Use the definition of the derivative to find $f'(x)$ for $f(x)=\\dfrac{1}{x}$.",
        steps: [
          "Set up: $\\dfrac{f(x+h)-f(x)}{h}=\\dfrac{\\frac{1}{x+h}-\\frac{1}{x}}{h}$.",
          "Common denominator on top: $\\dfrac{\\frac{x-(x+h)}{x(x+h)}}{h}=\\dfrac{-h}{hx(x+h)}$.",
          "Cancel the $h$: $\\dfrac{-1}{x(x+h)}$.",
          "Let $h\\to 0$: $f'(x)=-\\dfrac{1}{x^2}$.",
        ],
      },
    },
    {
      id: "2.3",
      title: "Estimating Derivatives of a Function at a Point",
      page: 20,
      summary:
        "With only a table or graph, estimate $f'(a)$ with the slope of a secant line through the closest points on either side of $a$. With a formula, a calculator can compute the derivative numerically.",
      keyIdeas: [
        "Table: $f'(c)\\approx\\dfrac{f(b)-f(a)}{b-a}$ using the closest data points with $a<c<b$.",
        "Graph: estimate the slope of the tangent line at the point.",
        "On the FRQ, show the difference quotient. The number alone earns no credit.",
      ],
      trap: "Using points that are not the closest ones bracketing $c$ (or both on the same side), or forgetting to divide by the change in $x$.",
      example: {
        prompt: "Use the table to estimate $f'(5)$.",
        table: {
          head: ["$x$", "$1$", "$3$", "$4$", "$7$"],
          rows: [["$f(x)$", "$2$", "$8$", "$9$", "$15$"]],
        },
        steps: [
          "The closest table values on either side of $x=5$ are $x=4$ and $x=7$.",
          "Secant slope: $f'(5)\\approx\\dfrac{f(7)-f(4)}{7-4}=\\dfrac{15-9}{3}$.",
          "So $f'(5)\\approx 2$.",
        ],
      },
    },
    {
      id: "2.4",
      title: "Connecting Differentiability and Continuity",
      page: 21,
      summary:
        "Differentiable at $c$ implies continuous at $c$, but not the other way around: a continuous function can fail to be differentiable at a corner, a cusp, or a vertical tangent. Any discontinuity means not differentiable.",
      keyIdeas: [
        "Classic non-differentiable at $x=0$: $|x|$ (corner), $x^{2/3}$ (cusp), $x^{1/3}$ (vertical tangent).",
        "A piecewise function is differentiable at the break if (1) it is continuous there and (2) the one-sided derivatives match.",
        "To find unknown constants: one equation from matching values, one from matching slopes.",
      ],
      trap: "Checking only that the slopes match. If the pieces don't meet (not continuous), the function is not differentiable no matter what the slopes do.",
      example: {
        prompt:
          "Find $a$ and $b$ so that $f(x)=\\begin{cases}x^2, & x\\le 2\\\\ ax+b, & x>2\\end{cases}$ is differentiable at $x=2$.",
        steps: [
          "Match slopes: left derivative is $2x\\to 4$, right derivative is $a$. So $a=4$.",
          "Match values (continuity): $2^2=2a+b$, so $4=8+b$.",
          "Solve: $b=-4$.",
          "Answer: $a=4,\\ b=-4$.",
        ],
      },
    },
    {
      id: "2.5",
      title: "Applying the Power Rule",
      page: 22,
      summary:
        "For any real number $n$, $\\dfrac{d}{dx}x^n=nx^{n-1}$. Rewrite roots and reciprocals as powers first.",
      keyIdeas: [
        "Rewrite first: $\\sqrt[m]{x^k}=x^{k/m}$ and $\\dfrac{1}{x^n}=x^{-n}$.",
        "Bring the exponent down, then subtract 1 from it.",
        "A quotient with a single-term denominator: split it into separate powers before differentiating.",
      ],
      trap: "Subtracting 1 from a negative exponent goes more negative: $\\frac{d}{dx}x^{-2}=-2x^{-3}$, not $-2x^{-1}$.",
      example: {
        prompt: "Differentiate $y=\\dfrac{x^2+1}{\\sqrt{x}}$.",
        steps: [
          "Split and rewrite as powers: $y=\\dfrac{x^2}{x^{1/2}}+\\dfrac{1}{x^{1/2}}=x^{3/2}+x^{-1/2}$.",
          "Power rule on each term: $y'=\\frac{3}{2}x^{1/2}-\\frac{1}{2}x^{-3/2}$.",
          "Optional cleanup: $y'=\\dfrac{3\\sqrt{x}}{2}-\\dfrac{1}{2x^{3/2}}$.",
        ],
      },
    },
    {
      id: "2.6",
      title: "Derivative Rules: Constant, Sum, Difference, and Constant Multiple",
      page: 23,
      summary:
        "The derivative of a constant is 0, you can differentiate term by term, and constant factors just ride along in front.",
      keyIdeas: [
        "$\\dfrac{d}{dx}[c]=0$, $\\ \\dfrac{d}{dx}[cf]=cf'$, $\\ \\dfrac{d}{dx}[f\\pm g]=f'\\pm g'$.",
        "Tangent line at $x=a$: $y-f(a)=f'(a)(x-a)$.",
        "Normal line slope: $-\\dfrac{1}{f'(a)}$. Horizontal tangent: solve $f'(x)=0$.",
      ],
      trap: "Putting the formula $f'(x)$ in the tangent line instead of the number $f'(a)$. The slope of a line is a single number.",
      example: {
        prompt: "Find the tangent line to $f(x)=5x^3-4x+7$ at $x=1$.",
        steps: [
          "Point: $f(1)=5-4+7=8$, so the point is $(1,8)$.",
          "Derivative: $f'(x)=15x^2-4$.",
          "Slope: $f'(1)=15-4=11$.",
          "Tangent line: $y-8=11(x-1)$.",
        ],
      },
    },
    {
      id: "2.7",
      title: "Derivatives of cos x, sin x, eˣ, and ln x",
      page: 24,
      summary: "Four rules to memorize (with $x$ in radians).",
      keyIdeas: [
        "$\\dfrac{d}{dx}\\sin x=\\cos x$ and $\\dfrac{d}{dx}\\cos x=-\\sin x$.",
        "$\\dfrac{d}{dx}e^x=e^x$ and $\\dfrac{d}{dx}\\ln x=\\dfrac{1}{x}$.",
        "Also good to know: $\\dfrac{d}{dx}a^x=a^x\\ln a$ and $\\dfrac{d}{dx}\\log_a x=\\dfrac{1}{x\\ln a}$.",
      ],
      trap: "Dropping the minus sign on $\\frac{d}{dx}\\cos x=-\\sin x$, or using the power rule on $e^x$ (it is not $xe^{x-1}$).",
      example: {
        prompt: "Find the tangent line to $y=e^x+\\ln x$ at $x=1$.",
        steps: [
          "Point: $y(1)=e^1+\\ln 1=e+0=e$.",
          "Derivative: $y'=e^x+\\dfrac{1}{x}$.",
          "Slope: $y'(1)=e+1$.",
          "Tangent line: $y-e=(e+1)(x-1)$.",
        ],
      },
    },
    {
      id: "2.8",
      title: "The Product Rule",
      page: 25,
      summary:
        "$\\dfrac{d}{dx}[f(x)g(x)]=f'(x)g(x)+f(x)g'(x)$: derivative of the first times the second, plus the first times the derivative of the second.",
      keyIdeas: [
        "Use it whenever two non-constant functions are multiplied, like $x^2e^x$ or $x\\ln x$.",
        "With a table: look up all four values $f(a), f'(a), g(a), g'(a)$ and plug in.",
        "Factor at the end if it helps: $2xe^x+x^2e^x=xe^x(2+x)$.",
      ],
      trap: "The derivative of a product is not the product of the derivatives: $(fg)'\\ne f'g'$.",
      example: {
        prompt: "Use the table to find $h'(2)$ for $h(x)=f(x)g(x)$.",
        table: {
          head: ["$x$", "$f(x)$", "$f'(x)$", "$g(x)$", "$g'(x)$"],
          rows: [["$2$", "$3$", "$-1$", "$4$", "$5$"]],
        },
        steps: [
          "Product rule: $h'(2)=f'(2)g(2)+f(2)g'(2)$.",
          "Plug in: $h'(2)=(-1)(4)+(3)(5)$.",
          "Simplify: $-4+15=11$.",
        ],
      },
    },
    {
      id: "2.9",
      title: "The Quotient Rule",
      page: 26,
      summary:
        "$\\dfrac{d}{dx}\\left[\\dfrac{f(x)}{g(x)}\\right]=\\dfrac{f'(x)g(x)-f(x)g'(x)}{[g(x)]^2}$ where $g(x)\\ne 0$. (\"Low d-high minus high d-low, over low squared.\")",
      keyIdeas: [
        "The order in the numerator matters because of the minus sign: start with the derivative of the top.",
        "Don't forget to square the denominator.",
        "If the denominator is a single power of $x$ or a constant, rewriting and using the power rule is usually faster.",
      ],
      trap: "Swapping the order in the numerator ($fg'-f'g$), which flips the sign of the whole answer.",
      example: {
        prompt: "Differentiate $y=\\dfrac{x^2+1}{x-3}$.",
        steps: [
          "Top $=x^2+1$, top$'=2x$. Bottom $=x-3$, bottom$'=1$.",
          "Quotient rule: $y'=\\dfrac{2x(x-3)-(x^2+1)(1)}{(x-3)^2}$.",
          "Expand the numerator: $2x^2-6x-x^2-1=x^2-6x-1$.",
          "So $y'=\\dfrac{x^2-6x-1}{(x-3)^2}$.",
        ],
      },
    },
    {
      id: "2.10",
      title: "Finding the Derivatives of Tangent, Cotangent, Secant, and/or Cosecant Functions",
      page: 27,
      summary:
        "Write each function in terms of $\\sin x$ and $\\cos x$, apply the quotient rule, and you get four more rules to memorize.",
      keyIdeas: [
        "$\\dfrac{d}{dx}\\tan x=\\sec^2 x$ and $\\dfrac{d}{dx}\\cot x=-\\csc^2 x$.",
        "$\\dfrac{d}{dx}\\sec x=\\sec x\\tan x$ and $\\dfrac{d}{dx}\\csc x=-\\csc x\\cot x$.",
        "The \"co\" functions get a negative sign.",
      ],
      trap: "Mixing up the pairs: $\\tan x$ goes to $\\sec^2 x$, while $\\sec x$ goes to $\\sec x\\tan x$. And don't drop the minus on $\\cot$ and $\\csc$.",
      example: {
        prompt: "Find the tangent line to $y=\\tan x$ at $x=\\frac{\\pi}{4}$.",
        steps: [
          "Point: $\\tan\\frac{\\pi}{4}=1$, so the point is $(\\frac{\\pi}{4},1)$.",
          "Derivative: $y'=\\sec^2 x$.",
          "Slope: $\\sec^2\\frac{\\pi}{4}=(\\sqrt{2})^2=2$.",
          "Tangent line: $y-1=2\\left(x-\\frac{\\pi}{4}\\right)$.",
        ],
      },
    },
  ],
  questions: [
    // ---------- 2.1 ----------
    {
      id: "u2-q1",
      topic: "2.1",
      prompt: "What is the average rate of change of $f(x)=x^3-2x$ on the interval $[1,3]$?",
      choices: ["$10$", "$22$", "$11$", "$13$"],
      answer: 2,
      hints: [
        "Average rate of change is the slope of the secant line between the two endpoints.",
        "Compute $f(3)$ and $f(1)$, then find $\\dfrac{f(3)-f(1)}{3-1}$.",
      ],
      steps: [
        "$f(3)=27-6=21$.",
        "$f(1)=1-2=-1$.",
        "$\\dfrac{f(3)-f(1)}{3-1}=\\dfrac{21-(-1)}{2}=\\dfrac{22}{2}=11$.",
      ],
      whyWrong: {
        1: "That's $f(3)-f(1)$. You still need to divide by the change in $x$, which is $2$.",
        0: "That's $f'(2)$, the instantaneous rate at the midpoint. The question asks for the average rate over the whole interval.",
      },
    },
    {
      id: "u2-q2",
      topic: "2.1",
      prompt:
        "The amount of water in a tank is $W(t)$ gallons, where $t$ is in minutes. If $W(2)=50$ and $W(6)=30$, what is the average rate of change of $W$ on $2\\le t\\le 6$?",
      choices: [
        "$-5$ gallons per minute",
        "$5$ gallons per minute",
        "$-20$ gallons",
        "$-0.2$ minutes per gallon",
      ],
      answer: 0,
      hints: [
        "Rate of change = (change in water) divided by (change in time). The units follow the same pattern.",
        "Compute $\\dfrac{W(6)-W(2)}{6-2}$ and keep track of the sign.",
      ],
      steps: [
        "$\\dfrac{W(6)-W(2)}{6-2}=\\dfrac{30-50}{4}=\\dfrac{-20}{4}=-5$.",
        "Units: gallons per minute.",
        "So the water level dropped at an average of $5$ gallons per minute: $-5$ gal/min.",
      ],
      whyWrong: {
        1: "The water went from $50$ down to $30$, so the amount is decreasing. The rate must be negative.",
        2: "$-20$ gallons is the total change. A rate divides by the $4$ minutes that passed.",
      },
    },
    // ---------- 2.2 ----------
    {
      id: "u2-q3",
      topic: "2.2",
      prompt: "Evaluate $\\displaystyle\\lim_{h\\to 0}\\frac{(2+h)^4-16}{h}$.",
      choices: ["$0$", "$16$", "$32$", "The limit does not exist"],
      answer: 2,
      hints: [
        "This has the shape $\\dfrac{f(a+h)-f(a)}{h}$. Which function $f$ and which point $a$?",
        "With $f(x)=x^4$ and $a=2$ (note $2^4=16$), the limit equals $f'(2)$.",
      ],
      steps: [
        "Match the pattern $\\displaystyle\\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h}$ with $f(x)=x^4$, $a=2$.",
        "So the limit is $f'(2)$.",
        "$f'(x)=4x^3$, so $f'(2)=4(8)=32$.",
      ],
      whyWrong: {
        0: "Plugging in $h=0$ gives $\\frac{0}{0}$, which is indeterminate, not $0$.",
        1: "$16$ is $f(2)$. The limit is the derivative $f'(2)$.",
      },
    },
    {
      id: "u2-q4",
      topic: "2.2",
      prompt: "Evaluate $\\displaystyle\\lim_{h\\to 0}\\frac{\\frac{1}{2+h}-\\frac{1}{2}}{h}$.",
      choices: ["$\\frac{1}{4}$", "$-\\frac{1}{4}$", "$-\\frac{1}{2}$", "$0$"],
      answer: 1,
      hints: [
        "This is the definition of the derivative for some function at some point.",
        "It's $f'(2)$ for $f(x)=\\frac{1}{x}=x^{-1}$. Use the power rule.",
      ],
      steps: [
        "Recognize the limit as $f'(2)$ with $f(x)=\\dfrac{1}{x}$.",
        "$f'(x)=-x^{-2}=-\\dfrac{1}{x^2}$.",
        "$f'(2)=-\\dfrac{1}{4}$.",
        "Check by algebra: $\\dfrac{\\frac{2-(2+h)}{2(2+h)}}{h}=\\dfrac{-1}{2(2+h)}\\to-\\dfrac{1}{4}$.",
      ],
      whyWrong: {
        0: "Check the sign: $\\frac{1}{x}$ is decreasing, so its slope is negative.",
        2: "$-\\frac{1}{2}$ comes from $-\\frac{1}{x}$, but the derivative of $x^{-1}$ is $-x^{-2}$, so you need to square the $2$.",
      },
    },
    // ---------- 2.3 ----------
    {
      id: "u2-q5",
      topic: "2.3",
      prompt: "Selected values of a differentiable function $f$ are shown. Using the data, what is the best estimate of $f'(4)$?",
      table: {
        head: ["$x$", "$0$", "$2$", "$5$", "$6$"],
        rows: [["$f(x)$", "$4$", "$7$", "$1$", "$3$"]],
      },
      choices: ["$2$", "$-6$", "$-1$", "$-2$"],
      answer: 3,
      hints: [
        "Use the slope of a secant line through the closest table points on either side of $x=4$.",
        "The closest points around $4$ are $x=2$ and $x=5$. Find $\\dfrac{f(5)-f(2)}{5-2}$.",
      ],
      steps: [
        "$x=4$ lies between the table values $x=2$ and $x=5$.",
        "$f'(4)\\approx\\dfrac{f(5)-f(2)}{5-2}=\\dfrac{1-7}{3}$.",
        "$=\\dfrac{-6}{3}=-2$.",
      ],
      whyWrong: {
        1: "That's $f(5)-f(2)$. Divide by the change in $x$, which is $3$.",
        2: "That uses $x=2$ and $x=6$. The best estimate uses the closest points bracketing $4$: $x=2$ and $x=5$.",
      },
    },
    // ---------- 2.4 ----------
    {
      id: "u2-q6",
      topic: "2.4",
      prompt: "Which function is continuous at $x=0$ but not differentiable at $x=0$?",
      choices: ["$f(x)=x|x|$", "$f(x)=x^{2/3}$", "$f(x)=\\dfrac{1}{x}$", "$f(x)=x^2+1$"],
      answer: 1,
      hints: [
        "A continuous function fails to be differentiable at a corner, a cusp, or a vertical tangent.",
        "Look for a function whose derivative blows up or whose one-sided slopes disagree at $0$. Try the power rule on each and plug in $0$.",
      ],
      steps: [
        "$x^{2/3}$ is continuous everywhere ($0^{2/3}=0$).",
        "Its derivative is $\\frac{2}{3}x^{-1/3}=\\dfrac{2}{3\\sqrt[3]{x}}$, which is undefined at $x=0$.",
        "The slopes go to $-\\infty$ from the left and $+\\infty$ from the right: a cusp. So it's not differentiable at $0$.",
        "Check the others: $x|x|$ and $x^2+1$ are differentiable at $0$; $\\frac{1}{x}$ isn't even continuous there.",
      ],
      whyWrong: {
        0: "$x|x|$ equals $x^2$ for $x\\ge 0$ and $-x^2$ for $x<0$. Both pieces have slope $0$ at $x=0$, so it is differentiable there.",
        2: "$\\frac{1}{x}$ is undefined at $0$, so it isn't continuous there.",
      },
    },
    {
      id: "u2-q7",
      topic: "2.4",
      prompt:
        "Let $f(x)=\\begin{cases}ax^2, & x\\le 2\\\\ 8x+b, & x>2\\end{cases}$. For what values of $a$ and $b$ is $f$ differentiable at $x=2$?",
      choices: [
        "$a=2,\\ b=-8$",
        "$a=2,\\ b=8$",
        "$a=4,\\ b=0$",
        "No values of $a$ and $b$ work",
      ],
      answer: 0,
      hints: [
        "Differentiable at the break needs two things: the pieces meet (continuity) and the slopes match.",
        "Slopes: the derivative of $ax^2$ at $x=2$ is $4a$, and the right piece has slope $8$. Start by setting those equal.",
      ],
      steps: [
        "Match slopes: $\\frac{d}{dx}(ax^2)=2ax$, which is $4a$ at $x=2$. Set $4a=8$, so $a=2$.",
        "Match values: $a(2)^2=8(2)+b$, so $4a=16+b$.",
        "With $a=2$: $8=16+b$, so $b=-8$.",
      ],
      whyWrong: {
        1: "Sign slip: from $8=16+b$, you get $b=8-16=-8$.",
        2: "The derivative of $ax^2$ is $2ax$, not $ax$. At $x=2$ that's $4a$, so $4a=8$ gives $a=2$.",
      },
    },
    // ---------- 2.5 ----------
    {
      id: "u2-q8",
      topic: "2.5",
      prompt: "If $f(x)=6\\sqrt[3]{x^2}$, what is $f'(8)$?",
      choices: ["$8$", "$16$", "$2$", "$18\\sqrt{2}$"],
      answer: 2,
      hints: [
        "Rewrite the root as a power of $x$ before using the power rule.",
        "$\\sqrt[3]{x^2}=x^{2/3}$, so $f(x)=6x^{2/3}$. Bring down the $\\frac{2}{3}$ and subtract 1 from the exponent.",
      ],
      steps: [
        "Rewrite: $f(x)=6x^{2/3}$.",
        "Power rule: $f'(x)=6\\cdot\\frac{2}{3}x^{-1/3}=4x^{-1/3}=\\dfrac{4}{\\sqrt[3]{x}}$.",
        "$f'(8)=\\dfrac{4}{\\sqrt[3]{8}}=\\dfrac{4}{2}=2$.",
      ],
      whyWrong: {
        1: "That's $4\\cdot 8^{2/3}$: you forgot to subtract 1 from the exponent.",
        3: "$\\sqrt[3]{x^2}$ is $x^{2/3}$, not $x^{3/2}$. The root index goes in the denominator.",
      },
    },
    {
      id: "u2-q9",
      topic: "2.5",
      prompt: "If $y=\\dfrac{4x^3-x}{x^2}$, then $\\dfrac{dy}{dx}=$",
      choices: [
        "$4+\\dfrac{1}{x^2}$",
        "$4-\\dfrac{1}{x^2}$",
        "$\\dfrac{12x^2-1}{2x}$",
        "$4$",
      ],
      answer: 0,
      hints: [
        "The denominator is a single term, so split the fraction before differentiating.",
        "$\\dfrac{4x^3}{x^2}-\\dfrac{x}{x^2}=4x-x^{-1}$. Now use the power rule on each piece.",
      ],
      steps: [
        "Split: $y=\\dfrac{4x^3}{x^2}-\\dfrac{x}{x^2}=4x-x^{-1}$.",
        "Differentiate: $y'=4-(-1)x^{-2}=4+x^{-2}$.",
        "So $y'=4+\\dfrac{1}{x^2}$.",
      ],
      whyWrong: {
        1: "Watch the signs: $\\frac{d}{dx}(-x^{-1})=-(-1)x^{-2}=+x^{-2}$.",
        2: "You can't differentiate the top and bottom separately. Simplify first (or use the quotient rule).",
      },
    },
    // ---------- 2.6 ----------
    {
      id: "u2-q10",
      topic: "2.6",
      prompt: "Which is an equation of the line tangent to $f(x)=x^3-4x+1$ at $x=2$?",
      choices: [
        "$y=8x+1$",
        "$y=12x-23$",
        "$y=-\\frac{1}{8}x+\\frac{5}{4}$",
        "$y=8x-15$",
      ],
      answer: 3,
      hints: [
        "You need a point $(2, f(2))$ and a slope $f'(2)$, then use $y-f(a)=f'(a)(x-a)$.",
        "$f(2)=1$ and $f'(x)=3x^2-4$. Evaluate the slope at $x=2$.",
      ],
      steps: [
        "Point: $f(2)=8-8+1=1$, so $(2,1)$.",
        "Slope: $f'(x)=3x^2-4$, so $f'(2)=12-4=8$.",
        "Line: $y-1=8(x-2)$.",
        "Solve for $y$: $y=8x-16+1=8x-15$.",
      ],
      whyWrong: {
        0: "The $y$-intercept isn't $f(2)$. Use point-slope form $y-1=8(x-2)$, then simplify.",
        2: "That's the normal line (slope $-\\frac{1}{8}$). The tangent line uses slope $f'(2)=8$.",
      },
    },
    {
      id: "u2-q11",
      topic: "2.6",
      prompt: "At which $x$-values does $g(x)=2x^3-3x^2-12x+5$ have a horizontal tangent line?",
      choices: [
        "$x=-2$ and $x=1$",
        "$x=-1$ and $x=2$",
        "$x=2$ only",
        "$x=0$ and $x=1$",
      ],
      answer: 1,
      hints: [
        "A horizontal tangent line has slope $0$, so solve $g'(x)=0$.",
        "$g'(x)=6x^2-6x-12$. Factor out $6$ and factor the quadratic.",
      ],
      steps: [
        "$g'(x)=6x^2-6x-12=6(x^2-x-2)$.",
        "Factor: $6(x-2)(x+1)=0$.",
        "So $x=2$ or $x=-1$.",
      ],
      whyWrong: {
        0: "Sign error when factoring: $x^2-x-2=(x-2)(x+1)$, which gives $x=2$ and $x=-1$.",
      },
    },
    // ---------- 2.7 ----------
    {
      id: "u2-q12",
      topic: "2.7",
      prompt: "If $y=5e^x-3\\cos x+2\\ln x$, then $y'=$",
      choices: [
        "$5e^x+3\\sin x+\\dfrac{2}{x}$",
        "$5e^x-3\\sin x+\\dfrac{2}{x}$",
        "$5xe^{x-1}+3\\sin x+\\dfrac{2}{x}$",
        "$5e^x+3\\sin x+2\\ln x$",
      ],
      answer: 0,
      hints: [
        "Go term by term, keeping the constants in front. Recall the derivatives of $e^x$, $\\cos x$, and $\\ln x$.",
        "$\\frac{d}{dx}\\cos x=-\\sin x$, so $\\frac{d}{dx}(-3\\cos x)=-3(-\\sin x)$.",
      ],
      steps: [
        "$\\frac{d}{dx}(5e^x)=5e^x$.",
        "$\\frac{d}{dx}(-3\\cos x)=-3(-\\sin x)=3\\sin x$.",
        "$\\frac{d}{dx}(2\\ln x)=\\dfrac{2}{x}$.",
        "So $y'=5e^x+3\\sin x+\\dfrac{2}{x}$.",
      ],
      whyWrong: {
        1: "The derivative of $\\cos x$ is $-\\sin x$, and the minus in front of $3\\cos x$ makes it positive.",
        2: "The power rule doesn't apply to $e^x$ (the variable is in the exponent). $\\frac{d}{dx}e^x=e^x$.",
      },
    },
    {
      id: "u2-q13",
      topic: "2.7",
      prompt: "Evaluate $\\displaystyle\\lim_{h\\to 0}\\frac{\\ln(e+h)-1}{h}$.",
      choices: ["$1$", "$e$", "$\\frac{1}{e}$", "$0$"],
      answer: 2,
      hints: [
        "Notice that $1=\\ln e$. This limit is a derivative in disguise.",
        "It's $f'(e)$ for $f(x)=\\ln x$. What's the derivative of $\\ln x$?",
      ],
      steps: [
        "Rewrite: $\\dfrac{\\ln(e+h)-\\ln e}{h}$, which matches $\\dfrac{f(a+h)-f(a)}{h}$ with $f(x)=\\ln x$, $a=e$.",
        "So the limit is $f'(e)$.",
        "$f'(x)=\\dfrac{1}{x}$, so $f'(e)=\\dfrac{1}{e}$.",
      ],
      whyWrong: {
        0: "$1=\\ln e$ is $f(e)$. The limit asks for the derivative $f'(e)$.",
        1: "That would be the answer for $e^x$, whose derivative is itself. Here the function is $\\ln x$.",
      },
    },
    // ---------- 2.8 ----------
    {
      id: "u2-q14",
      topic: "2.8",
      prompt: "Let $h(x)=f(x)g(x)$. Using the table, find $h'(1)$.",
      table: {
        head: ["$x$", "$f(x)$", "$f'(x)$", "$g(x)$", "$g'(x)$"],
        rows: [["$1$", "$2$", "$-3$", "$5$", "$4$"]],
      },
      choices: ["$-12$", "$-7$", "$-23$", "$7$"],
      answer: 1,
      hints: [
        "A product needs the product rule: $(fg)'=f'g+fg'$.",
        "$h'(1)=f'(1)g(1)+f(1)g'(1)$. Read the four values from the table.",
      ],
      steps: [
        "$h'(1)=f'(1)g(1)+f(1)g'(1)$.",
        "$=(-3)(5)+(2)(4)$.",
        "$=-15+8=-7$.",
      ],
      whyWrong: {
        0: "That's $f'(1)\\cdot g'(1)$. The derivative of a product is not the product of the derivatives.",
        2: "The product rule adds the two terms: $f'g+fg'$, not $f'g-fg'$.",
      },
    },
    {
      id: "u2-q15",
      topic: "2.8",
      prompt: "If $y=x^2\\sin x$, then $\\dfrac{dy}{dx}=$",
      choices: [
        "$2x\\cos x$",
        "$2x\\sin x-x^2\\cos x$",
        "$x^2\\cos x$",
        "$2x\\sin x+x^2\\cos x$",
      ],
      answer: 3,
      hints: [
        "Two functions of $x$ multiplied together means the product rule.",
        "First $=x^2$ (derivative $2x$), second $=\\sin x$ (derivative $\\cos x$). Now combine: first$'\\cdot$second $+$ first$\\cdot$second$'$.",
      ],
      steps: [
        "Product rule: $y'=(x^2)'\\sin x+x^2(\\sin x)'$.",
        "$=2x\\sin x+x^2\\cos x$.",
      ],
      whyWrong: {
        0: "That's just multiplying the derivatives, $(2x)(\\cos x)$, which isn't the product rule.",
        1: "The product rule has a plus sign. The minus sign belongs to the quotient rule.",
      },
    },
    // ---------- 2.9 ----------
    {
      id: "u2-q16",
      topic: "2.9",
      prompt: "If $y=\\dfrac{2x+1}{x-3}$, then $y'=$",
      choices: [
        "$-\\dfrac{7}{(x-3)^2}$",
        "$\\dfrac{7}{(x-3)^2}$",
        "$2$",
        "$\\dfrac{4x-5}{(x-3)^2}$",
      ],
      answer: 0,
      hints: [
        "Use the quotient rule: low d-high minus high d-low, over low squared.",
        "Top $=2x+1$ (derivative $2$), bottom $=x-3$ (derivative $1$). Set up $\\dfrac{2(x-3)-(2x+1)(1)}{(x-3)^2}$.",
      ],
      steps: [
        "$y'=\\dfrac{2(x-3)-(2x+1)(1)}{(x-3)^2}$.",
        "Numerator: $2x-6-2x-1=-7$.",
        "So $y'=-\\dfrac{7}{(x-3)^2}$.",
      ],
      whyWrong: {
        1: "The numerator order is reversed. It's (derivative of top)(bottom) minus (top)(derivative of bottom).",
        2: "You can't just divide the derivative of the top by the derivative of the bottom ($\\frac{2}{1}$).",
      },
    },
    // ---------- 2.10 ----------
    {
      id: "u2-q17",
      topic: "2.10",
      prompt: "If $f(x)=\\sec x$, what is $f'\\left(\\frac{\\pi}{3}\\right)$?",
      choices: ["$4$", "$-2\\sqrt{3}$", "$2\\sqrt{3}$", "$\\frac{2}{3}$"],
      answer: 2,
      hints: [
        "Recall: $\\frac{d}{dx}\\sec x=\\sec x\\tan x$.",
        "At $x=\\frac{\\pi}{3}$: $\\cos\\frac{\\pi}{3}=\\frac{1}{2}$, so $\\sec\\frac{\\pi}{3}=2$. Now find $\\tan\\frac{\\pi}{3}$.",
      ],
      steps: [
        "$f'(x)=\\sec x\\tan x$.",
        "$\\sec\\frac{\\pi}{3}=\\dfrac{1}{\\cos(\\pi/3)}=2$ and $\\tan\\frac{\\pi}{3}=\\sqrt{3}$.",
        "$f'\\left(\\frac{\\pi}{3}\\right)=2\\sqrt{3}$.",
      ],
      whyWrong: {
        0: "That's $\\sec^2\\frac{\\pi}{3}$, the derivative of $\\tan x$. The derivative of $\\sec x$ is $\\sec x\\tan x$.",
        1: "Only the \"co\" functions ($\\cot$, $\\csc$) get a negative sign.",
      },
    },
    // ---------- Diagnostic ----------
    {
      id: "u2-q18",
      topic: "2.2",
      diagnostic: true,
      prompt: "Evaluate $\\displaystyle\\lim_{h\\to 0}\\frac{\\cos\\left(\\frac{\\pi}{6}+h\\right)-\\cos\\frac{\\pi}{6}}{h}$.",
      choices: ["$\\frac{1}{2}$", "$-\\frac{\\sqrt{3}}{2}$", "$-\\frac{1}{2}$", "$0$"],
      answer: 2,
      hints: [
        "This limit is the definition of a derivative at a point. Which function, which point?",
        "It equals $f'\\left(\\frac{\\pi}{6}\\right)$ for $f(x)=\\cos x$. What is the derivative of $\\cos x$?",
      ],
      steps: [
        "Match $\\displaystyle\\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h}$ with $f(x)=\\cos x$, $a=\\frac{\\pi}{6}$.",
        "So the limit is $f'\\left(\\frac{\\pi}{6}\\right)$, and $f'(x)=-\\sin x$.",
        "$-\\sin\\frac{\\pi}{6}=-\\frac{1}{2}$.",
      ],
      whyWrong: {
        0: "Right magnitude, wrong sign: $\\frac{d}{dx}\\cos x=-\\sin x$.",
        1: "That's $-\\cos\\frac{\\pi}{6}$. The derivative of $\\cos x$ is $-\\sin x$, and $\\sin\\frac{\\pi}{6}=\\frac{1}{2}$.",
      },
    },
    {
      id: "u2-q19",
      topic: "2.4",
      diagnostic: true,
      prompt:
        "Let $f(x)=\\begin{cases}x^2+1, & x\\le 1\\\\ 3x-1, & x>1\\end{cases}$. Which statement is true at $x=1$?",
      choices: [
        "$f$ is continuous and differentiable at $x=1$",
        "$f$ is continuous but not differentiable at $x=1$",
        "$f$ is differentiable but not continuous at $x=1$",
        "$f$ is neither continuous nor differentiable at $x=1$",
      ],
      answer: 1,
      hints: [
        "Check two things separately: do the pieces meet at $x=1$, and do their slopes match there?",
        "Plug $x=1$ into both pieces to test continuity. Then compare the left slope $2x$ at $x=1$ with the right slope $3$.",
      ],
      steps: [
        "Values: left piece gives $1^2+1=2$, right piece gives $3(1)-1=2$. They match, so $f$ is continuous at $x=1$.",
        "Slopes: left derivative is $2x\\to 2$; right derivative is $3$.",
        "$2\\ne 3$, so there's a corner: $f$ is not differentiable at $x=1$.",
      ],
      whyWrong: {
        0: "The pieces meet, but the slopes ($2$ from the left, $3$ from the right) don't match, so there's a corner.",
        2: "Differentiable always implies continuous, so this combination is impossible for any function.",
      },
    },
    {
      id: "u2-q20",
      topic: "2.7",
      diagnostic: true,
      prompt: "Which is an equation of the line tangent to the graph of $f(x)=4\\ln x+x^2$ at $x=1$?",
      choices: [
        "$y=6x-5$",
        "$y=6x+1$",
        "$y=2x-1$",
        "$y=-\\frac{1}{6}x+\\frac{7}{6}$",
      ],
      answer: 0,
      hints: [
        "You need the point $(1, f(1))$ and the slope $f'(1)$. Remember $\\ln 1=0$.",
        "$f'(x)=\\dfrac{4}{x}+2x$. Evaluate at $x=1$, then use point-slope form.",
      ],
      steps: [
        "Point: $f(1)=4\\ln 1+1=0+1=1$, so $(1,1)$.",
        "Slope: $f'(x)=\\dfrac{4}{x}+2x$, so $f'(1)=4+2=6$.",
        "Line: $y-1=6(x-1)$, which simplifies to $y=6x-5$.",
      ],
      whyWrong: {
        1: "The $y$-intercept isn't $f(1)$. Start from $y-1=6(x-1)$ and simplify.",
        2: "$4\\ln x$ isn't a constant; its derivative is $\\frac{4}{x}$, which adds $4$ to the slope at $x=1$.",
      },
    },
    {
      id: "u2-q21",
      topic: "2.9",
      diagnostic: true,
      prompt: "Let $h(x)=\\dfrac{f(x)}{g(x)}$. Using the table, find $h'(3)$.",
      table: {
        head: ["$x$", "$f(x)$", "$f'(x)$", "$g(x)$", "$g'(x)$"],
        rows: [["$3$", "$4$", "$2$", "$-2$", "$5$"]],
      },
      choices: ["$6$", "$\\frac{2}{5}$", "$12$", "$-6$"],
      answer: 3,
      hints: [
        "Use the quotient rule: $\\left(\\dfrac{f}{g}\\right)'=\\dfrac{f'g-fg'}{g^2}$.",
        "Plug in: $h'(3)=\\dfrac{f'(3)g(3)-f(3)g'(3)}{[g(3)]^2}=\\dfrac{(2)(-2)-(4)(5)}{(-2)^2}$.",
      ],
      steps: [
        "$h'(3)=\\dfrac{f'(3)g(3)-f(3)g'(3)}{[g(3)]^2}$.",
        "$=\\dfrac{(2)(-2)-(4)(5)}{(-2)^2}=\\dfrac{-4-20}{4}$.",
        "$=\\dfrac{-24}{4}=-6$.",
      ],
      whyWrong: {
        0: "The numerator order is reversed. It's $f'g-fg'$ (derivative of the top first).",
        2: "The denominator is $[g(3)]^2=4$, not $g(3)=-2$. Don't forget to square.",
      },
    },
  ],
};
