import type { Drill } from "./types";

export const integralDrill: Drill = {
  slug: "integrals",
  title: "Integral Drill",
  blurb:
    "Every antiderivative rule on one sheet, then lots of reps on the mechanics: linear insides, $a^x$, inverse trig, u-substitution, parts, partial fractions, and improper integrals.",
  groups: [
    // ---------- Basic ----------
    {
      title: "Basic antiderivatives",
      topic: "6.8",
      rules: [
        {
          name: "Power rule",
          rule: "$\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C \\quad (n \\ne -1)$",
          chain: "$\\int (ax+b)^n\\,dx = \\dfrac{(ax+b)^{n+1}}{a(n+1)} + C$",
          example: "$\\int (2x+1)^3\\,dx = \\dfrac{(2x+1)^4}{8} + C$",
        },
        {
          name: "Reciprocal (the $n = -1$ case)",
          rule: "$\\int \\dfrac{1}{x}\\,dx = \\ln|x| + C$",
          chain: "$\\int \\dfrac{1}{ax+b}\\,dx = \\dfrac1a\\ln|ax+b| + C$",
          example: "$\\int \\dfrac{1}{3x-2}\\,dx = \\dfrac13\\ln|3x-2| + C$",
        },
        {
          name: "Natural exponential",
          rule: "$\\int e^x\\,dx = e^x + C$",
          chain: "$\\int e^{kx}\\,dx = \\dfrac1k e^{kx} + C$",
          example: "$\\int e^{5x}\\,dx = \\dfrac15 e^{5x} + C$",
        },
        {
          name: "Exponential, any base",
          rule: "$\\int a^x\\,dx = \\dfrac{a^x}{\\ln a} + C$",
          chain: "$\\int a^{kx}\\,dx = \\dfrac{a^{kx}}{k\\ln a} + C$",
          example: "$\\int 3^{2x}\\,dx = \\dfrac{3^{2x}}{2\\ln 3} + C$",
        },
        {
          name: "Constants and sums",
          rule: "$\\int \\left[k f(x) + g(x)\\right]dx = k\\int f(x)\\,dx + \\int g(x)\\,dx, \\quad \\int k\\,dx = kx + C$",
          example: "$\\int \\left(4x^3 - \\dfrac6x + 2\\right)dx = x^4 - 6\\ln|x| + 2x + C$",
        },
      ],
    },
    // ---------- Trig ----------
    {
      title: "Trig antiderivatives",
      topic: "6.8",
      rules: [
        {
          name: "Sine",
          rule: "$\\int \\sin x\\,dx = -\\cos x + C$",
          chain: "$\\int \\sin(kx)\\,dx = -\\dfrac1k\\cos(kx) + C$",
          example: "$\\int \\sin(4x)\\,dx = -\\dfrac14\\cos(4x) + C$",
        },
        {
          name: "Cosine",
          rule: "$\\int \\cos x\\,dx = \\sin x + C$",
          chain: "$\\int \\cos(kx)\\,dx = \\dfrac1k\\sin(kx) + C$",
          example: "$\\int \\cos\\left(\\dfrac x2\\right)dx = 2\\sin\\left(\\dfrac x2\\right) + C$",
        },
        {
          name: "Secant squared",
          rule: "$\\int \\sec^2 x\\,dx = \\tan x + C$",
          chain: "$\\int \\sec^2(kx)\\,dx = \\dfrac1k\\tan(kx) + C$",
          example: "$\\int \\sec^2(5x)\\,dx = \\dfrac15\\tan(5x) + C$",
        },
        {
          name: "Cosecant squared",
          rule: "$\\int \\csc^2 x\\,dx = -\\cot x + C$",
          chain: "$\\int \\csc^2(kx)\\,dx = -\\dfrac1k\\cot(kx) + C$",
          example: "$\\int \\csc^2(2x)\\,dx = -\\dfrac12\\cot(2x) + C$",
        },
        {
          name: "Secant tangent",
          rule: "$\\int \\sec x\\tan x\\,dx = \\sec x + C$",
          chain: "$\\int \\sec(kx)\\tan(kx)\\,dx = \\dfrac1k\\sec(kx) + C$",
          example: "$\\int \\sec(3x)\\tan(3x)\\,dx = \\dfrac13\\sec(3x) + C$",
        },
        {
          name: "Cosecant cotangent",
          rule: "$\\int \\csc x\\cot x\\,dx = -\\csc x + C$",
          chain: "$\\int \\csc(kx)\\cot(kx)\\,dx = -\\dfrac1k\\csc(kx) + C$",
          example: "$\\int \\csc(6x)\\cot(6x)\\,dx = -\\dfrac16\\csc(6x) + C$",
        },
        {
          name: "Tangent",
          rule: "$\\int \\tan x\\,dx = -\\ln|\\cos x| + C = \\ln|\\sec x| + C$",
          chain: "$\\int \\tan(kx)\\,dx = -\\dfrac1k\\ln|\\cos(kx)| + C$",
          example: "$\\int \\tan(2x)\\,dx = -\\dfrac12\\ln|\\cos(2x)| + C$",
        },
        {
          name: "Cotangent",
          rule: "$\\int \\cot x\\,dx = \\ln|\\sin x| + C$",
          chain: "$\\int \\cot(kx)\\,dx = \\dfrac1k\\ln|\\sin(kx)| + C$",
          example: "$\\int \\cot(3x)\\,dx = \\dfrac13\\ln|\\sin(3x)| + C$",
        },
      ],
    },
    // ---------- Inverse trig ----------
    {
      title: "Inverse-trig forms",
      topic: "6.8",
      rules: [
        {
          name: "Arctangent",
          rule: "$\\int \\dfrac{1}{1+x^2}\\,dx = \\arctan x + C$",
          chain: "$\\int \\dfrac{1}{1+(kx)^2}\\,dx = \\dfrac1k\\arctan(kx) + C$",
          example: "$\\int \\dfrac{1}{1+4x^2}\\,dx = \\dfrac12\\arctan(2x) + C$",
        },
        {
          name: "Arcsine",
          rule: "$\\int \\dfrac{1}{\\sqrt{1-x^2}}\\,dx = \\arcsin x + C$",
          chain: "$\\int \\dfrac{1}{\\sqrt{1-(kx)^2}}\\,dx = \\dfrac1k\\arcsin(kx) + C$",
          example: "$\\int \\dfrac{1}{\\sqrt{1-9x^2}}\\,dx = \\dfrac13\\arcsin(3x) + C$",
        },
        {
          name: "Arctangent with $a^2$ (keep the $\\frac1a$)",
          rule: "$\\int \\dfrac{1}{a^2+x^2}\\,dx = \\dfrac1a\\arctan\\left(\\dfrac xa\\right) + C$",
          chain: "$\\int \\dfrac{u'}{a^2+u^2}\\,dx = \\dfrac1a\\arctan\\left(\\dfrac ua\\right) + C$",
          example: "$\\int \\dfrac{1}{25+x^2}\\,dx = \\dfrac15\\arctan\\left(\\dfrac x5\\right) + C$",
        },
        {
          name: "Arcsine with $a^2$ (no $\\frac1a$)",
          rule: "$\\int \\dfrac{1}{\\sqrt{a^2-x^2}}\\,dx = \\arcsin\\left(\\dfrac xa\\right) + C$",
          chain: "$\\int \\dfrac{u'}{\\sqrt{a^2-u^2}}\\,dx = \\arcsin\\left(\\dfrac ua\\right) + C$",
          example: "$\\int \\dfrac{1}{\\sqrt{16-x^2}}\\,dx = \\arcsin\\left(\\dfrac x4\\right) + C$",
        },
      ],
    },
    // ---------- u-substitution ----------
    {
      title: "u-substitution",
      topic: "6.9",
      rules: [
        {
          name: "The pattern: the inside's derivative is sitting outside",
          rule: "$\\int f(g(x))\\,g'(x)\\,dx = \\int f(u)\\,du, \\quad u = g(x),\\ du = g'(x)\\,dx$",
          chain: "Off by a constant? Fix it: if $u = x^2$ then $x\\,dx = \\tfrac12\\,du$.",
          example: "$\\int 2x\\cos(x^2)\\,dx = \\sin(x^2) + C$",
        },
        {
          name: "Log pattern",
          rule: "$\\int \\dfrac{g'(x)}{g(x)}\\,dx = \\ln|g(x)| + C$",
          chain: "Top is a constant multiple of the bottom's derivative: pull the constant out first.",
          example: "$\\int \\dfrac{3x^2}{x^3+1}\\,dx = \\ln|x^3+1| + C$",
        },
        {
          name: "Exponential pattern",
          rule: "$\\int e^{g(x)}g'(x)\\,dx = e^{g(x)} + C$",
          chain: "$\\int a^{g(x)}g'(x)\\,dx = \\dfrac{a^{g(x)}}{\\ln a} + C$",
          example: "$\\int x\\,3^{x^2}\\,dx = \\dfrac{3^{x^2}}{2\\ln 3} + C$",
        },
        {
          name: "Power pattern",
          rule: "$\\int [g(x)]^n g'(x)\\,dx = \\dfrac{[g(x)]^{n+1}}{n+1} + C \\quad (n\\ne -1)$",
          example: "$\\int \\sin^4 x\\cos x\\,dx = \\dfrac{\\sin^5 x}{5} + C$",
        },
        {
          name: "Definite integrals: change the bounds",
          rule: "$\\int_a^b f(g(x))\\,g'(x)\\,dx = \\int_{g(a)}^{g(b)} f(u)\\,du$",
          chain: "Once you switch to $u$, the bounds must be $u$-values. Never plug the old $x$-bounds into a $u$-expression.",
          example: "$\\int_0^{\\pi/2} e^{\\sin x}\\cos x\\,dx = \\int_0^1 e^u\\,du = e - 1$",
        },
      ],
    },
    // ---------- Long division & completing the square ----------
    {
      title: "Long division and completing the square",
      topic: "6.10",
      rules: [
        {
          name: "Long division first",
          rule: "If $\\deg(\\text{top}) \\ge \\deg(\\text{bottom})$: $\\dfrac{P(x)}{D(x)} = Q(x) + \\dfrac{R(x)}{D(x)}$, then integrate each piece.",
          chain: "$\\int \\dfrac{R}{ax+b}\\,dx = \\dfrac Ra\\ln|ax+b| + C$",
          example: "$\\int \\dfrac{x^2}{x+1}\\,dx = \\int\\left(x - 1 + \\dfrac{1}{x+1}\\right)dx = \\dfrac{x^2}{2} - x + \\ln|x+1| + C$",
        },
        {
          name: "Complete the square, arctan form",
          rule: "$\\int \\dfrac{1}{(x-h)^2+a^2}\\,dx = \\dfrac1a\\arctan\\left(\\dfrac{x-h}{a}\\right) + C$",
          example: "$\\int \\dfrac{1}{x^2-6x+10}\\,dx = \\int\\dfrac{1}{(x-3)^2+1}\\,dx = \\arctan(x-3) + C$",
        },
        {
          name: "Complete the square, arcsin form",
          rule: "$\\int \\dfrac{1}{\\sqrt{a^2-(x-h)^2}}\\,dx = \\arcsin\\left(\\dfrac{x-h}{a}\\right) + C$",
          example: "$\\int \\dfrac{1}{\\sqrt{6x-x^2}}\\,dx = \\int\\dfrac{1}{\\sqrt{9-(x-3)^2}}\\,dx = \\arcsin\\left(\\dfrac{x-3}{3}\\right) + C$",
        },
        {
          name: "Split the numerator",
          rule: "$\\int \\dfrac{Ax+B}{x^2+a^2}\\,dx = \\dfrac A2\\ln(x^2+a^2) + \\dfrac Ba\\arctan\\left(\\dfrac xa\\right) + C$",
          example: "$\\int \\dfrac{x+2}{x^2+4}\\,dx = \\dfrac12\\ln(x^2+4) + \\arctan\\left(\\dfrac x2\\right) + C$",
        },
      ],
    },
    // ---------- Integration by parts ----------
    {
      title: "Integration by parts (BC)",
      topic: "6.11",
      rules: [
        {
          name: "The formula",
          rule: "$\\int u\\,dv = uv - \\int v\\,du$",
          chain: "Definite: $\\int_a^b u\\,dv = \\big[uv\\big]_a^b - \\int_a^b v\\,du$",
          example: "$\\int xe^x\\,dx = xe^x - \\int e^x\\,dx = xe^x - e^x + C$",
        },
        {
          name: "LIATE: how to pick $u$",
          rule: "Let $u$ be whichever comes first: **L**ogs, **I**nverse trig, **A**lgebraic, **T**rig, **E**xponential. Everything else is $dv$.",
          example: "$\\int x\\ln x\\,dx$: $u = \\ln x$, $dv = x\\,dx$.",
        },
        {
          name: "Tabular (repeated parts)",
          rule: "Polynomial $\\times$ ($e^{kx}$, $\\sin kx$, or $\\cos kx$): differentiate the polynomial to $0$, integrate the other factor, multiply diagonally with signs $+,-,+,\\dots$",
          example: "$\\int x^2\\cos x\\,dx = x^2\\sin x + 2x\\cos x - 2\\sin x + C$",
        },
        {
          name: "A lone log or inverse trig",
          rule: "Use $dv = dx$: $\\int \\ln x\\,dx = x\\ln x - x + C$",
          example: "$\\int \\arctan x\\,dx = x\\arctan x - \\dfrac12\\ln(1+x^2) + C$",
        },
      ],
    },
    // ---------- Partial fractions ----------
    {
      title: "Partial fractions (BC)",
      topic: "6.12",
      rules: [
        {
          name: "Distinct linear factors",
          rule: "$\\dfrac{P(x)}{(x-a)(x-b)} = \\dfrac{A}{x-a} + \\dfrac{B}{x-b}$, so the integral is $A\\ln|x-a| + B\\ln|x-b| + C$",
          chain: "$\\int \\dfrac{A}{mx+b}\\,dx = \\dfrac Am\\ln|mx+b| + C$",
          example: "$\\int \\dfrac{1}{x(x+1)}\\,dx = \\int\\left(\\dfrac1x - \\dfrac{1}{x+1}\\right)dx = \\ln|x| - \\ln|x+1| + C$",
        },
        {
          name: "Cover-up shortcut",
          rule: "To find $A$ (the coefficient over $x-a$), cover up $x-a$ and plug $x = a$ into what's left.",
          example: "$\\dfrac{3}{(x-1)(x+2)}$: $A = \\dfrac{3}{1+2} = 1$, $B = \\dfrac{3}{-2-1} = -1$.",
        },
        {
          name: "Divide first if needed",
          rule: "Partial fractions only works when $\\deg(\\text{top}) < \\deg(\\text{bottom})$. Otherwise long divide first.",
        },
      ],
    },
    // ---------- Improper integrals ----------
    {
      title: "Improper integrals (BC)",
      topic: "6.13",
      rules: [
        {
          name: "Infinite bound",
          rule: "$\\int_a^\\infty f(x)\\,dx = \\lim_{b\\to\\infty}\\int_a^b f(x)\\,dx$",
          example: "$\\int_0^\\infty e^{-x}\\,dx = \\lim_{b\\to\\infty}\\left(1 - e^{-b}\\right) = 1$",
        },
        {
          name: "Vertical asymptote at an endpoint",
          rule: "If $f$ blows up at $x = a$: $\\int_a^b f(x)\\,dx = \\lim_{t\\to a^+}\\int_t^b f(x)\\,dx$",
          example: "$\\int_0^1 x^{-1/3}\\,dx = \\lim_{t\\to0^+}\\dfrac32\\left(1 - t^{2/3}\\right) = \\dfrac32$",
        },
        {
          name: "Asymptote inside the interval",
          rule: "Split at the bad point. If either piece diverges, the whole integral diverges.",
          example: "$\\int_{-1}^1 \\dfrac{1}{x^2}\\,dx$ diverges (it is not $-2$).",
        },
        {
          name: "p-integral out to infinity",
          rule: "$\\int_1^\\infty \\dfrac{1}{x^p}\\,dx$ converges to $\\dfrac{1}{p-1}$ if $p > 1$; diverges if $p \\le 1$.",
          example: "$\\int_1^\\infty \\dfrac{1}{x^3}\\,dx = \\dfrac12$",
        },
        {
          name: "p-integral near zero",
          rule: "$\\int_0^1 \\dfrac{1}{x^p}\\,dx$ converges to $\\dfrac{1}{1-p}$ if $p < 1$; diverges if $p \\ge 1$.",
          example: "$\\int_0^1 \\dfrac{1}{x^{1/3}}\\,dx = \\dfrac32$",
        },
      ],
    },
  ],
  questions: [
    // ---------- Basic rules ----------
    {
      id: "i-q1",
      topic: "6.8",
      prompt: "Find $\\displaystyle\\int \\sqrt[3]{x^2}\\,dx$.",
      choices: [
        "$\\dfrac53 x^{5/3} + C$",
        "$\\dfrac35 x^{5/3} + C$",
        "$\\dfrac23 x^{-1/3} + C$",
        "$\\dfrac25 x^{5/2} + C$",
      ],
      answer: 1,
      hints: [
        "Rewrite the root as a power, then use the power rule.",
        "$\\sqrt[3]{x^2} = x^{2/3}$. Add $1$ to the exponent and divide by the new exponent.",
      ],
      steps: [
        "Rewrite: $\\sqrt[3]{x^2} = x^{2/3}$.",
        "Power rule: new exponent $\\frac23 + 1 = \\frac53$.",
        "Divide by $\\frac53$, which means multiply by $\\frac35$: $\\frac35 x^{5/3} + C$.",
        "Check: $\\frac{d}{dx}\\frac35 x^{5/3} = \\frac35\\cdot\\frac53 x^{2/3} = x^{2/3}$.",
      ],
      whyWrong: {
        0: "You multiplied by the new exponent instead of dividing by it. Dividing by $\\frac53$ gives $\\frac35$.",
        2: "That's the derivative of $x^{2/3}$, not the antiderivative.",
      },
    },
    {
      id: "i-q2",
      topic: "6.8",
      prompt: "Find $\\displaystyle\\int \\frac{1}{x^3}\\,dx$.",
      choices: [
        "$\\ln\\left|x^3\\right| + C$",
        "$\\dfrac{1}{2x^2} + C$",
        "$-\\dfrac{1}{2x^2} + C$",
        "$-\\dfrac{1}{4x^4} + C$",
      ],
      answer: 2,
      hints: [
        "Only $\\frac1x$ gives a log. Here use the power rule with a negative exponent.",
        "$\\frac{1}{x^3} = x^{-3}$. Adding $1$ to $-3$ gives $-2$.",
      ],
      steps: [
        "Rewrite: $\\frac{1}{x^3} = x^{-3}$.",
        "Power rule: $\\frac{x^{-2}}{-2} + C$.",
        "Clean up: $-\\frac{1}{2x^2} + C$.",
        "Check: $\\frac{d}{dx}\\left(-\\frac12 x^{-2}\\right) = x^{-3}$.",
      ],
      whyWrong: {
        0: "The log rule is only for $x^{-1}$. For $x^{-3}$ the power rule works fine.",
        3: "Going from $-3$ to $-4$ is subtracting $1$. Antiderivatives add $1$: $-3 + 1 = -2$.",
      },
    },
    {
      id: "i-q3",
      topic: "6.8",
      prompt: "Find $\\displaystyle\\int \\frac{3}{x}\\,dx$, valid for all $x \\ne 0$.",
      choices: [
        "$3\\ln|x| + C$",
        "$\\ln|3x| + C$",
        "$-\\dfrac{3}{x^2} + C$",
        "$3\\ln x + C$",
      ],
      answer: 0,
      hints: [
        "Pull the constant out, then use $\\int\\frac1x\\,dx$.",
        "$\\int \\frac3x\\,dx = 3\\int\\frac1x\\,dx$. Remember the absolute value.",
      ],
      steps: [
        "Constant multiple: $3\\int\\frac1x\\,dx$.",
        "$\\int \\frac1x\\,dx = \\ln|x| + C$.",
        "Answer: $3\\ln|x| + C$.",
        "Check: $\\frac{d}{dx}3\\ln|x| = \\frac3x$.",
      ],
      whyWrong: {
        1: "$\\ln|3x| = \\ln 3 + \\ln|x|$, whose derivative is just $\\frac1x$. The $3$ must stay out front.",
        3: "$\\frac3x$ is defined for negative $x$ too, but $\\ln x$ isn't. You need $\\ln|x|$.",
      },
    },
    {
      id: "i-q4",
      topic: "6.8",
      prompt: "Find $\\displaystyle\\int e^{-4x}\\,dx$.",
      choices: [
        "$-4e^{-4x} + C$",
        "$\\dfrac14 e^{-4x} + C$",
        "$e^{-4x} + C$",
        "$-\\dfrac14 e^{-4x} + C$",
      ],
      answer: 3,
      hints: [
        "Use $\\int e^{kx}\\,dx = \\frac1k e^{kx} + C$.",
        "Here $k = -4$, so you divide by $-4$.",
      ],
      steps: [
        "Linear inside: $k = -4$.",
        "$\\int e^{-4x}\\,dx = \\frac{1}{-4}e^{-4x} + C = -\\frac14 e^{-4x} + C$.",
        "Check: $\\frac{d}{dx}\\left(-\\frac14 e^{-4x}\\right) = -\\frac14\\cdot(-4)e^{-4x} = e^{-4x}$.",
      ],
      whyWrong: {
        0: "You multiplied by $k$ (that's what the derivative does). Antiderivatives divide by $k$.",
        1: "You divided by $4$ but lost the negative sign. $k = -4$.",
      },
    },
    {
      id: "i-q5",
      topic: "6.8",
      prompt: "Find $\\displaystyle\\int 5^x\\,dx$.",
      choices: [
        "$5^x\\ln 5 + C$",
        "$\\dfrac{5^x}{\\ln 5} + C$",
        "$\\dfrac{5^{x+1}}{x+1} + C$",
        "$5^x + C$",
      ],
      answer: 1,
      hints: [
        "Use the any-base exponential rule, not the power rule. The variable is in the exponent.",
        "Since $\\frac{d}{dx}5^x = 5^x\\ln 5$, the antiderivative must undo that factor of $\\ln 5$.",
      ],
      steps: [
        "Rule: $\\int a^x\\,dx = \\frac{a^x}{\\ln a} + C$.",
        "With $a = 5$: $\\frac{5^x}{\\ln 5} + C$.",
        "Check: $\\frac{d}{dx}\\frac{5^x}{\\ln 5} = \\frac{5^x\\ln 5}{\\ln 5} = 5^x$.",
      ],
      whyWrong: {
        0: "That's the derivative of $5^x$. To go backward you divide by $\\ln 5$.",
        2: "The power rule is for $x^n$ (variable in the base). Here the variable is in the exponent.",
      },
    },
    {
      id: "i-q6",
      topic: "6.8",
      prompt: "Find $\\displaystyle\\int 2^{3x}\\,dx$.",
      choices: [
        "$3\\cdot 2^{3x}\\ln 2 + C$",
        "$\\dfrac{2^{3x}}{\\ln 2} + C$",
        "$\\dfrac{2^{3x}}{3\\ln 2} + C$",
        "$\\dfrac{3\\cdot 2^{3x}}{\\ln 2} + C$",
      ],
      answer: 2,
      hints: [
        "Use $\\int a^{kx}\\,dx = \\frac{a^{kx}}{k\\ln a} + C$.",
        "Here $a = 2$ and $k = 3$: you divide by both $3$ and $\\ln 2$.",
      ],
      steps: [
        "Base $a = 2$, linear inside with $k = 3$.",
        "Divide by $\\ln 2$ (base rule) and by $3$ (linear inside).",
        "Answer: $\\frac{2^{3x}}{3\\ln 2} + C$.",
        "Check: $\\frac{d}{dx}\\frac{2^{3x}}{3\\ln 2} = \\frac{2^{3x}\\ln 2\\cdot 3}{3\\ln 2} = 2^{3x}$.",
      ],
      whyWrong: {
        1: "You handled the base but forgot to divide by the inside's derivative, $3$.",
        3: "You multiplied by $3$ instead of dividing.",
      },
    },
    // ---------- Trig ----------
    {
      id: "i-q7",
      topic: "6.8",
      prompt: "Find $\\displaystyle\\int \\sin(5x)\\,dx$.",
      choices: [
        "$-\\dfrac15\\cos(5x) + C$",
        "$\\dfrac15\\cos(5x) + C$",
        "$-5\\cos(5x) + C$",
        "$-\\cos(5x) + C$",
      ],
      answer: 0,
      hints: [
        "$\\int \\sin x\\,dx = -\\cos x + C$. Then deal with the linear inside.",
        "$k = 5$, so divide by $5$.",
      ],
      steps: [
        "Base rule: $\\int\\sin u\\,du = -\\cos u + C$.",
        "Linear inside $5x$: divide by $5$.",
        "Answer: $-\\frac15\\cos(5x) + C$.",
        "Check: $\\frac{d}{dx}\\left(-\\frac15\\cos 5x\\right) = -\\frac15(-\\sin 5x)(5) = \\sin 5x$.",
      ],
      whyWrong: {
        1: "Sign error: the antiderivative of $\\sin$ is $-\\cos$.",
        2: "You multiplied by $5$ instead of dividing.",
      },
    },
    {
      id: "i-q8",
      topic: "6.8",
      prompt: "Find $\\displaystyle\\int \\left(3\\cos x - \\csc^2 x\\right)dx$.",
      choices: [
        "$3\\sin x - \\cot x + C$",
        "$-3\\sin x + \\cot x + C$",
        "$-3\\sin x - \\cot x + C$",
        "$3\\sin x + \\cot x + C$",
      ],
      answer: 3,
      hints: [
        "Integrate term by term. Watch the signs on both trig rules.",
        "$\\int\\cos x\\,dx = \\sin x$ and $\\int\\csc^2 x\\,dx = -\\cot x$.",
      ],
      steps: [
        "$\\int 3\\cos x\\,dx = 3\\sin x$.",
        "$\\int \\csc^2 x\\,dx = -\\cot x$, so $-\\int\\csc^2 x\\,dx = +\\cot x$.",
        "Answer: $3\\sin x + \\cot x + C$.",
        "Check: $\\frac{d}{dx}(3\\sin x + \\cot x) = 3\\cos x - \\csc^2 x$.",
      ],
      whyWrong: {
        0: "$\\int\\csc^2 x\\,dx = -\\cot x$, and there's already a minus in front, so the two negatives make $+\\cot x$.",
        1: "$\\int\\cos x\\,dx = +\\sin x$. The minus sign belongs to $\\int \\sin x\\,dx$.",
      },
    },
    {
      id: "i-q9",
      topic: "6.8",
      prompt: "Find $\\displaystyle\\int \\sec^2(3x)\\,dx$.",
      choices: [
        "$3\\tan(3x) + C$",
        "$\\dfrac13\\tan(3x) + C$",
        "$-\\dfrac13\\cot(3x) + C$",
        "$\\dfrac19\\sec^3(3x) + C$",
      ],
      answer: 1,
      hints: [
        "Which function has derivative $\\sec^2$?",
        "$\\frac{d}{dx}\\tan x = \\sec^2 x$. Then divide by the inside's derivative, $3$.",
      ],
      steps: [
        "$\\int\\sec^2 u\\,du = \\tan u + C$.",
        "Linear inside $3x$: divide by $3$.",
        "Answer: $\\frac13\\tan(3x) + C$.",
        "Check: $\\frac{d}{dx}\\frac13\\tan 3x = \\frac13\\sec^2(3x)\\cdot 3 = \\sec^2(3x)$.",
      ],
      whyWrong: {
        0: "You multiplied by $3$ instead of dividing.",
        3: "The power rule doesn't apply to $\\sec^2$; there's no $\\sec\\tan$ factor to act as $du$. Use the tangent rule.",
      },
    },
    {
      id: "i-q10",
      topic: "6.8",
      prompt: "Find $\\displaystyle\\int \\sec x\\tan x\\,dx$.",
      choices: [
        "$-\\sec x + C$",
        "$\\dfrac12\\tan^2 x + C$",
        "$\\sec x + C$",
        "$-\\csc x + C$",
      ],
      answer: 2,
      hints: [
        "This is one of the six basic trig derivatives run backward.",
        "Which function differentiates to $\\sec x\\tan x$?",
      ],
      steps: [
        "Recall $\\frac{d}{dx}\\sec x = \\sec x\\tan x$.",
        "So $\\int\\sec x\\tan x\\,dx = \\sec x + C$.",
        "Memory aid: the \"co\" functions ($\\cos$, $\\cot$, $\\csc$) carry the minus signs. Secant doesn't.",
      ],
      whyWrong: {
        0: "No minus here. The minus belongs to $\\int\\csc x\\cot x\\,dx = -\\csc x$.",
        1: "With $u = \\tan x$, $du = \\sec^2 x\\,dx$, not $\\sec x\\,dx$. So $\\frac12\\tan^2x$ differentiates to $\\tan x\\sec^2 x$.",
      },
    },
    {
      id: "i-q11",
      topic: "6.8",
      prompt: "Find $\\displaystyle\\int \\tan x\\,dx$.",
      choices: [
        "$-\\ln|\\cos x| + C$",
        "$\\ln|\\cos x| + C$",
        "$\\sec^2 x + C$",
        "$\\dfrac12\\tan^2 x + C$",
      ],
      answer: 0,
      hints: [
        "Write $\\tan x = \\dfrac{\\sin x}{\\cos x}$ and use u-substitution.",
        "Let $u = \\cos x$, so $du = -\\sin x\\,dx$.",
      ],
      steps: [
        "$\\int\\tan x\\,dx = \\int\\frac{\\sin x}{\\cos x}\\,dx$.",
        "Let $u = \\cos x$, $du = -\\sin x\\,dx$, so $\\sin x\\,dx = -du$.",
        "$\\int\\frac{-du}{u} = -\\ln|u| + C = -\\ln|\\cos x| + C$.",
        "Same thing: $-\\ln|\\cos x| = \\ln|\\sec x|$.",
        "Check: $\\frac{d}{dx}\\left(-\\ln|\\cos x|\\right) = -\\frac{-\\sin x}{\\cos x} = \\tan x$.",
      ],
      whyWrong: {
        1: "You lost the minus from $du = -\\sin x\\,dx$.",
        2: "$\\sec^2 x$ is the derivative of $\\tan x$, not its antiderivative.",
      },
    },
    {
      id: "i-q12",
      topic: "6.7",
      prompt: "Evaluate $\\displaystyle\\int_0^{\\pi/2} \\sin(2x)\\,dx$.",
      choices: ["$2$", "$4$", "$-1$", "$1$"],
      answer: 3,
      hints: [
        "Find an antiderivative with the linear-inside rule, then use the Fundamental Theorem.",
        "An antiderivative is $-\\frac12\\cos(2x)$. Evaluate at $\\frac\\pi2$ and at $0$.",
      ],
      steps: [
        "Antiderivative: $-\\frac12\\cos(2x)$.",
        "At $x = \\frac\\pi2$: $-\\frac12\\cos\\pi = \\frac12$.",
        "At $x = 0$: $-\\frac12\\cos 0 = -\\frac12$.",
        "Subtract: $\\frac12 - \\left(-\\frac12\\right) = 1$.",
      ],
      whyWrong: {
        0: "You forgot to divide by $2$: $-\\cos(2x)$ gives $1 - (-1) = 2$.",
        2: "Sign error: the antiderivative of $\\sin$ is $-\\cos$, not $+\\cos$.",
      },
    },
    // ---------- Inverse trig ----------
    {
      id: "i-q13",
      topic: "6.8",
      prompt: "Find $\\displaystyle\\int \\frac{1}{1+9x^2}\\,dx$.",
      choices: [
        "$\\arctan(3x) + C$",
        "$\\dfrac13\\arctan(3x) + C$",
        "$3\\arctan(3x) + C$",
        "$\\dfrac{1}{18}\\ln\\left(1+9x^2\\right) + C$",
      ],
      answer: 1,
      hints: [
        "Match the arctan form $\\frac{1}{1+u^2}$.",
        "$9x^2 = (3x)^2$, so $u = 3x$ and $du = 3\\,dx$.",
      ],
      steps: [
        "Write $1 + 9x^2 = 1 + (3x)^2$.",
        "Let $u = 3x$, $du = 3\\,dx$, so $dx = \\frac13\\,du$.",
        "$\\frac13\\int\\frac{du}{1+u^2} = \\frac13\\arctan u + C = \\frac13\\arctan(3x) + C$.",
        "Check: $\\frac{d}{dx}\\frac13\\arctan 3x = \\frac13\\cdot\\frac{3}{1+9x^2} = \\frac{1}{1+9x^2}$.",
      ],
      whyWrong: {
        0: "You forgot to divide by the inside's derivative, $3$.",
        3: "A log needs the bottom's derivative ($18x$) on top. Here the top is just $1$, which is the arctan pattern.",
      },
    },
    {
      id: "i-q14",
      topic: "6.8",
      prompt: "Find $\\displaystyle\\int \\frac{1}{4+x^2}\\,dx$.",
      choices: [
        "$\\dfrac12\\arctan\\left(\\dfrac x2\\right) + C$",
        "$\\arctan\\left(\\dfrac x2\\right) + C$",
        "$\\dfrac14\\arctan\\left(\\dfrac x4\\right) + C$",
        "$\\ln\\left(4+x^2\\right) + C$",
      ],
      answer: 0,
      hints: [
        "Use $\\int\\frac{dx}{a^2+x^2} = \\frac1a\\arctan\\left(\\frac xa\\right) + C$.",
        "$4 = a^2$, so $a = 2$ (not $4$).",
      ],
      steps: [
        "Match $a^2 + x^2$ with $a^2 = 4$, so $a = 2$.",
        "Apply the rule: $\\frac12\\arctan\\left(\\frac x2\\right) + C$.",
        "Check: $\\frac{d}{dx}\\frac12\\arctan\\frac x2 = \\frac12\\cdot\\frac{1/2}{1+x^2/4} = \\frac{1/4}{(4+x^2)/4} = \\frac{1}{4+x^2}$.",
      ],
      whyWrong: {
        1: "You forgot the $\\frac1a$ in front. It comes from the chain rule on $\\frac x2$.",
        2: "$a$ is the square root of $4$, not $4$ itself.",
      },
    },
    {
      id: "i-q15",
      topic: "6.8",
      prompt: "Find $\\displaystyle\\int \\frac{1}{\\sqrt{9-x^2}}\\,dx$.",
      choices: [
        "$\\dfrac13\\arcsin\\left(\\dfrac x3\\right) + C$",
        "$\\arcsin\\left(\\dfrac x9\\right) + C$",
        "$\\arcsin\\left(\\dfrac x3\\right) + C$",
        "$\\dfrac13\\arctan\\left(\\dfrac x3\\right) + C$",
      ],
      answer: 2,
      hints: [
        "A square root of $a^2 - x^2$ means arcsine.",
        "$a^2 = 9$, so $a = 3$. The arcsin form has no $\\frac1a$ in front.",
      ],
      steps: [
        "Rule: $\\int\\frac{dx}{\\sqrt{a^2-x^2}} = \\arcsin\\left(\\frac xa\\right) + C$.",
        "$a = 3$: answer $\\arcsin\\left(\\frac x3\\right) + C$.",
        "Why no $\\frac13$? $\\frac{d}{dx}\\arcsin\\frac x3 = \\frac{1/3}{\\sqrt{1 - x^2/9}} = \\frac{1/3}{\\frac13\\sqrt{9-x^2}} = \\frac{1}{\\sqrt{9-x^2}}$. The thirds cancel.",
      ],
      whyWrong: {
        0: "That $\\frac1a$ belongs to the arctan rule. In the arcsin rule the $\\frac1a$ cancels with the square root.",
        3: "Square root of $a^2 - x^2$ is the arcsin form; arctan is for $a^2 + x^2$ with no root.",
      },
    },
    // ---------- u-substitution ----------
    {
      id: "i-q16",
      topic: "6.9",
      prompt: "Find $\\displaystyle\\int x e^{x^2}\\,dx$.",
      choices: [
        "$2e^{x^2} + C$",
        "$e^{x^2} + C$",
        "$\\dfrac{x^2}{2}e^{x^2} + C$",
        "$\\dfrac12 e^{x^2} + C$",
      ],
      answer: 3,
      hints: [
        "The exponent's derivative, $2x$, almost appears outside. Use u-substitution.",
        "Let $u = x^2$, so $du = 2x\\,dx$ and $x\\,dx = \\frac12\\,du$.",
      ],
      steps: [
        "Let $u = x^2$, $du = 2x\\,dx$, so $x\\,dx = \\frac12\\,du$.",
        "$\\int e^u\\cdot\\frac12\\,du = \\frac12 e^u + C$.",
        "Back to $x$: $\\frac12 e^{x^2} + C$.",
        "Check: $\\frac{d}{dx}\\frac12 e^{x^2} = \\frac12 e^{x^2}\\cdot 2x = xe^{x^2}$.",
      ],
      whyWrong: {
        0: "You multiplied by $2$ instead of dividing. $x\\,dx$ is half of $du$.",
        2: "You can't integrate the two factors separately and multiply. The $x$ gets absorbed into $du$.",
      },
    },
    {
      id: "i-q17",
      topic: "6.9",
      prompt: "Find $\\displaystyle\\int \\frac{x}{x^2+1}\\,dx$.",
      choices: [
        "$\\ln\\left(x^2+1\\right) + C$",
        "$\\dfrac12\\ln\\left(x^2+1\\right) + C$",
        "$\\arctan x + C$",
        "$2\\ln\\left(x^2+1\\right) + C$",
      ],
      answer: 1,
      hints: [
        "The top is almost the derivative of the bottom. That's the log pattern.",
        "Let $u = x^2 + 1$, so $du = 2x\\,dx$ and $x\\,dx = \\frac12\\,du$.",
      ],
      steps: [
        "Let $u = x^2+1$, $du = 2x\\,dx$, so $x\\,dx = \\frac12\\,du$.",
        "$\\frac12\\int\\frac{du}{u} = \\frac12\\ln|u| + C$.",
        "Since $x^2+1 > 0$, the absolute value can be dropped: $\\frac12\\ln(x^2+1) + C$.",
        "Check: $\\frac{d}{dx}\\frac12\\ln(x^2+1) = \\frac12\\cdot\\frac{2x}{x^2+1} = \\frac{x}{x^2+1}$.",
      ],
      whyWrong: {
        0: "The top is $x$, not $2x$, so you need a factor of $\\frac12$.",
        2: "Arctan is for $\\frac{1}{x^2+1}$. The $x$ on top makes this a log.",
      },
    },
    {
      id: "i-q18",
      topic: "6.9",
      prompt: "Find $\\displaystyle\\int \\frac{\\ln x}{x}\\,dx$.",
      choices: [
        "$\\dfrac{(\\ln x)^2}{2} + C$",
        "$\\dfrac{\\ln\\left(x^2\\right)}{2} + C$",
        "$(\\ln x)^2 + C$",
        "$\\ln|\\ln x| + C$",
      ],
      answer: 0,
      hints: [
        "The derivative of $\\ln x$ is sitting right there.",
        "Let $u = \\ln x$, so $du = \\frac1x\\,dx$.",
      ],
      steps: [
        "Let $u = \\ln x$, $du = \\frac1x\\,dx$.",
        "The integral becomes $\\int u\\,du = \\frac{u^2}{2} + C$.",
        "Back to $x$: $\\frac{(\\ln x)^2}{2} + C$.",
        "Check: $\\frac{d}{dx}\\frac{(\\ln x)^2}{2} = \\ln x\\cdot\\frac1x$.",
      ],
      whyWrong: {
        1: "$\\ln(x^2)$ is not $(\\ln x)^2$. In fact $\\frac{\\ln(x^2)}{2} = \\ln x$, whose derivative is $\\frac1x$.",
        3: "That would be $\\int\\frac{1}{x\\ln x}\\,dx$, where $\\ln x$ is in the denominator.",
      },
    },
    {
      id: "i-q19",
      topic: "6.9",
      prompt: "Find $\\displaystyle\\int \\sin^3 x\\cos x\\,dx$.",
      choices: [
        "$-\\dfrac{\\sin^4 x}{4} + C$",
        "$-\\dfrac{\\cos^4 x}{4} + C$",
        "$\\dfrac{\\sin^4 x}{4} + C$",
        "$\\sin^4 x + C$",
      ],
      answer: 2,
      hints: [
        "One factor is the derivative of the other's inside. Which one?",
        "Let $u = \\sin x$, so $du = \\cos x\\,dx$.",
      ],
      steps: [
        "Let $u = \\sin x$, $du = \\cos x\\,dx$.",
        "The integral becomes $\\int u^3\\,du = \\frac{u^4}{4} + C$.",
        "Back to $x$: $\\frac{\\sin^4 x}{4} + C$.",
        "Check: $\\frac{d}{dx}\\frac{\\sin^4 x}{4} = \\sin^3 x\\cos x$.",
      ],
      whyWrong: {
        0: "$\\frac{d}{dx}\\sin x = +\\cos x$, so there's no sign change here.",
        1: "That uses $u = \\cos x$, but then $du = -\\sin x\\,dx$ and the powers don't match. It differentiates to $\\cos^3 x\\sin x$.",
      },
    },
    {
      id: "i-q20",
      topic: "6.9",
      prompt: "Find $\\displaystyle\\int x\\,5^{x^2}\\,dx$.",
      choices: [
        "$\\dfrac{5^{x^2}\\ln 5}{2} + C$",
        "$\\dfrac{2\\cdot 5^{x^2}}{\\ln 5} + C$",
        "$\\dfrac{5^{x^2}}{\\ln 5} + C$",
        "$\\dfrac{5^{x^2}}{2\\ln 5} + C$",
      ],
      answer: 3,
      hints: [
        "u-substitution on the exponent, then the any-base rule $\\int a^u\\,du = \\frac{a^u}{\\ln a}$.",
        "Let $u = x^2$, so $du = 2x\\,dx$ and $x\\,dx = \\frac12\\,du$.",
      ],
      steps: [
        "Let $u = x^2$, $du = 2x\\,dx$, so $x\\,dx = \\frac12\\,du$.",
        "$\\frac12\\int 5^u\\,du = \\frac12\\cdot\\frac{5^u}{\\ln 5} + C$.",
        "Back to $x$: $\\frac{5^{x^2}}{2\\ln 5} + C$.",
        "Check: $\\frac{d}{dx}\\frac{5^{x^2}}{2\\ln 5} = \\frac{5^{x^2}\\ln 5\\cdot 2x}{2\\ln 5} = x\\,5^{x^2}$.",
      ],
      whyWrong: {
        0: "Multiplying by $\\ln 5$ is the derivative rule. Integrating divides by $\\ln 5$.",
        2: "You forgot the $\\frac12$ from $x\\,dx = \\frac12\\,du$.",
      },
    },
    {
      id: "i-q21",
      topic: "6.9",
      prompt: "Find $\\displaystyle\\int \\frac{\\cos\\left(\\sqrt x\\right)}{\\sqrt x}\\,dx$.",
      choices: [
        "$\\dfrac12\\sin\\left(\\sqrt x\\right) + C$",
        "$2\\sin\\left(\\sqrt x\\right) + C$",
        "$-2\\sin\\left(\\sqrt x\\right) + C$",
        "$\\sin\\left(\\sqrt x\\right) + C$",
      ],
      answer: 1,
      hints: [
        "The inside function is $\\sqrt x$. Is its derivative sitting outside?",
        "Let $u = \\sqrt x$, so $du = \\frac{1}{2\\sqrt x}\\,dx$ and $\\frac{1}{\\sqrt x}\\,dx = 2\\,du$.",
      ],
      steps: [
        "Let $u = \\sqrt x$, $du = \\frac{1}{2\\sqrt x}\\,dx$.",
        "So $\\frac{dx}{\\sqrt x} = 2\\,du$.",
        "$\\int\\cos u\\cdot 2\\,du = 2\\sin u + C = 2\\sin\\left(\\sqrt x\\right) + C$.",
        "Check: $\\frac{d}{dx}2\\sin\\sqrt x = 2\\cos\\sqrt x\\cdot\\frac{1}{2\\sqrt x} = \\frac{\\cos\\sqrt x}{\\sqrt x}$.",
      ],
      whyWrong: {
        0: "$du$ is half of $\\frac{dx}{\\sqrt x}$, so you multiply by $2$, not $\\frac12$.",
        2: "$\\int\\cos u\\,du = +\\sin u$. No sign change.",
      },
    },
    {
      id: "i-q22",
      topic: "6.9",
      prompt: "Find $\\displaystyle\\int \\frac{e^x}{1+e^{2x}}\\,dx$.",
      choices: [
        "$\\arctan\\left(e^x\\right) + C$",
        "$\\ln\\left(1+e^{2x}\\right) + C$",
        "$\\dfrac12\\ln\\left(1+e^{2x}\\right) + C$",
        "$\\dfrac12\\arctan\\left(e^{2x}\\right) + C$",
      ],
      answer: 0,
      hints: [
        "Notice $e^{2x} = \\left(e^x\\right)^2$. The bottom is $1 + (\\text{something})^2$.",
        "Let $u = e^x$, so $du = e^x\\,dx$ and the bottom becomes $1 + u^2$.",
      ],
      steps: [
        "Rewrite: $1 + e^{2x} = 1 + \\left(e^x\\right)^2$.",
        "Let $u = e^x$, $du = e^x\\,dx$.",
        "$\\int\\frac{du}{1+u^2} = \\arctan u + C = \\arctan\\left(e^x\\right) + C$.",
        "Check: $\\frac{d}{dx}\\arctan(e^x) = \\frac{e^x}{1+e^{2x}}$.",
      ],
      whyWrong: {
        1: "For a log you'd need the bottom's derivative, $2e^{2x}$, on top. You have $e^x$.",
        2: "That's $\\int\\frac{e^{2x}}{1+e^{2x}}\\,dx$. The top here is $e^x$, which is the arctan pattern with $u = e^x$.",
      },
    },
    {
      id: "i-q23",
      topic: "6.9",
      prompt: "Evaluate $\\displaystyle\\int_0^1 x^2\\left(x^3+1\\right)^3 dx$.",
      choices: ["$\\dfrac{1}{12}$", "$\\dfrac{15}{4}$", "$\\dfrac54$", "$\\dfrac43$"],
      answer: 2,
      hints: [
        "u-substitution, and since it's definite, change the bounds to $u$-values.",
        "Let $u = x^3 + 1$, $du = 3x^2\\,dx$. When $x = 0$, $u = 1$; when $x = 1$, $u = 2$.",
      ],
      steps: [
        "Let $u = x^3+1$, $du = 3x^2\\,dx$, so $x^2\\,dx = \\frac13\\,du$.",
        "New bounds: $x = 0 \\Rightarrow u = 1$; $x = 1 \\Rightarrow u = 2$.",
        "$\\frac13\\int_1^2 u^3\\,du = \\frac13\\left[\\frac{u^4}{4}\\right]_1^2 = \\frac{1}{12}(16 - 1)$.",
        "Answer: $\\frac{15}{12} = \\frac54$.",
      ],
      whyWrong: {
        0: "You kept the old bounds $0$ and $1$ after switching to $u$. The $u$-bounds are $1$ and $2$.",
        3: "You changed the upper bound but not the lower one. When $x = 0$, $u = 1$, not $0$.",
      },
    },
    // ---------- Long division & completing the square ----------
    {
      id: "i-q24",
      topic: "6.10",
      prompt: "Find $\\displaystyle\\int \\frac{x^2+1}{x+1}\\,dx$.",
      choices: [
        "$\\dfrac{x^2}{2} + x + 2\\ln|x+1| + C$",
        "$\\left(\\dfrac{x^3}{3} + x\\right)\\ln|x+1| + C$",
        "$\\dfrac{x^2}{2} - x + C$",
        "$\\dfrac{x^2}{2} - x + 2\\ln|x+1| + C$",
      ],
      answer: 3,
      hints: [
        "The top's degree is at least the bottom's. Long divide first.",
        "$x^2 + 1 = (x+1)(x-1) + 2$.",
      ],
      steps: [
        "Long divide: $x^2 + 1 = (x+1)(x-1) + 2$.",
        "So $\\frac{x^2+1}{x+1} = x - 1 + \\frac{2}{x+1}$.",
        "Integrate each piece: $\\frac{x^2}{2} - x + 2\\ln|x+1| + C$.",
        "Check: the derivative is $x - 1 + \\frac{2}{x+1} = \\frac{(x-1)(x+1) + 2}{x+1} = \\frac{x^2+1}{x+1}$.",
      ],
      whyWrong: {
        0: "Division sign slip: the quotient is $x - 1$, not $x + 1$. Check: $(x+1)(x+1) = x^2 + 2x + 1$.",
        2: "You dropped the remainder term $\\frac{2}{x+1}$.",
      },
    },
    {
      id: "i-q25",
      topic: "6.10",
      prompt: "Find $\\displaystyle\\int \\frac{1}{x^2+2x+5}\\,dx$.",
      choices: [
        "$\\arctan\\left(\\dfrac{x+1}{2}\\right) + C$",
        "$\\dfrac12\\arctan\\left(\\dfrac{x+1}{2}\\right) + C$",
        "$\\dfrac12\\arctan\\left(\\dfrac{x-1}{2}\\right) + C$",
        "$\\ln\\left(x^2+2x+5\\right) + C$",
      ],
      answer: 1,
      hints: [
        "The bottom doesn't factor. Complete the square.",
        "$x^2 + 2x + 5 = (x+1)^2 + 4$, so $a = 2$.",
      ],
      steps: [
        "Complete the square: $x^2 + 2x + 1 + 4 = (x+1)^2 + 2^2$.",
        "Let $u = x + 1$, $du = dx$: $\\int\\frac{du}{u^2 + 2^2}$.",
        "$= \\frac12\\arctan\\left(\\frac u2\\right) + C = \\frac12\\arctan\\left(\\frac{x+1}{2}\\right) + C$.",
        "Check: $\\frac{d}{dx}\\frac12\\arctan\\frac{x+1}{2} = \\frac14\\cdot\\frac{1}{1 + (x+1)^2/4} = \\frac{1}{4 + (x+1)^2} = \\frac{1}{x^2+2x+5}$.",
      ],
      whyWrong: {
        0: "Missing the $\\frac1a = \\frac12$ in front of the arctan.",
        3: "For a log the top would need to be $2x + 2$. A constant top means arctan.",
      },
    },
    {
      id: "i-q26",
      topic: "6.10",
      prompt: "Find $\\displaystyle\\int \\frac{1}{\\sqrt{3+2x-x^2}}\\,dx$.",
      choices: [
        "$\\arcsin\\left(\\dfrac{x-1}{2}\\right) + C$",
        "$\\dfrac12\\arcsin\\left(\\dfrac{x-1}{2}\\right) + C$",
        "$\\arcsin\\left(\\dfrac{x+1}{2}\\right) + C$",
        "$\\arcsin\\left(\\dfrac{x-1}{4}\\right) + C$",
      ],
      answer: 0,
      hints: [
        "Complete the square inside the root to get the form $a^2 - (x-h)^2$.",
        "$3 + 2x - x^2 = 4 - (x^2 - 2x + 1) = 4 - (x-1)^2$.",
      ],
      steps: [
        "Factor out the minus: $3 + 2x - x^2 = 3 - (x^2 - 2x)$.",
        "Complete the square: $3 - \\left[(x-1)^2 - 1\\right] = 4 - (x-1)^2$.",
        "Arcsin form with $a = 2$, $h = 1$: $\\arcsin\\left(\\frac{x-1}{2}\\right) + C$.",
        "Check: $\\frac{d}{dx}\\arcsin\\frac{x-1}{2} = \\frac{1/2}{\\sqrt{1 - (x-1)^2/4}} = \\frac{1}{\\sqrt{4 - (x-1)^2}}$.",
      ],
      whyWrong: {
        1: "The arcsin form has no $\\frac1a$ in front. That factor is only in the arctan form.",
        3: "$a$ is the square root of $4$, so divide by $2$, not $4$.",
      },
    },
    {
      id: "i-q27",
      topic: "6.14",
      prompt: "Find $\\displaystyle\\int \\frac{2x+3}{x^2+1}\\,dx$.",
      choices: [
        "$\\ln\\left(x^2+1\\right) + C$",
        "$2\\ln\\left(x^2+1\\right) + 3\\arctan x + C$",
        "$\\ln\\left(x^2+1\\right) + 3\\arctan x + C$",
        "$\\left(x^2+3x\\right)\\arctan x + C$",
      ],
      answer: 2,
      hints: [
        "Split the fraction into two pieces that each match a pattern you know.",
        "$\\frac{2x+3}{x^2+1} = \\frac{2x}{x^2+1} + \\frac{3}{x^2+1}$: one log, one arctan.",
      ],
      steps: [
        "Split: $\\int\\frac{2x}{x^2+1}\\,dx + \\int\\frac{3}{x^2+1}\\,dx$.",
        "First piece: top is exactly the bottom's derivative, so $\\ln(x^2+1)$.",
        "Second piece: $3\\arctan x$.",
        "Answer: $\\ln(x^2+1) + 3\\arctan x + C$.",
        "Check: $\\frac{2x}{x^2+1} + \\frac{3}{1+x^2} = \\frac{2x+3}{x^2+1}$.",
      ],
      whyWrong: {
        0: "This only handles the $2x$ part. The $3$ on top needs its own arctan term.",
        1: "With $u = x^2+1$, $du = 2x\\,dx$ exactly, so no extra factor of $2$.",
      },
    },
    // ---------- Integration by parts ----------
    {
      id: "i-q28",
      topic: "6.11",
      prompt: "Find $\\displaystyle\\int x\\cos x\\,dx$.",
      choices: [
        "$x\\sin x - \\cos x + C$",
        "$\\dfrac{x^2}{2}\\sin x + C$",
        "$x\\sin x + C$",
        "$x\\sin x + \\cos x + C$",
      ],
      answer: 3,
      hints: [
        "A product with no inside-derivative pattern: integration by parts. By LIATE, the algebraic $x$ is $u$.",
        "$u = x$, $dv = \\cos x\\,dx$, so $du = dx$ and $v = \\sin x$.",
      ],
      steps: [
        "$u = x$, $dv = \\cos x\\,dx$; $du = dx$, $v = \\sin x$.",
        "$\\int x\\cos x\\,dx = x\\sin x - \\int\\sin x\\,dx$.",
        "$-\\int\\sin x\\,dx = -(-\\cos x) = +\\cos x$.",
        "Answer: $x\\sin x + \\cos x + C$.",
        "Check: $\\frac{d}{dx}(x\\sin x + \\cos x) = \\sin x + x\\cos x - \\sin x = x\\cos x$.",
      ],
      whyWrong: {
        0: "Sign error: $-\\int\\sin x\\,dx = -(-\\cos x) = +\\cos x$.",
        2: "You stopped after $uv$. You still have to subtract $\\int v\\,du$.",
      },
    },
    {
      id: "i-q29",
      topic: "6.11",
      prompt: "Find $\\displaystyle\\int \\ln x\\,dx$.",
      choices: [
        "$x\\ln x + x + C$",
        "$x\\ln x - x + C$",
        "$\\dfrac{(\\ln x)^2}{2} + C$",
        "$x\\ln x + C$",
      ],
      answer: 1,
      hints: [
        "There's no basic rule for $\\ln x$. Use parts with $dv = dx$.",
        "$u = \\ln x$, $dv = dx$, so $du = \\frac1x\\,dx$ and $v = x$.",
      ],
      steps: [
        "$u = \\ln x$, $dv = dx$; $du = \\frac1x\\,dx$, $v = x$.",
        "$\\int\\ln x\\,dx = x\\ln x - \\int x\\cdot\\frac1x\\,dx = x\\ln x - \\int 1\\,dx$.",
        "Answer: $x\\ln x - x + C$.",
        "Check: $\\frac{d}{dx}(x\\ln x - x) = \\ln x + 1 - 1 = \\ln x$.",
      ],
      whyWrong: {
        0: "Sign error: the formula subtracts $\\int v\\,du$.",
        2: "That's the antiderivative of $\\frac{\\ln x}{x}$, not $\\ln x$.",
      },
    },
    {
      id: "i-q30",
      topic: "6.11",
      prompt: "Find $\\displaystyle\\int x\\sin(2x)\\,dx$.",
      choices: [
        "$-\\dfrac x2\\cos(2x) + \\dfrac14\\sin(2x) + C$",
        "$-\\dfrac x2\\cos(2x) - \\dfrac14\\sin(2x) + C$",
        "$\\dfrac x2\\cos(2x) - \\dfrac14\\sin(2x) + C$",
        "$-2x\\cos(2x) + 4\\sin(2x) + C$",
      ],
      answer: 0,
      hints: [
        "Parts with $u = x$. You'll need the linear-inside rule twice.",
        "$u = x$, $dv = \\sin(2x)\\,dx$, so $du = dx$ and $v = -\\frac12\\cos(2x)$.",
      ],
      steps: [
        "$u = x$, $dv = \\sin(2x)\\,dx$; $du = dx$, $v = -\\frac12\\cos(2x)$.",
        "$uv - \\int v\\,du = -\\frac x2\\cos(2x) + \\frac12\\int\\cos(2x)\\,dx$.",
        "$\\frac12\\int\\cos(2x)\\,dx = \\frac12\\cdot\\frac12\\sin(2x) = \\frac14\\sin(2x)$.",
        "Answer: $-\\frac x2\\cos(2x) + \\frac14\\sin(2x) + C$.",
        "Check: $\\frac{d}{dx}$ gives $-\\frac12\\cos 2x + x\\sin 2x + \\frac12\\cos 2x = x\\sin 2x$.",
      ],
      whyWrong: {
        1: "Sign error: subtracting $\\int v\\,du$ with $v = -\\frac12\\cos 2x$ gives a plus.",
        3: "You multiplied by $2$ each time instead of dividing.",
      },
    },
    {
      id: "i-q31",
      topic: "6.11",
      prompt: "Find $\\displaystyle\\int x^2 e^{-x}\\,dx$.",
      choices: [
        "$e^{-x}\\left(x^2+2x+2\\right) + C$",
        "$-e^{-x}\\left(x^2-2x+2\\right) + C$",
        "$-e^{-x}\\left(x^2+2x+2\\right) + C$",
        "$-\\dfrac{x^3}{3}e^{-x} + C$",
      ],
      answer: 2,
      hints: [
        "Parts twice, or the tabular method, with $u = x^2$.",
        "Derivatives: $x^2, 2x, 2, 0$. Integrals of $e^{-x}$: $-e^{-x}, e^{-x}, -e^{-x}$. Signs: $+, -, +$.",
      ],
      steps: [
        "Tabular: $D$ column $x^2, 2x, 2, 0$; $I$ column $-e^{-x}, e^{-x}, -e^{-x}$.",
        "Diagonals with signs $+, -, +$: $+x^2(-e^{-x}) - 2x(e^{-x}) + 2(-e^{-x})$.",
        "That's $-x^2e^{-x} - 2xe^{-x} - 2e^{-x}$.",
        "Factor: $-e^{-x}\\left(x^2 + 2x + 2\\right) + C$.",
        "Check: derivative is $e^{-x}(x^2+2x+2) - e^{-x}(2x+2) = x^2e^{-x}$.",
      ],
      whyWrong: {
        0: "You forgot that $\\int e^{-x}\\,dx = -e^{-x}$; the overall sign is negative.",
        1: "That pattern ($x^2 - 2x + 2$) is for $e^{+x}$. With $e^{-x}$ the integrals alternate sign too, so every term ends up negative.",
      },
    },
    // ---------- Partial fractions ----------
    {
      id: "i-q32",
      topic: "6.12",
      prompt: "Find $\\displaystyle\\int \\frac{1}{(x-1)(x+2)}\\,dx$.",
      choices: [
        "$\\ln|x-1| - \\ln|x+2| + C$",
        "$\\dfrac13\\ln|x+2| - \\dfrac13\\ln|x-1| + C$",
        "$\\ln|(x-1)(x+2)| + C$",
        "$\\dfrac13\\ln|x-1| - \\dfrac13\\ln|x+2| + C$",
      ],
      answer: 3,
      hints: [
        "Split with partial fractions: $\\frac{A}{x-1} + \\frac{B}{x+2}$.",
        "Cover-up: $A$ is $\\frac{1}{x+2}$ at $x = 1$; $B$ is $\\frac{1}{x-1}$ at $x = -2$.",
      ],
      steps: [
        "$\\frac{1}{(x-1)(x+2)} = \\frac{A}{x-1} + \\frac{B}{x+2}$, so $1 = A(x+2) + B(x-1)$.",
        "$x = 1$: $1 = 3A$, so $A = \\frac13$. $x = -2$: $1 = -3B$, so $B = -\\frac13$.",
        "Integrate: $\\frac13\\ln|x-1| - \\frac13\\ln|x+2| + C$.",
        "Check: $\\frac13\\left(\\frac{1}{x-1} - \\frac{1}{x+2}\\right) = \\frac13\\cdot\\frac{3}{(x-1)(x+2)}$.",
      ],
      whyWrong: {
        0: "You skipped solving for $A$ and $B$. They're $\\pm\\frac13$, not $\\pm1$.",
        2: "You can't take a log of the whole denominator; the top isn't its derivative.",
      },
    },
    {
      id: "i-q33",
      topic: "6.12",
      prompt: "Find $\\displaystyle\\int \\frac{5x+2}{x^2-x-2}\\,dx$.",
      choices: [
        "$\\ln|x-2| + 4\\ln|x+1| + C$",
        "$4\\ln|x-2| + \\ln|x+1| + C$",
        "$4\\ln|x-2| - \\ln|x+1| + C$",
        "$\\dfrac52\\ln\\left|x^2-x-2\\right| + C$",
      ],
      answer: 1,
      hints: [
        "Factor the bottom, then use partial fractions.",
        "$x^2 - x - 2 = (x-2)(x+1)$. Write $5x + 2 = A(x+1) + B(x-2)$.",
      ],
      steps: [
        "Factor: $x^2 - x - 2 = (x-2)(x+1)$.",
        "$5x + 2 = A(x+1) + B(x-2)$.",
        "$x = 2$: $12 = 3A$, so $A = 4$. $x = -1$: $-3 = -3B$, so $B = 1$.",
        "Integrate: $4\\ln|x-2| + \\ln|x+1| + C$.",
        "Check: $\\frac{4}{x-2} + \\frac{1}{x+1} = \\frac{4(x+1) + (x-2)}{(x-2)(x+1)} = \\frac{5x+2}{x^2-x-2}$.",
      ],
      whyWrong: {
        0: "You swapped $A$ and $B$. $A$ goes with $x - 2$ and is found by plugging in $x = 2$.",
        3: "The bottom's derivative is $2x - 1$, and $5x + 2$ isn't a multiple of it, so this isn't a single log.",
      },
    },
    // ---------- Improper integrals ----------
    {
      id: "i-q34",
      topic: "6.13",
      prompt: "Evaluate $\\displaystyle\\int_1^\\infty \\frac{1}{x^2}\\,dx$, or state that it diverges.",
      choices: ["$1$", "$-1$", "$0$", "Diverges"],
      answer: 0,
      hints: [
        "Replace $\\infty$ with $b$ and take a limit.",
        "An antiderivative of $x^{-2}$ is $-\\frac1x$. Evaluate from $1$ to $b$, then let $b\\to\\infty$.",
      ],
      steps: [
        "$\\int_1^\\infty \\frac{dx}{x^2} = \\lim_{b\\to\\infty}\\int_1^b x^{-2}\\,dx$.",
        "$= \\lim_{b\\to\\infty}\\left[-\\frac1x\\right]_1^b = \\lim_{b\\to\\infty}\\left(-\\frac1b + 1\\right)$.",
        "As $b\\to\\infty$, $\\frac1b\\to 0$, so the value is $1$.",
        "Shortcut: p-integral with $p = 2 > 1$ converges to $\\frac{1}{p-1} = 1$.",
      ],
      whyWrong: {
        1: "Sign error: the antiderivative of $x^{-2}$ is $-\\frac1x$, not $\\frac1x$.",
        3: "The integrand shrinks fast enough: $p = 2 > 1$, so it converges.",
      },
    },
    {
      id: "i-q35",
      topic: "6.13",
      prompt: "Evaluate $\\displaystyle\\int_0^1 \\frac{1}{\\sqrt x}\\,dx$, or state that it diverges.",
      choices: ["$\\dfrac12$", "$\\dfrac23$", "Diverges", "$2$"],
      answer: 3,
      hints: [
        "The integrand blows up at $x = 0$. Replace $0$ with $t$ and let $t\\to0^+$.",
        "$\\frac{1}{\\sqrt x} = x^{-1/2}$, and an antiderivative is $2\\sqrt x$.",
      ],
      steps: [
        "$\\int_0^1 x^{-1/2}\\,dx = \\lim_{t\\to0^+}\\int_t^1 x^{-1/2}\\,dx$.",
        "$= \\lim_{t\\to0^+}\\left[2\\sqrt x\\right]_t^1 = \\lim_{t\\to0^+}\\left(2 - 2\\sqrt t\\right)$.",
        "As $t\\to 0^+$, $2\\sqrt t\\to 0$, so the value is $2$.",
        "Shortcut: on $[0,1]$, $\\frac{1}{x^p}$ converges when $p < 1$; here $p = \\frac12$, value $\\frac{1}{1-p} = 2$.",
      ],
      whyWrong: {
        0: "You multiplied by $\\frac12$ instead of dividing: $\\int x^{-1/2}\\,dx = \\frac{x^{1/2}}{1/2} = 2\\sqrt x$.",
        2: "A vertical asymptote doesn't automatically mean divergence. Near $0$, $p = \\frac12 < 1$ converges.",
      },
    },
    {
      id: "i-q36",
      topic: "6.13",
      prompt: "Evaluate $\\displaystyle\\int_1^\\infty \\frac{1}{\\sqrt x}\\,dx$, or state that it diverges.",
      choices: ["$2$", "$-2$", "Diverges", "$0$"],
      answer: 2,
      hints: [
        "Write it as a limit as $b\\to\\infty$.",
        "An antiderivative is $2\\sqrt x$. What does $2\\sqrt b$ do as $b\\to\\infty$?",
      ],
      steps: [
        "$\\int_1^\\infty x^{-1/2}\\,dx = \\lim_{b\\to\\infty}\\left[2\\sqrt x\\right]_1^b = \\lim_{b\\to\\infty}\\left(2\\sqrt b - 2\\right)$.",
        "$2\\sqrt b\\to\\infty$, so the limit is infinite.",
        "The integral diverges.",
        "Shortcut: out to $\\infty$, $\\frac{1}{x^p}$ needs $p > 1$; here $p = \\frac12$.",
      ],
      whyWrong: {
        0: "$\\frac{1}{1-p}$ is the formula for $\\int_0^1$, not $\\int_1^\\infty$. Out to infinity, $p = \\frac12$ diverges.",
        1: "$\\frac{1}{p-1}$ only applies when $p > 1$. With $p = \\frac12$ the integral diverges.",
      },
    },
    {
      id: "i-q37",
      topic: "6.13",
      prompt: "Evaluate $\\displaystyle\\int_0^\\infty e^{-2x}\\,dx$, or state that it diverges.",
      choices: ["$2$", "$\\dfrac12$", "$-\\dfrac12$", "Diverges"],
      answer: 1,
      hints: [
        "Write it as a limit, and use $\\int e^{kx}\\,dx = \\frac1k e^{kx}$.",
        "An antiderivative is $-\\frac12 e^{-2x}$. What happens to $e^{-2b}$ as $b\\to\\infty$?",
      ],
      steps: [
        "$\\int_0^\\infty e^{-2x}\\,dx = \\lim_{b\\to\\infty}\\left[-\\frac12 e^{-2x}\\right]_0^b$.",
        "$= \\lim_{b\\to\\infty}\\left(-\\frac12 e^{-2b} + \\frac12\\right)$.",
        "$e^{-2b}\\to 0$, so the value is $\\frac12$.",
      ],
      whyWrong: {
        0: "You multiplied by $-2$ instead of dividing: the antiderivative is $-\\frac12 e^{-2x}$.",
        2: "Sign error: with $k = -2$, the antiderivative is $-\\frac12e^{-2x}$, and subtracting its value at $0$ gives $+\\frac12$.",
      },
    },
  ],
};
