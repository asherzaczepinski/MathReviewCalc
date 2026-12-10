import type { Unit } from "./types";

export const unit4: Unit = {
  n: 4,
  title: "Contextual Applications of Differentiation",
  short: "Applied Rates",
  blurb:
    "Put derivatives to work in the real world: interpreting rates with units, particle motion, related rates, tangent-line approximations, and L'Hospital's Rule.",
  topics: [
    {
      id: "4.1",
      title: "Interpreting the Meaning of the Derivative in Context",
      page: 34,
      summary:
        "$f'(a)$ is how fast the quantity $f$ is changing at the instant $x = a$, measured in units of $f$ per unit of $x$. A full interpretation names the quantity, the moment, the direction, and the rate with units.",
      keyIdeas: [
        "Template: \"At [$x = a$ with units], [the quantity] is [increasing/decreasing] at a rate of [$|f'(a)|$] [units of $f$ per unit of $x$].\"",
        "The sign of $f'(a)$ tells the direction: positive means increasing, negative means decreasing.",
        "Units of $f'$ are (units of $f$) / (units of $x$), e.g. gallons per minute.",
      ],
      trap:
        "Describing the value instead of the rate. $V'(5) = -3$ does NOT mean there are 3 gallons in the tank; it means the amount is dropping by 3 gallons per minute at that instant.",
      example: {
        prompt:
          "$V(t)$ is the volume of water in a tank, in gallons, $t$ minutes after it starts draining. Interpret $V'(5) = -3$.",
        steps: [
          "Units of $V'$: gallons per minute.",
          "The sign is negative, so the volume is decreasing.",
          "Size of the rate: $|V'(5)| = 3$.",
          "Answer: At $t = 5$ minutes, the volume of water in the tank is decreasing at a rate of 3 gallons per minute.",
        ],
      },
    },
    {
      id: "4.2",
      title: "Straight-Line Motion: Connecting Position, Velocity, and Acceleration",
      page: 35,
      summary:
        "Velocity is $v(t) = s'(t)$, acceleration is $a(t) = v'(t) = s''(t)$, and speed is $|v(t)|$. The sign of $v$ gives the direction of motion; comparing the signs of $v$ and $a$ tells you if the particle is speeding up or slowing down.",
      keyIdeas: [
        "At rest when $v = 0$; moving right (or up) when $v > 0$, left (or down) when $v < 0$.",
        "Speeding up when $v$ and $a$ have the same sign; slowing down when they have opposite signs.",
        "Total distance: find where $v$ changes sign, then add $|\\Delta s|$ over each piece.",
      ],
      trap:
        "Thinking \"$a > 0$ means speeding up.\" If $v < 0$ and $a > 0$, the particle is actually slowing down. Always compare the signs of $v$ AND $a$.",
      example: {
        prompt:
          "A particle moves with $s(t) = t^3 - 6t^2 + 9t$ for $t \\ge 0$. When is it at rest, when does it move left, and when is it speeding up?",
        steps: [
          "$v(t) = 3t^2 - 12t + 9 = 3(t-1)(t-3)$ and $a(t) = 6t - 12$.",
          "At rest: $v = 0$ at $t = 1$ and $t = 3$.",
          "$v < 0$ on $(1, 3)$, so the particle moves left on $(1, 3)$.",
          "$a < 0$ for $t < 2$ and $a > 0$ for $t > 2$.",
          "Same signs on $(1, 2)$ (both negative) and $(3, \\infty)$ (both positive).",
          "Speeding up on $(1, 2)$ and $(3, \\infty)$.",
        ],
      },
    },
    {
      id: "4.3",
      title: "Rates of Change in Applied Contexts Other Than Motion",
      page: 36,
      summary:
        "Derivatives measure rates in any setting: population, cost, temperature, volume, area. Differentiate, plug in the given input, and report the answer with units.",
      keyIdeas: [
        "Same recipe every time: find $f'$, evaluate at the given input, attach units.",
        "Positive rate means the quantity is increasing; negative means decreasing.",
        "Watch the chain rule on inside functions like $\\sin\\left(\\frac{\\pi t}{12}\\right)$ or $e^{0.03t}$.",
      ],
      trap:
        "Forgetting the chain rule on the inside function, e.g. writing the derivative of $\\sin\\left(\\frac{\\pi t}{12}\\right)$ as $\\cos\\left(\\frac{\\pi t}{12}\\right)$ and losing the factor $\\frac{\\pi}{12}$.",
      example: {
        prompt:
          "Water temperature is $W(t) = 60 + 20\\sin\\left(\\frac{\\pi t}{12}\\right)$ degrees Fahrenheit, $t$ in hours. Is the water warming or cooling at $t = 15$, and how fast?",
        steps: [
          "Chain rule: $W'(t) = 20 \\cdot \\frac{\\pi}{12}\\cos\\left(\\frac{\\pi t}{12}\\right) = \\frac{5\\pi}{3}\\cos\\left(\\frac{\\pi t}{12}\\right)$.",
          "$W'(15) = \\frac{5\\pi}{3}\\cos\\left(\\frac{5\\pi}{4}\\right) = \\frac{5\\pi}{3}\\left(-\\frac{\\sqrt{2}}{2}\\right) = -\\frac{5\\pi\\sqrt{2}}{6}$.",
          "$W'(15) \\approx -3.70 < 0$.",
          "The water is cooling at about $3.70$ degrees Fahrenheit per hour.",
        ],
      },
    },
    {
      id: "4.4",
      title: "Introduction to Related Rates",
      page: 37,
      summary:
        "When quantities linked by an equation change over time, their rates are linked too. Differentiate the equation with respect to $t$, treating every variable as a function of $t$.",
      keyIdeas: [
        "Every variable gets its own rate: $\\frac{d}{dt}\\left[r^3\\right] = 3r^2\\frac{dr}{dt}$.",
        "Use the product rule when two changing variables are multiplied, e.g. $\\frac{d}{dt}[xy] = x\\frac{dy}{dt} + y\\frac{dx}{dt}$.",
        "Substitute numbers only AFTER differentiating.",
      ],
      trap:
        "Plugging in the given value (like $r = 10$) before differentiating. That turns a changing quantity into a constant and makes its derivative 0.",
      example: {
        prompt:
          "A spherical balloon's radius grows at $0.5$ cm/s. How fast is the volume increasing when $r = 10$ cm?",
        steps: [
          "Equation: $V = \\frac{4}{3}\\pi r^3$.",
          "Differentiate with respect to $t$: $\\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}$.",
          "Substitute $r = 10$, $\\frac{dr}{dt} = 0.5$: $\\frac{dV}{dt} = 4\\pi(100)(0.5)$.",
          "$\\frac{dV}{dt} = 200\\pi$ cm$^3$/s.",
        ],
      },
    },
    {
      id: "4.5",
      title: "Solving Related Rates Problems",
      page: 38,
      summary:
        "Draw and label, list the known rates and the one you want, write an equation linking the variables, eliminate any variable whose rate you don't know, differentiate with respect to $t$, then substitute and solve with units.",
      keyIdeas: [
        "Common equations: Pythagorean theorem (ladders, distances), similar triangles (cones, shadows), volume formulas.",
        "In cone problems, use similar triangles to write $r$ in terms of $h$ BEFORE differentiating.",
        "Use the given snapshot (e.g. the Pythagorean theorem) to find any missing variable values at that instant.",
        "A quantity that is decreasing has a negative rate; state the final answer in words with units.",
      ],
      trap:
        "Treating a changing quantity (like the water's radius in a cone) as a constant. Eliminate it with similar triangles first, then differentiate.",
      example: {
        prompt:
          "A 13-ft ladder leans against a vertical wall. The bottom slides away from the wall at 2 ft/s. How fast is the top sliding down when the bottom is 5 ft from the wall?",
        steps: [
          "Let $x$ = distance from wall to bottom, $y$ = height of top: $x^2 + y^2 = 169$.",
          "When $x = 5$: $y = \\sqrt{169 - 25} = 12$.",
          "Differentiate: $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0$.",
          "Substitute: $2(5)(2) + 2(12)\\frac{dy}{dt} = 0 \\Rightarrow \\frac{dy}{dt} = -\\frac{5}{6}$.",
          "The top slides down at $\\frac{5}{6}$ ft/s.",
        ],
      },
    },
    {
      id: "4.6",
      title: "Approximating Values of a Function Using Local Linearity and Linearization",
      page: 39,
      summary:
        "Near $x = a$, a differentiable function looks like its tangent line, so $f(x) \\approx L(x) = f(a) + f'(a)(x - a)$. Concavity tells you whether the estimate is too low or too high.",
      keyIdeas: [
        "Linearization: $L(x) = f(a) + f'(a)(x - a)$, using a nearby $a$ where values are easy.",
        "Concave up ($f'' > 0$): tangent line lies below the curve, so $L$ is an underestimate.",
        "Concave down ($f'' < 0$): tangent line lies above the curve, so $L$ is an overestimate.",
      ],
      trap:
        "Mixing up the concavity rule. Picture $y = x^2$ (concave up): its tangent lines sit below the curve, so they underestimate.",
      example: {
        prompt:
          "Use a linear approximation to estimate $\\sqrt{4.1}$. Is it an over- or underestimate?",
        steps: [
          "Let $f(x) = \\sqrt{x}$ and $a = 4$: $f(4) = 2$.",
          "$f'(x) = \\frac{1}{2\\sqrt{x}}$, so $f'(4) = \\frac{1}{4}$.",
          "$L(4.1) = 2 + \\frac{1}{4}(0.1) = 2.025$.",
          "$f''(x) = -\\frac{1}{4}x^{-3/2} < 0$, so $f$ is concave down.",
          "Concave down means the tangent line is above the curve: $2.025$ is an overestimate.",
        ],
      },
    },
    {
      id: "4.7",
      title: "Using L'Hospital's Rule for Determining Limits of Indeterminate Forms",
      page: 40,
      summary:
        "If $\\lim \\frac{f(x)}{g(x)}$ has the form $\\frac{0}{0}$ or $\\frac{\\pm\\infty}{\\pm\\infty}$, then it equals $\\lim \\frac{f'(x)}{g'(x)}$ (if that limit exists). Differentiate the top and bottom separately; this is not the quotient rule.",
      keyIdeas: [
        "Always check (and on the FRQ, show) that the form is $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$ before applying it.",
        "You may need to apply it more than once; recheck the form each time.",
        "Rewrite other forms first: $0 \\cdot \\infty$ becomes a fraction; for $1^\\infty$, $0^0$, $\\infty^0$, take $\\ln$, find that limit, then exponentiate.",
      ],
      trap:
        "Using the quotient rule on $\\frac{f}{g}$. L'Hospital's Rule differentiates the numerator and denominator separately: $\\frac{f'}{g'}$.",
      example: {
        prompt: "Evaluate $\\displaystyle\\lim_{x \\to 0} \\frac{e^{2x} - 1}{\\sin x}$.",
        steps: [
          "Plug in: $\\frac{e^0 - 1}{\\sin 0} = \\frac{0}{0}$, indeterminate.",
          "Differentiate top and bottom separately: $\\lim_{x \\to 0} \\frac{2e^{2x}}{\\cos x}$.",
          "Plug in: $\\frac{2e^0}{\\cos 0} = \\frac{2}{1} = 2$.",
        ],
      },
    },
  ],
  questions: [
    // ---------- 4.1 ----------
    {
      id: "u4-q1",
      topic: "4.1",
      prompt:
        "$H(t)$ is the height of a tree, in feet, $t$ years after it was planted. What is the best interpretation of $H'(4) = 1.5$?",
      choices: [
        "At $t = 4$ years, the tree is $1.5$ feet tall.",
        "At $t = 4$ years, the tree's height is increasing at a rate of $1.5$ feet per year.",
        "Over the first 4 years, the tree grew an average of $1.5$ feet per year.",
        "At $t = 4$ years, the tree's height is increasing at a rate of $1.5$ years per foot.",
      ],
      answer: 1,
      hints: [
        "A derivative is a rate of change at one instant, not a value of the function.",
        "Units of $H'$ are (units of $H$) per (units of $t$). What are those here, and what does the positive sign tell you?",
      ],
      steps: [
        "$H'(4)$ is the instantaneous rate of change of height at $t = 4$.",
        "Units: feet per year.",
        "$H'(4) = 1.5 > 0$, so the height is increasing.",
        "At $t = 4$ years, the tree's height is increasing at $1.5$ feet per year.",
      ],
      whyWrong: {
        0: "That would be $H(4) = 1.5$. The prime means a rate, not the height itself.",
        2: "That describes the average rate over $[0, 4]$. The derivative is an instantaneous rate at $t = 4$.",
      },
    },
    {
      id: "u4-q2",
      topic: "4.1",
      prompt:
        "$A(w)$ is the number of gallons of paint needed to cover a wall that is $w$ meters wide. What are the units of $A'(w)$, and what does $A'(3) = 0.8$ mean?",
      choices: [
        "Meters per gallon; when the wall is 3 meters wide, each extra gallon covers about $0.8$ more meters of width.",
        "Gallons; a wall 3 meters wide needs $0.8$ gallons of paint.",
        "Gallons per meter; when the wall is 3 meters wide, each additional meter of width needs about $0.8$ more gallons.",
        "Gallons per meter; for walls between 0 and 3 meters wide, paint needed grows by $0.8$ gallons per meter on average.",
      ],
      answer: 2,
      hints: [
        "Units of a derivative are (output units) divided by (input units).",
        "The output here is gallons and the input is meters. Then remember the derivative is an instantaneous rate at $w = 3$, not an average.",
      ],
      steps: [
        "Output units: gallons. Input units: meters.",
        "So $A'(w)$ is in gallons per meter.",
        "$A'(3) = 0.8 > 0$: at a width of 3 m, paint needed is increasing at $0.8$ gallons per meter.",
        "In other words, one more meter of width needs about $0.8$ more gallons.",
      ],
      whyWrong: {
        0: "The units are flipped. The derivative is output per input: gallons per meter.",
        3: "That describes an average rate over an interval. $A'(3)$ is the rate at the instant $w = 3$.",
      },
    },
    // ---------- 4.2 ----------
    {
      id: "u4-q3",
      topic: "4.2",
      prompt:
        "A particle moves along a line with position $s(t) = t^3 - 9t^2 + 24t$ for $t \\ge 0$. On which interval(s) is the particle speeding up?",
      choices: [
        "$(3, \\infty)$ only",
        "$(0, 2)$ and $(4, \\infty)$",
        "$(2, 4)$ only",
        "$(2, 3)$ and $(4, \\infty)$",
      ],
      answer: 3,
      hints: [
        "Speeding up means velocity and acceleration have the same sign.",
        "Find $v(t) = s'(t)$ and $a(t) = v'(t)$, factor $v$, and make a sign chart for both using the points $t = 2$, $3$, $4$.",
      ],
      steps: [
        "$v(t) = 3t^2 - 18t + 24 = 3(t-2)(t-4)$.",
        "$a(t) = 6t - 18 = 6(t - 3)$.",
        "$v > 0$ on $(0, 2)$, $v < 0$ on $(2, 4)$, $v > 0$ on $(4, \\infty)$.",
        "$a < 0$ on $(0, 3)$, $a > 0$ on $(3, \\infty)$.",
        "Same signs: $(2, 3)$ (both negative) and $(4, \\infty)$ (both positive).",
        "Speeding up on $(2, 3)$ and $(4, \\infty)$.",
      ],
      whyWrong: {
        0: "Positive acceleration alone doesn't mean speeding up. On $(3, 4)$, $v < 0$ and $a > 0$, so it is slowing down.",
        2: "$(2, 4)$ is where the particle moves left ($v < 0$), not where it speeds up.",
      },
    },
    {
      id: "u4-q4",
      topic: "4.2",
      prompt:
        "A particle's velocity is $v(t) = t^2 - 6t + 5$ for $t \\ge 0$. What is the particle's acceleration at the instant it is at rest for the second time?",
      choices: ["$4$", "$-4$", "$0$", "$5$"],
      answer: 0,
      hints: [
        "\"At rest\" means $v(t) = 0$. Acceleration is $v'(t)$.",
        "Factor $v(t) = (t-1)(t-5)$ to find the two rest times, then plug the later one into $a(t) = 2t - 6$.",
      ],
      steps: [
        "$v(t) = (t - 1)(t - 5) = 0 \\Rightarrow t = 1$ or $t = 5$.",
        "Second time at rest: $t = 5$.",
        "$a(t) = v'(t) = 2t - 6$.",
        "$a(5) = 10 - 6 = 4$.",
      ],
      whyWrong: {
        1: "That's $a(1)$, the acceleration at the FIRST time the particle is at rest.",
        2: "Velocity is 0 when the particle is at rest, but acceleration usually isn't.",
      },
    },
    // ---------- 4.3 ----------
    {
      id: "u4-q5",
      topic: "4.3",
      prompt:
        "The cost, in dollars, of producing $x$ units of a product is $C(x) = 0.02x^2 + 5x + 300$. Find $C'(100)$ and choose the correct interpretation.",
      choices: [
        "$1000$ dollars: the total cost of producing 100 units.",
        "$4$ dollars per unit: producing one more unit costs about 4 dollars.",
        "$9$ dollars per unit: after 100 units, cost is increasing at 9 dollars per unit, so the 101st unit costs about 9 dollars.",
        "$10$ dollars per unit: the average cost of each of the first 100 units.",
      ],
      answer: 2,
      hints: [
        "Differentiate $C(x)$ term by term with the power rule, then plug in $x = 100$.",
        "$C'(x) = 0.04x + 5$. Don't drop the constant $5$, and remember $C'$ is a rate (dollars per unit).",
      ],
      steps: [
        "$C'(x) = 0.04x + 5$.",
        "$C'(100) = 0.04(100) + 5 = 4 + 5 = 9$.",
        "Units: dollars per unit.",
        "When 100 units have been made, cost is increasing at 9 dollars per unit, so the next unit costs about 9 dollars.",
      ],
      whyWrong: {
        0: "That's $C(100)$, the total cost, not the rate $C'(100)$.",
        3: "That's the average cost $\\frac{C(100)}{100}$, not the instantaneous rate.",
      },
    },
    {
      id: "u4-q6",
      topic: "4.3",
      prompt:
        "The depth of water in a harbor is $D(t) = 8 + 3\\cos\\left(\\frac{\\pi t}{6}\\right)$ meters, $t$ hours after midnight. At $t = 2$, is the water rising or falling, and how fast?",
      choices: [
        "Rising at $\\frac{\\pi\\sqrt{3}}{4}$ meters per hour",
        "Falling at $\\frac{\\pi\\sqrt{3}}{4}$ meters per hour",
        "Falling at $\\frac{3\\sqrt{3}}{2}$ meters per hour",
        "Falling at $\\frac{\\pi}{4}$ meters per hour",
      ],
      answer: 1,
      hints: [
        "Find $D'(t)$ using the chain rule on $\\cos\\left(\\frac{\\pi t}{6}\\right)$; its sign at $t = 2$ tells you rising or falling.",
        "$D'(t) = -3 \\cdot \\frac{\\pi}{6}\\sin\\left(\\frac{\\pi t}{6}\\right)$. Now evaluate at $t = 2$ using $\\sin\\left(\\frac{\\pi}{3}\\right) = \\frac{\\sqrt{3}}{2}$.",
      ],
      steps: [
        "$D'(t) = -3 \\cdot \\frac{\\pi}{6}\\sin\\left(\\frac{\\pi t}{6}\\right) = -\\frac{\\pi}{2}\\sin\\left(\\frac{\\pi t}{6}\\right)$.",
        "$D'(2) = -\\frac{\\pi}{2}\\sin\\left(\\frac{\\pi}{3}\\right) = -\\frac{\\pi}{2} \\cdot \\frac{\\sqrt{3}}{2} = -\\frac{\\pi\\sqrt{3}}{4}$.",
        "$D'(2) < 0$, so the water is falling.",
        "It falls at $\\frac{\\pi\\sqrt{3}}{4} \\approx 1.36$ meters per hour.",
      ],
      whyWrong: {
        0: "The derivative of $\\cos$ is $-\\sin$, so $D'(2)$ is negative: the water is falling.",
        2: "This forgets the chain rule factor $\\frac{\\pi}{6}$ from the inside function.",
      },
    },
    // ---------- 4.4 ----------
    {
      id: "u4-q7",
      topic: "4.4",
      prompt:
        "The radius of a circle increases at 2 cm/s. How fast is the area increasing when the radius is 5 cm?",
      choices: [
        "$10\\pi$ cm$^2$/s",
        "$25\\pi$ cm$^2$/s",
        "$0$ cm$^2$/s",
        "$20\\pi$ cm$^2$/s",
      ],
      answer: 3,
      hints: [
        "Start from $A = \\pi r^2$ and differentiate both sides with respect to $t$.",
        "$\\frac{dA}{dt} = 2\\pi r\\frac{dr}{dt}$. Substitute $r = 5$ and $\\frac{dr}{dt} = 2$ only now.",
      ],
      steps: [
        "$A = \\pi r^2$.",
        "$\\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt}$.",
        "$\\frac{dA}{dt} = 2\\pi(5)(2) = 20\\pi$ cm$^2$/s.",
      ],
      whyWrong: {
        0: "This is $2\\pi r$ without multiplying by $\\frac{dr}{dt} = 2$.",
        2: "Plugging in $r = 5$ before differentiating makes $A$ a constant. Differentiate first.",
      },
    },
    {
      id: "u4-q8",
      topic: "4.4",
      prompt:
        "The variables $x$ and $y$ are both functions of $t$ and satisfy $xy = 12$. When $x = 2$, $\\frac{dx}{dt} = 3$. Find $\\frac{dy}{dt}$ at that instant.",
      choices: ["$-9$", "$9$", "$-1$", "$-6$"],
      answer: 0,
      hints: [
        "Differentiate $xy = 12$ with respect to $t$. Both $x$ and $y$ are changing, so use the product rule.",
        "$x\\frac{dy}{dt} + y\\frac{dx}{dt} = 0$. First find $y$ when $x = 2$ from $xy = 12$.",
      ],
      steps: [
        "When $x = 2$: $y = \\frac{12}{2} = 6$.",
        "Product rule: $x\\frac{dy}{dt} + y\\frac{dx}{dt} = 0$.",
        "$2\\frac{dy}{dt} + 6(3) = 0$.",
        "$\\frac{dy}{dt} = -9$.",
      ],
      whyWrong: {
        1: "Sign slip: moving $18$ to the other side gives $2\\frac{dy}{dt} = -18$.",
        2: "The product rule pairs each variable with the OTHER variable's rate: $x\\frac{dy}{dt} + y\\frac{dx}{dt}$, not $x\\frac{dx}{dt} + y\\frac{dy}{dt}$.",
      },
    },
    // ---------- 4.5 ----------
    {
      id: "u4-q9",
      topic: "4.5",
      prompt:
        "A 10-ft ladder leans against a vertical wall. The bottom of the ladder slides away from the wall at 3 ft/s. How fast is the top of the ladder sliding down the wall when the top is 6 ft above the ground?",
      choices: ["$\\frac{9}{4}$ ft/s", "$3$ ft/s", "$4$ ft/s", "$5$ ft/s"],
      answer: 2,
      hints: [
        "The wall, ground, and ladder form a right triangle: $x^2 + y^2 = 100$, where $x$ is the bottom's distance from the wall and $y$ is the top's height.",
        "Use $y = 6$ to find $x$ at that instant, then differentiate: $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0$.",
      ],
      steps: [
        "$x^2 + y^2 = 100$. When $y = 6$: $x = \\sqrt{100 - 36} = 8$.",
        "Differentiate: $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0$.",
        "$2(8)(3) + 2(6)\\frac{dy}{dt} = 0 \\Rightarrow 48 + 12\\frac{dy}{dt} = 0$.",
        "$\\frac{dy}{dt} = -4$.",
        "The top slides down the wall at 4 ft/s.",
      ],
      whyWrong: {
        0: "This swaps $x$ and $y$. The top is 6 ft high, so $y = 6$ and $x = 8$.",
        1: "The top and bottom don't move at the same rate; the rates are linked through $x^2 + y^2 = 100$.",
      },
    },
    {
      id: "u4-q10",
      topic: "4.5",
      prompt:
        "A woman 6 ft tall walks directly away from a 15-ft-tall streetlight at 4 ft/s, on level ground. At what rate is the length of her shadow increasing?",
      choices: [
        "$\\frac{20}{3}$ ft/s",
        "$\\frac{8}{3}$ ft/s",
        "$\\frac{8}{5}$ ft/s",
        "$10$ ft/s",
      ],
      answer: 1,
      hints: [
        "Let $x$ = her distance from the light and $s$ = her shadow length. The light, the tip of the shadow, and the woman form two similar right triangles.",
        "The big triangle has height 15 and base $x + s$; the small one has height 6 and base $s$. Set up $\\frac{15}{x + s} = \\frac{6}{s}$ and solve for $s$ in terms of $x$.",
      ],
      steps: [
        "Similar triangles: $\\frac{15}{x + s} = \\frac{6}{s}$.",
        "Cross-multiply: $15s = 6x + 6s \\Rightarrow 9s = 6x \\Rightarrow s = \\frac{2}{3}x$.",
        "Differentiate: $\\frac{ds}{dt} = \\frac{2}{3}\\frac{dx}{dt}$.",
        "$\\frac{ds}{dt} = \\frac{2}{3}(4) = \\frac{8}{3}$ ft/s.",
      ],
      whyWrong: {
        0: "That's how fast the TIP of the shadow moves ($\\frac{dx}{dt} + \\frac{ds}{dt}$), not how fast the shadow's length grows.",
        2: "The small triangle's base is $s$ but the big triangle's base is $x + s$, not $x$.",
      },
    },
    // ---------- 4.6 ----------
    {
      id: "u4-q11",
      topic: "4.6",
      prompt:
        "Use the line tangent to $f(x) = \\sqrt[3]{x}$ at $x = 8$ to approximate $\\sqrt[3]{8.3}$. Is the approximation an over- or underestimate?",
      choices: [
        "$2.025$, an overestimate",
        "$2.025$, an underestimate",
        "$2.1$, an overestimate",
        "$2.05$, an overestimate",
      ],
      answer: 0,
      hints: [
        "Use $L(x) = f(8) + f'(8)(x - 8)$, then check the sign of $f''$ near 8.",
        "$f'(x) = \\frac{1}{3}x^{-2/3}$, and $8^{-2/3} = \\frac{1}{4}$. For concavity, compute $f''(x) = -\\frac{2}{9}x^{-5/3}$.",
      ],
      steps: [
        "$f(8) = 2$.",
        "$f'(x) = \\frac{1}{3}x^{-2/3}$, so $f'(8) = \\frac{1}{3} \\cdot \\frac{1}{4} = \\frac{1}{12}$.",
        "$L(8.3) = 2 + \\frac{1}{12}(0.3) = 2 + 0.025 = 2.025$.",
        "$f''(x) = -\\frac{2}{9}x^{-5/3} < 0$ for $x > 0$, so $f$ is concave down.",
        "Concave down means the tangent line lies above the curve: overestimate.",
      ],
      whyWrong: {
        1: "$f'' < 0$, so $f$ is concave down and the tangent line lies ABOVE the curve.",
        3: "$8^{-2/3} = \\frac{1}{4}$, not $\\frac{1}{2}$, so $f'(8) = \\frac{1}{12}$.",
      },
    },
    {
      id: "u4-q12",
      topic: "4.6",
      prompt:
        "The table gives values of a differentiable function $f$ and its derivative. Using the line tangent to the graph of $f$ at $x = 2$, estimate $f(2.2)$.",
      table: {
        head: ["$x$", "$1$", "$2$", "$3$"],
        rows: [
          ["$f(x)$", "$4$", "$7$", "$12$"],
          ["$f'(x)$", "$2$", "$4$", "$6$"],
        ],
      },
      choices: ["$8.0$", "$8.2$", "$7.2$", "$7.8$"],
      answer: 3,
      hints: [
        "The tangent line at $x = 2$ is $L(x) = f(2) + f'(2)(x - 2)$.",
        "From the table, $f(2) = 7$ and $f'(2) = 4$. Plug in $x = 2.2$.",
      ],
      steps: [
        "$f(2) = 7$ and $f'(2) = 4$.",
        "$L(x) = 7 + 4(x - 2)$.",
        "$L(2.2) = 7 + 4(0.2) = 7.8$.",
        "So $f(2.2) \\approx 7.8$.",
      ],
      whyWrong: {
        0: "This uses the secant slope $\\frac{12 - 7}{3 - 2} = 5$. The tangent line uses $f'(2) = 4$.",
        1: "This uses $f'(3) = 6$. The slope must come from the point of tangency, $x = 2$.",
      },
    },
    // ---------- 4.7 ----------
    {
      id: "u4-q13",
      topic: "4.7",
      prompt: "Evaluate $\\displaystyle\\lim_{x \\to \\infty} \\frac{\\ln x}{\\sqrt{x}}$.",
      choices: ["$1$", "$2$", "$0$", "$\\infty$"],
      answer: 2,
      hints: [
        "Both top and bottom go to $\\infty$, so the form is $\\frac{\\infty}{\\infty}$: L'Hospital's Rule applies.",
        "Differentiate top and bottom separately: $\\frac{1/x}{1/(2\\sqrt{x})}$. Simplify that fraction before taking the limit.",
      ],
      steps: [
        "Form: $\\frac{\\infty}{\\infty}$, indeterminate.",
        "L'Hospital: $\\lim_{x \\to \\infty} \\frac{1/x}{1/(2\\sqrt{x})}$.",
        "Simplify: $\\frac{1}{x} \\cdot 2\\sqrt{x} = \\frac{2\\sqrt{x}}{x} = \\frac{2}{\\sqrt{x}}$.",
        "$\\lim_{x \\to \\infty} \\frac{2}{\\sqrt{x}} = 0$.",
      ],
      whyWrong: {
        1: "$\\frac{2\\sqrt{x}}{x}$ simplifies to $\\frac{2}{\\sqrt{x}}$, which still depends on $x$ and goes to 0.",
        3: "$\\sqrt{x}$ grows faster than $\\ln x$, so the denominator wins and the ratio goes to 0.",
      },
    },
    {
      id: "u4-q14",
      topic: "4.7",
      prompt:
        "Evaluate $\\displaystyle\\lim_{x \\to \\infty} \\left(1 + \\frac{2}{x}\\right)^{x}$.",
      choices: ["$1$", "$e^2$", "$2$", "$e$"],
      answer: 1,
      hints: [
        "This is the indeterminate form $1^\\infty$. Let $y$ be the expression and take $\\ln$ of both sides.",
        "$\\ln y = x\\ln\\left(1 + \\frac{2}{x}\\right) = \\frac{\\ln(1 + 2/x)}{1/x}$, which has form $\\frac{0}{0}$. Apply L'Hospital to that, and remember to undo the $\\ln$ at the end.",
      ],
      steps: [
        "Form $1^\\infty$. Let $y = \\left(1 + \\frac{2}{x}\\right)^x$, so $\\ln y = \\frac{\\ln(1 + 2/x)}{1/x}$, form $\\frac{0}{0}$.",
        "L'Hospital: $\\frac{\\frac{-2/x^2}{1 + 2/x}}{-1/x^2} = \\frac{2}{1 + 2/x}$.",
        "As $x \\to \\infty$: $\\ln y \\to \\frac{2}{1 + 0} = 2$.",
        "So $y \\to e^2$.",
      ],
      whyWrong: {
        0: "$1^\\infty$ is indeterminate; the base is only approaching 1 while the exponent blows up.",
        2: "$2$ is the limit of $\\ln y$. Exponentiate to get the limit of $y$ itself: $e^2$.",
      },
    },
    // ---------- Diagnostic ----------
    {
      id: "u4-q15",
      topic: "4.2",
      diagnostic: true,
      prompt:
        "A particle moves along the $x$-axis with position $x(t) = 2t^3 - 9t^2 + 12t$. What is the total distance the particle travels from $t = 0$ to $t = 3$?",
      choices: ["$9$", "$10$", "$5$", "$11$"],
      answer: 3,
      hints: [
        "Total distance is not the same as displacement. Find where the particle turns around (where $v(t) = 0$ and changes sign).",
        "$v(t) = 6t^2 - 18t + 12 = 6(t - 1)(t - 2)$. Compute $x(0)$, $x(1)$, $x(2)$, $x(3)$ and add the absolute changes on each piece.",
      ],
      steps: [
        "$v(t) = 6t^2 - 18t + 12 = 6(t-1)(t-2)$: turns around at $t = 1$ and $t = 2$.",
        "$x(0) = 0$, $x(1) = 2 - 9 + 12 = 5$, $x(2) = 16 - 36 + 24 = 4$, $x(3) = 54 - 81 + 36 = 9$.",
        "Distance $= |5 - 0| + |4 - 5| + |9 - 4| = 5 + 1 + 5$.",
        "Total distance $= 11$.",
      ],
      whyWrong: {
        0: "$9$ is the displacement $x(3) - x(0)$. The particle backtracks from $t = 1$ to $t = 2$, which adds extra distance.",
        1: "This skips the leg from $t = 1$ to $t = 2$, where the particle moves left 1 unit.",
      },
    },
    {
      id: "u4-q16",
      topic: "4.5",
      diagnostic: true,
      prompt:
        "A conical tank stands with its vertex pointing down. The tank is 12 ft tall and the radius of its circular top is 6 ft. Water drains out at 2 ft$^3$/min. How fast is the water level falling when the water is 4 ft deep?",
      choices: [
        "$\\frac{1}{2\\pi}$ ft/min",
        "$\\frac{3}{2\\pi}$ ft/min",
        "$\\frac{1}{32\\pi}$ ft/min",
        "$\\frac{1}{6\\pi}$ ft/min",
      ],
      answer: 0,
      hints: [
        "Use $V = \\frac{1}{3}\\pi r^2 h$, but first get rid of $r$: by similar triangles, the water's $\\frac{r}{h}$ matches the tank's $\\frac{6}{12}$.",
        "With $r = \\frac{h}{2}$, $V = \\frac{\\pi h^3}{12}$. Differentiate with respect to $t$, then use $\\frac{dV}{dt} = -2$ and $h = 4$.",
      ],
      steps: [
        "Similar triangles: $\\frac{r}{h} = \\frac{6}{12} \\Rightarrow r = \\frac{h}{2}$.",
        "$V = \\frac{1}{3}\\pi\\left(\\frac{h}{2}\\right)^2 h = \\frac{\\pi h^3}{12}$.",
        "$\\frac{dV}{dt} = \\frac{\\pi h^2}{4}\\frac{dh}{dt}$.",
        "At $h = 4$: $-2 = \\frac{\\pi(16)}{4}\\frac{dh}{dt} = 4\\pi\\frac{dh}{dt}$.",
        "$\\frac{dh}{dt} = -\\frac{1}{2\\pi}$: the level falls at $\\frac{1}{2\\pi} \\approx 0.159$ ft/min.",
      ],
      whyWrong: {
        1: "This treats $r$ as a constant ($r = 2$). The water's radius changes as the level drops, so replace $r$ with $\\frac{h}{2}$ before differentiating.",
        2: "The ratio is upside down: $r = \\frac{h}{2}$, not $r = 2h$ (the tank is taller than it is wide).",
      },
    },
    {
      id: "u4-q17",
      topic: "4.6",
      diagnostic: true,
      prompt:
        "A function $f$ satisfies $f(2) = 3$ and $f'(x) = \\sqrt{x^2 + 5}$. Using the line tangent to $f$ at $x = 2$, estimate $f(2.1)$. Is the estimate an over- or underestimate?",
      choices: [
        "$3.3$, an overestimate",
        "$2.7$, an underestimate",
        "$3.3$, an underestimate",
        "$2.7$, an overestimate",
      ],
      answer: 2,
      hints: [
        "Use $L(x) = f(2) + f'(2)(x - 2)$. For over/under, you need the sign of $f''$ near $x = 2$.",
        "$f'(2) = \\sqrt{9} = 3$. For concavity, differentiate $f'(x) = (x^2 + 5)^{1/2}$ with the chain rule and check its sign at $x = 2$.",
      ],
      steps: [
        "$f'(2) = \\sqrt{4 + 5} = 3$.",
        "$L(2.1) = 3 + 3(0.1) = 3.3$.",
        "$f''(x) = \\frac{1}{2}(x^2 + 5)^{-1/2}(2x) = \\frac{x}{\\sqrt{x^2 + 5}}$.",
        "$f''(x) > 0$ for $x > 0$ (e.g. $f''(2) = \\frac{2}{3}$), so $f$ is concave up near $x = 2$.",
        "Concave up means the tangent line lies below the curve: $3.3$ is an underestimate.",
      ],
      whyWrong: {
        0: "Concave up ($f'' > 0$) puts the tangent line BELOW the curve, so it underestimates.",
        1: "$f'(2) = 3$ is positive, so moving right from $x = 2$ makes the estimate go up: $3 + 0.3$.",
      },
    },
    {
      id: "u4-q18",
      topic: "4.7",
      diagnostic: true,
      prompt: "Evaluate $\\displaystyle\\lim_{x \\to 0} \\frac{e^{3x} - 1 - 3x}{x^2}$.",
      choices: ["$9$", "$\\frac{9}{2}$", "$0$", "does not exist"],
      answer: 1,
      hints: [
        "Plug in $x = 0$: the form is $\\frac{0}{0}$, so L'Hospital's Rule applies.",
        "After one application you get $\\frac{3e^{3x} - 3}{2x}$. Check the form again before evaluating.",
      ],
      steps: [
        "At $x = 0$: $\\frac{1 - 1 - 0}{0} = \\frac{0}{0}$.",
        "L'Hospital: $\\lim_{x \\to 0} \\frac{3e^{3x} - 3}{2x}$, still $\\frac{0}{0}$.",
        "L'Hospital again: $\\lim_{x \\to 0} \\frac{9e^{3x}}{2}$.",
        "Plug in: $\\frac{9e^0}{2} = \\frac{9}{2}$.",
      ],
      whyWrong: {
        0: "The derivative of $x^2$ is $2x$, and the second derivative is $2$. Don't drop that 2 in the denominator.",
        2: "$\\frac{0}{0}$ is not 0; it means you need to keep going. Apply L'Hospital's Rule again.",
      },
    },
    // ---------- More related rates practice ----------
    {
      id: "u4-q19",
      topic: "4.4",
      prompt:
        "A 25-ft ladder leans against a vertical wall. The bottom of the ladder is pulled away from the wall at 2 ft/sec. How fast is the top of the ladder moving at the instant the bottom is 7 ft from the wall?",
      choices: [
        "$\\frac{7}{12}$ ft/sec",
        "$-\\frac{7}{12}$ ft/sec",
        "$-\\frac{48}{7}$ ft/sec",
        "$-2$ ft/sec",
      ],
      answer: 1,
      hints: [
        "Let $x$ = distance from the wall to the bottom and $y$ = height of the top. The ladder is the hypotenuse: $x^2 + y^2 = 625$.",
        "Differentiate: $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0$. You still need $y$ when $x = 7$.",
      ],
      steps: [
        "Knowns: $\\frac{dx}{dt} = 2$ ft/sec, $x = 7$ ft, ladder = 25 ft. Unknown: $\\frac{dy}{dt}$.",
        "Equation: $x^2 + y^2 = 25^2 = 625$.",
        "Differentiate with respect to $t$: $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0$.",
        "Missing value: when $x = 7$, $y = \\sqrt{625 - 49} = \\sqrt{576} = 24$.",
        "Plug in: $2(7)(2) + 2(24)\\frac{dy}{dt} = 0 \\Rightarrow 28 + 48\\frac{dy}{dt} = 0 \\Rightarrow \\frac{dy}{dt} = -\\frac{7}{12}$.",
        "$\\frac{dy}{dt} = -\\frac{7}{12}$ ft/sec: the negative sign means the top is sliding DOWN the wall at $\\frac{7}{12}$ ft/sec.",
      ],
      whyWrong: {
        0: "The height of the top is shrinking, so $\\frac{dy}{dt}$ must be negative.",
        2: "This swaps $x$ and $y$. The bottom is 7 ft out, so $x = 7$ and $y = 24$.",
        3: "The top and bottom don't move at the same speed; their rates are linked through $x^2 + y^2 = 625$.",
      },
    },
    {
      id: "u4-q20",
      topic: "4.4",
      prompt:
        "Oil leaking from a tanker spreads in a circular slick. The area of the slick grows at $24\\pi$ m$^2$/min. How fast is the radius increasing at the instant the slick is 12 m across (its diameter is 12 m)?",
      choices: [
        "$1$ m/min",
        "$4$ m/min",
        "$\\frac{2}{3}$ m/min",
        "$2$ m/min",
      ],
      answer: 3,
      hints: [
        "Relate area and radius: $A = \\pi r^2$. Watch out: the prompt gives a diameter.",
        "Differentiate: $\\frac{dA}{dt} = 2\\pi r\\frac{dr}{dt}$, and use $r = 6$ (half the diameter).",
      ],
      steps: [
        "Knowns: $\\frac{dA}{dt} = 24\\pi$ m$^2$/min, diameter 12 m so $r = 6$ m. Unknown: $\\frac{dr}{dt}$.",
        "Equation: $A = \\pi r^2$.",
        "Differentiate with respect to $t$: $\\frac{dA}{dt} = 2\\pi r\\frac{dr}{dt}$.",
        "Plug in: $24\\pi = 2\\pi(6)\\frac{dr}{dt} = 12\\pi\\frac{dr}{dt}$.",
        "$\\frac{dr}{dt} = 2$ m/min: the radius is growing at 2 m/min.",
      ],
      whyWrong: {
        0: "This uses the diameter as the radius ($r = 12$). The radius is half of 12, so $r = 6$.",
        1: "The derivative of $\\pi r^2$ is $2\\pi r\\frac{dr}{dt}$; this dropped the 2.",
        2: "This divides by the area $\\pi r^2 = 36\\pi$ instead of differentiating. Use $\\frac{dA}{dt} = 2\\pi r\\frac{dr}{dt}$.",
      },
    },
    {
      id: "u4-q21",
      topic: "4.4",
      prompt:
        "The length of a rectangle is increasing at 3 cm/sec while its width is decreasing at 2 cm/sec. At what rate is the area changing at the instant the length is 10 cm and the width is 6 cm?",
      choices: [
        "$38$ cm$^2$/sec",
        "$-6$ cm$^2$/sec",
        "$-2$ cm$^2$/sec",
        "$18$ cm$^2$/sec",
      ],
      answer: 2,
      hints: [
        "Area of a rectangle: $A = lw$, where both $l$ and $w$ depend on $t$.",
        "Use the product rule: $\\frac{dA}{dt} = l\\frac{dw}{dt} + w\\frac{dl}{dt}$. The width is shrinking, so $\\frac{dw}{dt}$ is negative.",
      ],
      steps: [
        "Knowns: $\\frac{dl}{dt} = 3$ cm/sec, $\\frac{dw}{dt} = -2$ cm/sec (decreasing), $l = 10$, $w = 6$. Unknown: $\\frac{dA}{dt}$.",
        "Equation: $A = lw$.",
        "Differentiate with the product rule: $\\frac{dA}{dt} = l\\frac{dw}{dt} + w\\frac{dl}{dt}$.",
        "Plug in: $\\frac{dA}{dt} = 10(-2) + 6(3) = -20 + 18 = -2$.",
        "$\\frac{dA}{dt} = -2$ cm$^2$/sec: the area is decreasing at 2 cm$^2$/sec.",
      ],
      whyWrong: {
        0: "Sign error: the width is DEcreasing, so $\\frac{dw}{dt} = -2$, not $+2$.",
        1: "This just multiplies the two rates. The derivative of a product needs the product rule.",
        3: "The product rule pairs each side with the OTHER side's rate: $l\\frac{dw}{dt} + w\\frac{dl}{dt}$, not $l\\frac{dl}{dt} + w\\frac{dw}{dt}$.",
      },
    },
    {
      id: "u4-q22",
      topic: "4.5",
      prompt:
        "A 13-ft ladder leans against a vertical wall. The bottom slides away from the wall at 2 ft/sec. Let $\\theta$ be the angle between the ladder and the ground. How fast is $\\theta$ changing at the instant the bottom of the ladder is 5 ft from the wall?",
      choices: [
        "$-\\frac{1}{6}$ rad/sec",
        "$\\frac{1}{6}$ rad/sec",
        "$-\\frac{2}{5}$ rad/sec",
        "$-\\frac{13}{6}$ rad/sec",
      ],
      answer: 0,
      hints: [
        "The angle $\\theta$ is at the bottom of the ladder, between the ladder (hypotenuse 13) and the ground ($x$, the adjacent side): $\\cos\\theta = \\frac{x}{13}$.",
        "Differentiate: $-\\sin\\theta\\frac{d\\theta}{dt} = \\frac{1}{13}\\frac{dx}{dt}$. Find $\\sin\\theta$ from the triangle with $x = 5$.",
      ],
      steps: [
        "Knowns: $\\frac{dx}{dt} = 2$ ft/sec, $x = 5$ ft, ladder = 13 ft. Unknown: $\\frac{d\\theta}{dt}$.",
        "Equation: $\\cos\\theta = \\frac{x}{13}$.",
        "Differentiate with respect to $t$: $-\\sin\\theta\\frac{d\\theta}{dt} = \\frac{1}{13}\\frac{dx}{dt}$.",
        "Missing value: when $x = 5$, the height is $\\sqrt{169 - 25} = 12$, so $\\sin\\theta = \\frac{12}{13}$.",
        "Plug in: $-\\frac{12}{13}\\frac{d\\theta}{dt} = \\frac{2}{13} \\Rightarrow \\frac{d\\theta}{dt} = -\\frac{2}{12} = -\\frac{1}{6}$.",
        "$\\frac{d\\theta}{dt} = -\\frac{1}{6}$ rad/sec: the angle is decreasing (the ladder is flattening out).",
      ],
      whyWrong: {
        1: "The derivative of $\\cos\\theta$ is $-\\sin\\theta$. As the bottom slides out the ladder flattens, so $\\theta$ decreases.",
        2: "This uses $\\cos\\theta = \\frac{5}{13}$ where $\\sin\\theta = \\frac{12}{13}$ belongs. Differentiating $\\cos\\theta$ gives a $\\sin\\theta$ factor.",
        3: "This drops the $\\frac{1}{13}$ when differentiating $\\frac{x}{13}$: the right side should be $\\frac{1}{13}\\frac{dx}{dt} = \\frac{2}{13}$.",
      },
    },
    {
      id: "u4-q23",
      topic: "4.5",
      prompt:
        "A water tank is shaped like a cone with its vertex pointing down. The tank is 10 m tall and the radius of its circular top is 4 m. Water is pumped in at 8 m$^3$/min. How fast is the water level rising at the instant the water is 5 m deep?",
      choices: [
        "$\\frac{6}{\\pi}$ m/min",
        "$\\frac{3}{2\\pi}$ m/min",
        "$\\frac{2}{\\pi}$ m/min",
        "$\\frac{32}{625\\pi}$ m/min",
      ],
      answer: 2,
      hints: [
        "Use $V = \\frac{1}{3}\\pi r^2 h$ for the water, but $r$ changes too. Similar triangles: the water's $\\frac{r}{h}$ equals the tank's $\\frac{4}{10}$.",
        "Substitute $r = \\frac{2}{5}h$ BEFORE differentiating, so $V$ depends on $h$ alone: $V = \\frac{4\\pi}{75}h^3$.",
      ],
      steps: [
        "Knowns: $\\frac{dV}{dt} = 8$ m$^3$/min, $h = 5$ m. Unknown: $\\frac{dh}{dt}$.",
        "Equation: $V = \\frac{1}{3}\\pi r^2 h$.",
        "Similar triangles: $\\frac{r}{h} = \\frac{4}{10} \\Rightarrow r = \\frac{2}{5}h$, so $V = \\frac{1}{3}\\pi\\left(\\frac{2h}{5}\\right)^2 h = \\frac{4\\pi}{75}h^3$.",
        "Differentiate with respect to $t$: $\\frac{dV}{dt} = \\frac{4\\pi}{25}h^2\\frac{dh}{dt}$.",
        "Plug in $h = 5$: $8 = \\frac{4\\pi}{25}(25)\\frac{dh}{dt} = 4\\pi\\frac{dh}{dt}$.",
        "$\\frac{dh}{dt} = \\frac{8}{4\\pi} = \\frac{2}{\\pi} \\approx 0.637$ m/min: positive, so the level is rising.",
      ],
      whyWrong: {
        0: "This plugs in $r = 2$ (the radius at that instant) and treats it as a constant. The radius grows with the water, so substitute $r = \\frac{2}{5}h$ before differentiating.",
        1: "This uses the tank's top radius $r = 4$ as if it were constant. Only the water's radius matters, and it changes with $h$.",
        3: "The ratio is upside down: $\\frac{r}{h} = \\frac{4}{10}$, so $r = \\frac{2}{5}h$, not $\\frac{5}{2}h$.",
      },
    },
    {
      id: "u4-q24",
      topic: "4.5",
      prompt:
        "Air is pumped into a spherical balloon at 100 cm$^3$/sec. How fast is the surface area of the balloon increasing at the instant its diameter is 10 cm? (Use $V = \\frac{4}{3}\\pi r^3$ and $S = 4\\pi r^2$.)",
      choices: [
        "$\\frac{1}{\\pi}$ cm/sec",
        "$40$ cm$^2$/sec",
        "$20$ cm$^2$/sec",
        "$40\\pi$ cm$^2$/sec",
      ],
      answer: 1,
      hints: [
        "Two steps: use $V = \\frac{4}{3}\\pi r^3$ to find $\\frac{dr}{dt}$, then use $S = 4\\pi r^2$ to find $\\frac{dS}{dt}$. Remember $r$ is half the diameter.",
        "$\\frac{dV}{dt} = 4\\pi r^2\\frac{dr}{dt}$ and $\\frac{dS}{dt} = 8\\pi r\\frac{dr}{dt}$, with $r = 5$.",
      ],
      steps: [
        "Knowns: $\\frac{dV}{dt} = 100$ cm$^3$/sec, diameter 10 cm so $r = 5$ cm. Unknown: $\\frac{dS}{dt}$.",
        "Equations: $V = \\frac{4}{3}\\pi r^3$ and $S = 4\\pi r^2$.",
        "Differentiate both: $\\frac{dV}{dt} = 4\\pi r^2\\frac{dr}{dt}$ and $\\frac{dS}{dt} = 8\\pi r\\frac{dr}{dt}$.",
        "Missing value $\\frac{dr}{dt}$: $100 = 4\\pi(25)\\frac{dr}{dt} \\Rightarrow \\frac{dr}{dt} = \\frac{1}{\\pi}$ cm/sec.",
        "Plug in: $\\frac{dS}{dt} = 8\\pi(5)\\left(\\frac{1}{\\pi}\\right) = 40$.",
        "The surface area is increasing at 40 cm$^2$/sec.",
      ],
      whyWrong: {
        0: "That's $\\frac{dr}{dt}$, a halfway step. The question asks for the rate of the surface area.",
        2: "This uses the diameter as the radius ($r = 10$). The radius is 5 cm.",
        3: "This is $8\\pi r$ without the chain-rule factor $\\frac{dr}{dt} = \\frac{1}{\\pi}$.",
      },
    },
    {
      id: "u4-q25",
      topic: "4.5",
      prompt:
        "A man 5 ft tall walks directly away from a 20-ft lamppost at 6 ft/sec on level ground. At the instant he is 30 ft from the base of the post, how fast is his shadow's length changing, and how fast is the tip of his shadow moving?",
      choices: [
        "Length: $2$ ft/sec; tip: $2$ ft/sec",
        "Length: $\\frac{3}{2}$ ft/sec; tip: $\\frac{15}{2}$ ft/sec",
        "Length: $0$ ft/sec; tip: $6$ ft/sec",
        "Length: $2$ ft/sec; tip: $8$ ft/sec",
      ],
      answer: 3,
      hints: [
        "Let $x$ = his distance from the post and $s$ = shadow length. Similar triangles: the post (height 20) goes with base $x + s$, the man (height 5) with base $s$, so $\\frac{20}{x + s} = \\frac{5}{s}$.",
        "Solve that for $s$ in terms of $x$ and differentiate. The tip is at distance $x + s$ from the post, so its speed is $\\frac{dx}{dt} + \\frac{ds}{dt}$.",
      ],
      steps: [
        "Knowns: $\\frac{dx}{dt} = 6$ ft/sec, $x = 30$ ft. Unknowns: $\\frac{ds}{dt}$ and the tip's rate $\\frac{d}{dt}(x + s)$.",
        "Equation (similar triangles): $\\frac{20}{x + s} = \\frac{5}{s}$.",
        "Cross-multiply: $20s = 5x + 5s \\Rightarrow 15s = 5x \\Rightarrow s = \\frac{x}{3}$.",
        "Differentiate with respect to $t$: $\\frac{ds}{dt} = \\frac{1}{3}\\frac{dx}{dt}$.",
        "Plug in: $\\frac{ds}{dt} = \\frac{1}{3}(6) = 2$ ft/sec. (The 30 ft is not needed: the rate is the same at every instant.)",
        "Tip: $\\frac{d}{dt}(x + s) = 6 + 2 = 8$ ft/sec.",
        "The shadow grows 2 ft/sec longer and its tip moves away from the post at 8 ft/sec.",
      ],
      whyWrong: {
        0: "The tip's distance from the post is $x + s$, so it moves at $\\frac{dx}{dt} + \\frac{ds}{dt}$, not just $\\frac{ds}{dt}$.",
        1: "The big triangle's base is $x + s$ (post to tip), not $x$.",
        2: "Plugging $x = 30$ in before differentiating freezes $s$ at 10, making its rate look like 0. Differentiate first.",
      },
    },
    {
      id: "u4-q26",
      topic: "4.5",
      prompt:
        "Two roads meet at a right angle. Car A is 6 miles north of the intersection, driving south toward it at 50 mi/hr. At the same instant car B is 8 miles east of the intersection, driving east away from it at 40 mi/hr. At what rate is the distance between the cars changing at that instant?",
      choices: [
        "$2$ mi/hr",
        "$62$ mi/hr",
        "$20$ mi/hr",
        "$10\\sqrt{41}$ mi/hr",
      ],
      answer: 0,
      hints: [
        "Let $y$ = car A's distance north, $x$ = car B's distance east, $z$ = distance between them: $x^2 + y^2 = z^2$.",
        "Differentiate: $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 2z\\frac{dz}{dt}$. Car A is getting closer, so $\\frac{dy}{dt} = -50$.",
      ],
      steps: [
        "Knowns: $x = 8$, $\\frac{dx}{dt} = 40$ mi/hr; $y = 6$, $\\frac{dy}{dt} = -50$ mi/hr (decreasing). Unknown: $\\frac{dz}{dt}$.",
        "Equation: $x^2 + y^2 = z^2$.",
        "Differentiate with respect to $t$: $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 2z\\frac{dz}{dt}$.",
        "Missing value: $z = \\sqrt{8^2 + 6^2} = 10$ miles.",
        "Plug in: $2(8)(40) + 2(6)(-50) = 2(10)\\frac{dz}{dt} \\Rightarrow 640 - 600 = 20\\frac{dz}{dt} \\Rightarrow \\frac{dz}{dt} = 2$.",
        "$\\frac{dz}{dt} = 2$ mi/hr: positive, so the distance between the cars is increasing at 2 mi/hr.",
      ],
      whyWrong: {
        1: "Sign error: car A's distance to the intersection is shrinking, so $\\frac{dy}{dt} = -50$, not $+50$.",
        2: "This stops at $x\\frac{dx}{dt} + y\\frac{dy}{dt} = 20$ and forgets to divide by $z = 10$.",
        3: "The Pythagorean theorem relates the distances, not the speeds. Differentiate $x^2 + y^2 = z^2$ instead.",
      },
    },
    {
      id: "u4-q27",
      topic: "4.5",
      prompt:
        "An airplane flies horizontally at a constant altitude of 4 miles and a speed of 300 mi/hr. Its path passes directly over a radar station on the ground. How fast is the distance from the plane to the station increasing at the instant that distance is 5 miles (after the plane has passed over the station)?",
      choices: [
        "$240$ mi/hr",
        "$300$ mi/hr",
        "$180$ mi/hr",
        "$225$ mi/hr",
      ],
      answer: 2,
      hints: [
        "Let $x$ = horizontal distance from the point directly above the station and $s$ = distance from plane to station. The altitude is constant: $x^2 + 4^2 = s^2$.",
        "Differentiate: $2x\\frac{dx}{dt} = 2s\\frac{ds}{dt}$ (the 16 is constant). Find $x$ when $s = 5$.",
      ],
      steps: [
        "Knowns: altitude 4 mi (constant), $\\frac{dx}{dt} = 300$ mi/hr, $s = 5$ mi. Unknown: $\\frac{ds}{dt}$.",
        "Equation: $x^2 + 16 = s^2$.",
        "Differentiate with respect to $t$: $2x\\frac{dx}{dt} = 2s\\frac{ds}{dt}$.",
        "Missing value: when $s = 5$, $x = \\sqrt{25 - 16} = 3$ miles.",
        "Plug in: $2(3)(300) = 2(5)\\frac{ds}{dt} \\Rightarrow \\frac{ds}{dt} = \\frac{900}{5} = 180$.",
        "The distance to the station is increasing at 180 mi/hr.",
      ],
      whyWrong: {
        0: "This uses the altitude 4 as the horizontal distance. The altitude is constant; the horizontal distance at that instant is $x = 3$.",
        1: "The plane's speed is horizontal. Only part of that motion is directed away from the station, so $\\frac{ds}{dt}$ is smaller.",
        3: "This divides by the altitude 4 instead of by $s = 5$. Solving $x\\frac{dx}{dt} = s\\frac{ds}{dt}$ means dividing by $s$.",
      },
    },
    {
      id: "u4-q28",
      topic: "4.5",
      prompt:
        "A rocket is launched straight up. An observer on level ground stands 4 km from the launch pad. At the instant the rocket is 3 km high, it is rising at 0.5 km/sec. How fast is the angle of elevation $\\theta$ from the observer to the rocket increasing at that instant?",
      choices: [
        "$\\frac{1}{8}$ rad/sec",
        "$\\frac{2}{25}$ rad/sec",
        "$\\frac{1}{10}$ rad/sec",
        "$\\frac{9}{200}$ rad/sec",
      ],
      answer: 1,
      hints: [
        "Height $h$ is opposite $\\theta$ and the 4 km is adjacent, so $\\tan\\theta = \\frac{h}{4}$.",
        "Differentiate: $\\sec^2\\theta\\frac{d\\theta}{dt} = \\frac{1}{4}\\frac{dh}{dt}$. Get $\\sec\\theta = \\frac{\\text{hyp}}{\\text{adj}}$ from the 3-4-5 triangle.",
      ],
      steps: [
        "Knowns: observer 4 km away (constant), $h = 3$ km, $\\frac{dh}{dt} = 0.5$ km/sec. Unknown: $\\frac{d\\theta}{dt}$.",
        "Equation: $\\tan\\theta = \\frac{h}{4}$.",
        "Differentiate with respect to $t$: $\\sec^2\\theta\\frac{d\\theta}{dt} = \\frac{1}{4}\\frac{dh}{dt}$.",
        "Missing value: the hypotenuse is $\\sqrt{3^2 + 4^2} = 5$, so $\\sec\\theta = \\frac{5}{4}$ and $\\sec^2\\theta = \\frac{25}{16}$.",
        "Plug in: $\\frac{25}{16}\\frac{d\\theta}{dt} = \\frac{1}{4}(0.5) = \\frac{1}{8} \\Rightarrow \\frac{d\\theta}{dt} = \\frac{1}{8} \\cdot \\frac{16}{25} = \\frac{2}{25}$.",
        "The angle of elevation is increasing at $\\frac{2}{25} = 0.08$ rad/sec.",
      ],
      whyWrong: {
        0: "This forgets the $\\sec^2\\theta$ factor: the derivative of $\\tan\\theta$ with respect to $t$ is $\\sec^2\\theta\\frac{d\\theta}{dt}$, not just $\\frac{d\\theta}{dt}$.",
        2: "This divides by $\\sec\\theta = \\frac{5}{4}$ but forgets to square it.",
        3: "Here $\\sec\\theta = \\frac{\\text{hyp}}{\\text{adj}} = \\frac{5}{4}$, not $\\frac{5}{3}$. The adjacent side is the 4 km on the ground.",
      },
    },
  ],
};
