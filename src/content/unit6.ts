import type { Unit } from "./types";

export const unit6: Unit = {
  n: 6,
  title: "Integration and Accumulation of Change",
  short: "Integration",
  blurb:
    "How rates add up to total change: Riemann sums, the Fundamental Theorem of Calculus, and the toolbox of antidifferentiation techniques.",
  topics: [
    {
      id: "6.1",
      title: "Exploring Accumulations of Change",
      page: 53,
      summary:
        "The area between a rate graph $r(t)$ and the $t$-axis is the accumulated (net) change in the quantity. Area above the axis adds; area below subtracts.",
      keyIdeas: [
        "Units of accumulation = (units of rate) $\\times$ (units of time), e.g. gal/min $\\times$ min = gal.",
        "For velocity: net (signed) area = displacement.",
        "Total distance = total area, counting every piece as positive.",
      ],
      trap: "Mixing up displacement and total distance. Displacement lets area below the axis cancel; distance never does.",
      example: {
        prompt:
          "A particle has velocity $v(t) = 4 - t$ m/s for $0 \\le t \\le 6$. Find its displacement and total distance.",
        steps: [
          "The graph is a line crossing zero at $t = 4$.",
          "Area above the axis on $[0,4]$: $\\tfrac12(4)(4) = 8$.",
          "Area below the axis on $[4,6]$: $\\tfrac12(2)(2) = 2$.",
          "Displacement $= 8 - 2 = 6$ m.",
          "Total distance $= 8 + 2 = 10$ m.",
        ],
      },
    },
    {
      id: "6.2",
      title: "Approximating Areas with Riemann Sums",
      page: 54,
      summary:
        "Estimate area by adding rectangles (left, right, midpoint) or trapezoids over subintervals. With table data, the subintervals don't have to be the same width.",
      keyIdeas: [
        "$f$ increasing: left sum underestimates, right sum overestimates (reversed if decreasing).",
        "$f$ concave up: trapezoid overestimates, midpoint underestimates (reversed if concave down).",
        "Each trapezoid: $\\tfrac12 \\Delta x\\,[f(x_{i-1}) + f(x_i)]$.",
      ],
      trap: "Assuming equal widths when the table's $t$-values are unevenly spaced. Always use each subinterval's own width.",
      example: {
        prompt: "Use a trapezoidal sum with the table to estimate $\\int_0^9 r(t)\\,dt$.",
        table: {
          head: ["$t$", "$0$", "$2$", "$5$", "$9$"],
          rows: [["$r(t)$", "$4$", "$6$", "$5$", "$3$"]],
        },
        steps: [
          "Widths: $2$, $3$, $4$.",
          "First trapezoid: $2 \\cdot \\frac{4+6}{2} = 10$.",
          "Second: $3 \\cdot \\frac{6+5}{2} = 16.5$.",
          "Third: $4 \\cdot \\frac{5+3}{2} = 16$.",
          "Total: $10 + 16.5 + 16 = 42.5$.",
        ],
      },
    },
    {
      id: "6.3",
      title: "Riemann Sums, Summation Notation, and Definite Integral Notation",
      page: 55,
      summary:
        "The definite integral is the limit of Riemann sums: $\\int_a^b f(x)\\,dx = \\lim_{n\\to\\infty} \\sum_{i=1}^n f(x_i)\\,\\Delta x$, with $\\Delta x = \\frac{b-a}{n}$ and $x_i = a + i\\Delta x$ (right endpoints).",
      keyIdeas: [
        "To read a sum: the factor outside is $\\Delta x$; the expression that replaces $x$ is $x_i$.",
        "$a$ is the constant in $x_i$, and $b = a + (\\text{width})$ where width $= n\\,\\Delta x$.",
        "The same limit can match several integrals (e.g. shift the variable), so check each choice.",
      ],
      trap: "Reading $b$ straight off $\\frac{3i}{n}$ as $3$ instead of $a + 3$. The interval's width is $3$, not its right end.",
      example: {
        prompt:
          "Write $\\displaystyle\\lim_{n\\to\\infty} \\sum_{i=1}^n \\frac{3}{n}\\left(1 + \\frac{3i}{n}\\right)^2$ as a definite integral and evaluate it.",
        steps: [
          "$\\Delta x = \\frac{3}{n}$, so the width $b - a = 3$.",
          "$x_i = 1 + \\frac{3i}{n}$, so $a = 1$ and $b = 4$.",
          "The function is $f(x) = x^2$: the limit is $\\int_1^4 x^2\\,dx$.",
          "$\\left[\\frac{x^3}{3}\\right]_1^4 = \\frac{64}{3} - \\frac{1}{3} = 21$.",
        ],
      },
    },
    {
      id: "6.4",
      title: "The Fundamental Theorem of Calculus and Accumulation Functions",
      page: 56,
      summary:
        "FTC Part 1: if $f$ is continuous and $g(x) = \\int_a^x f(t)\\,dt$, then $g'(x) = f(x)$. With a function $u(x)$ as the upper limit, use the chain rule: $\\frac{d}{dx}\\int_a^{u(x)} f(t)\\,dt = f(u(x))\\,u'(x)$.",
      keyIdeas: [
        "$g(a) = 0$, since the interval has no width.",
        "If $x$ is in the lower limit, flip the limits and add a negative sign.",
        "The constant lower limit $a$ does not appear in the derivative at all.",
      ],
      trap: "Forgetting the chain-rule factor $u'(x)$ when the upper limit is something like $x^2$.",
      example: {
        prompt: "Find $\\dfrac{d}{dx}\\displaystyle\\int_1^{x^2} \\ln t\\,dt$ for $x > 0$.",
        steps: [
          "Plug the upper limit into the integrand: $\\ln(x^2)$.",
          "Multiply by the derivative of the upper limit: $\\ln(x^2) \\cdot 2x$.",
          "Simplify with $\\ln(x^2) = 2\\ln x$: the answer is $4x\\ln x$.",
        ],
      },
    },
    {
      id: "6.5",
      title: "Interpreting the Behavior of Accumulation Functions Involving Area",
      page: 57,
      summary:
        "For $g(x) = \\int_a^x f(t)\\,dt$, the graph of $f$ is the graph of $g'$. Read $g$'s increasing/decreasing and concavity from $f$, and get values of $g$ from signed areas.",
      keyIdeas: [
        "$g$ increases where $f > 0$; relative extrema of $g$ where $f$ changes sign.",
        "$g$ is concave up where $f$ is increasing; inflection points of $g$ where $f$ changes direction.",
        "For absolute extrema, compare $g$ at the endpoints and at every sign change of $f$.",
      ],
      trap: "Treating the graph of $f$ as if it were the graph of $g$, e.g. saying $g$ has a max where $f$ has a max.",
      example: {
        prompt:
          "The graph of $f$ is made of segments through $(0,2)$, $(4,-2)$, $(6,0)$, crossing zero at $t=2$. Let $g(x) = \\int_0^x f(t)\\,dt$. Find the absolute max and min of $g$ on $[0,6]$.",
        steps: [
          "$g' = f$ changes from $+$ to $-$ at $x = 2$, so check $x = 0, 2, 6$.",
          "$g(0) = 0$.",
          "$g(2) = \\tfrac12(2)(2) = 2$.",
          "$g(6) = 2 - \\tfrac12(4)(2) = -2$ (area below the axis from $2$ to $6$).",
          "Absolute max $2$ at $x = 2$; absolute min $-2$ at $x = 6$.",
        ],
      },
    },
    {
      id: "6.6",
      title: "Applying Properties of Definite Integrals",
      page: 58,
      summary:
        "Definite integrals can be split, reversed, and combined. When the graph is made of lines and circles, evaluate by geometry.",
      keyIdeas: [
        "$\\int_a^a f = 0$; $\\int_b^a f = -\\int_a^b f$; $\\int_a^b f + \\int_b^c f = \\int_a^c f$.",
        "$\\int_a^b [k f \\pm g] = k\\int_a^b f \\pm \\int_a^b g$, and $\\int_a^b k\\,dx = k(b-a)$.",
        "Odd function on $[-a, a]$: integral is $0$. Semicircle $y = \\sqrt{r^2 - x^2}$: area $\\tfrac12\\pi r^2$.",
      ],
      trap: "Integrating a constant $k$ as just $k$ instead of $k(b-a)$.",
      example: {
        prompt:
          "Given $\\int_0^5 f(x)\\,dx = 8$ and $\\int_0^2 f(x)\\,dx = 3$, find $\\int_5^2 \\big(2f(x) + 1\\big)\\,dx$.",
        steps: [
          "$\\int_2^5 f = 8 - 3 = 5$.",
          "Reverse the limits: $\\int_5^2 (2f + 1)\\,dx = -\\int_2^5 (2f + 1)\\,dx$.",
          "$\\int_2^5 (2f+1)\\,dx = 2(5) + 1(5 - 2) = 13$.",
          "Answer: $-13$.",
        ],
      },
    },
    {
      id: "6.7",
      title: "The Fundamental Theorem of Calculus and Definite Integrals",
      page: 59,
      summary:
        "FTC Part 2: if $F' = f$ and $f$ is continuous on $[a,b]$, then $\\int_a^b f(x)\\,dx = F(b) - F(a)$. So the integral of a rate gives net change: $f(b) = f(a) + \\int_a^b f'(x)\\,dx$.",
      keyIdeas: [
        "Find any antiderivative, then evaluate top minus bottom.",
        "Net change: final amount = starting amount + integral of the rate.",
      ],
      trap: "Forgetting to subtract $F(a)$, or forgetting to add the starting value in a net-change problem.",
      example: {
        prompt: "$f(1) = 4$ and $f'(x) = 3x^2 - 2x$. Find $f(3)$.",
        steps: [
          "$f(3) = f(1) + \\int_1^3 (3x^2 - 2x)\\,dx$.",
          "Antiderivative: $x^3 - x^2$.",
          "$[x^3 - x^2]_1^3 = (27 - 9) - (1 - 1) = 18$.",
          "$f(3) = 4 + 18 = 22$.",
        ],
      },
    },
    {
      id: "6.8",
      title: "Finding Antiderivatives and Indefinite Integrals: Basic Rules and Notation",
      page: 60,
      summary:
        "$\\int f(x)\\,dx = F(x) + C$ means $F'(x) = f(x)$. Every basic derivative rule runs backward into an integral rule; use an initial condition to find $C$.",
      keyIdeas: [
        "$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$ ($n \\ne -1$); $\\int \\frac1x\\,dx = \\ln|x| + C$; $\\int e^x\\,dx = e^x + C$.",
        "$\\int \\sin x\\,dx = -\\cos x + C$; $\\int \\cos x\\,dx = \\sin x + C$; $\\int \\sec^2 x\\,dx = \\tan x + C$.",
        "$\\int \\frac{dx}{1+x^2} = \\arctan x + C$; $\\int \\frac{dx}{\\sqrt{1-x^2}} = \\arcsin x + C$.",
        "Rewrite first: split fractions and turn roots into exponents.",
      ],
      trap: "Integrating a quotient by integrating the top and bottom separately. Split or simplify the fraction first.",
      example: {
        prompt: "$f'(x) = 3x^2 + 2$ and $f(1) = 5$. Find $f(x)$.",
        steps: [
          "Antidifferentiate: $f(x) = x^3 + 2x + C$.",
          "Use $f(1) = 5$: $1 + 2 + C = 5$.",
          "So $C = 2$.",
          "$f(x) = x^3 + 2x + 2$.",
        ],
      },
    },
    {
      id: "6.9",
      title: "Integrating Using Substitution",
      page: 61,
      summary:
        "u-substitution reverses the chain rule. Pick an inside expression $u$ whose derivative (up to a constant) also appears, swap $dx$ for $du$, integrate, and substitute back.",
      keyIdeas: [
        "Let $u$ = the inside; $du = u'(x)\\,dx$. Fix constant factors like $\\tfrac12$.",
        "Definite integrals: change the limits to $u$-values, or substitute back before plugging in.",
        "$\\int \\tan x\\,dx = -\\ln|\\cos x| + C$ comes from $u = \\cos x$.",
      ],
      trap: "Switching to $u$ but keeping the old $x$-limits.",
      example: {
        prompt: "Evaluate $\\displaystyle\\int_0^2 \\frac{x}{x^2 + 1}\\,dx$.",
        steps: [
          "Let $u = x^2 + 1$, so $du = 2x\\,dx$ and $x\\,dx = \\tfrac12\\,du$.",
          "New limits: $x = 0 \\to u = 1$; $x = 2 \\to u = 5$.",
          "$\\tfrac12\\int_1^5 \\frac{du}{u} = \\tfrac12[\\ln u]_1^5$.",
          "$= \\tfrac12(\\ln 5 - \\ln 1) = \\tfrac12\\ln 5$.",
        ],
      },
    },
    {
      id: "6.10",
      title: "Integrating Functions Using Long Division and Completing the Square",
      page: 62,
      summary:
        "If a rational integrand's numerator has equal or higher degree than the denominator, divide first. If the denominator is an irreducible quadratic (or the root of one), complete the square to reach an arctan or arcsin form.",
      keyIdeas: [
        "$\\int \\frac{dx}{(x-h)^2 + a^2} = \\frac1a\\arctan\\left(\\frac{x-h}{a}\\right) + C$.",
        "$\\int \\frac{dx}{\\sqrt{a^2 - (x-h)^2}} = \\arcsin\\left(\\frac{x-h}{a}\\right) + C$.",
        "After dividing: quotient + $\\frac{\\text{remainder}}{\\text{divisor}}$.",
      ],
      trap: "Dropping the $\\frac1a$ in front of the arctan.",
      example: {
        prompt: "Evaluate $\\displaystyle\\int \\frac{dx}{x^2 + 4x + 13}$.",
        steps: [
          "Complete the square: $x^2 + 4x + 13 = (x+2)^2 + 9$.",
          "Match the form with $h = -2$ and $a = 3$.",
          "Result: $\\frac13\\arctan\\left(\\frac{x+2}{3}\\right) + C$.",
        ],
      },
    },
    {
      id: "6.11",
      title: "Integrating Using Integration by Parts",
      page: 63,
      bcOnly: true,
      summary:
        "$\\int u\\,dv = uv - \\int v\\,du$ reverses the product rule. Pick $u$ to be the factor that gets simpler when differentiated (LIATE: Logs, Inverse trig, Algebraic, Trig, Exponential).",
      keyIdeas: [
        "A lone $\\ln x$ or $\\arctan x$: use $u = $ that function and $dv = dx$.",
        "Polynomial times $e^x$, $\\sin x$, or $\\cos x$: repeat parts or use the tabular method with alternating signs $+, -, +, \\dots$",
        "Cyclic case like $\\int e^x\\sin x\\,dx$: do parts twice, then solve for the integral.",
      ],
      trap: "Choosing $u = e^x$ (or $u = \\cos x$) with a polynomial, which makes the new integral harder, not easier.",
      example: {
        prompt: "Evaluate $\\displaystyle\\int \\ln x\\,dx$.",
        steps: [
          "$u = \\ln x$, $dv = dx$.",
          "$du = \\frac1x\\,dx$, $v = x$.",
          "$uv - \\int v\\,du = x\\ln x - \\int x \\cdot \\frac1x\\,dx$.",
          "$= x\\ln x - \\int 1\\,dx = x\\ln x - x + C$.",
        ],
      },
    },
    {
      id: "6.12",
      title: "Using Linear Partial Fractions",
      page: 64,
      bcOnly: true,
      summary:
        "When the denominator factors into distinct linear factors (and the top has lower degree), split: $\\frac{P(x)}{(x-a)(x-b)} = \\frac{A}{x-a} + \\frac{B}{x-b}$. Each piece integrates to a natural log.",
      keyIdeas: [
        "Clear denominators, then plug in each root ($x = a$, $x = b$) to find $A$ and $B$ fast.",
        "If the numerator's degree is not lower, long divide first.",
        "Combine logs at the end: $\\ln|p| - \\ln|q| = \\ln\\left|\\frac pq\\right|$.",
      ],
      trap: "Skipping long division when the numerator's degree is not lower than the denominator's.",
      example: {
        prompt: "Evaluate $\\displaystyle\\int \\frac{5x - 1}{(x+1)(x-2)}\\,dx$.",
        steps: [
          "Write $5x - 1 = A(x-2) + B(x+1)$.",
          "$x = 2$: $9 = 3B$, so $B = 3$.",
          "$x = -1$: $-6 = -3A$, so $A = 2$.",
          "$\\int\\left(\\frac{2}{x+1} + \\frac{3}{x-2}\\right)dx = 2\\ln|x+1| + 3\\ln|x-2| + C$.",
        ],
      },
    },
    {
      id: "6.13",
      title: "Evaluating Improper Integrals",
      page: 65,
      bcOnly: true,
      summary:
        "An integral is improper if a limit is infinite or the integrand blows up somewhere on the interval. Replace the problem spot with a variable, integrate, and take a limit: finite means converges, otherwise diverges.",
      keyIdeas: [
        "$\\int_1^\\infty \\frac{dx}{x^p}$ converges if $p > 1$, diverges if $p \\le 1$.",
        "$\\int_0^1 \\frac{dx}{x^p}$ converges if $p < 1$.",
        "Always scan the interval for vertical asymptotes before integrating.",
      ],
      trap: "Missing a vertical asymptote inside the interval, like $\\int_{-1}^1 \\frac{dx}{x^2}$, and getting a fake finite answer.",
      example: {
        prompt: "Evaluate $\\displaystyle\\int_1^\\infty \\frac{dx}{x^2}$.",
        steps: [
          "Write it as a limit: $\\lim_{b\\to\\infty}\\int_1^b x^{-2}\\,dx$.",
          "Antiderivative: $-\\frac1x$.",
          "$\\lim_{b\\to\\infty}\\left(-\\frac1b + 1\\right) = 0 + 1 = 1$.",
          "The limit is finite, so the integral converges to $1$.",
        ],
      },
    },
    {
      id: "6.14",
      title: "Selecting Techniques for Antidifferentiation",
      page: 66,
      summary:
        "Look at the form before integrating: simplify or use an identity, try u-substitution, divide if the top's degree is too high, complete the square, use partial fractions, or use parts for products of unlike functions.",
      keyIdeas: [
        "Derivative of the inside is present: u-substitution.",
        "Rational: top degree $\\ge$ bottom, divide; bottom factors, partial fractions; irreducible quadratic, complete the square / arctan.",
        "Polynomial times $e^x$, $\\sin x$, $\\cos x$, or a lone $\\ln x$ / $\\arctan x$: parts.",
        "$\\sin^2 x$ or $\\cos^2 x$: power-reducing identity, e.g. $\\sin^2 x = \\frac{1 - \\cos 2x}{2}$.",
      ],
      trap: "Jumping to a technique that doesn't fit, like trying partial fractions on $x^2 + 4$, which doesn't factor.",
      example: {
        prompt: "Compare $\\displaystyle\\int \\frac{x}{x^2+4}\\,dx$, $\\displaystyle\\int \\frac{dx}{x^2+4}$, and $\\displaystyle\\int \\frac{x^2}{x^2+4}\\,dx$.",
        steps: [
          "First: the top is half the derivative of the bottom, so use $u = x^2+4$: $\\tfrac12\\ln(x^2+4) + C$.",
          "Second: arctan form with $a = 2$: $\\tfrac12\\arctan\\frac{x}{2} + C$.",
          "Third: equal degrees, so divide: $\\frac{x^2}{x^2+4} = 1 - \\frac{4}{x^2+4}$.",
          "Integrate: $x - 2\\arctan\\frac{x}{2} + C$.",
        ],
      },
    },
  ],
  questions: [
    // ---------- 6.1 ----------
    {
      id: "u6-q1",
      topic: "6.1",
      prompt:
        "A particle moves along a line with velocity $v(t) = t - 3$ meters per second for $0 \\le t \\le 5$. What is the total distance the particle travels on this interval?",
      choices: ["$-2.5$ m", "$2.5$ m", "$6.5$ m", "$4.5$ m"],
      answer: 2,
      hints: [
        "Total distance counts area below the axis as positive. Where does $v(t)$ change sign?",
        "$v(t) = 0$ at $t = 3$. Find the triangle area on $[0,3]$ and on $[3,5]$ separately.",
      ],
      steps: [
        "$v(t) = 0$ at $t = 3$: negative on $[0,3)$, positive on $(3,5]$.",
        "Area of the triangle below the axis: $\\tfrac12(3)(3) = 4.5$.",
        "Area of the triangle above the axis: $\\tfrac12(2)(2) = 2$.",
        "Total distance $= 4.5 + 2 = 6.5$ m.",
      ],
      whyWrong: {
        0: "That's the displacement, $2 - 4.5$. Distance can't be negative because it never lets areas cancel.",
        1: "That's the size of the displacement. For distance, add the two areas instead of subtracting.",
      },
    },
    {
      id: "u6-q2",
      topic: "6.1",
      prompt:
        "Water flows into a tank at a rate of $R(t)$ gallons per hour, where $t$ is in hours. Which best describes $\\int_2^5 R(t)\\,dt$?",
      choices: [
        "The amount of water, in gallons, in the tank at time $t = 5$",
        "The number of gallons of water that flow into the tank from $t = 2$ to $t = 5$",
        "The rate, in gallons per hour, at which water flows in at $t = 5$",
        "The change in the rate of flow, in gallons per hour, from $t = 2$ to $t = 5$",
      ],
      answer: 1,
      hints: [
        "Integrating a rate gives an accumulated amount. What are the units?",
        "Units: (gallons per hour) $\\times$ (hours). And the limits $2$ and $5$ say over what time span.",
      ],
      steps: [
        "The integrand is a rate in gallons per hour; $dt$ is in hours.",
        "So the integral has units of gallons: it's an amount, not a rate.",
        "It accumulates only from $t = 2$ to $t = 5$, so it's the water added during that window.",
        "It doesn't include what was already in the tank, so it's not the total amount at $t = 5$.",
      ],
      whyWrong: {
        0: "The integral only counts water added between $t = 2$ and $t = 5$. It ignores whatever was in the tank before.",
        3: "The change in the rate would be $R(5) - R(2) = \\int_2^5 R'(t)\\,dt$, not $\\int_2^5 R(t)\\,dt$.",
      },
    },
    // ---------- 6.2 ----------
    {
      id: "u6-q3",
      topic: "6.2",
      prompt:
        "Values of a continuous function $r$ are given in the table. Using a right Riemann sum with the three subintervals shown, what is the approximation of $\\int_0^{10} r(t)\\,dt$?",
      table: {
        head: ["$t$", "$0$", "$3$", "$5$", "$10$"],
        rows: [["$r(t)$", "$2$", "$8$", "$6$", "$4$"]],
      },
      choices: ["$52$", "$54$", "$60$", "$56$"],
      answer: 3,
      hints: [
        "A right sum uses the function value at the right end of each subinterval. The widths aren't all the same.",
        "The widths are $3$, $2$, and $5$. Multiply each by the $r$-value at its right endpoint.",
      ],
      steps: [
        "Widths: $3 - 0 = 3$, $5 - 3 = 2$, $10 - 5 = 5$.",
        "Right endpoints: $r(3) = 8$, $r(5) = 6$, $r(10) = 4$.",
        "Sum: $3(8) + 2(6) + 5(4) = 24 + 12 + 20$.",
        "Total: $56$.",
      ],
      whyWrong: {
        0: "That's the left sum: $3(2) + 2(8) + 5(6)$.",
        2: "That assumes equal widths of $\\frac{10}{3}$. Use the actual widths from the table.",
      },
    },
    {
      id: "u6-q4",
      topic: "6.2",
      prompt:
        "A function $f$ is increasing and concave down on $[a, b]$. Let $L$, $R$, and $T$ be the left, right, and trapezoidal sums for $\\int_a^b f(x)\\,dx$ with the same subintervals, and let $I$ be the exact value of the integral. Which ordering is correct?",
      choices: [
        "$L < T < I < R$",
        "$L < I < T < R$",
        "$R < T < I < L$",
        "$T < L < I < R$",
      ],
      answer: 0,
      hints: [
        "Increasing tells you about the left and right sums. Concavity tells you about the trapezoid.",
        "For a concave down curve, the trapezoid's top edge (a chord) lies below the curve. Also, $T$ is the average of $L$ and $R$.",
      ],
      steps: [
        "$f$ increasing: left rectangles sit under the curve, so $L < I$; right rectangles stick above, so $I < R$.",
        "$f$ concave down: chords lie below the curve, so the trapezoidal sum underestimates: $T < I$.",
        "$T = \\frac{L + R}{2}$ and $L < R$, so $L < T$.",
        "Together: $L < T < I < R$.",
      ],
      whyWrong: {
        1: "That's the concave up picture. When $f$ is concave down, chords lie below the curve, so $T$ underestimates.",
      },
    },
    // ---------- 6.3 ----------
    {
      id: "u6-q5",
      topic: "6.3",
      prompt:
        "Which definite integral equals $\\displaystyle\\lim_{n\\to\\infty}\\sum_{i=1}^n \\frac{2}{n}\\left(3 + \\frac{2i}{n}\\right)^2$?",
      choices: [
        "$\\displaystyle\\int_0^2 x^2\\,dx$",
        "$\\displaystyle\\int_0^1 (3 + 2x)^2\\,dx$",
        "$\\displaystyle\\int_3^5 x^2\\,dx$",
        "$\\displaystyle\\int_3^5 (3 + x)^2\\,dx$",
      ],
      answer: 2,
      hints: [
        "Identify $\\Delta x$ (the factor out front) and $x_i$ (the expression being squared).",
        "$\\Delta x = \\frac2n$ means the interval has width $2$. Where does $x_i = 3 + \\frac{2i}{n}$ start?",
      ],
      steps: [
        "$\\Delta x = \\frac{2}{n}$, so $b - a = 2$.",
        "$x_i = 3 + \\frac{2i}{n}$ starts at $a = 3$, so $b = 3 + 2 = 5$.",
        "The function applied to $x_i$ is squaring: $f(x) = x^2$.",
        "The limit is $\\int_3^5 x^2\\,dx$.",
      ],
      whyWrong: {
        0: "The width is $2$, but the interval starts at $3$, not $0$.",
        1: "Close, but with $\\Delta x = \\frac1n$ this would need a factor $\\frac1n$ out front; it equals only half of the given limit.",
      },
    },
    {
      id: "u6-q6",
      topic: "6.3",
      prompt:
        "Which of the following is a right Riemann sum with $n$ equal subintervals that approximates $\\displaystyle\\int_2^6 \\frac{1}{x}\\,dx$?",
      choices: [
        "$\\displaystyle\\sum_{i=1}^n \\frac{4}{n}\\cdot\\frac{1}{4i/n}$",
        "$\\displaystyle\\sum_{i=1}^n \\frac{1}{n}\\cdot\\frac{1}{2 + 4i/n}$",
        "$\\displaystyle\\sum_{i=1}^n \\frac{4}{n}\\cdot\\frac{1}{2 + i/n}$",
        "$\\displaystyle\\sum_{i=1}^n \\frac{4}{n}\\cdot\\frac{1}{2 + 4i/n}$",
      ],
      answer: 3,
      hints: [
        "Compute $\\Delta x = \\frac{b-a}{n}$ and the right endpoints $x_i = a + i\\,\\Delta x$.",
        "Here $\\Delta x = \\frac{4}{n}$, and $x_i$ must start at $a = 2$.",
      ],
      steps: [
        "$\\Delta x = \\frac{6 - 2}{n} = \\frac4n$.",
        "Right endpoints: $x_i = 2 + \\frac{4i}{n}$.",
        "Sum of $f(x_i)\\,\\Delta x$: $\\sum_{i=1}^n \\frac{4}{n}\\cdot\\frac{1}{2 + 4i/n}$.",
      ],
      whyWrong: {
        0: "This forgets to start at $a = 2$, so it samples $\\frac1x$ on $[0, 4]$ instead.",
        2: "Each step should move by $\\Delta x = \\frac4n$, so $x_i = 2 + \\frac{4i}{n}$, not $2 + \\frac in$.",
      },
    },
    // ---------- 6.4 ----------
    {
      id: "u6-q7",
      topic: "6.4",
      prompt: "Find $\\dfrac{d}{dx}\\displaystyle\\int_2^{x^2}\\sqrt{1 + t^3}\\,dt$.",
      choices: [
        "$\\sqrt{1 + x^6}$",
        "$2x\\sqrt{1 + x^6}$",
        "$\\sqrt{1 + x^6} - 3$",
        "$2x\\sqrt{1 + x^3}$",
      ],
      answer: 1,
      hints: [
        "This is FTC Part 1, but the upper limit is $x^2$, not just $x$.",
        "Plug $x^2$ in for $t$, then multiply by the derivative of $x^2$.",
      ],
      steps: [
        "FTC with chain rule: $\\frac{d}{dx}\\int_a^{u(x)} f(t)\\,dt = f(u(x))\\,u'(x)$.",
        "$f(x^2) = \\sqrt{1 + (x^2)^3} = \\sqrt{1 + x^6}$.",
        "$u'(x) = 2x$.",
        "Answer: $2x\\sqrt{1 + x^6}$.",
      ],
      whyWrong: {
        0: "Missing the chain-rule factor $2x$ from the upper limit $x^2$.",
        2: "The lower limit is a constant, so it contributes nothing to the derivative. Don't subtract $f(2)$.",
      },
    },
    {
      id: "u6-q8",
      topic: "6.4",
      prompt: "Let $g(x) = \\displaystyle\\int_{3x}^{5}\\sqrt{t^2 + 16}\\,dt$. What is $g'(1)$?",
      choices: ["$15$", "$-5$", "$-15$", "$-3\\sqrt{17}$"],
      answer: 2,
      hints: [
        "The variable is in the lower limit. Flip the limits first.",
        "$g(x) = -\\int_5^{3x}\\sqrt{t^2+16}\\,dt$. Now use FTC with the chain rule on $3x$.",
      ],
      steps: [
        "Flip: $g(x) = -\\int_5^{3x}\\sqrt{t^2 + 16}\\,dt$.",
        "$g'(x) = -\\sqrt{(3x)^2 + 16}\\cdot 3$.",
        "$g'(1) = -3\\sqrt{9 + 16} = -3\\sqrt{25}$.",
        "$g'(1) = -15$.",
      ],
      whyWrong: {
        0: "Right size, wrong sign. With $x$ in the lower limit, you need the negative sign.",
        3: "Plug in $3x = 3$, not $x = 1$, for $t$: $\\sqrt{3^2 + 16} = 5$.",
      },
    },
    // ---------- 6.5 ----------
    {
      id: "u6-q9",
      topic: "6.5",
      prompt:
        "The graph of $f$ on $[0, 8]$ consists of line segments connecting $(0, 2)$, $(2, 0)$, $(4, -2)$, $(6, -2)$, and $(8, 0)$. Let $g(x) = \\displaystyle\\int_0^x f(t)\\,dt$. What is the absolute minimum value of $g$ on $[0, 8]$?",
      choices: ["$-2$", "$-6$", "$-4$", "$0$"],
      answer: 1,
      hints: [
        "$g' = f$. Where is $f$ negative? $g$ keeps decreasing as long as $f < 0$.",
        "$f \\le 0$ from $x = 2$ all the way to $x = 8$, so compare $g(0)$ and $g(8)$. Find $g(8)$ as signed area, piece by piece.",
      ],
      steps: [
        "$f > 0$ on $(0, 2)$ and $f < 0$ on $(2, 8)$, so $g$ rises then falls until $x = 8$.",
        "Area on $[0,2]$: $\\tfrac12(2)(2) = 2$.",
        "Signed areas below the axis: $[2,4]$: $-2$; $[4,6]$: $-4$; $[6,8]$: $-2$.",
        "$g(8) = 2 - 2 - 4 - 2 = -6$, and $g(0) = 0$.",
        "Absolute minimum: $-6$ (at $x = 8$).",
      ],
      whyWrong: {
        0: "$-2$ is the minimum of $f$, not of $g$. The values of $g$ come from areas.",
        2: "That's $g(6)$, but $f$ is still negative on $(6, 8)$, so $g$ keeps decreasing.",
      },
    },
    {
      id: "u6-q10",
      topic: "6.5",
      prompt:
        "The graph of $f$ on $[0, 8]$ consists of line segments connecting $(0, 2)$, $(2, 0)$, $(4, -2)$, $(6, -2)$, and $(8, 0)$. Let $g(x) = \\displaystyle\\int_0^x f(t)\\,dt$. On which interval is $g$ concave down?",
      choices: ["$(0, 2)$", "$(2, 8)$", "$(6, 8)$", "$(0, 4)$"],
      answer: 3,
      hints: [
        "Concavity of $g$ depends on $g'' = f'$. So look at whether $f$ is increasing or decreasing.",
        "$g$ is concave down where $f$ is decreasing. Check the slope of each segment.",
      ],
      steps: [
        "$g'' = f'$, so $g$ is concave down where $f$ is decreasing.",
        "Segments from $(0,2)$ to $(2,0)$ to $(4,-2)$ both have slope $-1$: $f$ decreasing on $(0,4)$.",
        "On $(4,6)$, $f$ is constant; on $(6,8)$, $f$ is increasing.",
        "So $g$ is concave down on $(0, 4)$.",
      ],
      whyWrong: {
        1: "That's where $f < 0$, which tells you where $g$ is decreasing, not its concavity.",
        2: "$f$ is increasing on $(6, 8)$, so $g$ is concave up there.",
      },
    },
    // ---------- 6.6 ----------
    {
      id: "u6-q11",
      topic: "6.6",
      prompt:
        "If $\\displaystyle\\int_1^6 f(x)\\,dx = 10$ and $\\displaystyle\\int_4^6 f(x)\\,dx = 3$, what is $\\displaystyle\\int_1^4 \\big(3f(x) - 2\\big)\\,dx$?",
      choices: ["$15$", "$19$", "$33$", "$24$"],
      answer: 0,
      hints: [
        "First find $\\int_1^4 f(x)\\,dx$ by splitting $[1, 6]$ at $4$.",
        "$\\int_1^4 f = 10 - 3$. Then remember $\\int_1^4 2\\,dx$ is $2$ times the width.",
      ],
      steps: [
        "$\\int_1^4 f = \\int_1^6 f - \\int_4^6 f = 10 - 3 = 7$.",
        "$\\int_1^4 3f\\,dx = 3(7) = 21$.",
        "$\\int_1^4 2\\,dx = 2(4 - 1) = 6$.",
        "Answer: $21 - 6 = 15$.",
      ],
      whyWrong: {
        1: "The constant integrates to $2(4-1) = 6$, not just $2$.",
        2: "$\\int_1^4 f$ is $10 - 3$, not $10 + 3$.",
      },
    },
    {
      id: "u6-q12",
      topic: "6.6",
      prompt: "Evaluate $\\displaystyle\\int_{-2}^{2}\\left(x^3 + \\sqrt{4 - x^2}\\right)dx$.",
      choices: ["$4\\pi$", "$\\pi$", "$2\\pi$", "$8 + 2\\pi$"],
      answer: 2,
      hints: [
        "Split it into two integrals. Is $x^3$ odd or even? What shape is $y = \\sqrt{4 - x^2}$?",
        "$\\int_{-2}^2 x^3\\,dx$ cancels by symmetry. The second graph is the top half of a circle of radius $2$.",
      ],
      steps: [
        "$x^3$ is odd, so $\\int_{-2}^2 x^3\\,dx = 0$.",
        "$y = \\sqrt{4 - x^2}$ is the upper semicircle of radius $2$.",
        "Its area: $\\tfrac12\\pi(2)^2 = 2\\pi$.",
        "Total: $0 + 2\\pi = 2\\pi$.",
      ],
      whyWrong: {
        0: "$4\\pi$ is the whole circle. The square root only gives the top half.",
        3: "$x^3$ is odd, so its areas on $[-2,0]$ and $[0,2]$ cancel; they don't double.",
      },
    },
    // ---------- 6.7 ----------
    {
      id: "u6-q13",
      topic: "6.7",
      prompt: "If $f'(x) = 3x^2 - 2x$ and $f(2) = 5$, what is $f(4)$?",
      choices: ["$44$", "$53$", "$45$", "$49$"],
      answer: 3,
      hints: [
        "Net change: $f(4) = f(2) + \\int_2^4 f'(x)\\,dx$.",
        "An antiderivative of $3x^2 - 2x$ is $x^3 - x^2$. Evaluate it at $4$ and at $2$.",
      ],
      steps: [
        "$f(4) = f(2) + \\int_2^4 (3x^2 - 2x)\\,dx$.",
        "$[x^3 - x^2]_2^4 = (64 - 16) - (8 - 4) = 48 - 4 = 44$.",
        "$f(4) = 5 + 44 = 49$.",
      ],
      whyWrong: {
        0: "$44$ is only the change in $f$. Add the starting value $f(2) = 5$.",
        1: "Don't forget to subtract the antiderivative at the lower limit: $F(2) = 4$.",
      },
    },
    // ---------- 6.8 ----------
    {
      id: "u6-q14",
      topic: "6.8",
      prompt: "If $f'(x) = 2x - 4\\sin x$ and $f(0) = 3$, which of the following is $f(x)$?",
      choices: [
        "$x^2 + 4\\cos x + 3$",
        "$x^2 + 4\\cos x - 1$",
        "$x^2 - 4\\cos x + 7$",
        "$x^2 - 4\\cos x + 3$",
      ],
      answer: 1,
      hints: [
        "Antidifferentiate term by term. What's $\\int \\sin x\\,dx$?",
        "$\\int -4\\sin x\\,dx = 4\\cos x$. Then use $f(0) = 3$, remembering $\\cos 0 = 1$.",
      ],
      steps: [
        "$f(x) = x^2 + 4\\cos x + C$, since $\\int \\sin x\\,dx = -\\cos x$.",
        "$f(0) = 0 + 4(1) + C = 3$.",
        "$C = -1$.",
        "$f(x) = x^2 + 4\\cos x - 1$.",
      ],
      whyWrong: {
        0: "$\\cos 0 = 1$, not $0$, so $C$ isn't $3$. Check: this gives $f(0) = 7$.",
        2: "Sign error: the antiderivative of $\\sin x$ is $-\\cos x$, so $-4\\sin x$ integrates to $+4\\cos x$.",
      },
    },
    {
      id: "u6-q15",
      topic: "6.8",
      prompt: "Find $\\displaystyle\\int \\frac{x^3 - 2}{x^2}\\,dx$.",
      choices: [
        "$\\dfrac{x^2}{2} - \\dfrac{2}{x} + C$",
        "$\\dfrac{x^4/4 - 2x}{x^3/3} + C$",
        "$\\dfrac{x^2}{2} + \\dfrac{2}{x} + C$",
        "$\\dfrac{x^2}{2} + \\dfrac{2}{3x^3} + C$",
      ],
      answer: 2,
      hints: [
        "You can't integrate the top and bottom separately. Split the fraction first.",
        "$\\frac{x^3 - 2}{x^2} = x - 2x^{-2}$. Now use the power rule on each term.",
      ],
      steps: [
        "Split: $\\frac{x^3}{x^2} - \\frac{2}{x^2} = x - 2x^{-2}$.",
        "$\\int x\\,dx = \\frac{x^2}{2}$.",
        "$\\int -2x^{-2}\\,dx = -2\\cdot\\frac{x^{-1}}{-1} = \\frac{2}{x}$.",
        "Answer: $\\frac{x^2}{2} + \\frac{2}{x} + C$.",
      ],
      whyWrong: {
        0: "Sign slip: $-2 \\cdot \\frac{x^{-1}}{-1}$ is positive.",
        1: "There's no quotient rule for integrals. Simplify the fraction before integrating.",
      },
    },
    // ---------- 6.9 ----------
    {
      id: "u6-q16",
      topic: "6.9",
      prompt: "Evaluate $\\displaystyle\\int_0^1 x\\left(x^2 + 1\\right)^3 dx$.",
      choices: ["$\\dfrac{15}{4}$", "$\\dfrac18$", "$2$", "$\\dfrac{15}{8}$"],
      answer: 3,
      hints: [
        "Use $u = x^2 + 1$. What is $du$, and how does $x\\,dx$ relate to it?",
        "$x\\,dx = \\tfrac12\\,du$, and the limits become $u = 1$ to $u = 2$.",
      ],
      steps: [
        "$u = x^2 + 1$, $du = 2x\\,dx$, so $x\\,dx = \\tfrac12\\,du$.",
        "Limits: $x = 0 \\to u = 1$; $x = 1 \\to u = 2$.",
        "$\\tfrac12\\int_1^2 u^3\\,du = \\tfrac12\\left[\\frac{u^4}{4}\\right]_1^2$.",
        "$= \\tfrac12\\cdot\\frac{16 - 1}{4} = \\frac{15}{8}$.",
      ],
      whyWrong: {
        0: "This forgets the $\\tfrac12$ from $x\\,dx = \\tfrac12\\,du$.",
        1: "This keeps the old $x$-limits $0$ and $1$ after switching to $u$. Change them to $1$ and $2$.",
      },
    },
    {
      id: "u6-q17",
      topic: "6.9",
      prompt: "Find $\\displaystyle\\int x^2 e^{x^3}\\,dx$.",
      choices: [
        "$\\dfrac13 e^{x^3} + C$",
        "$3e^{x^3} + C$",
        "$\\dfrac{x^3}{3}e^{x^3} + C$",
        "$e^{x^3} + C$",
      ],
      answer: 0,
      hints: [
        "The exponent's derivative, $3x^2$, almost appears in front. Try $u = x^3$.",
        "$du = 3x^2\\,dx$, so $x^2\\,dx = \\tfrac13\\,du$.",
      ],
      steps: [
        "Let $u = x^3$, $du = 3x^2\\,dx$, so $x^2\\,dx = \\tfrac13\\,du$.",
        "$\\int e^u\\cdot\\tfrac13\\,du = \\tfrac13 e^u + C$.",
        "Substitute back: $\\tfrac13 e^{x^3} + C$.",
      ],
      whyWrong: {
        1: "You multiplied by $3$ instead of dividing. Check by differentiating: $\\frac{d}{dx}3e^{x^3} = 9x^2e^{x^3}$.",
      },
    },
    // ---------- 6.10 ----------
    {
      id: "u6-q18",
      topic: "6.10",
      prompt: "Find $\\displaystyle\\int \\frac{dx}{x^2 - 4x + 13}$.",
      choices: [
        "$\\arctan\\left(\\dfrac{x-2}{3}\\right) + C$",
        "$\\ln\\left|x^2 - 4x + 13\\right| + C$",
        "$\\dfrac13\\arctan\\left(\\dfrac{x-2}{3}\\right) + C$",
        "$\\dfrac13\\arctan\\left(\\dfrac{x+2}{3}\\right) + C$",
      ],
      answer: 2,
      hints: [
        "The denominator doesn't factor. Complete the square.",
        "$x^2 - 4x + 13 = (x - 2)^2 + 9$. Match it to $\\int\\frac{dx}{(x-h)^2 + a^2}$.",
      ],
      steps: [
        "Complete the square: $x^2 - 4x + 4 + 9 = (x-2)^2 + 3^2$.",
        "Use $\\int\\frac{dx}{(x-h)^2 + a^2} = \\frac1a\\arctan\\frac{x-h}{a} + C$ with $h = 2$, $a = 3$.",
        "Answer: $\\frac13\\arctan\\left(\\frac{x-2}{3}\\right) + C$.",
      ],
      whyWrong: {
        0: "Missing the factor $\\frac1a = \\frac13$ in front of the arctan.",
        1: "The numerator isn't the derivative of the denominator (that would be $2x - 4$), so it's not a log.",
      },
    },
    {
      id: "u6-q19",
      topic: "6.10",
      prompt: "Find $\\displaystyle\\int \\frac{x^2 + 1}{x - 1}\\,dx$.",
      choices: [
        "$\\dfrac{x^2}{2} + x + 2\\ln|x - 1| + C$",
        "$\\dfrac{x^2}{2} + x - 2\\ln|x - 1| + C$",
        "$\\left(\\dfrac{x^3}{3} + x\\right)\\ln|x - 1| + C$",
        "$\\dfrac{x^2}{2} + x + C$",
      ],
      answer: 0,
      hints: [
        "The top has higher degree than the bottom. Divide first.",
        "$x^2 + 1 = (x - 1)(x + 1) + 2$, so the integrand is $x + 1 + \\frac{2}{x-1}$.",
      ],
      steps: [
        "Long divide: $x^2 + 1 = (x-1)(x+1) + 2$.",
        "So $\\frac{x^2+1}{x-1} = x + 1 + \\frac{2}{x - 1}$.",
        "Integrate: $\\frac{x^2}{2} + x + 2\\ln|x - 1| + C$.",
      ],
      whyWrong: {
        2: "You can't integrate the numerator and denominator separately. Divide first.",
        3: "This drops the remainder term $\\frac{2}{x-1}$.",
      },
    },
    // ---------- 6.11 ----------
    {
      id: "u6-q20",
      topic: "6.11",
      prompt: "Evaluate $\\displaystyle\\int_1^e x\\ln x\\,dx$.",
      choices: [
        "$\\dfrac{e^2 - 1}{4}$",
        "$\\dfrac{e^2 + 1}{4}$",
        "$\\dfrac{e^2}{2}$",
        "$\\dfrac{e^2}{4}$",
      ],
      answer: 1,
      hints: [
        "Integration by parts. By LIATE, the log should be $u$.",
        "$u = \\ln x$, $dv = x\\,dx$, so $du = \\frac1x\\,dx$ and $v = \\frac{x^2}{2}$.",
      ],
      steps: [
        "$u = \\ln x$, $dv = x\\,dx$; $du = \\frac1x\\,dx$, $v = \\frac{x^2}{2}$.",
        "$\\int x\\ln x\\,dx = \\frac{x^2}{2}\\ln x - \\int \\frac{x}{2}\\,dx = \\frac{x^2}{2}\\ln x - \\frac{x^2}{4}$.",
        "At $x = e$: $\\frac{e^2}{2} - \\frac{e^2}{4} = \\frac{e^2}{4}$.",
        "At $x = 1$: $0 - \\frac14 = -\\frac14$.",
        "Difference: $\\frac{e^2}{4} - \\left(-\\frac14\\right) = \\frac{e^2 + 1}{4}$.",
      ],
      whyWrong: {
        0: "Sign error at the lower limit: subtracting $-\\frac14$ adds $\\frac14$.",
        3: "This forgets the lower limit. At $x = 1$ the antiderivative is $-\\frac14$, not $0$.",
      },
    },
    {
      id: "u6-q21",
      topic: "6.11",
      prompt: "Find $\\displaystyle\\int x^2 e^x\\,dx$.",
      choices: [
        "$x^2e^x + 2xe^x + 2e^x + C$",
        "$\\dfrac{x^3}{3}e^x + C$",
        "$x^2e^x - 2xe^x - 2e^x + C$",
        "$x^2e^x - 2xe^x + 2e^x + C$",
      ],
      answer: 3,
      hints: [
        "Use parts twice (or the tabular method) with $u = x^2$.",
        "Differentiate $x^2 \\to 2x \\to 2 \\to 0$; integrate $e^x$ each time; alternate signs $+, -, +$.",
      ],
      steps: [
        "Tabular: derivatives $x^2, 2x, 2, 0$; integrals $e^x, e^x, e^x$.",
        "Multiply diagonally with signs $+, -, +$.",
        "$+x^2e^x - 2xe^x + 2e^x$.",
        "Answer: $x^2e^x - 2xe^x + 2e^x + C$.",
      ],
      whyWrong: {
        0: "The signs must alternate $+, -, +$.",
        2: "The third term is $+$: the signs alternate, so it's $+2e^x$.",
      },
    },
    // ---------- 6.12 ----------
    {
      id: "u6-q22",
      topic: "6.12",
      prompt: "Find $\\displaystyle\\int \\frac{x + 7}{(x - 1)(x + 3)}\\,dx$.",
      choices: [
        "$-\\ln|x - 1| + 2\\ln|x + 3| + C$",
        "$2\\ln|x - 1| + \\ln|x + 3| + C$",
        "$2\\ln|x - 1| - \\ln|x + 3| + C$",
        "$\\ln|(x - 1)(x + 3)| + C$",
      ],
      answer: 2,
      hints: [
        "Write $\\frac{x+7}{(x-1)(x+3)} = \\frac{A}{x-1} + \\frac{B}{x+3}$.",
        "Clear denominators: $x + 7 = A(x+3) + B(x-1)$. Now plug in $x = 1$ and $x = -3$.",
      ],
      steps: [
        "$x + 7 = A(x + 3) + B(x - 1)$.",
        "$x = 1$: $8 = 4A$, so $A = 2$.",
        "$x = -3$: $4 = -4B$, so $B = -1$.",
        "$\\int\\left(\\frac{2}{x-1} - \\frac{1}{x+3}\\right)dx = 2\\ln|x-1| - \\ln|x+3| + C$.",
      ],
      whyWrong: {
        0: "$A$ and $B$ got swapped. $A$ belongs with $x - 1$; find it by plugging in $x = 1$.",
        1: "Check $B$: at $x = -3$, $4 = B(-4)$, so $B = -1$, not $1$.",
      },
    },
    {
      id: "u6-q23",
      topic: "6.12",
      prompt: "Evaluate $\\displaystyle\\int_2^4 \\frac{dx}{x^2 - 1}$.",
      choices: [
        "$\\ln\\dfrac95$",
        "$\\dfrac12\\ln\\dfrac95$",
        "$\\dfrac12\\ln\\dfrac59$",
        "$\\dfrac12\\ln 3$",
      ],
      answer: 1,
      hints: [
        "Factor $x^2 - 1 = (x-1)(x+1)$ and use partial fractions.",
        "$\\frac{1}{(x-1)(x+1)} = \\frac{1/2}{x-1} - \\frac{1/2}{x+1}$.",
      ],
      steps: [
        "$\\frac{1}{(x-1)(x+1)} = \\frac{1/2}{x-1} - \\frac{1/2}{x+1}$.",
        "Antiderivative: $\\frac12\\ln\\left|\\frac{x-1}{x+1}\\right|$.",
        "At $4$: $\\frac12\\ln\\frac35$. At $2$: $\\frac12\\ln\\frac13$.",
        "$\\frac12\\left(\\ln\\frac35 - \\ln\\frac13\\right) = \\frac12\\ln\\frac95$.",
      ],
      whyWrong: {
        0: "Missing the factor $\\frac12$ from $A = \\frac12$, $B = -\\frac12$.",
        2: "That's lower minus upper. Evaluate top minus bottom.",
      },
    },
    // ---------- 6.13 ----------
    {
      id: "u6-q24",
      topic: "6.13",
      prompt: "Evaluate $\\displaystyle\\int_0^\\infty x e^{-x^2}\\,dx$, or state that it diverges.",
      choices: ["$\\dfrac12$", "$-\\dfrac12$", "$1$", "Diverges"],
      answer: 0,
      hints: [
        "Write it as $\\lim_{b\\to\\infty}\\int_0^b x e^{-x^2}\\,dx$ and find the antiderivative with $u = -x^2$.",
        "The antiderivative is $-\\tfrac12 e^{-x^2}$. What does $e^{-b^2}$ approach as $b \\to \\infty$?",
      ],
      steps: [
        "$\\int_0^\\infty x e^{-x^2}\\,dx = \\lim_{b\\to\\infty}\\left[-\\tfrac12 e^{-x^2}\\right]_0^b$.",
        "$= \\lim_{b\\to\\infty}\\left(-\\tfrac12 e^{-b^2} + \\tfrac12 e^0\\right)$.",
        "$e^{-b^2} \\to 0$, so the limit is $0 + \\tfrac12 = \\tfrac12$.",
        "Converges to $\\tfrac12$.",
      ],
      whyWrong: {
        1: "Sign error: subtract the value at $0$, which is $-\\tfrac12$, so you add $\\tfrac12$.",
        3: "The exponential decays fast enough that the limit is finite.",
      },
    },
    {
      id: "u6-q25",
      topic: "6.13",
      prompt: "Evaluate $\\displaystyle\\int_{-1}^{1}\\frac{dx}{x^2}$, or state that it diverges.",
      choices: ["$-2$", "$0$", "$2$", "Diverges"],
      answer: 3,
      hints: [
        "Check the interval for any point where the integrand is undefined.",
        "$\\frac{1}{x^2}$ blows up at $x = 0$. Split at $0$ and check $\\lim_{b\\to 0^-}\\int_{-1}^b \\frac{dx}{x^2}$.",
      ],
      steps: [
        "$\\frac{1}{x^2}$ has a vertical asymptote at $x = 0$, inside $[-1, 1]$.",
        "Split: $\\int_{-1}^0 \\frac{dx}{x^2} + \\int_0^1 \\frac{dx}{x^2}$.",
        "$\\int_0^1 \\frac{dx}{x^2} = \\lim_{a\\to 0^+}\\left[-\\frac1x\\right]_a^1 = \\lim_{a\\to0^+}\\left(-1 + \\frac1a\\right) = \\infty$.",
        "One piece diverges, so the whole integral diverges.",
      ],
      whyWrong: {
        0: "That's what you get by ignoring the asymptote at $x = 0$. A positive function can't have a negative integral.",
      },
    },
    // ---------- 6.14 ----------
    {
      id: "u6-q26",
      topic: "6.14",
      prompt: "Find $\\displaystyle\\int \\frac{x}{x^2 + 9}\\,dx$.",
      choices: [
        "$\\dfrac13\\arctan\\dfrac{x}{3} + C$",
        "$x - 3\\arctan\\dfrac{x}{3} + C$",
        "$\\ln\\left(x^2 + 9\\right) + C$",
        "$\\dfrac12\\ln\\left(x^2 + 9\\right) + C$",
      ],
      answer: 3,
      hints: [
        "Look at the numerator: is it related to the derivative of the denominator?",
        "Try $u = x^2 + 9$, so $du = 2x\\,dx$ and $x\\,dx = \\tfrac12\\,du$.",
      ],
      steps: [
        "The top $x$ is half the derivative of $x^2 + 9$: use u-substitution.",
        "$u = x^2 + 9$, $x\\,dx = \\tfrac12\\,du$.",
        "$\\tfrac12\\int\\frac{du}{u} = \\tfrac12\\ln|u| + C$.",
        "$= \\tfrac12\\ln(x^2 + 9) + C$ (no absolute value needed since $x^2 + 9 > 0$).",
      ],
      whyWrong: {
        0: "That's $\\int\\frac{dx}{x^2+9}$. The $x$ on top makes this a u-substitution instead.",
        2: "Missing the $\\tfrac12$: $du = 2x\\,dx$, not $x\\,dx$.",
      },
    },
    {
      id: "u6-q27",
      topic: "6.14",
      prompt: "Find $\\displaystyle\\int \\cos^2 x\\,dx$.",
      choices: [
        "$\\dfrac{x}{2} + \\dfrac{\\sin 2x}{4} + C$",
        "$\\dfrac{\\cos^3 x}{3} + C$",
        "$\\dfrac{x}{2} - \\dfrac{\\sin 2x}{4} + C$",
        "$\\dfrac{x}{2} + \\dfrac{\\sin 2x}{2} + C$",
      ],
      answer: 0,
      hints: [
        "There's no $-\\sin x$ factor for a u-substitution. Use a power-reducing identity.",
        "$\\cos^2 x = \\frac{1 + \\cos 2x}{2}$. Integrate each term; watch the $2x$ inside cosine.",
      ],
      steps: [
        "$\\cos^2 x = \\frac{1 + \\cos 2x}{2} = \\frac12 + \\frac12\\cos 2x$.",
        "$\\int \\frac12\\,dx = \\frac{x}{2}$.",
        "$\\int \\frac12\\cos 2x\\,dx = \\frac12\\cdot\\frac{\\sin 2x}{2} = \\frac{\\sin 2x}{4}$.",
        "Answer: $\\frac{x}{2} + \\frac{\\sin 2x}{4} + C$.",
      ],
      whyWrong: {
        1: "The power rule needs the derivative of $\\cos x$ present. Differentiating this gives $-\\cos^2 x\\sin x$.",
        2: "That's the integral of $\\sin^2 x$, which uses $\\frac{1 - \\cos 2x}{2}$.",
      },
    },
    // ---------- Diagnostic ----------
    {
      id: "u6-q28",
      topic: "6.2",
      diagnostic: true,
      prompt:
        "Water is pumped into a tank at a rate of $R(t)$ liters per hour, where $t$ is in hours. Selected values are shown. Using a trapezoidal sum with the four subintervals in the table, what is the approximation of $\\int_0^{10} R(t)\\,dt$?",
      table: {
        head: ["$t$ (hours)", "$0$", "$2$", "$5$", "$6$", "$10$"],
        rows: [["$R(t)$ (L/hr)", "$10$", "$14$", "$8$", "$12$", "$6$"]],
      },
      choices: ["$118$ liters", "$105$ liters", "$103$ liters", "$88$ liters"],
      answer: 2,
      hints: [
        "Each trapezoid's area is its width times the average of its two heights. The widths are not equal.",
        "Widths are $2$, $3$, $1$, $4$. The first trapezoid is $2\\cdot\\frac{10 + 14}{2}$.",
      ],
      steps: [
        "$[0,2]$: $2\\cdot\\frac{10+14}{2} = 24$.",
        "$[2,5]$: $3\\cdot\\frac{14+8}{2} = 33$.",
        "$[5,6]$: $1\\cdot\\frac{8+12}{2} = 10$.",
        "$[6,10]$: $4\\cdot\\frac{12+6}{2} = 36$.",
        "Total: $24 + 33 + 10 + 36 = 103$ liters.",
      ],
      whyWrong: {
        0: "That's the left Riemann sum. A trapezoid averages the left and right heights.",
        1: "That uses equal widths of $2.5$. Use the actual widths from the table.",
      },
    },
    {
      id: "u6-q29",
      topic: "6.5",
      diagnostic: true,
      prompt:
        "The graph of a continuous function $f$ on $[0, 6]$ consists of line segments connecting $(0, 2)$, $(2, 2)$, $(4, -2)$, and $(6, 0)$. Let $g(x) = \\displaystyle\\int_2^x f(t)\\,dt$. What is the absolute maximum value of $g$ on $[0, 6]$?",
      choices: ["$5$", "$1$", "$2$", "$3$"],
      answer: 1,
      hints: [
        "$g' = f$. Find where $f$ changes from positive to negative, then compare $g$ there with $g$ at the endpoints.",
        "The segment from $(2,2)$ to $(4,-2)$ crosses zero at $t = 3$. Note $g(2) = 0$, and $g(0) = -\\int_0^2 f(t)\\,dt$.",
      ],
      steps: [
        "$f > 0$ on $[0, 3)$ and $f < 0$ on $(3, 6)$, so $g$ increases up to $x = 3$, then decreases.",
        "$g(3) = \\int_2^3 f = \\tfrac12(1)(2) = 1$.",
        "Check endpoints: $g(0) = -\\int_0^2 f = -4$; $g(6) = 1 - \\tfrac12(1)(2) - \\tfrac12(2)(2) = -2$.",
        "Absolute maximum value: $1$ (at $x = 3$).",
      ],
      whyWrong: {
        0: "That's $\\int_0^3 f$. The accumulation starts at $t = 2$, not $t = 0$.",
        3: "$3$ is where the maximum happens ($x$-value), not the maximum value.",
      },
    },
    {
      id: "u6-q30",
      topic: "6.9",
      diagnostic: true,
      prompt: "Evaluate $\\displaystyle\\int_0^2 \\frac{x}{\\sqrt{x^2 + 5}}\\,dx$.",
      choices: ["$6 - 2\\sqrt5$", "$\\sqrt2$", "$\\dfrac{3 - \\sqrt5}{4}$", "$3 - \\sqrt5$"],
      answer: 3,
      hints: [
        "The derivative of $x^2 + 5$ is $2x$, and $x$ appears on top. Use a u-substitution.",
        "$u = x^2 + 5$, $x\\,dx = \\tfrac12\\,du$, and the limits become $u = 5$ to $u = 9$.",
      ],
      steps: [
        "$u = x^2 + 5$, $du = 2x\\,dx$, so $x\\,dx = \\tfrac12\\,du$.",
        "Limits: $x = 0 \\to u = 5$; $x = 2 \\to u = 9$.",
        "$\\tfrac12\\int_5^9 u^{-1/2}\\,du = \\tfrac12\\left[2u^{1/2}\\right]_5^9 = \\left[\\sqrt u\\right]_5^9$.",
        "$= \\sqrt9 - \\sqrt5 = 3 - \\sqrt5$.",
      ],
      whyWrong: {
        0: "This forgets the $\\tfrac12$ from $x\\,dx = \\tfrac12\\,du$.",
        1: "This uses the old $x$-limits $0$ and $2$ in $\\sqrt u$. Switch the limits to $u$-values.",
      },
    },
    {
      id: "u6-q31",
      topic: "6.11",
      diagnostic: true,
      prompt: "Find $\\displaystyle\\int x e^{2x}\\,dx$.",
      choices: [
        "$\\dfrac{x}{2}e^{2x} + \\dfrac14 e^{2x} + C$",
        "$\\dfrac{x}{2}e^{2x} - \\dfrac14 e^{2x} + C$",
        "$\\dfrac{x^2}{4}e^{2x} + C$",
        "$2xe^{2x} - e^{2x} + C$",
      ],
      answer: 1,
      hints: [
        "This is a product of a polynomial and an exponential: use integration by parts with $u = x$.",
        "$u = x$, $dv = e^{2x}\\,dx$, so $du = dx$ and $v = \\tfrac12 e^{2x}$.",
      ],
      steps: [
        "$u = x$, $dv = e^{2x}\\,dx$; $du = dx$, $v = \\tfrac12 e^{2x}$.",
        "$uv - \\int v\\,du = \\tfrac{x}{2}e^{2x} - \\int\\tfrac12 e^{2x}\\,dx$.",
        "$\\int\\tfrac12 e^{2x}\\,dx = \\tfrac14 e^{2x}$.",
        "Answer: $\\tfrac{x}{2}e^{2x} - \\tfrac14 e^{2x} + C$.",
      ],
      whyWrong: {
        0: "The parts formula subtracts $\\int v\\,du$, so the second term is negative.",
        3: "$v$ is an antiderivative of $e^{2x}$, which is $\\tfrac12 e^{2x}$, not the derivative $2e^{2x}$.",
      },
    },
  ],
};
