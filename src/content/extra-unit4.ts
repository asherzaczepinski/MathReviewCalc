import type { Question } from "./types";

export const extraUnit4: Question[] = [
  // ---------- 4.1 ----------
  {
    id: "x4-q1",
    topic: "4.1",
    prompt:
      "$P(t)$ is the number of bacteria in a dish, in thousands, $t$ hours after an experiment starts. What is the best interpretation of $P'(3) = 12$?",
    choices: [
      "At $t = 3$ hours, there are 12 thousand bacteria in the dish.",
      "At $t = 3$ hours, the number of bacteria is increasing at a rate of 12 bacteria per hour.",
      "At $t = 3$ hours, the number of bacteria is increasing at a rate of 12 thousand bacteria per hour.",
      "Over the first 3 hours, the number of bacteria grew by an average of 12 thousand per hour.",
    ],
    answer: 2,
    hints: [
      "A derivative is a rate of change at one instant, measured in (units of $P$) per (unit of $t$).",
      "The units of $P$ are thousands of bacteria and the units of $t$ are hours. The sign of $P'(3)$ tells you the direction.",
    ],
    steps: [
      "$P'(3)$ is the instantaneous rate of change of $P$ at $t = 3$.",
      "Units: thousands of bacteria per hour.",
      "$P'(3) = 12 > 0$, so the number of bacteria is increasing.",
      "At $t = 3$ hours, the number of bacteria is increasing at 12 thousand bacteria per hour.",
    ],
    whyWrong: {
      0: "That would be $P(3) = 12$. The prime means a rate, not the amount.",
      1: "$P$ is measured in thousands, so the rate is 12 thousand bacteria per hour, not 12.",
    },
  },
  {
    id: "x4-q2",
    topic: "4.1",
    prompt:
      "$T(m)$ is the temperature of a cup of coffee, in degrees Fahrenheit, $m$ minutes after it is poured. What is the best interpretation of $T'(10) = -2.5$?",
    choices: [
      "At $m = 10$ minutes, the coffee's temperature is decreasing at a rate of $2.5$ degrees Fahrenheit per minute.",
      "At $m = 10$ minutes, the coffee's temperature is increasing at a rate of $2.5$ degrees Fahrenheit per minute.",
      "At $m = 10$ minutes, the coffee's temperature is $-2.5$ degrees Fahrenheit.",
      "During the first 10 minutes, the coffee cooled by a total of $2.5$ degrees Fahrenheit.",
    ],
    answer: 0,
    hints: [
      "The sign of the derivative gives the direction: negative means the quantity is going down.",
      "Units of $T'$ are degrees Fahrenheit per minute. Use the size $|T'(10)| = 2.5$ for the rate.",
    ],
    steps: [
      "$T'(10)$ is how fast the temperature is changing at the instant $m = 10$.",
      "Units: degrees Fahrenheit per minute.",
      "$T'(10) = -2.5 < 0$, so the temperature is decreasing.",
      "At $m = 10$ minutes, the temperature is decreasing at $2.5$ degrees Fahrenheit per minute.",
    ],
    whyWrong: {
      1: "The derivative is negative, so the temperature is going down, not up.",
      2: "That would be $T(10) = -2.5$. The derivative is a rate, not the temperature itself.",
    },
  },
  {
    id: "x4-q3",
    topic: "4.1",
    prompt:
      "$D(t)$ is a hiker's distance from camp, in miles, $t$ hours after she starts walking. What is the best interpretation of $D'(2) = -1.5$?",
    choices: [
      "At $t = 2$ hours, the hiker is $1.5$ miles from camp.",
      "At $t = 2$ hours, the hiker's distance from camp is decreasing at a rate of $1.5$ miles per hour, so she is heading toward camp.",
      "At $t = 2$ hours, the hiker's distance from camp is increasing at a rate of $1.5$ miles per hour, so she is heading away from camp.",
      "At $t = 2$ hours, the hiker's distance from camp is decreasing at a rate of $1.5$ hours per mile.",
    ],
    answer: 1,
    hints: [
      "Units of a derivative are (output units) per (input units). The sign tells whether the distance is growing or shrinking.",
      "The output is miles and the input is hours. A negative rate means the distance from camp is getting smaller.",
    ],
    steps: [
      "Units of $D'$: miles per hour.",
      "$D'(2) = -1.5 < 0$, so the distance from camp is decreasing.",
      "A shrinking distance from camp means she is walking toward camp.",
      "At $t = 2$ hours, her distance from camp is decreasing at $1.5$ miles per hour.",
    ],
    whyWrong: {
      2: "A negative derivative means the distance is shrinking, so she is getting closer to camp.",
      3: "The units are flipped. A derivative is output per input: miles per hour.",
    },
  },
  // ---------- 4.2 ----------
  {
    id: "x4-q4",
    topic: "4.2",
    prompt:
      "A particle moves along a line with position $s(t) = t^2 - 8t + 3$. What is its velocity at $t = 1$, and which way is it moving?",
    choices: [
      "$-4$, moving left",
      "$6$, moving right",
      "$-6$, moving right",
      "$-6$, moving left",
    ],
    answer: 3,
    hints: [
      "Velocity is the derivative of position: $v(t) = s'(t)$.",
      "Find $v(t) = 2t - 8$ and plug in $t = 1$. A negative velocity means moving left.",
    ],
    steps: [
      "$v(t) = s'(t) = 2t - 8$.",
      "$v(1) = 2 - 8 = -6$.",
      "$v(1) < 0$, so the particle is moving left.",
    ],
    whyWrong: {
      0: "That's the position $s(1) = 1 - 8 + 3 = -4$, not the velocity.",
      2: "Negative velocity means the particle is moving left, not right.",
    },
  },
  {
    id: "x4-q5",
    topic: "4.2",
    prompt:
      "A particle moves along a line with position $s(t) = t^3 - 12t + 1$ for $t \\ge 0$. When is the particle at rest, and what is its acceleration at that moment?",
    choices: [
      "$t = 2$, acceleration $12$",
      "$t = 2$, acceleration $0$",
      "$t = 4$, acceleration $24$",
      "$t = 2$, acceleration $-15$",
    ],
    answer: 0,
    hints: [
      "At rest means $v(t) = 0$. Acceleration is $a(t) = v'(t)$.",
      "$v(t) = 3t^2 - 12$. Set it equal to 0 and solve for $t \\ge 0$, then plug that time into $a(t) = 6t$.",
    ],
    steps: [
      "$v(t) = 3t^2 - 12$.",
      "$3t^2 - 12 = 0 \\Rightarrow t^2 = 4 \\Rightarrow t = 2$ (since $t \\ge 0$).",
      "$a(t) = v'(t) = 6t$.",
      "$a(2) = 12$.",
    ],
    whyWrong: {
      1: "Velocity is 0 when the particle is at rest, but acceleration usually isn't. Compute $a(2) = 6(2)$.",
      2: "$t^2 = 4$ gives $t = 2$, not $t = 4$. Take the square root.",
      3: "That's the position $s(2) = 8 - 24 + 1 = -15$, not the acceleration.",
    },
  },
  {
    id: "x4-q6",
    topic: "4.2",
    prompt:
      "A particle moves along a line with position $s(t) = \\frac{1}{3}t^3 - 2t^2 + 3t$. At $t = 2.5$, is the particle speeding up or slowing down?",
    choices: [
      "Speeding up, because $a(2.5) > 0$",
      "Slowing down, because $v(2.5)$ and $a(2.5)$ have opposite signs",
      "Speeding up, because $v(2.5)$ and $a(2.5)$ have the same sign",
      "Slowing down, because $v(2.5) < 0$",
    ],
    answer: 1,
    hints: [
      "Speeding up means $v$ and $a$ have the same sign; slowing down means opposite signs.",
      "$v(t) = t^2 - 4t + 3$ and $a(t) = 2t - 4$. Find the sign of each at $t = 2.5$.",
    ],
    steps: [
      "$v(t) = t^2 - 4t + 3$ and $a(t) = 2t - 4$.",
      "$v(2.5) = 6.25 - 10 + 3 = -0.75 < 0$.",
      "$a(2.5) = 5 - 4 = 1 > 0$.",
      "Opposite signs, so the particle is slowing down.",
    ],
    whyWrong: {
      0: "Positive acceleration alone doesn't mean speeding up. Here $v < 0$, so $a > 0$ is pushing against the motion.",
      3: "The sign of $v$ alone only tells the direction (left). You have to compare it with the sign of $a$.",
    },
  },
  // ---------- 4.3 ----------
  {
    id: "x4-q7",
    topic: "4.3",
    prompt:
      "The population of a town is $P(t) = 2000 + 150t - 3t^2$ people, $t$ years after 2010. How is the population changing at $t = 10$?",
    choices: [
      "Increasing at 120 people per year",
      "The population is 3200 people",
      "Increasing at 90 people per year",
      "Decreasing at 90 people per year",
    ],
    answer: 2,
    hints: [
      "The rate of change is $P'(t)$. Differentiate term by term with the power rule.",
      "$P'(t) = 150 - 6t$. Plug in $t = 10$ and check the sign.",
    ],
    steps: [
      "$P'(t) = 150 - 6t$.",
      "$P'(10) = 150 - 60 = 90$.",
      "$P'(10) > 0$, so the population is increasing.",
      "In 2020 the population is increasing at 90 people per year.",
    ],
    whyWrong: {
      0: "The derivative of $3t^2$ is $6t$, not $3t$. That gives $150 - 60 = 90$.",
      1: "That's $P(10)$, the population itself, not how fast it is changing.",
    },
  },
  {
    id: "x4-q8",
    topic: "4.3",
    prompt:
      "The value of an investment is $A(t) = 5000e^{0.04t}$ dollars, $t$ years after it is made. How fast is the value growing at $t = 10$?",
    choices: [
      "$5000e^{0.4}$ dollars per year",
      "$200$ dollars per year",
      "$2000e^{0.4}$ dollars per year",
      "$200e^{0.4}$ dollars per year",
    ],
    answer: 3,
    hints: [
      "Use the chain rule: $\\frac{d}{dt}e^{kt} = ke^{kt}$.",
      "$A'(t) = 5000(0.04)e^{0.04t} = 200e^{0.04t}$. Now plug in $t = 10$.",
    ],
    steps: [
      "$A'(t) = 5000 \\cdot 0.04\\, e^{0.04t} = 200e^{0.04t}$.",
      "$A'(10) = 200e^{0.04(10)} = 200e^{0.4}$.",
      "$200e^{0.4} \\approx 298.36$ dollars per year.",
    ],
    whyWrong: {
      0: "This forgets the chain rule factor $0.04$ from the exponent. That's $A(10)$, the value itself.",
      1: "That's $A'(0)$. At $t = 10$ the exponent is $0.4$, not $0$.",
    },
  },
  {
    id: "x4-q9",
    topic: "4.3",
    prompt:
      "The temperature outside is $T(t) = 70 - 10\\cos\\left(\\frac{\\pi t}{12}\\right)$ degrees Fahrenheit, $t$ hours after midnight. At $t = 6$, is it warming or cooling, and how fast?",
    choices: [
      "Cooling at $\\frac{5\\pi}{6}$ degrees Fahrenheit per hour",
      "Warming at $\\frac{5\\pi}{6}$ degrees Fahrenheit per hour",
      "Warming at $10$ degrees Fahrenheit per hour",
      "Neither; the rate is $0$ degrees Fahrenheit per hour",
    ],
    answer: 1,
    hints: [
      "Find $T'(t)$ with the chain rule. Remember $\\frac{d}{dt}\\cos u = -\\sin u \\cdot u'$.",
      "$T'(t) = -10 \\cdot \\left(-\\sin\\left(\\frac{\\pi t}{12}\\right)\\right) \\cdot \\frac{\\pi}{12}$. Simplify, then plug in $t = 6$.",
    ],
    steps: [
      "$T'(t) = 10 \\cdot \\frac{\\pi}{12}\\sin\\left(\\frac{\\pi t}{12}\\right) = \\frac{5\\pi}{6}\\sin\\left(\\frac{\\pi t}{12}\\right)$.",
      "$T'(6) = \\frac{5\\pi}{6}\\sin\\left(\\frac{\\pi}{2}\\right) = \\frac{5\\pi}{6}$.",
      "$T'(6) > 0$, so it is warming.",
      "Warming at $\\frac{5\\pi}{6} \\approx 2.62$ degrees Fahrenheit per hour.",
    ],
    whyWrong: {
      0: "Two negatives: the $-10$ and the $-\\sin$ from differentiating $\\cos$. They cancel, so $T'(6) > 0$.",
      2: "This forgets the chain rule factor $\\frac{\\pi}{12}$ from the inside function.",
      3: "$\\cos\\left(\\frac{\\pi}{2}\\right) = 0$, but the derivative has $\\sin$, and $\\sin\\left(\\frac{\\pi}{2}\\right) = 1$.",
    },
  },
  // ---------- 4.6 ----------
  {
    id: "x4-q10",
    topic: "4.6",
    prompt:
      "A differentiable function $f$ has $f(3) = 5$ and $f'(3) = -2$. Using the line tangent to the graph of $f$ at $x = 3$, estimate $f(3.1)$.",
    choices: ["$4.8$", "$5.2$", "$3$", "$5.1$"],
    answer: 0,
    hints: [
      "The tangent line at $x = 3$ is $L(x) = f(3) + f'(3)(x - 3)$.",
      "$L(x) = 5 - 2(x - 3)$. Plug in $x = 3.1$, so $x - 3 = 0.1$.",
    ],
    steps: [
      "$L(x) = 5 + (-2)(x - 3)$.",
      "$L(3.1) = 5 - 2(0.1) = 5 - 0.2$.",
      "$f(3.1) \\approx 4.8$.",
    ],
    whyWrong: {
      1: "The slope is $-2$, so moving right from $x = 3$ makes the estimate go down, not up.",
      2: "This uses a step of 1 instead of $0.1$. Multiply the slope by $x - 3 = 0.1$.",
    },
  },
  {
    id: "x4-q11",
    topic: "4.6",
    prompt:
      "Use the line tangent to $f(x) = \\sqrt{x}$ at $x = 9$ to approximate $\\sqrt{9.2}$. Is the approximation an over- or underestimate?",
    choices: [
      "$3.1$, an overestimate",
      "$3 + \\frac{1}{30} \\approx 3.033$, an underestimate",
      "$3 + \\frac{1}{30} \\approx 3.033$, an overestimate",
      "$3 + \\frac{1}{15} \\approx 3.067$, an overestimate",
    ],
    answer: 2,
    hints: [
      "Use $L(x) = f(9) + f'(9)(x - 9)$, then check the sign of $f''$ to decide over or under.",
      "$f'(x) = \\frac{1}{2\\sqrt{x}}$, so $f'(9) = \\frac{1}{6}$. For concavity, $f''(x) = -\\frac{1}{4}x^{-3/2}$.",
    ],
    steps: [
      "$f(9) = 3$.",
      "$f'(x) = \\frac{1}{2\\sqrt{x}}$, so $f'(9) = \\frac{1}{6}$.",
      "$L(9.2) = 3 + \\frac{1}{6}(0.2) = 3 + \\frac{1}{30} \\approx 3.033$.",
      "$f''(x) = -\\frac{1}{4}x^{-3/2} < 0$, so $f$ is concave down.",
      "Concave down means the tangent line lies above the curve: overestimate.",
    ],
    whyWrong: {
      1: "$f'' < 0$, so $f$ is concave down and the tangent line lies ABOVE the curve.",
      3: "This uses $f'(9) = \\frac{1}{3}$. Don't forget the 2: $f'(9) = \\frac{1}{2\\sqrt{9}} = \\frac{1}{6}$.",
    },
  },
  {
    id: "x4-q12",
    topic: "4.6",
    prompt:
      "Use the line tangent to $f(x) = e^x$ at $x = 0$ to approximate $e^{-0.2}$. Is the approximation an over- or underestimate?",
    choices: [
      "$0.8$, an overestimate",
      "$1.2$, an overestimate",
      "$0.2$, an underestimate",
      "$0.8$, an underestimate",
    ],
    answer: 3,
    hints: [
      "Use $L(x) = f(0) + f'(0)(x - 0)$, then check the sign of $f''$.",
      "$f(0) = e^0 = 1$ and $f'(0) = e^0 = 1$, so $L(x) = 1 + x$. For concavity, $f''(x) = e^x$.",
    ],
    steps: [
      "$f(0) = 1$ and $f'(x) = e^x$, so $f'(0) = 1$.",
      "$L(x) = 1 + x$.",
      "$L(-0.2) = 1 - 0.2 = 0.8$.",
      "$f''(x) = e^x > 0$, so $f$ is concave up.",
      "Concave up means the tangent line lies below the curve: underestimate.",
    ],
    whyWrong: {
      0: "$f'' = e^x > 0$, so $f$ is concave up and the tangent line lies BELOW the curve.",
      1: "The step is $x - 0 = -0.2$, so you subtract: $1 + (-0.2) = 0.8$.",
    },
  },
  // ---------- 4.7 ----------
  {
    id: "x4-q13",
    topic: "4.7",
    prompt: "Evaluate $\\displaystyle\\lim_{x \\to 0} \\frac{\\sin(4x)}{3x}$.",
    choices: ["$\\frac{3}{4}$", "$\\frac{4}{3}$", "$1$", "$0$"],
    answer: 1,
    hints: [
      "Plug in $x = 0$: the form is $\\frac{0}{0}$, so L'Hospital's Rule applies.",
      "Differentiate top and bottom separately. Use the chain rule on top: $\\frac{d}{dx}\\sin(4x) = 4\\cos(4x)$.",
    ],
    steps: [
      "At $x = 0$: $\\frac{\\sin 0}{0} = \\frac{0}{0}$, indeterminate.",
      "L'Hospital: $\\lim_{x \\to 0} \\frac{4\\cos(4x)}{3}$.",
      "Plug in: $\\frac{4\\cos 0}{3} = \\frac{4}{3}$.",
    ],
    whyWrong: {
      0: "The fraction is upside down. The 4 comes from the top, $\\frac{d}{dx}\\sin(4x) = 4\\cos(4x)$, and the 3 from the bottom.",
      2: "This forgets the chain rule factor 4 and the 3 in the denominator.",
    },
  },
  {
    id: "x4-q14",
    topic: "4.7",
    prompt: "Evaluate $\\displaystyle\\lim_{x \\to \\infty} \\frac{x^2}{e^x}$.",
    choices: ["$0$", "$\\infty$", "$2$", "$1$"],
    answer: 0,
    hints: [
      "Both top and bottom go to $\\infty$, so the form is $\\frac{\\infty}{\\infty}$: L'Hospital's Rule applies.",
      "After one application you get $\\frac{2x}{e^x}$, still $\\frac{\\infty}{\\infty}$. Apply the rule again.",
    ],
    steps: [
      "Form: $\\frac{\\infty}{\\infty}$, indeterminate.",
      "L'Hospital: $\\lim_{x \\to \\infty} \\frac{2x}{e^x}$, still $\\frac{\\infty}{\\infty}$.",
      "L'Hospital again: $\\lim_{x \\to \\infty} \\frac{2}{e^x}$.",
      "The top stays 2 while $e^x \\to \\infty$, so the limit is $0$.",
    ],
    whyWrong: {
      1: "$e^x$ grows much faster than $x^2$, so the denominator wins and the ratio goes to 0.",
      2: "After the second step you have $\\frac{2}{e^x}$, and the denominator still goes to $\\infty$. The 2 alone is not the limit.",
    },
  },
  {
    id: "x4-q15",
    topic: "4.7",
    prompt: "Evaluate $\\displaystyle\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2}$.",
    choices: ["$0$", "$-\\frac{1}{2}$", "$\\frac{1}{2}$", "$1$"],
    answer: 2,
    hints: [
      "Plug in $x = 0$: $\\frac{1 - 1}{0} = \\frac{0}{0}$, so L'Hospital's Rule applies.",
      "One application gives $\\frac{\\sin x}{2x}$, which is still $\\frac{0}{0}$. Check the form and apply the rule again.",
    ],
    steps: [
      "At $x = 0$: $\\frac{1 - \\cos 0}{0} = \\frac{0}{0}$.",
      "L'Hospital: $\\lim_{x \\to 0} \\frac{\\sin x}{2x}$, still $\\frac{0}{0}$.",
      "L'Hospital again: $\\lim_{x \\to 0} \\frac{\\cos x}{2}$.",
      "Plug in: $\\frac{\\cos 0}{2} = \\frac{1}{2}$.",
    ],
    whyWrong: {
      0: "$\\frac{\\sin x}{2x}$ is $\\frac{0}{0}$ at $x = 0$, which is not 0. Apply L'Hospital's Rule again.",
      1: "Sign slip: $\\frac{d}{dx}(1 - \\cos x) = 0 - (-\\sin x) = \\sin x$, not $-\\sin x$.",
    },
  },
];
