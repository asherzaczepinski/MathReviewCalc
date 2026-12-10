import type { Unit } from "./types";

export const unit3: Unit = {
  n: 3,
  title: "Differentiation: Composite, Implicit, and Inverse Functions",
  short: "Chain & Implicit",
  blurb:
    "Take derivatives of functions inside functions, curves where $y$ isn't solved for, inverses, and inverse trig, then keep going to second derivatives.",
  topics: [
    {
      id: "3.1",
      title: "The Chain Rule",
      page: 28,
      summary:
        "For a composite function, $\\frac{d}{dx}f(g(x)) = f'(g(x))\\cdot g'(x)$: derivative of the outside (inside left alone) times the derivative of the inside.",
      keyIdeas: [
        "Work from the outside in, one layer at a time, multiplying as you go.",
        "Leibniz form: $\\frac{dy}{dx} = \\frac{dy}{du}\\cdot\\frac{du}{dx}$.",
        "Common forms: $\\frac{d}{dx}u^n = nu^{n-1}u'$, $\\frac{d}{dx}e^u = e^u u'$, $\\frac{d}{dx}\\ln u = \\frac{u'}{u}$, $\\frac{d}{dx}\\sin u = \\cos u \\cdot u'$.",
        "Table questions: $h'(a) = f'(g(a))\\cdot g'(a)$. Find $g(a)$ first, then plug that into $f'$.",
      ],
      trap: "Forgetting to multiply by the derivative of the inside, or evaluating $f'$ at $a$ instead of at $g(a)$.",
      example: {
        prompt: "Differentiate $y = e^{\\sin(3x)}$.",
        steps: [
          "Outside layer is $e^{u}$ with $u = \\sin(3x)$: its derivative is $e^{\\sin(3x)}$.",
          "Next layer: $\\frac{d}{dx}\\sin(3x) = \\cos(3x)\\cdot 3$.",
          "Multiply the layers: $y' = e^{\\sin(3x)}\\cdot\\cos(3x)\\cdot 3$.",
          "Clean up: $y' = 3\\cos(3x)\\,e^{\\sin(3x)}$.",
        ],
      },
    },
    {
      id: "3.2",
      title: "Implicit Differentiation",
      page: 29,
      summary:
        "When $y$ isn't solved for, differentiate both sides with respect to $x$, treating $y$ as a function of $x$: every $y$-term picks up a factor of $\\frac{dy}{dx}$. Then solve for $\\frac{dy}{dx}$.",
      keyIdeas: [
        "$\\frac{d}{dx}[y^2] = 2y\\frac{dy}{dx}$ (chain rule).",
        "$\\frac{d}{dx}[xy] = y + x\\frac{dy}{dx}$ (product rule).",
        "Collect all $\\frac{dy}{dx}$ terms on one side, factor it out, and divide.",
        "The answer usually has both $x$ and $y$; plug in the point to get a slope.",
      ],
      trap: "Treating $xy$ like a constant times something: you need the product rule, $y + xy'$, not just $xy'$ or $y$.",
      example: {
        prompt: "Find the slope of $x^2y + y^3 = 10$ at the point $(3, 1)$.",
        steps: [
          "Differentiate each term: $2xy + x^2y' + 3y^2y' = 0$.",
          "Move non-$y'$ terms over: $y'(x^2 + 3y^2) = -2xy$.",
          "Solve: $y' = \\frac{-2xy}{x^2 + 3y^2}$.",
          "Plug in $(3, 1)$: $y' = \\frac{-6}{9 + 3} = -\\frac{1}{2}$.",
        ],
      },
    },
    {
      id: "3.3",
      title: "Differentiating Inverse Functions",
      page: 30,
      summary:
        "If $g = f^{-1}$, then $g'(a) = \\frac{1}{f'(g(a))}$. The inverse's slope at $(a, b)$ is the reciprocal of $f$'s slope at the reflected point $(b, a)$.",
      keyIdeas: [
        "Step 1: find $b = g(a)$ by solving $f(b) = a$. Step 2: $g'(a) = \\frac{1}{f'(b)}$.",
        "In a table, look for $a$ in the $f(x)$ column, not the $x$ column.",
        "Tangent line to $g$ at $x = a$ goes through $(a, b)$ with slope $\\frac{1}{f'(b)}$.",
      ],
      trap: "Computing $\\frac{1}{f'(a)}$ instead of $\\frac{1}{f'(g(a))}$. You must first find which input of $f$ gives $a$.",
      example: {
        prompt: "Let $f(x) = x^5 + 2x + 1$ and $g = f^{-1}$. Find $g'(4)$.",
        steps: [
          "Solve $f(b) = 4$: try $b = 1$, and $1 + 2 + 1 = 4$. So $g(4) = 1$.",
          "Differentiate $f$: $f'(x) = 5x^4 + 2$, so $f'(1) = 7$.",
          "Apply the rule: $g'(4) = \\frac{1}{f'(1)} = \\frac{1}{7}$.",
        ],
      },
    },
    {
      id: "3.4",
      title: "Differentiating Inverse Trigonometric Functions",
      page: 31,
      summary:
        "Memorize the derivatives of $\\arcsin$, $\\arccos$, and $\\arctan$ (they come from implicit differentiation), then combine them with the chain rule.",
      keyIdeas: [
        "$\\frac{d}{dx}\\arcsin x = \\frac{1}{\\sqrt{1 - x^2}}$ and $\\frac{d}{dx}\\arccos x = -\\frac{1}{\\sqrt{1 - x^2}}$.",
        "$\\frac{d}{dx}\\arctan x = \\frac{1}{1 + x^2}$.",
        "With the chain rule: $\\frac{d}{dx}\\arcsin u = \\frac{u'}{\\sqrt{1 - u^2}}$, $\\frac{d}{dx}\\arctan u = \\frac{u'}{1 + u^2}$.",
      ],
      trap: "Plugging $x$ into the formula instead of the whole inside $u$: $\\frac{d}{dx}\\arctan(3x)$ has $1 + 9x^2$ in the denominator, not $1 + x^2$, and a $3$ on top.",
      example: {
        prompt: "Differentiate $y = \\arcsin(e^x)$.",
        steps: [
          "Inside is $u = e^x$, so $u' = e^x$.",
          "Use $\\frac{d}{dx}\\arcsin u = \\frac{u'}{\\sqrt{1 - u^2}}$.",
          "Square the inside: $u^2 = (e^x)^2 = e^{2x}$.",
          "Result: $y' = \\frac{e^x}{\\sqrt{1 - e^{2x}}}$.",
        ],
      },
    },
    {
      id: "3.5",
      title: "Selecting Procedures for Calculating Derivatives",
      page: 32,
      summary:
        "Most derivatives mix several rules. Find the last operation (sum, product, quotient, or composition) and apply that rule first; simplify with algebra or log properties before differentiating when you can.",
      keyIdeas: [
        "Ask: what's the last thing you'd do to evaluate it? That's the outermost rule.",
        "Log properties turn products and quotients inside a $\\ln$ into sums and differences.",
        "Variable base and variable exponent, like $y = x^x$? Take $\\ln$ of both sides first (logarithmic differentiation).",
      ],
      trap: "Using the power rule or the exponential rule on something like $x^{\\sin x}$. Neither works when both base and exponent vary; use logarithmic differentiation.",
      example: {
        prompt: "Differentiate $y = \\ln\\left(\\frac{(x^2 + 1)^4}{x^3}\\right)$.",
        steps: [
          "Use log properties first: $y = 4\\ln(x^2 + 1) - 3\\ln x$.",
          "Differentiate the first piece with the chain rule: $4\\cdot\\frac{2x}{x^2 + 1} = \\frac{8x}{x^2 + 1}$.",
          "Differentiate the second piece: $3\\cdot\\frac{1}{x} = \\frac{3}{x}$.",
          "Result: $y' = \\frac{8x}{x^2 + 1} - \\frac{3}{x}$.",
        ],
      },
    },
    {
      id: "3.6",
      title: "Calculating Higher-Order Derivatives",
      page: 33,
      summary:
        "The second derivative is the derivative of the first derivative, $f''(x) = \\frac{d^2y}{dx^2}$; it measures how fast the slope is changing. For implicit equations, differentiate $\\frac{dy}{dx}$ implicitly and substitute $\\frac{dy}{dx}$ back in.",
      keyIdeas: [
        "Just differentiate again: $y'' = (y')'$, $y''' = (y'')'$, and so on.",
        "When $y'$ contains $y$, differentiating it creates a new $y'$; replace it with your formula for $y'$.",
        "Simplify using the original equation when possible (it often turns a messy numerator into a constant).",
      ],
      trap: "Treating $y$ as a constant when finding $y''$ implicitly. Every $y$ you differentiate still brings a $\\frac{dy}{dx}$ along.",
      example: {
        prompt: "Find $\\frac{d^2y}{dx^2}$ for $xy = 4$.",
        steps: [
          "First derivative: $y + xy' = 0$, so $y' = -\\frac{y}{x}$.",
          "Quotient rule on $-\\frac{y}{x}$: $y'' = -\\frac{x y' - y}{x^2}$.",
          "Substitute $y' = -\\frac{y}{x}$: $xy' - y = -y - y = -2y$.",
          "So $y'' = -\\frac{-2y}{x^2} = \\frac{2y}{x^2}$.",
        ],
      },
    },
  ],
  questions: [
    // ---------- 3.1 practice ----------
    {
      id: "u3-q1",
      topic: "3.1",
      prompt: "If $y = \\sin^3(2x)$, then $\\frac{dy}{dx} =$",
      choices: [
        "$3\\sin^2(2x)\\cos(2x)$",
        "$6\\cos^2(2x)$",
        "$6\\sin^2(2x)\\cos(2x)$",
        "$6\\sin^2(2x)$",
      ],
      answer: 2,
      hints: [
        "Rewrite as $y = [\\sin(2x)]^3$. There are three layers: a cube, a sine, and $2x$.",
        "Outside layer first: $3[\\sin(2x)]^2$. Now multiply by the derivative of $\\sin(2x)$, which itself needs the chain rule.",
      ],
      steps: [
        "Write $y = [\\sin(2x)]^3$.",
        "Power layer: $3[\\sin(2x)]^2$.",
        "Sine layer: $\\frac{d}{dx}\\sin(2x) = \\cos(2x)\\cdot 2$.",
        "Multiply: $y' = 3\\sin^2(2x)\\cdot 2\\cos(2x) = 6\\sin^2(2x)\\cos(2x)$.",
      ],
      whyWrong: {
        0: "You stopped one layer early: $\\frac{d}{dx}(2x) = 2$ still has to be multiplied in.",
        1: "You swapped $\\sin$ for $\\cos$ inside the power. The power rule comes first and leaves the inside alone: $3\\sin^2(2x)$, then multiply by $\\cos(2x)\\cdot 2$.",
      },
    },
    {
      id: "u3-q2",
      topic: "3.1",
      prompt:
        "The table gives values of $f$, $f'$, $g$, and $g'$. If $h(x) = f(g(x))$, what is $h'(2)$?",
      table: {
        head: ["$x$", "$f(x)$", "$f'(x)$", "$g(x)$", "$g'(x)$"],
        rows: [
          ["$1$", "$3$", "$-2$", "$2$", "$5$"],
          ["$2$", "$4$", "$6$", "$3$", "$-1$"],
          ["$3$", "$1$", "$7$", "$1$", "$4$"],
        ],
      },
      choices: ["$-7$", "$-6$", "$7$", "$28$"],
      answer: 0,
      hints: [
        "Chain rule: $h'(x) = f'(g(x))\\cdot g'(x)$.",
        "Start with the inside: read $g(2)$ from the table. That number is where you evaluate $f'$.",
      ],
      steps: [
        "$h'(2) = f'(g(2))\\cdot g'(2)$.",
        "From the table, $g(2) = 3$ and $g'(2) = -1$.",
        "So $h'(2) = f'(3)\\cdot(-1)$, and $f'(3) = 7$.",
        "$h'(2) = 7\\cdot(-1) = -7$.",
      ],
      whyWrong: {
        1: "That's $f'(2)\\cdot g'(2)$. The outside derivative must be evaluated at $g(2) = 3$, not at $2$.",
        2: "That's just $f'(g(2))$. You forgot to multiply by the inside derivative $g'(2) = -1$.",
      },
    },
    // ---------- 3.2 practice ----------
    {
      id: "u3-q3",
      topic: "3.2",
      prompt: "If $x^2 + xy + y^2 = 7$, then $\\frac{dy}{dx} =$",
      choices: [
        "$-\\frac{x}{y}$",
        "$-\\frac{2x + y}{2y}$",
        "$\\frac{2x + y}{x + 2y}$",
        "$-\\frac{2x + y}{x + 2y}$",
      ],
      answer: 3,
      hints: [
        "Differentiate every term with respect to $x$. The $xy$ term needs the product rule.",
        "You should get $2x + (y + xy') + 2yy' = 0$. Now group the $y'$ terms.",
      ],
      steps: [
        "Differentiate: $2x + y + xy' + 2yy' = 0$.",
        "Move the non-$y'$ terms: $xy' + 2yy' = -2x - y$.",
        "Factor: $y'(x + 2y) = -(2x + y)$.",
        "Solve: $y' = -\\frac{2x + y}{x + 2y}$.",
      ],
      whyWrong: {
        1: "You differentiated $xy$ as just $y$. The product rule gives $y + xy'$, and that $xy'$ belongs in the denominator.",
        2: "Sign slip: when $2x + y$ moves to the other side, it becomes negative.",
      },
    },
    {
      id: "u3-q4",
      topic: "3.2",
      prompt:
        "The point $(2, 2)$ lies on the curve $y^3 + xy = 12$. What is the slope of the tangent line to the curve at that point?",
      choices: ["$-\\frac{1}{6}$", "$-\\frac{1}{7}$", "$\\frac{1}{7}$", "$-7$"],
      answer: 1,
      hints: [
        "Use implicit differentiation. Remember $y^3$ needs a chain rule and $xy$ needs a product rule.",
        "You should get $3y^2y' + y + xy' = 0$. Solve for $y'$, then plug in $x = 2$, $y = 2$.",
      ],
      steps: [
        "Differentiate: $3y^2y' + y + xy' = 0$.",
        "Factor: $y'(3y^2 + x) = -y$, so $y' = \\frac{-y}{3y^2 + x}$.",
        "Plug in $(2, 2)$: $y' = \\frac{-2}{12 + 2} = -\\frac{2}{14}$.",
        "Slope $= -\\frac{1}{7}$.",
      ],
      whyWrong: {
        0: "You dropped the $xy'$ from the product rule on $xy$, leaving $y' = -\\frac{y}{3y^2}$.",
        3: "That's the reciprocal. Double-check which expression ended up in the denominator.",
      },
    },
    // ---------- 3.3 practice ----------
    {
      id: "u3-q5",
      topic: "3.3",
      prompt:
        "Let $f(x) = x^3 + 2x - 1$, and let $g$ be the inverse function of $f$. What is $g'(2)$?",
      choices: ["$\\frac{1}{5}$", "$\\frac{1}{14}$", "$5$", "$14$"],
      answer: 0,
      hints: [
        "Use $g'(a) = \\frac{1}{f'(g(a))}$. You need $g(2)$ first.",
        "$g(2)$ is the $x$-value where $f(x) = 2$. Try small integers in $x^3 + 2x - 1 = 2$.",
      ],
      steps: [
        "Find $g(2)$: solve $x^3 + 2x - 1 = 2$. $x = 1$ works ($1 + 2 - 1 = 2$), so $g(2) = 1$.",
        "$f'(x) = 3x^2 + 2$, so $f'(1) = 5$.",
        "$g'(2) = \\frac{1}{f'(1)} = \\frac{1}{5}$.",
      ],
      whyWrong: {
        1: "That's $\\frac{1}{f'(2)}$. You need $f'$ at $g(2) = 1$, not at $2$.",
        2: "That's $f'(1)$ itself. The inverse's slope is the reciprocal.",
      },
    },
    {
      id: "u3-q6",
      topic: "3.3",
      prompt:
        "The function $f$ is differentiable and one-to-one, with values in the table below. If $g = f^{-1}$, what is $g'(4)$?",
      table: {
        head: ["$x$", "$f(x)$", "$f'(x)$"],
        rows: [
          ["$1$", "$2$", "$5$"],
          ["$2$", "$4$", "$3$"],
          ["$3$", "$7$", "$2$"],
          ["$4$", "$9$", "$6$"],
        ],
      },
      choices: ["$\\frac{1}{6}$", "$\\frac{1}{3}$", "$3$", "$6$"],
      answer: 1,
      hints: [
        "$g'(4) = \\frac{1}{f'(g(4))}$. First figure out $g(4)$.",
        "Look for $4$ in the $f(x)$ column, not the $x$ column. Which $x$ gives $f(x) = 4$?",
      ],
      steps: [
        "$f(2) = 4$, so $g(4) = 2$.",
        "$f'(2) = 3$ from the table.",
        "$g'(4) = \\frac{1}{f'(2)} = \\frac{1}{3}$.",
      ],
      whyWrong: {
        0: "That's $\\frac{1}{f'(4)}$. You looked up $4$ in the $x$ column instead of the $f(x)$ column.",
        2: "That's $f'(2)$. Don't forget to take the reciprocal.",
      },
    },
    // ---------- 3.4 practice ----------
    {
      id: "u3-q7",
      topic: "3.4",
      prompt: "$\\frac{d}{dx}\\arctan(x^2) =$",
      choices: [
        "$\\frac{1}{1 + x^4}$",
        "$\\frac{2x}{1 + x^2}$",
        "$\\frac{2x}{\\sqrt{1 - x^4}}$",
        "$\\frac{2x}{1 + x^4}$",
      ],
      answer: 3,
      hints: [
        "Use $\\frac{d}{dx}\\arctan u = \\frac{u'}{1 + u^2}$.",
        "Here $u = x^2$. What is $u^2$, and what is $u'$?",
      ],
      steps: [
        "Let $u = x^2$, so $u' = 2x$ and $u^2 = x^4$.",
        "$\\frac{d}{dx}\\arctan u = \\frac{u'}{1 + u^2}$.",
        "Result: $\\frac{2x}{1 + x^4}$.",
      ],
      whyWrong: {
        0: "Right denominator, but you forgot to multiply by the inside derivative $2x$.",
        1: "The denominator needs $u^2 = (x^2)^2 = x^4$, not $x^2$.",
      },
    },
    {
      id: "u3-q8",
      topic: "3.4",
      prompt: "If $f(x) = \\arcsin(2x)$, what is $f'\\left(\\frac{1}{4}\\right)$?",
      choices: [
        "$\\frac{2}{\\sqrt{3}}$",
        "$\\frac{8}{\\sqrt{15}}$",
        "$\\frac{4}{\\sqrt{3}}$",
        "$-\\frac{4}{\\sqrt{3}}$",
      ],
      answer: 2,
      hints: [
        "Use $\\frac{d}{dx}\\arcsin u = \\frac{u'}{\\sqrt{1 - u^2}}$ with $u = 2x$.",
        "$f'(x) = \\frac{2}{\\sqrt{1 - 4x^2}}$. Now plug in $x = \\frac{1}{4}$ carefully.",
      ],
      steps: [
        "$f'(x) = \\frac{2}{\\sqrt{1 - (2x)^2}} = \\frac{2}{\\sqrt{1 - 4x^2}}$.",
        "At $x = \\frac{1}{4}$: $4x^2 = 4\\cdot\\frac{1}{16} = \\frac{1}{4}$.",
        "$\\sqrt{1 - \\frac{1}{4}} = \\frac{\\sqrt{3}}{2}$.",
        "$f'\\left(\\frac{1}{4}\\right) = \\frac{2}{\\sqrt{3}/2} = \\frac{4}{\\sqrt{3}}$.",
      ],
      whyWrong: {
        0: "You forgot the chain-rule factor of $2$ from $u = 2x$ in the numerator.",
        1: "You used $1 - x^2$ instead of $1 - (2x)^2$ under the root.",
      },
    },
    // ---------- 3.5 practice ----------
    {
      id: "u3-q9",
      topic: "3.5",
      prompt: "If $y = x^{\\sin x}$ for $x > 0$, then $\\frac{dy}{dx} =$",
      choices: [
        "$\\sin x\\cdot x^{\\sin x - 1}$",
        "$x^{\\sin x}\\left(\\cos x\\ln x + \\frac{\\sin x}{x}\\right)$",
        "$x^{\\sin x}\\cos x\\ln x$",
        "$\\cos x\\cdot x^{\\sin x - 1}$",
      ],
      answer: 1,
      hints: [
        "Both the base and the exponent change with $x$, so neither the power rule nor the exponential rule applies. Try logarithmic differentiation.",
        "Take $\\ln$ of both sides: $\\ln y = \\sin x \\cdot \\ln x$. Now differentiate both sides (product rule on the right).",
      ],
      steps: [
        "$\\ln y = \\sin x\\ln x$.",
        "Differentiate: $\\frac{y'}{y} = \\cos x\\ln x + \\sin x\\cdot\\frac{1}{x}$.",
        "Multiply by $y$: $y' = y\\left(\\cos x\\ln x + \\frac{\\sin x}{x}\\right)$.",
        "Substitute $y = x^{\\sin x}$: $y' = x^{\\sin x}\\left(\\cos x\\ln x + \\frac{\\sin x}{x}\\right)$.",
      ],
      whyWrong: {
        0: "That's the power rule, which only works when the exponent is a constant.",
        2: "That treats the base as constant (exponential rule). It's only half of the product rule on $\\sin x\\ln x$.",
      },
    },
    {
      id: "u3-q10",
      topic: "3.5",
      prompt: "If $y = x^2e^{-3x}$, then $\\frac{dy}{dx} =$",
      choices: [
        "$-6xe^{-3x}$",
        "$xe^{-3x}(2 - x)$",
        "$xe^{-3x}(2 + 3x)$",
        "$xe^{-3x}(2 - 3x)$",
      ],
      answer: 3,
      hints: [
        "The last operation is multiplication, so start with the product rule. The $e^{-3x}$ factor will need the chain rule.",
        "$\\frac{d}{dx}x^2 = 2x$ and $\\frac{d}{dx}e^{-3x} = -3e^{-3x}$. Put them into $u'v + uv'$.",
      ],
      steps: [
        "Product rule: $y' = (x^2)'e^{-3x} + x^2(e^{-3x})'$.",
        "$= 2xe^{-3x} + x^2(-3e^{-3x})$.",
        "$= 2xe^{-3x} - 3x^2e^{-3x}$.",
        "Factor: $y' = xe^{-3x}(2 - 3x)$.",
      ],
      whyWrong: {
        0: "That's the product of the two derivatives. The derivative of a product isn't the product of the derivatives.",
        1: "You forgot the chain-rule factor $-3$ when differentiating $e^{-3x}$.",
      },
    },
    // ---------- 3.6 practice ----------
    {
      id: "u3-q11",
      topic: "3.6",
      prompt: "If $f(x) = xe^{2x}$, then $f''(x) =$",
      choices: [
        "$4e^{2x}(1 + x)$",
        "$2e^{2x}(1 + 2x)$",
        "$4xe^{2x}$",
        "$e^{2x}(1 + 2x)$",
      ],
      answer: 0,
      hints: [
        "Find $f'(x)$ with the product rule first, then differentiate again.",
        "$f'(x) = e^{2x} + 2xe^{2x}$. The second term is itself a product, so it needs the product rule too.",
      ],
      steps: [
        "$f'(x) = 1\\cdot e^{2x} + x\\cdot 2e^{2x} = e^{2x} + 2xe^{2x}$.",
        "Differentiate $e^{2x}$: $2e^{2x}$.",
        "Differentiate $2xe^{2x}$ (product rule): $2e^{2x} + 4xe^{2x}$.",
        "Add: $f''(x) = 4e^{2x} + 4xe^{2x} = 4e^{2x}(1 + x)$.",
      ],
      whyWrong: {
        1: "You differentiated $2xe^{2x}$ as just $4xe^{2x}$, skipping the product rule on that term.",
        3: "That's $f'(x)$. You need to differentiate one more time.",
      },
    },
    {
      id: "u3-q12",
      topic: "3.6",
      prompt: "If $y^2 = 4x$, then $\\frac{d^2y}{dx^2} =$",
      choices: [
        "$-\\frac{2}{y^2}$",
        "$\\frac{4}{y^3}$",
        "$-\\frac{4}{y^3}$",
        "$0$",
      ],
      answer: 2,
      hints: [
        "First find $\\frac{dy}{dx}$ implicitly. Then differentiate that result, remembering $y$ is a function of $x$.",
        "$y' = \\frac{2}{y} = 2y^{-1}$. Differentiating gives $-2y^{-2}\\cdot y'$; now substitute for $y'$.",
      ],
      steps: [
        "Differentiate: $2yy' = 4$, so $y' = \\frac{2}{y}$.",
        "Differentiate again: $y'' = -\\frac{2}{y^2}\\cdot y'$.",
        "Substitute $y' = \\frac{2}{y}$: $y'' = -\\frac{2}{y^2}\\cdot\\frac{2}{y}$.",
        "$y'' = -\\frac{4}{y^3}$.",
      ],
      whyWrong: {
        0: "You forgot the chain rule: differentiating $\\frac{2}{y}$ brings out a factor of $y'$, which you then substitute.",
        3: "The numerator is constant, but $y$ in the denominator still depends on $x$, so the derivative isn't $0$.",
      },
    },
    // ---------- Diagnostic ----------
    {
      id: "u3-q13",
      topic: "3.1",
      diagnostic: true,
      prompt:
        "The table gives values of a differentiable function $f$ and its derivative. If $k(x) = f(x^2)$, what is $k'(2)$?",
      table: {
        head: ["$x$", "$f(x)$", "$f'(x)$"],
        rows: [
          ["$2$", "$5$", "$-1$"],
          ["$4$", "$7$", "$3$"],
        ],
      },
      choices: ["$3$", "$12$", "$-4$", "$6$"],
      answer: 1,
      hints: [
        "This is a composition with inside function $x^2$. Use the chain rule.",
        "$k'(x) = f'(x^2)\\cdot 2x$. At $x = 2$, the inside is $2^2 = 4$.",
      ],
      steps: [
        "Chain rule: $k'(x) = f'(x^2)\\cdot 2x$.",
        "At $x = 2$: $k'(2) = f'(4)\\cdot 4$.",
        "From the table, $f'(4) = 3$.",
        "$k'(2) = 3\\cdot 4 = 12$.",
      ],
      whyWrong: {
        0: "That's just $f'(4)$. You forgot to multiply by the inside derivative, $2x = 4$.",
        2: "That's $f'(2)\\cdot 4$. The outside derivative must be evaluated at the inside value $x^2 = 4$.",
      },
    },
    {
      id: "u3-q14",
      topic: "3.2",
      diagnostic: true,
      prompt:
        "The point $(1, 2)$ lies on the curve $x^2 - 3xy + y^2 = -1$. Which is an equation of the line tangent to the curve at that point?",
      choices: ["$y = x + 1$", "$y = -4x + 6$", "$y = -2x + 4$", "$y = 4x - 2$"],
      answer: 3,
      hints: [
        "Use implicit differentiation to find $\\frac{dy}{dx}$, and use the product rule on $3xy$.",
        "You should get $2x - 3y - 3xy' + 2yy' = 0$. Plug in $x = 1$, $y = 2$ before solving to keep it simple.",
      ],
      steps: [
        "Differentiate: $2x - (3y + 3xy') + 2yy' = 0$.",
        "Plug in $(1, 2)$: $2 - 6 - 3y' + 4y' = 0$.",
        "Simplify: $-4 + y' = 0$, so $y' = 4$.",
        "Tangent line: $y - 2 = 4(x - 1)$, i.e. $y = 4x - 2$.",
      ],
      whyWrong: {
        0: "You differentiated $3xy$ as just $3y$, dropping the $3xy'$ term. That gives slope $1$.",
        1: "Sign slip: the slope is $+4$. Watch the minus sign in front of the whole product rule.",
      },
    },
    {
      id: "u3-q15",
      topic: "3.3",
      diagnostic: true,
      prompt:
        "Let $f(x) = e^{2x} + x$, and let $g$ be the inverse function of $f$. Which is an equation of the line tangent to the graph of $g$ at $x = 1$?",
      choices: [
        "$y = \\frac{1}{3}(x - 1)$",
        "$y = 3(x - 1)$",
        "$y = \\frac{1}{3}x + 1$",
        "$y = \\frac{1}{2e^2 + 1}(x - 1)$",
      ],
      answer: 0,
      hints: [
        "You need the point $(1, g(1))$ and the slope $g'(1) = \\frac{1}{f'(g(1))}$.",
        "Find $g(1)$ by solving $e^{2x} + x = 1$. Try $x = 0$.",
      ],
      steps: [
        "$f(0) = e^0 + 0 = 1$, so $g(1) = 0$. The point is $(1, 0)$.",
        "$f'(x) = 2e^{2x} + 1$, so $f'(0) = 3$.",
        "$g'(1) = \\frac{1}{f'(0)} = \\frac{1}{3}$.",
        "Tangent line: $y - 0 = \\frac{1}{3}(x - 1)$, i.e. $y = \\frac{1}{3}(x - 1)$.",
      ],
      whyWrong: {
        1: "$3$ is $f'(0)$, the slope of $f$. The inverse's slope is the reciprocal.",
        3: "That uses $\\frac{1}{f'(1)}$. You need $f'$ at $g(1) = 0$, not at $1$.",
      },
    },
    {
      id: "u3-q16",
      topic: "3.6",
      diagnostic: true,
      prompt:
        "The point $(5, 4)$ lies on the curve $x^2 - y^2 = 9$. What is the value of $\\frac{d^2y}{dx^2}$ at that point?",
      choices: [
        "$\\frac{9}{64}$",
        "$\\frac{1}{4}$",
        "$-\\frac{9}{64}$",
        "$-\\frac{1}{16}$",
      ],
      answer: 2,
      hints: [
        "Find $\\frac{dy}{dx}$ implicitly first. Then differentiate it with the quotient rule, remembering $y$ depends on $x$.",
        "$y' = \\frac{x}{y}$, so $y'' = \\frac{y - xy'}{y^2}$. Substitute $y' = \\frac{x}{y}$ (or its value $\\frac{5}{4}$ at the point).",
      ],
      steps: [
        "Differentiate: $2x - 2yy' = 0$, so $y' = \\frac{x}{y}$. At $(5, 4)$, $y' = \\frac{5}{4}$.",
        "Quotient rule: $y'' = \\frac{y\\cdot 1 - x\\cdot y'}{y^2}$.",
        "Plug in: $y'' = \\frac{4 - 5\\cdot\\frac{5}{4}}{16} = \\frac{-\\frac{9}{4}}{16}$.",
        "$y'' = -\\frac{9}{64}$.",
      ],
      whyWrong: {
        0: "Sign slip in the quotient rule: it's (bottom)(top)' minus (top)(bottom)', so the numerator is $y - xy'$.",
        1: "You treated $y$ as a constant when differentiating $\\frac{x}{y}$. The $y$ in the bottom also changes, which brings in $y'$.",
      },
    },
  ],
};
