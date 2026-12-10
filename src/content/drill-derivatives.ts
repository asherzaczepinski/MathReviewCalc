import type { Drill } from "./types";

export const derivativeDrill: Drill = {
  slug: "derivatives",
  title: "Derivative Drill",
  blurb:
    "Every derivative rule with its chain-rule version, then lots of reps: powers, all six trig functions, $a^x$ and $\\log_a x$, inverse trig, and three-layer chains like $\\sin^3(2x)$.",
  groups: [
    // ---------- Basic rules ----------
    {
      title: "Basic rules",
      topic: "2.5",
      rules: [
        {
          name: "Constant",
          rule: "$\\frac{d}{dx}c = 0$",
          example: "$\\frac{d}{dx}7 = 0$, and $\\frac{d}{dx}\\pi^2 = 0$ too (it's just a number)",
        },
        {
          name: "Power rule",
          rule: "$\\frac{d}{dx}x^n = nx^{n-1}$",
          chain: "$\\frac{d}{dx}u^n = nu^{n-1}\\cdot u'$",
          example: "$\\frac{d}{dx}(x^2+1)^5 = 5(x^2+1)^4\\cdot 2x$",
        },
        {
          name: "Negative exponents",
          rule: "$\\frac{d}{dx}\\frac{1}{x^n} = \\frac{d}{dx}x^{-n} = -nx^{-n-1} = -\\frac{n}{x^{n+1}}$",
          chain: "$\\frac{d}{dx}\\frac{1}{u^n} = -\\frac{n\\,u'}{u^{n+1}}$",
          example: "$\\frac{d}{dx}\\frac{1}{(2x+1)^3} = -\\frac{3\\cdot 2}{(2x+1)^4} = -\\frac{6}{(2x+1)^4}$",
        },
        {
          name: "Reciprocal",
          rule: "$\\frac{d}{dx}\\frac{1}{x} = -\\frac{1}{x^2}$",
          chain: "$\\frac{d}{dx}\\frac{1}{u} = -\\frac{u'}{u^2}$",
          example: "$\\frac{d}{dx}\\frac{1}{x^3+5} = -\\frac{3x^2}{(x^3+5)^2}$",
        },
        {
          name: "Fractional exponents",
          rule: "$\\frac{d}{dx}x^{p/q} = \\frac{p}{q}x^{p/q-1}$",
          chain: "$\\frac{d}{dx}u^{p/q} = \\frac{p}{q}u^{p/q-1}\\cdot u'$",
          example: "$\\frac{d}{dx}\\sqrt[3]{x^2} = \\frac{d}{dx}x^{2/3} = \\frac{2}{3}x^{-1/3}$",
        },
        {
          name: "Square root",
          rule: "$\\frac{d}{dx}\\sqrt{x} = \\frac{1}{2\\sqrt{x}}$",
          chain: "$\\frac{d}{dx}\\sqrt{u} = \\frac{u'}{2\\sqrt{u}}$",
          example: "$\\frac{d}{dx}\\sqrt{1+x^2} = \\frac{2x}{2\\sqrt{1+x^2}} = \\frac{x}{\\sqrt{1+x^2}}$",
        },
        {
          name: "Constant multiple",
          rule: "$\\frac{d}{dx}[c\\,f(x)] = c\\,f'(x)$",
          example: "$\\frac{d}{dx}\\left[5x^3\\right] = 15x^2$",
        },
        {
          name: "Sum and difference",
          rule: "$\\frac{d}{dx}[f \\pm g] = f' \\pm g'$",
          example: "$\\frac{d}{dx}\\left[x^4 - 3x + 2\\right] = 4x^3 - 3$",
        },
      ],
    },
    // ---------- Product ----------
    {
      title: "Product rule",
      topic: "2.8",
      rules: [
        {
          name: "Product rule",
          rule: "$\\frac{d}{dx}[fg] = f'g + fg'$",
          example: "$\\frac{d}{dx}\\left[x^2e^{-x}\\right] = 2x\\,e^{-x} + x^2\\cdot(-e^{-x})$",
        },
        {
          name: "Product with a chain inside",
          rule: "Each factor's derivative may need its own chain rule.",
          example: "$\\frac{d}{dx}\\left[e^{2x}\\cos(3x)\\right] = 2e^{2x}\\cos(3x) - 3e^{2x}\\sin(3x)$",
        },
        {
          name: "Three factors",
          rule: "$\\frac{d}{dx}[fgh] = f'gh + fg'h + fgh'$",
          example: "$\\frac{d}{dx}\\left[x e^x \\sin x\\right] = e^x\\sin x + xe^x\\sin x + xe^x\\cos x$",
        },
      ],
    },
    // ---------- Quotient ----------
    {
      title: "Quotient rule",
      topic: "2.9",
      rules: [
        {
          name: "Quotient rule",
          rule: "$\\frac{d}{dx}\\left[\\frac{f}{g}\\right] = \\frac{g f' - f g'}{g^2}$",
          example: "$\\frac{d}{dx}\\left[\\frac{\\ln x}{x}\\right] = \\frac{x\\cdot\\frac{1}{x} - \\ln x\\cdot 1}{x^2} = \\frac{1-\\ln x}{x^2}$",
        },
        {
          name: "Memory line",
          rule: "\"Low d-high minus high d-low, over low squared.\" The bottom goes first in the numerator, so the order matters.",
        },
        {
          name: "Constant on top",
          rule: "If the top is a constant, skip the quotient rule: rewrite with a negative exponent.",
          example: "$\\frac{d}{dx}\\frac{4}{x^2+1} = \\frac{d}{dx}4(x^2+1)^{-1} = -\\frac{8x}{(x^2+1)^2}$",
        },
      ],
    },
    // ---------- Sine and cosine ----------
    {
      title: "Sine and cosine",
      topic: "2.7",
      rules: [
        {
          name: "Sine",
          rule: "$\\frac{d}{dx}\\sin x = \\cos x$",
          chain: "$\\frac{d}{dx}\\sin u = \\cos u\\cdot u'$",
          example: "$\\frac{d}{dx}\\sin(x^2) = \\cos(x^2)\\cdot 2x$",
        },
        {
          name: "Cosine",
          rule: "$\\frac{d}{dx}\\cos x = -\\sin x$",
          chain: "$\\frac{d}{dx}\\cos u = -\\sin u\\cdot u'$",
          example: "$\\frac{d}{dx}\\cos(x^2) = -\\sin(x^2)\\cdot 2x$",
        },
        {
          name: "Powers of trig",
          rule: "$\\sin^n x$ means $[\\sin x]^n$: power rule first, then the trig derivative.",
          chain: "$\\frac{d}{dx}\\sin^n u = n\\sin^{n-1}u\\cdot\\cos u\\cdot u'$",
          example: "$\\frac{d}{dx}\\sin^3(2x) = 3\\sin^2(2x)\\cdot\\cos(2x)\\cdot 2 = 6\\sin^2(2x)\\cos(2x)$",
        },
      ],
    },
    // ---------- Other four trig ----------
    {
      title: "Tangent, cotangent, secant, cosecant",
      topic: "2.10",
      rules: [
        {
          name: "Tangent",
          rule: "$\\frac{d}{dx}\\tan x = \\sec^2 x$",
          chain: "$\\frac{d}{dx}\\tan u = \\sec^2 u\\cdot u'$",
          example: "$\\frac{d}{dx}\\tan(5x) = 5\\sec^2(5x)$",
        },
        {
          name: "Cotangent",
          rule: "$\\frac{d}{dx}\\cot x = -\\csc^2 x$",
          chain: "$\\frac{d}{dx}\\cot u = -\\csc^2 u\\cdot u'$",
          example: "$\\frac{d}{dx}\\cot(\\sqrt{x}) = -\\csc^2(\\sqrt{x})\\cdot\\frac{1}{2\\sqrt{x}}$",
        },
        {
          name: "Secant",
          rule: "$\\frac{d}{dx}\\sec x = \\sec x\\tan x$",
          chain: "$\\frac{d}{dx}\\sec u = \\sec u\\tan u\\cdot u'$",
          example: "$\\frac{d}{dx}\\sec(4x) = 4\\sec(4x)\\tan(4x)$",
        },
        {
          name: "Cosecant",
          rule: "$\\frac{d}{dx}\\csc x = -\\csc x\\cot x$",
          chain: "$\\frac{d}{dx}\\csc u = -\\csc u\\cot u\\cdot u'$",
          example: "$\\frac{d}{dx}\\csc(x^3) = -3x^2\\csc(x^3)\\cot(x^3)$",
        },
        {
          name: "Sign trick",
          rule: "Every co- function ($\\cos$, $\\cot$, $\\csc$) has a minus sign in its derivative. The others don't.",
        },
      ],
    },
    // ---------- Exponentials and logs ----------
    {
      title: "Exponentials and logarithms",
      topic: "2.7",
      rules: [
        {
          name: "Base e",
          rule: "$\\frac{d}{dx}e^x = e^x$",
          chain: "$\\frac{d}{dx}e^u = e^u\\cdot u'$",
          example: "$\\frac{d}{dx}e^{3x} = 3e^{3x}$",
        },
        {
          name: "Any base a",
          rule: "$\\frac{d}{dx}a^x = a^x\\ln a$",
          chain: "$\\frac{d}{dx}a^u = a^u\\ln a\\cdot u'$",
          example: "$\\frac{d}{dx}5^{x^2} = 5^{x^2}\\ln 5\\cdot 2x$",
        },
        {
          name: "Natural log",
          rule: "$\\frac{d}{dx}\\ln x = \\frac{1}{x}$",
          chain: "$\\frac{d}{dx}\\ln u = \\frac{u'}{u}$",
          example: "$\\frac{d}{dx}\\ln(x^2+1) = \\frac{2x}{x^2+1}$",
        },
        {
          name: "Log of absolute value",
          rule: "$\\frac{d}{dx}\\ln|x| = \\frac{1}{x}$ for $x \\neq 0$",
          chain: "$\\frac{d}{dx}\\ln|u| = \\frac{u'}{u}$",
          example: "$\\frac{d}{dx}\\ln|\\cos x| = \\frac{-\\sin x}{\\cos x} = -\\tan x$",
        },
        {
          name: "Log, any base a",
          rule: "$\\frac{d}{dx}\\log_a x = \\frac{1}{x\\ln a}$",
          chain: "$\\frac{d}{dx}\\log_a u = \\frac{u'}{u\\ln a}$",
          example: "$\\frac{d}{dx}\\log_2(x^3+1) = \\frac{3x^2}{(x^3+1)\\ln 2}$",
        },
        {
          name: "Power vs. exponential",
          rule: "Variable base, constant exponent ($x^5$): power rule. Constant base, variable exponent ($5^x$): exponential rule. Never mix them up.",
          example: "$\\frac{d}{dx}x^5 = 5x^4$ but $\\frac{d}{dx}5^x = 5^x\\ln 5$",
        },
      ],
    },
    // ---------- Chain rule ----------
    {
      title: "The chain rule",
      topic: "3.1",
      rules: [
        {
          name: "General form",
          rule: "$\\frac{d}{dx}f(g(x)) = f'(g(x))\\cdot g'(x)$",
          chain: "Leibniz form: $\\frac{dy}{dx} = \\frac{dy}{du}\\cdot\\frac{du}{dx}$",
          example: "$\\frac{d}{dx}\\cos(x^2) = -\\sin(x^2)\\cdot 2x$",
        },
        {
          name: "Layer method (outside-in)",
          rule: "Peel the function from the outside in. Differentiate each layer while leaving everything inside it alone, then multiply all the pieces.",
          chain: "$\\frac{d}{dx}f(g(h(x))) = f'(g(h(x)))\\cdot g'(h(x))\\cdot h'(x)$",
          example: "$\\frac{d}{dx}\\sin^2(e^{3x}) = 2\\sin(e^{3x})\\cdot\\cos(e^{3x})\\cdot e^{3x}\\cdot 3$",
        },
        {
          name: "Count the layers",
          rule: "Every layer gives exactly one factor. Three layers means three factors multiplied together.",
          example: "$e^{\\cos^2 x}$: outer $e^{(\\ )}$, middle $(\\ )^2$, inner $\\cos x$, so $e^{\\cos^2 x}\\cdot 2\\cos x\\cdot(-\\sin x)$",
        },
        {
          name: "Table version",
          rule: "$h(x) = f(g(x)) \\Rightarrow h'(a) = f'(g(a))\\cdot g'(a)$",
          example: "Find $g(a)$ first, then look up $f'$ at that value, not at $a$.",
        },
      ],
    },
    // ---------- Inverse functions ----------
    {
      title: "Inverse functions",
      topic: "3.3",
      rules: [
        {
          name: "Derivative of an inverse",
          rule: "$\\left(f^{-1}\\right)'(a) = \\frac{1}{f'\\left(f^{-1}(a)\\right)}$",
          example: "$f(x) = x^3 + x$: $f(2) = 10$, so $\\left(f^{-1}\\right)'(10) = \\frac{1}{f'(2)} = \\frac{1}{13}$",
        },
        {
          name: "Find b first",
          rule: "To get $f^{-1}(a)$, solve $f(b) = a$ for $b$. Then the answer is $\\frac{1}{f'(b)}$, never $\\frac{1}{f'(a)}$.",
        },
      ],
    },
    // ---------- Inverse trig ----------
    {
      title: "Inverse trig",
      topic: "3.4",
      rules: [
        {
          name: "Arcsine",
          rule: "$\\frac{d}{dx}\\arcsin x = \\frac{1}{\\sqrt{1-x^2}}$",
          chain: "$\\frac{d}{dx}\\arcsin u = \\frac{u'}{\\sqrt{1-u^2}}$",
          example: "$\\frac{d}{dx}\\arcsin(x^2) = \\frac{2x}{\\sqrt{1-x^4}}$",
        },
        {
          name: "Arccosine",
          rule: "$\\frac{d}{dx}\\arccos x = -\\frac{1}{\\sqrt{1-x^2}}$",
          chain: "$\\frac{d}{dx}\\arccos u = -\\frac{u'}{\\sqrt{1-u^2}}$",
          example: "$\\frac{d}{dx}\\arccos(2x) = -\\frac{2}{\\sqrt{1-4x^2}}$",
        },
        {
          name: "Arctangent",
          rule: "$\\frac{d}{dx}\\arctan x = \\frac{1}{1+x^2}$",
          chain: "$\\frac{d}{dx}\\arctan u = \\frac{u'}{1+u^2}$",
          example: "$\\frac{d}{dx}\\arctan(3x) = \\frac{3}{1+(3x)^2} = \\frac{3}{1+9x^2}$",
        },
        {
          name: "Arccotangent",
          rule: "$\\frac{d}{dx}\\operatorname{arccot} x = -\\frac{1}{1+x^2}$",
          chain: "$\\frac{d}{dx}\\operatorname{arccot} u = -\\frac{u'}{1+u^2}$",
          example: "$\\frac{d}{dx}\\operatorname{arccot}(2x) = -\\frac{2}{1+4x^2}$",
        },
        {
          name: "Arcsecant",
          rule: "$\\frac{d}{dx}\\operatorname{arcsec} x = \\frac{1}{|x|\\sqrt{x^2-1}}$",
          chain: "$\\frac{d}{dx}\\operatorname{arcsec} u = \\frac{u'}{|u|\\sqrt{u^2-1}}$",
          example: "$\\frac{d}{dx}\\operatorname{arcsec}(x^2) = \\frac{2x}{x^2\\sqrt{x^4-1}}$",
        },
        {
          name: "Arccosecant",
          rule: "$\\frac{d}{dx}\\operatorname{arccsc} x = -\\frac{1}{|x|\\sqrt{x^2-1}}$",
          chain: "$\\frac{d}{dx}\\operatorname{arccsc} u = -\\frac{u'}{|u|\\sqrt{u^2-1}}$",
          example: "$\\frac{d}{dx}\\operatorname{arccsc}(3x) = -\\frac{3}{|3x|\\sqrt{9x^2-1}}$",
        },
        {
          name: "Square the whole inside",
          rule: "Plug the entire $u$ into the formula: $\\arctan(3x)$ gives $1 + (3x)^2 = 1 + 9x^2$, not $1 + 3x^2$. Then multiply by $u'$ on top.",
        },
      ],
    },
    // ---------- Selecting procedures ----------
    {
      title: "When base and exponent both vary",
      topic: "3.5",
      rules: [
        {
          name: "Logarithmic differentiation",
          rule: "For $y = f(x)^{g(x)}$: take $\\ln$ of both sides, $\\ln y = g(x)\\ln f(x)$, differentiate implicitly, then multiply by $y$.",
          example: "$y = x^x$: $\\ln y = x\\ln x$, so $\\frac{y'}{y} = \\ln x + 1$ and $y' = x^x(\\ln x + 1)$",
        },
        {
          name: "Simplify logs first",
          rule: "Use log properties before differentiating: $\\ln(ab) = \\ln a + \\ln b$, $\\ln\\frac{a}{b} = \\ln a - \\ln b$, $\\ln a^n = n\\ln a$.",
          example: "$\\frac{d}{dx}\\ln\\sqrt{x} = \\frac{d}{dx}\\tfrac{1}{2}\\ln x = \\frac{1}{2x}$",
        },
      ],
    },
    // ---------- Higher-order ----------
    {
      title: "Second derivatives",
      topic: "3.6",
      rules: [
        {
          name: "Second derivative",
          rule: "$f''(x)$ is the derivative of $f'(x)$. After one chain rule, $f'$ is usually a product, so expect the product rule.",
          example: "$\\frac{d^2}{dx^2}e^{x^2} = \\frac{d}{dx}\\left[2xe^{x^2}\\right] = 2e^{x^2} + 4x^2e^{x^2}$",
        },
      ],
    },
  ],

  questions: [
    // ---------- Warm-up: basic rules ----------
    {
      id: "d-q1",
      topic: "2.5",
      prompt: "If $y = \\frac{2}{x^3} + 6\\sqrt{x}$, then $\\frac{dy}{dx} =$",
      choices: [
        "$-\\frac{6}{x^2} + \\frac{3}{\\sqrt{x}}$",
        "$-\\frac{6}{x^4} + \\frac{3}{\\sqrt{x}}$",
        "$\\frac{2}{3x^2} + \\frac{3}{\\sqrt{x}}$",
        "$-\\frac{6}{x^4} + 3\\sqrt{x}$",
      ],
      answer: 1,
      hints: [
        "Rewrite both terms as powers of $x$ first, then use the power rule on each.",
        "$\\frac{2}{x^3} = 2x^{-3}$ and $6\\sqrt{x} = 6x^{1/2}$. Bring the exponent down and subtract $1$ from it.",
      ],
      steps: [
        "Rewrite: $y = 2x^{-3} + 6x^{1/2}$.",
        "First term: $2\\cdot(-3)x^{-4} = -6x^{-4} = -\\frac{6}{x^4}$.",
        "Second term: $6\\cdot\\frac{1}{2}x^{-1/2} = 3x^{-1/2} = \\frac{3}{\\sqrt{x}}$.",
        "Add: $y' = -\\frac{6}{x^4} + \\frac{3}{\\sqrt{x}}$.",
      ],
      whyWrong: {
        0: "Subtracting $1$ from $-3$ gives $-4$, not $-2$. Negative exponents get more negative.",
        2: "You can't differentiate the bottom by itself. Rewrite $\\frac{2}{x^3}$ as $2x^{-3}$ and use the power rule.",
      },
    },
    {
      id: "d-q2",
      topic: "2.7",
      prompt: "If $y = e^x + 4\\cos x - \\ln x$, then $\\frac{dy}{dx} =$",
      choices: [
        "$xe^{x-1} - 4\\sin x - \\frac{1}{x}$",
        "$e^x + 4\\sin x - \\frac{1}{x}$",
        "$e^x - 4\\sin x - \\frac{1}{x}$",
        "$e^x - 4\\sin x + \\frac{1}{x}$",
      ],
      answer: 2,
      hints: [
        "Sum rule: differentiate each term on its own. These are three basic derivatives, no chain rule needed.",
        "Recall $\\frac{d}{dx}e^x = e^x$, $\\frac{d}{dx}\\cos x = -\\sin x$, and $\\frac{d}{dx}\\ln x = \\frac{1}{x}$. Watch the signs.",
      ],
      steps: [
        "$\\frac{d}{dx}e^x = e^x$ (it is its own derivative).",
        "$\\frac{d}{dx}4\\cos x = 4(-\\sin x) = -4\\sin x$.",
        "$\\frac{d}{dx}(-\\ln x) = -\\frac{1}{x}$.",
        "Add: $y' = e^x - 4\\sin x - \\frac{1}{x}$.",
      ],
      whyWrong: {
        0: "The power rule only works when the exponent is a constant. In $e^x$ the exponent is the variable, so $\\frac{d}{dx}e^x = e^x$.",
        1: "The derivative of $\\cos x$ is $-\\sin x$. Co- functions bring a minus sign.",
      },
    },
    {
      id: "d-q3",
      topic: "2.7",
      prompt: "$\\frac{d}{dx}\\left[5^x\\right] =$",
      choices: ["$x\\cdot 5^{x-1}$", "$5^x$", "$\\frac{5^x}{\\ln 5}$", "$5^x\\ln 5$"],
      answer: 3,
      hints: [
        "The base is a constant and the exponent is the variable. That is the exponential rule, not the power rule.",
        "For any base $a$, the derivative of $a^x$ is $a^x$ times a constant that depends on $a$. Which constant?",
      ],
      steps: [
        "Rule: $\\frac{d}{dx}a^x = a^x\\ln a$.",
        "Here $a = 5$.",
        "So $\\frac{d}{dx}5^x = 5^x\\ln 5$.",
      ],
      whyWrong: {
        0: "That's the power rule, which needs a constant exponent. Here the exponent $x$ varies, so use $a^x\\ln a$.",
        1: "Only base $e$ gives back exactly itself. Any other base picks up a factor of $\\ln a$.",
      },
    },
    {
      id: "d-q4",
      topic: "2.7",
      prompt: "$\\frac{d}{dx}\\left[\\log_3 x\\right] =$",
      choices: ["$\\frac{1}{x\\ln 3}$", "$\\frac{1}{x}$", "$\\frac{\\ln 3}{x}$", "$\\frac{1}{3x}$"],
      answer: 0,
      hints: [
        "This is a log with base $3$, not base $e$, so it isn't just $\\frac{1}{x}$.",
        "Change of base: $\\log_3 x = \\frac{\\ln x}{\\ln 3}$, and $\\ln 3$ is just a constant.",
      ],
      steps: [
        "Rewrite: $\\log_3 x = \\frac{1}{\\ln 3}\\cdot\\ln x$.",
        "Differentiate: $\\frac{1}{\\ln 3}\\cdot\\frac{1}{x}$.",
        "So $\\frac{d}{dx}\\log_3 x = \\frac{1}{x\\ln 3}$.",
      ],
      whyWrong: {
        1: "$\\frac{1}{x}$ is the derivative of $\\ln x$ only. A base-$a$ log also has $\\ln a$ in the denominator.",
        2: "The $\\ln 3$ belongs in the denominator, since $\\log_3 x = \\frac{\\ln x}{\\ln 3}$.",
      },
    },
    {
      id: "d-q5",
      topic: "2.8",
      prompt: "If $y = x^3\\sin x$, then $\\frac{dy}{dx} =$",
      choices: [
        "$3x^2\\cos x$",
        "$3x^2\\sin x - x^3\\cos x$",
        "$3x^2\\sin x + x^3\\cos x$",
        "$x^3\\cos x$",
      ],
      answer: 2,
      hints: [
        "Two functions multiplied together: use the product rule, $(fg)' = f'g + fg'$.",
        "Let $f = x^3$ and $g = \\sin x$. Find $f'$ and $g'$, then build $f'g + fg'$.",
      ],
      steps: [
        "$f = x^3$, so $f' = 3x^2$.",
        "$g = \\sin x$, so $g' = \\cos x$.",
        "$f'g + fg' = 3x^2\\sin x + x^3\\cos x$.",
      ],
      whyWrong: {
        0: "The derivative of a product is not the product of the derivatives. You need $f'g + fg'$.",
        1: "The product rule has a plus sign, and $\\frac{d}{dx}\\sin x = +\\cos x$.",
      },
    },
    {
      id: "d-q6",
      topic: "2.9",
      prompt: "If $y = \\frac{\\ln x}{x}$, then $\\frac{dy}{dx} =$",
      choices: [
        "$\\frac{1}{x}$",
        "$\\frac{1-\\ln x}{x^2}$",
        "$\\frac{\\ln x - 1}{x^2}$",
        "$\\frac{1-\\ln x}{x}$",
      ],
      answer: 1,
      hints: [
        "Use the quotient rule: $\\frac{gf' - fg'}{g^2}$ (bottom times derivative of top, minus top times derivative of bottom).",
        "Top $f = \\ln x$, $f' = \\frac{1}{x}$. Bottom $g = x$, $g' = 1$. The bottom goes first in the numerator.",
      ],
      steps: [
        "$f = \\ln x$, $f' = \\frac{1}{x}$; $g = x$, $g' = 1$.",
        "Numerator: $g f' - f g' = x\\cdot\\frac{1}{x} - \\ln x\\cdot 1 = 1 - \\ln x$.",
        "Denominator: $g^2 = x^2$.",
        "So $y' = \\frac{1 - \\ln x}{x^2}$.",
      ],
      whyWrong: {
        0: "You divided the derivatives: $\\frac{1/x}{1}$. The quotient rule doesn't work that way.",
        2: "The order is flipped. It's low d-high minus high d-low: $x\\cdot\\frac{1}{x} - \\ln x$, not the other way around.",
      },
    },
    {
      id: "d-q7",
      topic: "2.10",
      prompt: "$\\frac{d}{dx}\\left[\\cot x + \\csc x\\right] =$",
      choices: [
        "$\\csc^2 x + \\csc x\\cot x$",
        "$-\\csc^2 x + \\csc x\\cot x$",
        "$\\sec^2 x + \\sec x\\tan x$",
        "$-\\csc^2 x - \\csc x\\cot x$",
      ],
      answer: 3,
      hints: [
        "Both are co- functions. Every co- function has a minus sign in its derivative.",
        "$\\cot x$ is the co- partner of $\\tan x$ (derivative $\\sec^2 x$), and $\\csc x$ is the partner of $\\sec x$ (derivative $\\sec x\\tan x$). Swap to co- and add a minus.",
      ],
      steps: [
        "$\\frac{d}{dx}\\cot x = -\\csc^2 x$.",
        "$\\frac{d}{dx}\\csc x = -\\csc x\\cot x$.",
        "Add: $-\\csc^2 x - \\csc x\\cot x$.",
      ],
      whyWrong: {
        1: "Both derivatives are negative, not just the first: $\\frac{d}{dx}\\csc x = -\\csc x\\cot x$.",
        2: "Those are the derivatives of $\\tan x$ and $\\sec x$. The co- versions swap in co- functions and pick up a minus.",
      },
    },

    // ---------- One chain: trig ----------
    {
      id: "d-q8",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[e^{3x}\\right] =$",
      choices: ["$e^{3x}$", "$3e^{3x}$", "$3xe^{3x-1}$", "$\\frac{1}{3}e^{3x}$"],
      answer: 1,
      hints: [
        "Two layers: an exponential on the outside, $3x$ on the inside. Use $\\frac{d}{dx}e^u = e^u\\cdot u'$.",
        "Outer: $e^{(\\ )}$. Inner: $3x$.",
      ],
      steps: [
        "Outer layer: the derivative of $e^{(\\ )}$ is itself, so $e^{3x}$.",
        "Times derivative of the inner: $\\frac{d}{dx}3x = 3$.",
        "Multiply: $3e^{3x}$.",
      ],
      whyWrong: {
        0: "Right outer layer, but you forgot to multiply by the inside's derivative, $3$.",
        2: "The power rule doesn't apply to $e^{(\\ )}$, because the exponent is the variable part.",
      },
    },
    {
      id: "d-q9",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[\\tan(5x)\\right] =$",
      choices: [
        "$5\\sec^2(5x)$",
        "$\\sec^2(5x)$",
        "$5\\sec(5x)\\tan(5x)$",
        "$\\frac{1}{5}\\sec^2(5x)$",
      ],
      answer: 0,
      hints: [
        "Two layers: tangent outside, $5x$ inside. Chain rule: $\\frac{d}{dx}\\tan u = \\sec^2 u\\cdot u'$.",
        "Outer: $\\tan(\\ )$. Inner: $5x$.",
      ],
      steps: [
        "Outer layer: $\\frac{d}{dx}\\tan(\\ ) = \\sec^2(\\ )$, inside left alone: $\\sec^2(5x)$.",
        "Times derivative of the inner: $\\frac{d}{dx}5x = 5$.",
        "Multiply: $5\\sec^2(5x)$.",
      ],
      whyWrong: {
        1: "You did the outer layer but forgot the inner derivative, $5$.",
        2: "$\\sec u\\tan u$ is the derivative of $\\sec u$. The derivative of $\\tan u$ is $\\sec^2 u$.",
      },
    },
    {
      id: "d-q10",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[\\cos(x^2)\\right] =$",
      choices: ["$-\\sin(x^2)$", "$2x\\sin(x^2)$", "$-\\sin(2x)$", "$-2x\\sin(x^2)$"],
      answer: 3,
      hints: [
        "Two layers: cosine outside, $x^2$ inside. Chain rule: $\\frac{d}{dx}\\cos u = -\\sin u\\cdot u'$.",
        "Outer: $\\cos(\\ )$. Inner: $x^2$. The inside stays $x^2$ in the outer derivative.",
      ],
      steps: [
        "Outer layer: $\\frac{d}{dx}\\cos(\\ ) = -\\sin(\\ )$, inside left alone: $-\\sin(x^2)$.",
        "Times derivative of the inner: $\\frac{d}{dx}x^2 = 2x$.",
        "Multiply: $-2x\\sin(x^2)$.",
      ],
      whyWrong: {
        0: "You forgot to multiply by the derivative of the inside, $2x$.",
        1: "Lost the minus sign: $\\frac{d}{dx}\\cos u = -\\sin u\\cdot u'$.",
        2: "The inside stays as $x^2$ inside the sine. Its derivative $2x$ multiplies out front, it doesn't replace the inside.",
      },
    },
    {
      id: "d-q11",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[\\sec(4x)\\right] =$",
      choices: [
        "$\\sec(4x)\\tan(4x)$",
        "$4\\sec^2(4x)$",
        "$4\\sec(4x)\\tan(4x)$",
        "$-4\\csc(4x)\\cot(4x)$",
      ],
      answer: 2,
      hints: [
        "Two layers: secant outside, $4x$ inside. $\\frac{d}{dx}\\sec u = \\sec u\\tan u\\cdot u'$.",
        "Outer: $\\sec(\\ )$. Inner: $4x$.",
      ],
      steps: [
        "Outer layer: $\\frac{d}{dx}\\sec(\\ ) = \\sec(\\ )\\tan(\\ )$, inside left alone: $\\sec(4x)\\tan(4x)$.",
        "Times derivative of the inner: $\\frac{d}{dx}4x = 4$.",
        "Multiply: $4\\sec(4x)\\tan(4x)$.",
      ],
      whyWrong: {
        0: "Correct outer layer, but the inner derivative $4$ is missing.",
        1: "$\\sec^2 u$ is the derivative of $\\tan u$, not $\\sec u$.",
      },
    },
    {
      id: "d-q12",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[\\csc(x^3)\\right] =$",
      choices: [
        "$3x^2\\csc(x^3)\\cot(x^3)$",
        "$-3x^2\\csc(x^3)\\cot(x^3)$",
        "$-\\csc(x^3)\\cot(x^3)$",
        "$-3x^2\\csc^2(x^3)$",
      ],
      answer: 1,
      hints: [
        "Two layers: cosecant outside, $x^3$ inside. $\\frac{d}{dx}\\csc u = -\\csc u\\cot u\\cdot u'$.",
        "Outer: $\\csc(\\ )$. Inner: $x^3$. Remember the co- minus sign.",
      ],
      steps: [
        "Outer layer: $\\frac{d}{dx}\\csc(\\ ) = -\\csc(\\ )\\cot(\\ )$, inside left alone: $-\\csc(x^3)\\cot(x^3)$.",
        "Times derivative of the inner: $\\frac{d}{dx}x^3 = 3x^2$.",
        "Multiply: $-3x^2\\csc(x^3)\\cot(x^3)$.",
      ],
      whyWrong: {
        0: "Dropped the minus sign. $\\csc$ is a co- function, so its derivative is negative.",
        2: "You forgot to multiply by the inner derivative, $3x^2$.",
      },
    },
    {
      id: "d-q13",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[\\cot(\\sqrt{x})\\right] =$",
      choices: [
        "$-\\frac{\\csc^2(\\sqrt{x})}{2\\sqrt{x}}$",
        "$\\frac{\\csc^2(\\sqrt{x})}{2\\sqrt{x}}$",
        "$-\\csc^2(\\sqrt{x})$",
        "$-\\frac{\\csc(\\sqrt{x})\\cot(\\sqrt{x})}{2\\sqrt{x}}$",
      ],
      answer: 0,
      hints: [
        "Two layers: cotangent outside, $\\sqrt{x}$ inside. $\\frac{d}{dx}\\cot u = -\\csc^2 u\\cdot u'$.",
        "Outer: $\\cot(\\ )$. Inner: $\\sqrt{x} = x^{1/2}$, whose derivative is $\\frac{1}{2\\sqrt{x}}$.",
      ],
      steps: [
        "Outer layer: $\\frac{d}{dx}\\cot(\\ ) = -\\csc^2(\\ )$, inside left alone: $-\\csc^2(\\sqrt{x})$.",
        "Times derivative of the inner: $\\frac{d}{dx}\\sqrt{x} = \\frac{1}{2\\sqrt{x}}$.",
        "Multiply: $-\\frac{\\csc^2(\\sqrt{x})}{2\\sqrt{x}}$.",
      ],
      whyWrong: {
        1: "Dropped the minus: $\\frac{d}{dx}\\cot u = -\\csc^2 u\\cdot u'$.",
        2: "You forgot the inner derivative $\\frac{1}{2\\sqrt{x}}$.",
      },
    },

    // ---------- One chain: exponentials ----------
    {
      id: "d-q14",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[2^{3x}\\right] =$",
      choices: ["$3x\\cdot 2^{3x-1}$", "$2^{3x}\\ln 2$", "$3\\cdot 2^{3x}$", "$3\\cdot 2^{3x}\\ln 2$"],
      answer: 3,
      hints: [
        "Constant base, variable exponent: use $\\frac{d}{dx}a^u = a^u\\ln a\\cdot u'$.",
        "Outer: $2^{(\\ )}$, which brings a $\\ln 2$. Inner: $3x$.",
      ],
      steps: [
        "Outer layer: $\\frac{d}{dx}2^{(\\ )} = 2^{(\\ )}\\ln 2$, inside left alone: $2^{3x}\\ln 2$.",
        "Times derivative of the inner: $\\frac{d}{dx}3x = 3$.",
        "Multiply: $3\\cdot 2^{3x}\\ln 2$.",
      ],
      whyWrong: {
        1: "Right outer layer, but you forgot to multiply by the inner derivative, $3$.",
        2: "You forgot the $\\ln 2$. Only base $e$ skips that factor.",
      },
    },
    {
      id: "d-q15",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[5^{x^2}\\right] =$",
      choices: [
        "$x^2\\cdot 5^{x^2-1}$",
        "$2x\\cdot 5^{x^2}\\ln 5$",
        "$2x\\cdot 5^{x^2}$",
        "$x^2\\cdot 5^{x^2}\\ln 5$",
      ],
      answer: 1,
      hints: [
        "Constant base $5$, variable exponent $x^2$: use $\\frac{d}{dx}a^u = a^u\\ln a\\cdot u'$.",
        "Outer: $5^{(\\ )}$. Inner: $x^2$. You multiply by the derivative of the exponent, not the exponent itself.",
      ],
      steps: [
        "Outer layer: $\\frac{d}{dx}5^{(\\ )} = 5^{(\\ )}\\ln 5$, inside left alone: $5^{x^2}\\ln 5$.",
        "Times derivative of the inner: $\\frac{d}{dx}x^2 = 2x$.",
        "Multiply: $2x\\cdot 5^{x^2}\\ln 5$.",
      ],
      whyWrong: {
        0: "That's the power rule, which needs a constant exponent. Here the exponent varies, so use $a^u\\ln a\\cdot u'$.",
        3: "You multiplied by $u = x^2$ instead of $u' = 2x$. The chain rule always uses the inside's derivative.",
      },
    },
    {
      id: "d-q16",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[3^{\\sin x}\\right] =$",
      choices: [
        "$3^{\\sin x}\\ln 3\\cdot\\cos x$",
        "$\\sin x\\cdot 3^{\\sin x - 1}\\cos x$",
        "$3^{\\sin x}\\cos x$",
        "$3^{\\cos x}\\ln 3$",
      ],
      answer: 0,
      hints: [
        "Constant base, variable exponent: exponential rule with the chain rule, $a^u\\ln a\\cdot u'$.",
        "Outer: $3^{(\\ )}$. Inner: $\\sin x$. The exponent stays $\\sin x$ in the outer derivative.",
      ],
      steps: [
        "Outer layer: $3^{\\sin x}\\ln 3$ (exponent left alone).",
        "Times derivative of the inner: $\\frac{d}{dx}\\sin x = \\cos x$.",
        "Multiply: $3^{\\sin x}\\ln 3\\cdot\\cos x$.",
      ],
      whyWrong: {
        2: "Missing the $\\ln 3$. Any base other than $e$ brings its natural log.",
        3: "The exponent doesn't get differentiated in place. It stays $\\sin x$, and its derivative $\\cos x$ multiplies out front.",
      },
    },
    {
      id: "d-q17",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[e^{\\tan x}\\right] =$",
      choices: [
        "$e^{\\tan x}$",
        "$\\tan x\\, e^{\\tan x - 1}$",
        "$\\sec^2 x\\, e^{\\tan x}$",
        "$e^{\\sec^2 x}$",
      ],
      answer: 2,
      hints: [
        "Two layers: $e^{(\\ )}$ outside, $\\tan x$ inside. Use $\\frac{d}{dx}e^u = e^u\\cdot u'$.",
        "Outer: $e^{(\\ )}$. Inner: $\\tan x$, whose derivative is $\\sec^2 x$.",
      ],
      steps: [
        "Outer layer: $e^{(\\ )}$ is its own derivative, so $e^{\\tan x}$.",
        "Times derivative of the inner: $\\frac{d}{dx}\\tan x = \\sec^2 x$.",
        "Multiply: $\\sec^2 x\\, e^{\\tan x}$.",
      ],
      whyWrong: {
        0: "You forgot to multiply by the derivative of the exponent, $\\sec^2 x$.",
        3: "The exponent stays as $\\tan x$. Its derivative multiplies in front, it doesn't replace the exponent.",
      },
    },

    // ---------- One chain: logs ----------
    {
      id: "d-q18",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[\\ln(x^2+1)\\right] =$",
      choices: ["$\\frac{1}{x^2+1}$", "$\\frac{1}{2x}$", "$\\frac{x^2+1}{2x}$", "$\\frac{2x}{x^2+1}$"],
      answer: 3,
      hints: [
        "Two layers: $\\ln(\\ )$ outside, $x^2 + 1$ inside. Use $\\frac{d}{dx}\\ln u = \\frac{u'}{u}$.",
        "Outer: $\\ln(\\ )$. Inner: $x^2 + 1$. Derivative of the inside goes on top, the inside itself on the bottom.",
      ],
      steps: [
        "Outer layer: $\\frac{d}{dx}\\ln(\\ ) = \\frac{1}{(\\ )}$, so $\\frac{1}{x^2+1}$.",
        "Times derivative of the inner: $\\frac{d}{dx}(x^2+1) = 2x$.",
        "Multiply: $\\frac{2x}{x^2+1}$.",
      ],
      whyWrong: {
        0: "Forgot the inner derivative $2x$ on top.",
        1: "That's $\\frac{1}{u'}$. The rule is $\\frac{u'}{u}$: the inside goes in the denominator, its derivative on top.",
      },
    },
    {
      id: "d-q19",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[\\ln(\\cos x)\\right] =$",
      choices: ["$\\sec x$", "$-\\tan x$", "$\\tan x$", "$-\\csc x$"],
      answer: 1,
      hints: [
        "Two layers: $\\ln(\\ )$ outside, $\\cos x$ inside. $\\frac{d}{dx}\\ln u = \\frac{u'}{u}$.",
        "Outer: $\\ln(\\ )$. Inner: $\\cos x$, whose derivative is $-\\sin x$. Then simplify the fraction.",
      ],
      steps: [
        "Outer layer: $\\frac{1}{\\cos x}$.",
        "Times derivative of the inner: $\\frac{d}{dx}\\cos x = -\\sin x$.",
        "Multiply: $\\frac{-\\sin x}{\\cos x}$.",
        "Simplify: $-\\tan x$.",
      ],
      whyWrong: {
        0: "That's just $\\frac{1}{\\cos x}$. You still need to multiply by the inside's derivative, $-\\sin x$.",
        2: "Sign slip: $\\frac{d}{dx}\\cos x = -\\sin x$, so the answer is negative.",
      },
    },
    {
      id: "d-q20",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[\\ln\\sqrt{x}\\right] =$",
      choices: ["$\\frac{1}{2x}$", "$\\frac{1}{\\sqrt{x}}$", "$\\frac{1}{2\\sqrt{x}}$", "$\\frac{2}{x}$"],
      answer: 0,
      hints: [
        "Either use $\\frac{u'}{u}$ with $u = \\sqrt{x}$, or simplify first with a log property.",
        "Outer: $\\ln(\\ )$. Inner: $\\sqrt{x}$. Or rewrite $\\ln\\sqrt{x} = \\ln x^{1/2} = \\frac{1}{2}\\ln x$.",
      ],
      steps: [
        "Log property: $\\ln\\sqrt{x} = \\ln x^{1/2} = \\frac{1}{2}\\ln x$.",
        "Differentiate: $\\frac{1}{2}\\cdot\\frac{1}{x} = \\frac{1}{2x}$.",
        "Check with the chain rule: $\\frac{u'}{u} = \\frac{1/(2\\sqrt{x})}{\\sqrt{x}} = \\frac{1}{2x}$. Same answer.",
      ],
      whyWrong: {
        1: "That's only the outer layer, $\\frac{1}{\\sqrt{x}}$. Multiply by the inner derivative $\\frac{1}{2\\sqrt{x}}$.",
        3: "$\\sqrt{x}$ is $x^{1/2}$, so the log property pulls out $\\frac{1}{2}$, not $2$.",
      },
    },
    {
      id: "d-q21",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[\\log_2(x^3+1)\\right] =$",
      choices: [
        "$\\frac{3x^2}{x^3+1}$",
        "$\\frac{3x^2\\ln 2}{x^3+1}$",
        "$\\frac{3x^2}{(x^3+1)\\ln 2}$",
        "$\\frac{1}{(x^3+1)\\ln 2}$",
      ],
      answer: 2,
      hints: [
        "Base-$2$ log with an inside: $\\frac{d}{dx}\\log_a u = \\frac{u'}{u\\ln a}$.",
        "Outer: $\\log_2(\\ )$, which gives $\\frac{1}{(\\ )\\ln 2}$. Inner: $x^3 + 1$.",
      ],
      steps: [
        "Outer layer: $\\frac{1}{(x^3+1)\\ln 2}$.",
        "Times derivative of the inner: $\\frac{d}{dx}(x^3+1) = 3x^2$.",
        "Multiply: $\\frac{3x^2}{(x^3+1)\\ln 2}$.",
      ],
      whyWrong: {
        0: "That's the derivative of $\\ln(x^3+1)$. Base $2$ adds a $\\ln 2$ in the denominator.",
        1: "The $\\ln 2$ goes in the denominator, since $\\log_2 u = \\frac{\\ln u}{\\ln 2}$.",
      },
    },
    {
      id: "d-q22",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[\\log_{10}(5x)\\right] =$",
      choices: [
        "$\\frac{5}{x\\ln 10}$",
        "$\\frac{1}{5x\\ln 10}$",
        "$\\frac{1}{x}$",
        "$\\frac{1}{x\\ln 10}$",
      ],
      answer: 3,
      hints: [
        "Use $\\frac{d}{dx}\\log_a u = \\frac{u'}{u\\ln a}$ with $a = 10$.",
        "Outer: $\\log_{10}(\\ )$. Inner: $5x$, with derivative $5$. Then simplify.",
      ],
      steps: [
        "Outer layer: $\\frac{1}{5x\\ln 10}$.",
        "Times derivative of the inner: $\\frac{d}{dx}5x = 5$.",
        "Multiply: $\\frac{5}{5x\\ln 10}$.",
        "Cancel the $5$: $\\frac{1}{x\\ln 10}$.",
      ],
      whyWrong: {
        0: "The inside $u = 5x$ goes in the denominator too, so the $5$ cancels.",
        1: "Forgot to multiply by the inner derivative, $5$.",
      },
    },

    // ---------- One chain: powers ----------
    {
      id: "d-q23",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[\\sqrt{1+x^2}\\right] =$",
      choices: [
        "$\\frac{1}{2\\sqrt{1+x^2}}$",
        "$\\frac{x}{\\sqrt{1+x^2}}$",
        "$\\frac{2x}{\\sqrt{1+x^2}}$",
        "$\\frac{1}{2\\sqrt{2x}}$",
      ],
      answer: 1,
      hints: [
        "Two layers: a square root outside, $1 + x^2$ inside. $\\frac{d}{dx}\\sqrt{u} = \\frac{u'}{2\\sqrt{u}}$.",
        "Outer: $\\sqrt{(\\ )} = (\\ )^{1/2}$. Inner: $1 + x^2$.",
      ],
      steps: [
        "Outer layer: $\\frac{1}{2}(1+x^2)^{-1/2} = \\frac{1}{2\\sqrt{1+x^2}}$.",
        "Times derivative of the inner: $\\frac{d}{dx}(1+x^2) = 2x$.",
        "Multiply: $\\frac{2x}{2\\sqrt{1+x^2}}$.",
        "Cancel the $2$: $\\frac{x}{\\sqrt{1+x^2}}$.",
      ],
      whyWrong: {
        0: "Forgot the inner derivative, $2x$.",
        2: "You multiplied by $2x$ but dropped the $\\frac{1}{2}$ from the power rule.",
      },
    },
    {
      id: "d-q24",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[(3x^2-1)^{-4}\\right] =$",
      choices: [
        "$-24x(3x^2-1)^{-5}$",
        "$-4(3x^2-1)^{-5}$",
        "$-24x(3x^2-1)^{-3}$",
        "$-4(6x)^{-5}$",
      ],
      answer: 0,
      hints: [
        "Two layers: a power outside, $3x^2 - 1$ inside. $\\frac{d}{dx}u^n = nu^{n-1}\\cdot u'$.",
        "Outer: $(\\ )^{-4}$. Inner: $3x^2 - 1$. Subtracting $1$ from $-4$ gives $-5$.",
      ],
      steps: [
        "Outer layer: $-4(3x^2-1)^{-5}$ (inside left alone).",
        "Times derivative of the inner: $\\frac{d}{dx}(3x^2-1) = 6x$.",
        "Multiply: $-4\\cdot 6x\\cdot(3x^2-1)^{-5} = -24x(3x^2-1)^{-5}$.",
      ],
      whyWrong: {
        1: "Forgot to multiply by the inner derivative, $6x$.",
        2: "The new exponent is $-4 - 1 = -5$, not $-3$.",
      },
    },
    {
      id: "d-q25",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[\\frac{1}{(2x+1)^3}\\right] =$",
      choices: [
        "$-\\frac{3}{(2x+1)^4}$",
        "$\\frac{1}{6(2x+1)^2}$",
        "$-\\frac{6}{(2x+1)^4}$",
        "$-\\frac{6}{(2x+1)^2}$",
      ],
      answer: 2,
      hints: [
        "Rewrite as $(2x+1)^{-3}$ and use the power rule with the chain rule.",
        "Outer: $(\\ )^{-3}$. Inner: $2x + 1$.",
      ],
      steps: [
        "Rewrite: $(2x+1)^{-3}$.",
        "Outer layer: $-3(2x+1)^{-4}$.",
        "Times derivative of the inner: $\\frac{d}{dx}(2x+1) = 2$.",
        "Multiply: $-6(2x+1)^{-4} = -\\frac{6}{(2x+1)^4}$.",
      ],
      whyWrong: {
        0: "Forgot the inner derivative, $2$.",
        1: "You can't differentiate the denominator and flip it. Rewrite with a negative exponent first.",
      },
    },

    // ---------- Inverse trig ----------
    {
      id: "d-q26",
      topic: "3.4",
      prompt: "$\\frac{d}{dx}\\left[\\arctan(3x)\\right] =$",
      choices: [
        "$\\frac{3}{1+3x^2}$",
        "$\\frac{1}{1+9x^2}$",
        "$\\frac{3}{\\sqrt{1-9x^2}}$",
        "$\\frac{3}{1+9x^2}$",
      ],
      answer: 3,
      hints: [
        "Two layers: arctangent outside, $3x$ inside. $\\frac{d}{dx}\\arctan u = \\frac{u'}{1+u^2}$.",
        "Outer: $\\arctan(\\ )$. Inner: $u = 3x$. Square the whole $u$, including the $3$.",
      ],
      steps: [
        "Outer layer: $\\frac{1}{1+u^2} = \\frac{1}{1+(3x)^2} = \\frac{1}{1+9x^2}$.",
        "Times derivative of the inner: $\\frac{d}{dx}3x = 3$.",
        "Multiply: $\\frac{3}{1+9x^2}$.",
      ],
      whyWrong: {
        0: "$(3x)^2 = 9x^2$, not $3x^2$. Square the whole inside.",
        1: "Forgot the inner derivative $3$ on top.",
        2: "That's the arcsine formula. Arctangent has $1 + u^2$ with no square root.",
      },
    },
    {
      id: "d-q27",
      topic: "3.4",
      prompt: "$\\frac{d}{dx}\\left[\\arcsin\\left(\\frac{x}{2}\\right)\\right] =$",
      choices: [
        "$\\frac{1}{\\sqrt{1-\\frac{x^2}{4}}}$",
        "$\\frac{1}{\\sqrt{4-x^2}}$",
        "$\\frac{1}{2\\sqrt{1-x^2}}$",
        "$-\\frac{1}{\\sqrt{4-x^2}}$",
      ],
      answer: 1,
      hints: [
        "Two layers: arcsine outside, $\\frac{x}{2}$ inside. $\\frac{d}{dx}\\arcsin u = \\frac{u'}{\\sqrt{1-u^2}}$.",
        "Outer: $\\arcsin(\\ )$. Inner: $u = \\frac{x}{2}$, $u' = \\frac{1}{2}$. Afterward, pull the $\\frac{1}{4}$ out of the root to simplify.",
      ],
      steps: [
        "Outer layer: $\\frac{1}{\\sqrt{1-(x/2)^2}} = \\frac{1}{\\sqrt{1-\\frac{x^2}{4}}}$.",
        "Times derivative of the inner: $\\frac{1}{2}$.",
        "Multiply: $\\frac{1}{2\\sqrt{1-\\frac{x^2}{4}}}$.",
        "Simplify: $2\\sqrt{1-\\frac{x^2}{4}} = \\sqrt{4}\\sqrt{1-\\frac{x^2}{4}} = \\sqrt{4-x^2}$, so the answer is $\\frac{1}{\\sqrt{4-x^2}}$.",
      ],
      whyWrong: {
        0: "Forgot to multiply by the inner derivative, $\\frac{1}{2}$.",
        2: "You used $x$ instead of $u = \\frac{x}{2}$ inside the formula. The root must contain $1 - u^2$.",
      },
    },
    {
      id: "d-q28",
      topic: "3.4",
      prompt: "$\\frac{d}{dx}\\left[\\arccos(2x)\\right] =$",
      choices: [
        "$-\\frac{2}{\\sqrt{1-4x^2}}$",
        "$\\frac{2}{\\sqrt{1-4x^2}}$",
        "$-\\frac{1}{\\sqrt{1-4x^2}}$",
        "$-\\frac{2}{\\sqrt{1-2x^2}}$",
      ],
      answer: 0,
      hints: [
        "Two layers: arccosine outside, $2x$ inside. $\\frac{d}{dx}\\arccos u = -\\frac{u'}{\\sqrt{1-u^2}}$.",
        "Outer: $\\arccos(\\ )$, which has a minus sign. Inner: $u = 2x$, so $u^2 = 4x^2$.",
      ],
      steps: [
        "Outer layer: $-\\frac{1}{\\sqrt{1-(2x)^2}} = -\\frac{1}{\\sqrt{1-4x^2}}$.",
        "Times derivative of the inner: $\\frac{d}{dx}2x = 2$.",
        "Multiply: $-\\frac{2}{\\sqrt{1-4x^2}}$.",
      ],
      whyWrong: {
        1: "Dropped the minus. Arccosine is a co- function, so its derivative is negative.",
        3: "$(2x)^2 = 4x^2$, not $2x^2$.",
      },
    },
    {
      id: "d-q29",
      topic: "3.4",
      prompt: "$\\frac{d}{dx}\\left[\\arctan(e^x)\\right] =$",
      choices: [
        "$\\frac{1}{1+e^{2x}}$",
        "$\\frac{e^x}{1+e^{x^2}}$",
        "$\\frac{e^x}{1+e^{2x}}$",
        "$\\frac{e^x}{1+e^x}$",
      ],
      answer: 2,
      hints: [
        "Two layers: arctangent outside, $e^x$ inside. $\\frac{d}{dx}\\arctan u = \\frac{u'}{1+u^2}$.",
        "Outer: $\\arctan(\\ )$. Inner: $u = e^x$. Be careful squaring it: $(e^x)^2$ is $e$ to what power?",
      ],
      steps: [
        "Outer layer: $\\frac{1}{1+(e^x)^2}$.",
        "Simplify the square: $(e^x)^2 = e^{2x}$.",
        "Times derivative of the inner: $\\frac{d}{dx}e^x = e^x$.",
        "Multiply: $\\frac{e^x}{1+e^{2x}}$.",
      ],
      whyWrong: {
        0: "Forgot the inner derivative $e^x$ on top.",
        1: "$(e^x)^2 = e^{2x}$ (exponents multiply), not $e^{x^2}$.",
      },
    },
    {
      id: "d-q30",
      topic: "3.4",
      prompt: "$\\frac{d}{dx}\\left[\\arcsin(x^2)\\right] =$",
      choices: [
        "$\\frac{2x}{\\sqrt{1-x^2}}$",
        "$\\frac{1}{\\sqrt{1-x^4}}$",
        "$\\frac{2x}{1+x^4}$",
        "$\\frac{2x}{\\sqrt{1-x^4}}$",
      ],
      answer: 3,
      hints: [
        "Two layers: arcsine outside, $x^2$ inside. $\\frac{d}{dx}\\arcsin u = \\frac{u'}{\\sqrt{1-u^2}}$.",
        "Outer: $\\arcsin(\\ )$. Inner: $u = x^2$, so $u^2 = x^4$.",
      ],
      steps: [
        "Outer layer: $\\frac{1}{\\sqrt{1-(x^2)^2}} = \\frac{1}{\\sqrt{1-x^4}}$.",
        "Times derivative of the inner: $\\frac{d}{dx}x^2 = 2x$.",
        "Multiply: $\\frac{2x}{\\sqrt{1-x^4}}$.",
      ],
      whyWrong: {
        0: "You put $x$ into the formula instead of $u = x^2$. The root needs $1 - (x^2)^2 = 1 - x^4$.",
        1: "Forgot the inner derivative $2x$ on top.",
      },
    },

    // ---------- Evaluate at a point ----------
    {
      id: "d-q31",
      topic: "3.4",
      prompt: "What is the slope of the tangent line to $y = \\arctan(3x)$ at $x = \\frac{1}{3}$?",
      choices: ["$\\frac{1}{2}$", "$\\frac{9}{4}$", "$\\frac{3}{2}$", "$\\frac{27}{10}$"],
      answer: 2,
      hints: [
        "Find $\\frac{dy}{dx}$ with the arctangent chain rule, then plug in $x = \\frac{1}{3}$.",
        "Outer: $\\arctan(\\ )$. Inner: $3x$. At $x = \\frac{1}{3}$, the inside is $3x = 1$.",
      ],
      steps: [
        "Derivative: $y' = \\frac{3}{1+(3x)^2} = \\frac{3}{1+9x^2}$.",
        "At $x = \\frac{1}{3}$: $9x^2 = 9\\cdot\\frac{1}{9} = 1$.",
        "$y' = \\frac{3}{1+1} = \\frac{3}{2}$.",
      ],
      whyWrong: {
        0: "That's $\\frac{1}{1+9x^2}$ at $x = \\frac{1}{3}$. You forgot the factor $3$ from the inside's derivative.",
        1: "That used $1 + 3x^2$. The inside must be squared as a whole: $(3x)^2 = 9x^2$.",
      },
    },
    {
      id: "d-q32",
      topic: "3.1",
      prompt: "If $f(x) = 2^{x^2}$, what is $f'(2)$?",
      choices: ["$64\\ln 2$", "$64$", "$16\\ln 2$", "$32$"],
      answer: 0,
      hints: [
        "Differentiate with $\\frac{d}{dx}a^u = a^u\\ln a\\cdot u'$ first, then plug in $x = 2$.",
        "Outer: $2^{(\\ )}$, which brings $\\ln 2$. Inner: $x^2$, derivative $2x$.",
      ],
      steps: [
        "Derivative: $f'(x) = 2^{x^2}\\ln 2\\cdot 2x$.",
        "At $x = 2$: $2^{x^2} = 2^4 = 16$ and $2x = 4$.",
        "$f'(2) = 16\\cdot\\ln 2\\cdot 4 = 64\\ln 2$.",
      ],
      whyWrong: {
        1: "You left out the $\\ln 2$ from the exponential rule.",
        2: "You forgot to multiply by the inner derivative $2x = 4$.",
        3: "That came from the power rule, $x^2\\cdot 2^{x^2-1}$. The exponent varies, so use $a^u\\ln a\\cdot u'$.",
      },
    },

    // ---------- Product / quotient with chain ----------
    {
      id: "d-q33",
      topic: "2.8",
      prompt: "If $y = x^2e^{-x}$, then $\\frac{dy}{dx} =$",
      choices: ["$-2xe^{-x}$", "$xe^{-x}(2+x)$", "$xe^{-x}(x-2)$", "$xe^{-x}(2-x)$"],
      answer: 3,
      hints: [
        "Product rule, $f'g + fg'$, where the second factor needs its own chain rule.",
        "$f = x^2$, $f' = 2x$. $g = e^{-x}$: outer $e^{(\\ )}$, inner $-x$.",
      ],
      steps: [
        "$f = x^2$, so $f' = 2x$.",
        "$g = e^{-x}$, so $g' = e^{-x}\\cdot(-1) = -e^{-x}$.",
        "$f'g + fg' = 2xe^{-x} - x^2e^{-x}$.",
        "Factor: $xe^{-x}(2 - x)$.",
      ],
      whyWrong: {
        0: "That multiplies the two derivatives, $2x\\cdot(-e^{-x})$. Use $f'g + fg'$.",
        1: "Forgot the inner derivative $-1$ in $\\frac{d}{dx}e^{-x}$, so the second term has the wrong sign.",
      },
    },
    {
      id: "d-q34",
      topic: "2.8",
      prompt: "If $y = x\\arctan x$, then $\\frac{dy}{dx} =$",
      choices: [
        "$\\frac{1}{1+x^2}$",
        "$\\arctan x + \\frac{x}{1+x^2}$",
        "$\\arctan x + \\frac{1}{1+x^2}$",
        "$\\frac{x}{1+x^2}$",
      ],
      answer: 1,
      hints: [
        "This is a product: $x$ times $\\arctan x$. Use $f'g + fg'$.",
        "$f = x$, $f' = 1$. $g = \\arctan x$, $g' = \\frac{1}{1+x^2}$.",
      ],
      steps: [
        "$f' g = 1\\cdot\\arctan x = \\arctan x$.",
        "$f g' = x\\cdot\\frac{1}{1+x^2} = \\frac{x}{1+x^2}$.",
        "Add: $\\arctan x + \\frac{x}{1+x^2}$.",
      ],
      whyWrong: {
        0: "That's $f'\\cdot g'$. The product rule is $f'g + fg'$.",
        2: "In the second term, $g'$ is multiplied by $f = x$, not by $1$.",
      },
    },
    {
      id: "d-q35",
      topic: "2.9",
      prompt: "If $y = \\frac{\\sin x}{1+\\cos x}$, then $\\frac{dy}{dx} =$",
      choices: [
        "$\\frac{1}{1+\\cos x}$",
        "$-\\frac{1}{1+\\cos x}$",
        "$-\\cot x$",
        "$\\frac{\\cos x + \\cos^2 x - \\sin^2 x}{(1+\\cos x)^2}$",
      ],
      answer: 0,
      hints: [
        "Quotient rule: $\\frac{gf' - fg'}{g^2}$. Then use $\\sin^2 x + \\cos^2 x = 1$ to simplify.",
        "Top $f = \\sin x$, $f' = \\cos x$. Bottom $g = 1 + \\cos x$, $g' = -\\sin x$.",
      ],
      steps: [
        "Numerator: $(1+\\cos x)\\cos x - \\sin x(-\\sin x) = \\cos x + \\cos^2 x + \\sin^2 x$.",
        "Use $\\cos^2 x + \\sin^2 x = 1$: numerator $= \\cos x + 1$.",
        "So $y' = \\frac{1+\\cos x}{(1+\\cos x)^2}$.",
        "Cancel one factor: $y' = \\frac{1}{1+\\cos x}$.",
      ],
      whyWrong: {
        1: "The numerator order is flipped. It's bottom times top's derivative first: $g f' - f g'$.",
        3: "Sign slip: $g' = -\\sin x$, so $-f g' = -\\sin x(-\\sin x) = +\\sin^2 x$.",
      },
    },
    {
      id: "d-q36",
      topic: "2.8",
      prompt: "If $y = e^{2x}\\cos(3x)$, then $\\frac{dy}{dx} =$",
      choices: [
        "$-6e^{2x}\\sin(3x)$",
        "$e^{2x}\\left(2\\cos(3x) + 3\\sin(3x)\\right)$",
        "$e^{2x}\\left(2\\cos(3x) - 3\\sin(3x)\\right)$",
        "$e^{2x}\\left(2\\cos(3x) - \\sin(3x)\\right)$",
      ],
      answer: 2,
      hints: [
        "Product rule, and each factor needs its own chain rule.",
        "$f = e^{2x}$: outer $e^{(\\ )}$, inner $2x$. $g = \\cos(3x)$: outer $\\cos(\\ )$, inner $3x$.",
      ],
      steps: [
        "$f' = e^{2x}\\cdot 2 = 2e^{2x}$.",
        "$g' = -\\sin(3x)\\cdot 3 = -3\\sin(3x)$.",
        "$f'g + fg' = 2e^{2x}\\cos(3x) - 3e^{2x}\\sin(3x)$.",
        "Factor: $e^{2x}\\left(2\\cos(3x) - 3\\sin(3x)\\right)$.",
      ],
      whyWrong: {
        1: "Dropped the minus: $\\frac{d}{dx}\\cos(3x) = -3\\sin(3x)$.",
        3: "Forgot the inner derivative $3$ in $\\frac{d}{dx}\\cos(3x)$.",
      },
    },

    // ---------- Three-layer chains ----------
    {
      id: "d-q37",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[\\sin^3(2x)\\right] =$",
      choices: [
        "$3\\sin^2(2x)\\cos(2x)$",
        "$6\\sin^2(2x)\\cos(2x)$",
        "$6\\sin^2(2x)$",
        "$6\\cos^2(2x)$",
      ],
      answer: 1,
      hints: [
        "Three layers: a cube, a sine, and $2x$. Rewrite $\\sin^3(2x)$ as $[\\sin(2x)]^3$.",
        "Outer: $(\\ )^3$. Middle: $\\sin(\\ )$. Inner: $2x$.",
      ],
      steps: [
        "Rewrite: $\\sin^3(2x) = [\\sin(2x)]^3$.",
        "Outer layer (power): $3[\\sin(2x)]^2$.",
        "Times derivative of the middle: $\\cos(2x)$.",
        "Times derivative of the inner: $2$.",
        "Multiply: $6\\sin^2(2x)\\cos(2x)$.",
      ],
      whyWrong: {
        0: "Stopped one layer early: the inner $2x$ contributes a factor of $2$.",
        2: "Skipped the middle layer. The sine's derivative, $\\cos(2x)$, has to be multiplied in.",
        3: "The power rule leaves the inside alone: $3\\sin^2(2x)$, not $\\cos^2(2x)$. The cosine comes in as a separate factor.",
      },
    },
    {
      id: "d-q38",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[\\sin^2(e^{3x})\\right] =$",
      choices: [
        "$2\\sin(e^{3x})\\cos(e^{3x})\\cdot e^{3x}$",
        "$6e^{3x}\\sin(e^{3x})$",
        "$2\\sin(e^{3x})\\cos(e^{3x})$",
        "$6e^{3x}\\sin(e^{3x})\\cos(e^{3x})$",
      ],
      answer: 3,
      hints: [
        "Four layers: a square, a sine, an exponential, and $3x$. One factor per layer.",
        "Outer: $(\\ )^2$. Next: $\\sin(\\ )$. Next: $e^{(\\ )}$. Inner: $3x$.",
      ],
      steps: [
        "Rewrite: $\\sin^2(e^{3x}) = [\\sin(e^{3x})]^2$.",
        "Outer layer (power): $2\\sin(e^{3x})$.",
        "Times derivative of the sine: $\\cos(e^{3x})$.",
        "Times derivative of the exponential: $e^{3x}$.",
        "Times derivative of the inner: $3$.",
        "Multiply: $6e^{3x}\\sin(e^{3x})\\cos(e^{3x})$.",
      ],
      whyWrong: {
        0: "Missed the last layer: $\\frac{d}{dx}e^{3x} = 3e^{3x}$, not $e^{3x}$.",
        1: "Skipped the sine layer. Its derivative $\\cos(e^{3x})$ has to be multiplied in.",
      },
    },
    {
      id: "d-q39",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[\\sqrt{\\tan(2x)}\\right] =$",
      choices: [
        "$\\frac{\\sec^2(2x)}{\\sqrt{\\tan(2x)}}$",
        "$\\frac{\\sec^2(2x)}{2\\sqrt{\\tan(2x)}}$",
        "$\\frac{1}{2\\sqrt{\\tan(2x)}}$",
        "$\\sqrt{2\\sec^2(2x)}$",
      ],
      answer: 0,
      hints: [
        "Three layers: a square root, a tangent, and $2x$.",
        "Outer: $\\sqrt{(\\ )}$. Middle: $\\tan(\\ )$. Inner: $2x$.",
      ],
      steps: [
        "Outer layer (root): $\\frac{1}{2\\sqrt{\\tan(2x)}}$.",
        "Times derivative of the middle: $\\sec^2(2x)$.",
        "Times derivative of the inner: $2$.",
        "Multiply: $\\frac{2\\sec^2(2x)}{2\\sqrt{\\tan(2x)}} = \\frac{\\sec^2(2x)}{\\sqrt{\\tan(2x)}}$.",
      ],
      whyWrong: {
        1: "Missed the innermost layer: $\\frac{d}{dx}2x = 2$, which cancels the $2$ in the denominator.",
        2: "Only the outer layer. Multiply by $\\sec^2(2x)$ and by $2$.",
      },
    },
    {
      id: "d-q40",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[e^{\\cos^2 x}\\right] =$",
      choices: [
        "$2\\cos x\\cdot e^{\\cos^2 x}$",
        "$-2\\sin x\\cos x\\cdot e^{\\cos^2 x}$",
        "$2\\sin x\\cos x\\cdot e^{\\cos^2 x}$",
        "$\\cos^2 x\\cdot e^{\\cos^2 x - 1}$",
      ],
      answer: 1,
      hints: [
        "Three layers: an exponential, a square, and a cosine.",
        "Outer: $e^{(\\ )}$. Middle: $(\\ )^2$. Inner: $\\cos x$.",
      ],
      steps: [
        "Outer layer: $e^{(\\ )}$ is its own derivative, so $e^{\\cos^2 x}$.",
        "Times derivative of the middle (power): $2\\cos x$.",
        "Times derivative of the inner: $-\\sin x$.",
        "Multiply: $-2\\sin x\\cos x\\cdot e^{\\cos^2 x}$.",
      ],
      whyWrong: {
        0: "Missed the innermost layer, $\\frac{d}{dx}\\cos x = -\\sin x$.",
        2: "Sign slip: the derivative of $\\cos x$ is $-\\sin x$.",
      },
    },
    {
      id: "d-q41",
      topic: "3.1",
      prompt: "$\\frac{d}{dx}\\left[\\ln(\\sin(4x))\\right] =$",
      choices: ["$\\cot(4x)$", "$\\frac{4}{\\sin(4x)}$", "$4\\cot(4x)$", "$4\\tan(4x)$"],
      answer: 2,
      hints: [
        "Three layers: a log, a sine, and $4x$.",
        "Outer: $\\ln(\\ )$. Middle: $\\sin(\\ )$. Inner: $4x$.",
      ],
      steps: [
        "Outer layer: $\\frac{1}{\\sin(4x)}$.",
        "Times derivative of the middle: $\\cos(4x)$.",
        "Times derivative of the inner: $4$.",
        "Multiply: $\\frac{4\\cos(4x)}{\\sin(4x)} = 4\\cot(4x)$.",
      ],
      whyWrong: {
        0: "Missed the innermost layer: multiply by $4$.",
        1: "Skipped the sine layer. Its derivative $\\cos(4x)$ belongs on top.",
        3: "$\\frac{\\cos}{\\sin}$ is cotangent, not tangent.",
      },
    },
    {
      id: "d-q42",
      topic: "3.1",
      prompt: "If $f(x) = \\sin^2(3x)$, what is $f'\\left(\\frac{\\pi}{12}\\right)$?",
      choices: ["$1$", "$3\\sqrt{2}$", "$-3$", "$3$"],
      answer: 3,
      hints: [
        "Three layers: a square, a sine, and $3x$. Differentiate first, then plug in.",
        "Outer: $(\\ )^2$. Middle: $\\sin(\\ )$. Inner: $3x$. At $x = \\frac{\\pi}{12}$, the inside is $3x = \\frac{\\pi}{4}$.",
      ],
      steps: [
        "Outer layer: $2\\sin(3x)$. Middle: $\\cos(3x)$. Inner: $3$.",
        "So $f'(x) = 6\\sin(3x)\\cos(3x)$.",
        "At $x = \\frac{\\pi}{12}$: $\\sin\\frac{\\pi}{4} = \\cos\\frac{\\pi}{4} = \\frac{\\sqrt{2}}{2}$.",
        "$f'\\left(\\frac{\\pi}{12}\\right) = 6\\cdot\\frac{\\sqrt{2}}{2}\\cdot\\frac{\\sqrt{2}}{2} = 6\\cdot\\frac{1}{2} = 3$.",
      ],
      whyWrong: {
        0: "Missed the innermost factor $3$ from $\\frac{d}{dx}3x$.",
        1: "Skipped the sine layer: the factor $\\cos(3x)$ is missing.",
      },
    },

    // ---------- Inverse function, log differentiation, second derivative ----------
    {
      id: "d-q43",
      topic: "3.3",
      prompt: "Let $f(x) = x + e^x$ and let $g$ be the inverse of $f$. What is $g'(1)$?",
      choices: ["$\\frac{1}{1+e}$", "$2$", "$\\frac{1}{2}$", "$1+e$"],
      answer: 2,
      hints: [
        "Use $g'(a) = \\frac{1}{f'(g(a))}$. First find $g(1)$: which input makes $f$ equal $1$?",
        "Try $x = 0$ in $f(x) = x + e^x$. Then find $f'(x)$ and evaluate it there.",
      ],
      steps: [
        "Solve $f(b) = 1$: $f(0) = 0 + e^0 = 1$, so $g(1) = 0$.",
        "$f'(x) = 1 + e^x$, so $f'(0) = 1 + 1 = 2$.",
        "$g'(1) = \\frac{1}{f'(0)} = \\frac{1}{2}$.",
      ],
      whyWrong: {
        0: "That's $\\frac{1}{f'(1)}$. You need $f'$ at $g(1) = 0$, not at $1$.",
        1: "That's $f'(0)$ itself. The inverse's slope is the reciprocal.",
      },
    },
    {
      id: "d-q44",
      topic: "3.5",
      prompt: "If $y = x^x$ for $x > 0$, then $\\frac{dy}{dx} =$",
      choices: ["$x^x(\\ln x + 1)$", "$x\\cdot x^{x-1}$", "$x^x\\ln x$", "$\\ln x + 1$"],
      answer: 0,
      hints: [
        "Base and exponent both vary, so neither the power rule nor the $a^x\\ln a$ rule works. Take $\\ln$ of both sides.",
        "$\\ln y = x\\ln x$. Differentiate both sides (left side by the chain rule, right side by the product rule).",
      ],
      steps: [
        "Take $\\ln$: $\\ln y = x\\ln x$.",
        "Differentiate: $\\frac{y'}{y} = 1\\cdot\\ln x + x\\cdot\\frac{1}{x} = \\ln x + 1$.",
        "Multiply by $y$: $y' = x^x(\\ln x + 1)$.",
      ],
      whyWrong: {
        1: "The power rule needs a constant exponent. Here the exponent is $x$.",
        2: "The $a^x\\ln a$ rule needs a constant base. Here the base is $x$.",
        3: "That's $\\frac{y'}{y}$. Multiply both sides by $y = x^x$ to finish.",
      },
    },
    {
      id: "d-q45",
      topic: "3.6",
      prompt: "If $y = e^{x^2}$, then $\\frac{d^2y}{dx^2} =$",
      choices: [
        "$4x^2e^{x^2}$",
        "$2e^{x^2}$",
        "$2e^{x^2} + 2xe^{x^2}$",
        "$(2+4x^2)e^{x^2}$",
      ],
      answer: 3,
      hints: [
        "First derivative by the chain rule. That result is a product, so the second derivative needs the product rule.",
        "$y' = 2x\\,e^{x^2}$. Now use $f'g + fg'$ with $f = 2x$ and $g = e^{x^2}$ (outer $e^{(\\ )}$, inner $x^2$).",
      ],
      steps: [
        "First derivative: $y' = e^{x^2}\\cdot 2x = 2xe^{x^2}$.",
        "Product rule on $2x\\cdot e^{x^2}$: $f' = 2$, $g' = 2xe^{x^2}$.",
        "$y'' = 2\\cdot e^{x^2} + 2x\\cdot 2xe^{x^2} = 2e^{x^2} + 4x^2e^{x^2}$.",
        "Factor: $y'' = (2 + 4x^2)e^{x^2}$.",
      ],
      whyWrong: {
        0: "You only differentiated $e^{x^2}$ and kept $2x$ fixed. $2x$ is a variable factor, so use the product rule.",
        2: "In the second term, $\\frac{d}{dx}e^{x^2}$ is $2xe^{x^2}$, so that term is $2x\\cdot 2xe^{x^2} = 4x^2e^{x^2}$.",
      },
    },
  ],
};
