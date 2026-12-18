/* ==== hosting.js ==== */
/* Lightweight password gate for the public (static) version. */
(function () {
  const PASSWORD = 'math2026';
  const gate = document.getElementById('gate');
  const pass = document.getElementById('gatePass');
  const btn = document.getElementById('gateBtn');
  const error = document.getElementById('gateError');

  function unlock() {
    if (pass.value === PASSWORD) {
      sessionStorage.setItem('csca_auth', '1');
      gate.style.display = 'none';
    } else {
      error.textContent = 'Wrong password. Try again.';
      pass.value = '';
      pass.focus();
    }
  }

  if (sessionStorage.getItem('csca_auth') === '1') {
    gate.style.display = 'none';
  } else {
    btn.addEventListener('click', unlock);
    pass.addEventListener('keydown', e => { if (e.key === 'Enter') unlock(); });
    pass.focus();
  }
})();

/* ==== data.js ==== */
/* ============================================================
   CSCA Math Prep — content data
   Topics, question bank, glossary / formula sheets
   ============================================================ */

const TOPICS = [
  { id: 'numbers',      name: 'Numbers & Arithmetic', icon: '🔢', cn: '数字与运算', color: '#6366f1' },
  { id: 'algebra',      name: 'Algebra & Equations',  icon: '🧮', cn: '代数与方程', color: '#0ea5e9' },
  { id: 'functions',    name: 'Functions & Graphs',   icon: '📈', cn: '函数与图像', color: '#14b8a6' },
  { id: 'geometry',     name: 'Geometry',             icon: '📐', cn: '几何',       color: '#f59e0b' },
  { id: 'trigonometry', name: 'Trigonometry',         icon: '📡', cn: '三角函数',   color: '#ef4444' },
  { id: 'statistics',   name: 'Statistics & Chance',  icon: '🎲', cn: '统计与概率', color: '#a855f7' },
  { id: 'calculus',     name: 'Calculus Basics',      icon: '∫',  cn: '微积分基础', color: '#ec4899' },
  { id: 'sequences',    name: 'Sequences & Series',   icon: '🔗', cn: '数列',       color: '#84cc16' }
];

const DIFFICULTIES = {
  easy:   { label: 'Easy',   cls: 'easy' },
  medium: { label: 'Medium', cls: 'medium' },
  hard:   { label: 'Hard',   cls: 'hard' }
};

/* answer = index of the correct option (0-based) */
const QUESTIONS = [
  /* ---------------- Numbers & Arithmetic ---------------- */
  { id: 1, topic: 'numbers', difficulty: 'easy',
    q: 'What is the value of 2⁵ × 2³?',
    options: ['128', '256', '240', '512'], answer: 1,
    exp: 'When multiplying powers with the same base, add the exponents: 2⁵ × 2³ = 2⁸ = 256.' },
  { id: 2, topic: 'numbers', difficulty: 'medium',
    q: 'Simplify √50 + √8.',
    options: ['10√2', '7√2', '√58', '4√3'], answer: 1,
    exp: '√50 = √(25·2) = 5√2 and √8 = √(4·2) = 2√2. So 5√2 + 2√2 = 7√2.' },
  { id: 3, topic: 'numbers', difficulty: 'easy',
    q: 'If ¾ of a number is 48, what is the number?',
    options: ['36', '60', '64', '72'], answer: 2,
    exp: 'Let the number be x. Then ¾x = 48, so x = 48 × 4/3 = 64.' },
  { id: 4, topic: 'numbers', difficulty: 'medium',
    q: 'What is the greatest common divisor (GCD) of 84 and 126?',
    options: ['21', '42', '14', '28'], answer: 1,
    exp: '84 = 2²·3·7 and 126 = 2·3²·7. The common prime factors give 2·3·7 = 42.' },
  { id: 5, topic: 'numbers', difficulty: 'medium',
    q: 'Evaluate (−3)⁴ − (−2)³.',
    options: ['73', '65', '89', '−73'], answer: 2,
    exp: '(−3)⁴ = 81 (even power is positive) and (−2)³ = −8. So 81 − (−8) = 89.' },
  { id: 6, topic: 'numbers', difficulty: 'easy',
    q: 'A jacket costs $80 after a 20% discount. What was its original price?',
    options: ['$96', '$100', '$104', '$120'], answer: 1,
    exp: 'After a 20% discount you pay 80% of the price. Original = 80 ÷ 0.8 = $100.' },
  { id: 7, topic: 'numbers', difficulty: 'easy',
    q: 'Which of these numbers is the largest?',
    options: ['0.7', '2/3', '5/8', '0.68'], answer: 0,
    exp: 'Convert to decimals: 2/3 ≈ 0.667, 5/8 = 0.625, 0.68. The largest is 0.7.' },
  { id: 8, topic: 'numbers', difficulty: 'hard',
    q: 'Express the repeating decimal 0.454545… as a fraction in lowest terms.',
    options: ['9/20', '4/9', '5/11', '45/100'], answer: 2,
    exp: 'Let x = 0.4545… Then 100x = 45.4545…, so 100x − x = 45 → 99x = 45 → x = 45/99 = 5/11.' },
  { id: 9, topic: 'numbers', difficulty: 'medium',
    q: 'What is 15% of 240 plus 25% of 80?',
    options: ['46', '50', '56', '60'], answer: 2,
    exp: '15% of 240 = 36 and 25% of 80 = 20. Their sum is 56.' },
  { id: 10, topic: 'numbers', difficulty: 'hard',
    q: 'If a:b = 2:3 and b:c = 4:5, what is a:c?',
    options: ['8:15', '5:8', '6:15', '2:5'], answer: 0,
    exp: 'Make b the same: a:b = 8:12 and b:c = 12:15. Therefore a:c = 8:15.' },

  /* ---------------- Algebra & Equations ---------------- */
  { id: 11, topic: 'algebra', difficulty: 'easy',
    q: 'Solve for x: 3x + 7 = 22.',
    options: ['3', '5', '7', '9'], answer: 1,
    exp: 'Subtract 7 from both sides: 3x = 15, then divide by 3: x = 5.' },
  { id: 12, topic: 'algebra', difficulty: 'medium',
    q: 'Solve for x: 2(x − 3) = 4x + 2.',
    options: ['x = −4', 'x = 4', 'x = −2', 'x = 2'], answer: 0,
    exp: 'Expand: 2x − 6 = 4x + 2. Rearrange: −8 = 2x, so x = −4.' },
  { id: 13, topic: 'algebra', difficulty: 'easy',
    q: 'Factorise x² − 9.',
    options: ['(x − 3)²', '(x + 3)²', '(x − 3)(x + 3)', '(x − 9)(x + 1)'], answer: 2,
    exp: 'This is a difference of squares: a² − b² = (a − b)(a + b), so x² − 9 = (x − 3)(x + 3).' },
  { id: 14, topic: 'algebra', difficulty: 'medium',
    q: 'What are the roots of x² − 5x + 6 = 0?',
    options: ['1 and 6', '−2 and −3', '2 and 3', '−1 and −6'], answer: 2,
    exp: 'Factor: (x − 2)(x − 3) = 0, so x = 2 or x = 3.' },
  { id: 15, topic: 'algebra', difficulty: 'medium',
    q: 'Simplify (2x³)(3x²) ÷ (6x).',
    options: ['x⁴', 'x⁵', '6x⁴', 'x⁶'], answer: 0,
    exp: 'Multiply the coefficients and add exponents: 6x⁵ ÷ 6x = x⁴.' },
  { id: 16, topic: 'algebra', difficulty: 'medium',
    q: 'Solve the inequality 5 − 2x > 11.',
    options: ['x > 3', 'x < −3', 'x > −3', 'x < 3'], answer: 1,
    exp: '−2x > 6. Dividing by a negative number reverses the inequality: x < −3.' },
  { id: 17, topic: 'algebra', difficulty: 'medium',
    q: 'If x + y = 10 and x − y = 4, what is the value of xy?',
    options: ['12', '18', '21', '24'], answer: 2,
    exp: 'Adding the equations gives 2x = 14 → x = 7, then y = 3. So xy = 21.' },
  { id: 18, topic: 'algebra', difficulty: 'easy',
    q: 'If f(x) = x² + 2x, find f(−3).',
    options: ['3', '−3', '15', '9'], answer: 0,
    exp: 'f(−3) = (−3)² + 2(−3) = 9 − 6 = 3.' },
  { id: 19, topic: 'algebra', difficulty: 'hard',
    q: 'Simplify (a + b)² − (a − b)².',
    options: ['2a² + 2b²', '4ab', '2ab', '4a²'], answer: 1,
    exp: 'Expand both: (a² + 2ab + b²) − (a² − 2ab + b²) = 4ab.' },
  { id: 20, topic: 'algebra', difficulty: 'hard',
    q: 'Solve for x: (x + 2)/3 = (2x − 1)/4.',
    options: ['x = 4', 'x = 11/2', 'x = 5', 'x = 9/2'], answer: 1,
    exp: 'Cross-multiply: 4(x + 2) = 3(2x − 1) → 4x + 8 = 6x − 3 → 11 = 2x → x = 11/2.' },

  /* ---------------- Functions & Graphs ---------------- */
  { id: 21, topic: 'functions', difficulty: 'easy',
    q: 'What is the domain of f(x) = 1/(x − 2)?',
    options: ['All real numbers', 'x > 2', 'All real numbers except 2', 'x ≠ −2'], answer: 2,
    exp: 'Division by zero is undefined, so x − 2 ≠ 0 → x ≠ 2.' },
  { id: 22, topic: 'functions', difficulty: 'medium',
    q: 'If f(x) = 2x + 3, what is the inverse function f⁻¹(x)?',
    options: ['(x − 3)/2', '2x − 3', 'x/2 + 3', '(x + 3)/2'], answer: 0,
    exp: 'Let y = 2x + 3. Swap x and y: x = 2y + 3 → y = (x − 3)/2.' },
  { id: 23, topic: 'functions', difficulty: 'medium',
    q: 'The graph of y = x² is shifted 3 units right and 2 units up. What is the new equation?',
    options: ['y = (x + 3)² + 2', 'y = (x − 3)² + 2', 'y = (x − 3)² − 2', 'y = (x + 2)² + 3'], answer: 1,
    exp: 'A horizontal shift right by 3 replaces x with (x − 3); a vertical shift up by 2 adds 2.' },
  { id: 24, topic: 'functions', difficulty: 'medium',
    q: 'For f(x) = x² − 4x + 5, what is the minimum value?',
    options: ['0', '1', '4', '5'], answer: 1,
    exp: 'Complete the square: f(x) = (x − 2)² + 1. The minimum occurs at x = 2 and equals 1.' },
  { id: 25, topic: 'functions', difficulty: 'medium',
    q: 'Which of the following functions is odd?',
    options: ['f(x) = x² + 1', 'f(x) = |x| + 1', 'f(x) = x³', 'f(x) = 2ˣ'], answer: 2,
    exp: 'A function is odd if f(−x) = −f(x). For x³: (−x)³ = −x³. The others are even or neither.' },
  { id: 26, topic: 'functions', difficulty: 'easy',
    q: 'Solve 2ˣ = 16.',
    options: ['x = 3', 'x = 4', 'x = 8', 'x = 2'], answer: 1,
    exp: '16 = 2⁴, so x = 4.' },
  { id: 27, topic: 'functions', difficulty: 'easy',
    q: 'Evaluate log₂(32).',
    options: ['4', '5', '6', '16'], answer: 1,
    exp: '2⁵ = 32, therefore log₂(32) = 5.' },
  { id: 28, topic: 'functions', difficulty: 'hard',
    q: 'If f(x) = 3ˣ, which expression equals f(x + 2)?',
    options: ['f(x) + 2', '3f(x)', '9f(x)', 'f(x) + 9'], answer: 2,
    exp: 'f(x + 2) = 3ˣ⁺² = 3ˣ · 3² = 9 · 3ˣ = 9f(x).' },
  { id: 29, topic: 'functions', difficulty: 'easy',
    q: 'What is the range of y = x² + 1?',
    options: ['y ≥ 1', 'y > 0', 'All real numbers', 'y ≥ 0'], answer: 0,
    exp: 'Since x² ≥ 0, the smallest value of y is 1, so the range is y ≥ 1.' },
  { id: 30, topic: 'functions', difficulty: 'easy',
    q: 'What is the slope of the line through (1, 2) and (3, 6)?',
    options: ['1', '2', '4', '1/2'], answer: 1,
    exp: 'Slope = (6 − 2)/(3 − 1) = 4/2 = 2.' },

  /* ---------------- Geometry ---------------- */
  { id: 31, topic: 'geometry', difficulty: 'easy',
    q: 'What is the sum of the interior angles of a hexagon?',
    options: ['540°', '720°', '900°', '360°'], answer: 1,
    exp: 'Sum = (n − 2) × 180° = (6 − 2) × 180° = 720°.' },
  { id: 32, topic: 'geometry', difficulty: 'easy',
    q: 'A right triangle has legs of length 6 and 8. Find the hypotenuse.',
    options: ['10', '12', '14', '√28'], answer: 0,
    exp: 'By Pythagoras: c² = 6² + 8² = 36 + 64 = 100, so c = 10.' },
  { id: 33, topic: 'geometry', difficulty: 'easy',
    q: 'What is the area of a circle with radius 5?',
    options: ['10π', '25π', '5π', '50π'], answer: 1,
    exp: 'Area = πr² = π × 5² = 25π.' },
  { id: 34, topic: 'geometry', difficulty: 'easy',
    q: 'What is the volume of a cube with side length 4?',
    options: ['16', '48', '64', '96'], answer: 2,
    exp: 'Volume = s³ = 4³ = 64.' },
  { id: 35, topic: 'geometry', difficulty: 'medium',
    q: 'Two angles of a triangle are 45° and 55°. What is the third angle?',
    options: ['70°', '80°', '90°', '100°'], answer: 1,
    exp: 'Angles in a triangle sum to 180°: 180 − 45 − 55 = 80°.' },
  { id: 36, topic: 'geometry', difficulty: 'easy',
    q: 'A rectangle has perimeter 30 and length 8. What is its width?',
    options: ['6', '7', '8', '11'], answer: 1,
    exp: 'Perimeter = 2(l + w) = 30 → l + w = 15 → w = 15 − 8 = 7.' },
  { id: 37, topic: 'geometry', difficulty: 'medium',
    q: 'Two similar triangles have a scale factor of 3. What is the ratio of their areas?',
    options: ['3', '6', '9', '27'], answer: 2,
    exp: 'For similar figures, the area ratio is the square of the scale factor: 3² = 9.' },
  { id: 38, topic: 'geometry', difficulty: 'easy',
    q: 'Find the distance between the points (0, 0) and (3, 4).',
    options: ['5', '7', '12', '25'], answer: 0,
    exp: 'Distance = √((3−0)² + (4−0)²) = √(9 + 16) = √25 = 5.' },
  { id: 39, topic: 'geometry', difficulty: 'medium',
    q: 'What is the surface area of a sphere with radius 3?',
    options: ['12π', '27π', '36π', '81π'], answer: 2,
    exp: 'Surface area = 4πr² = 4π × 9 = 36π.' },
  { id: 40, topic: 'geometry', difficulty: 'medium',
    q: 'A regular polygon has an exterior angle of 60°. How many sides does it have?',
    options: ['4', '5', '6', '8'], answer: 2,
    exp: 'Exterior angles of a regular polygon sum to 360°, so n = 360/60 = 6 sides.' },

  /* ---------------- Trigonometry ---------------- */
  { id: 41, topic: 'trigonometry', difficulty: 'easy',
    q: 'What is the value of sin 30°?',
    options: ['1/2', '√2/2', '√3/2', '1'], answer: 0,
    exp: 'From the standard special-angle table, sin 30° = 1/2.' },
  { id: 42, topic: 'trigonometry', difficulty: 'easy',
    q: 'What is the value of tan 45°?',
    options: ['0', '1/2', '1', '√3'], answer: 2,
    exp: 'tan 45° = sin 45°/cos 45° = 1.' },
  { id: 43, topic: 'trigonometry', difficulty: 'medium',
    q: 'In a right triangle, the side opposite angle θ is 3 and the hypotenuse is 5. Find sin θ.',
    options: ['3/5', '4/5', '5/3', '3/4'], answer: 0,
    exp: 'sin θ = opposite / hypotenuse = 3/5.' },
  { id: 44, topic: 'trigonometry', difficulty: 'medium',
    q: 'If sin θ = 3/5 and θ is acute, what is cos θ?',
    options: ['4/5', '3/4', '5/4', '2/5'], answer: 0,
    exp: 'Using sin²θ + cos²θ = 1: cos²θ = 1 − 9/25 = 16/25, so cos θ = 4/5 (positive for acute θ).' },
  { id: 45, topic: 'trigonometry', difficulty: 'easy',
    q: 'If tan θ = 1 and θ is acute, what is θ?',
    options: ['30°', '45°', '60°', '90°'], answer: 1,
    exp: 'tan 45° = 1, so θ = 45°.' },
  { id: 46, topic: 'trigonometry', difficulty: 'medium',
    q: 'What is the fundamental period of sin x?',
    options: ['π', '2π', 'π/2', '4π'], answer: 1,
    exp: 'The sine function repeats every 2π radians.' },
  { id: 47, topic: 'trigonometry', difficulty: 'medium',
    q: 'Evaluate sin 150°.',
    options: ['−1/2', '1/2', '√3/2', '−√3/2'], answer: 1,
    exp: '150° is in quadrant II where sine is positive; sin 150° = sin(180° − 30°) = sin 30° = 1/2.' },
  { id: 48, topic: 'trigonometry', difficulty: 'medium',
    q: 'Convert 60° to radians.',
    options: ['π/6', 'π/4', 'π/3', '2π/3'], answer: 2,
    exp: 'Radians = degrees × π/180 = 60 × π/180 = π/3.' },
  { id: 49, topic: 'trigonometry', difficulty: 'hard',
    q: 'If cos θ = −1/2 and 0° ≤ θ ≤ 180°, what is θ?',
    options: ['60°', '120°', '150°', '240°'], answer: 1,
    exp: 'Cosine is negative in quadrant II, and cos 120° = −cos 60° = −1/2.' },
  { id: 50, topic: 'trigonometry', difficulty: 'hard',
    q: 'Simplify sin²θ + cos²θ.',
    options: ['0', '1', '2', 'tan²θ'], answer: 1,
    exp: 'This is the Pythagorean identity, true for every angle θ.' },

  /* ---------------- Statistics & Probability ---------------- */
  { id: 51, topic: 'statistics', difficulty: 'easy',
    q: 'Find the mean of 4, 7, 9 and 12.',
    options: ['7', '8', '9', '10'], answer: 1,
    exp: 'Mean = (4 + 7 + 9 + 12)/4 = 32/4 = 8.' },
  { id: 52, topic: 'statistics', difficulty: 'easy',
    q: 'Find the median of 3, 5, 7, 9, 11.',
    options: ['5', '7', '9', '6'], answer: 1,
    exp: 'The data is ordered and there are 5 values; the middle (third) value is 7.' },
  { id: 53, topic: 'statistics', difficulty: 'easy',
    q: 'A fair die is rolled. What is the probability of getting an even number?',
    options: ['1/6', '1/3', '1/2', '2/3'], answer: 2,
    exp: 'Three of the six outcomes (2, 4, 6) are even, so P = 3/6 = 1/2.' },
  { id: 54, topic: 'statistics', difficulty: 'medium',
    q: 'A bag contains 3 red and 2 blue balls. One ball is drawn at random. What is P(red)?',
    options: ['2/5', '3/5', '1/2', '3/2'], answer: 1,
    exp: 'There are 5 balls total and 3 are red, so P(red) = 3/5.' },
  { id: 55, topic: 'statistics', difficulty: 'easy',
    q: 'Find the range of the data set 5, 12, 8, 20, 3.',
    options: ['12', '15', '17', '20'], answer: 2,
    exp: 'Range = maximum − minimum = 20 − 3 = 17.' },
  { id: 56, topic: 'statistics', difficulty: 'medium',
    q: 'A fair coin is tossed twice. What is the probability of getting exactly one head?',
    options: ['1/4', '1/3', '1/2', '3/4'], answer: 2,
    exp: 'Outcomes: HH, HT, TH, TT. Two of the four have exactly one head, so P = 2/4 = 1/2.' },
  { id: 57, topic: 'statistics', difficulty: 'easy',
    q: 'What is the mode of 2, 3, 3, 5, 7?',
    options: ['2', '3', '4', '5'], answer: 1,
    exp: 'The mode is the value that occurs most often; 3 appears twice.' },
  { id: 58, topic: 'statistics', difficulty: 'medium',
    q: 'For a normal distribution, approximately what percentage of data lies within one standard deviation of the mean?',
    options: ['50%', '68%', '95%', '99.7%'], answer: 1,
    exp: 'The empirical rule (68–95–99.7) says about 68% of data lies within one standard deviation.' },
  { id: 59, topic: 'statistics', difficulty: 'easy',
    q: 'If P(A) = 0.3, what is P(not A)?',
    options: ['0.3', '0.7', '0.6', '1.3'], answer: 1,
    exp: 'Complement rule: P(not A) = 1 − P(A) = 1 − 0.3 = 0.7.' },
  { id: 60, topic: 'statistics', difficulty: 'hard',
    q: 'Two dice are rolled. What is the probability that the sum is 7?',
    options: ['1/12', '1/6', '5/36', '1/9'], answer: 1,
    exp: 'There are 36 equally likely outcomes. Six give a sum of 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1). P = 6/36 = 1/6.' },

  /* ---------------- Calculus Basics ---------------- */
  { id: 61, topic: 'calculus', difficulty: 'easy',
    q: 'Find the derivative of x² with respect to x.',
    options: ['x', '2x', 'x³/3', '2'], answer: 1,
    exp: 'By the power rule, d/dx(xⁿ) = n·xⁿ⁻¹, so d/dx(x²) = 2x.' },
  { id: 62, topic: 'calculus', difficulty: 'medium',
    q: 'Find the derivative of 3x³.',
    options: ['3x²', '9x²', 'x²', '9x³'], answer: 1,
    exp: 'd/dx(3x³) = 3 · 3x² = 9x².' },
  { id: 63, topic: 'calculus', difficulty: 'medium',
    q: 'Evaluate lim(x→0) sin x / x.',
    options: ['0', '1', '∞', 'undefined'], answer: 1,
    exp: 'This is a standard limit; by the squeeze theorem or L’Hôpital’s rule, the limit equals 1.' },
  { id: 64, topic: 'calculus', difficulty: 'medium',
    q: 'Evaluate the integral ∫ 2x dx.',
    options: ['x²', 'x² + C', '2 + C', '2x² + C'], answer: 1,
    exp: 'Using the power rule for integration: ∫2x dx = 2·x²/2 = x² + C.' },
  { id: 65, topic: 'calculus', difficulty: 'easy',
    q: 'What is the derivative of sin x?',
    options: ['−sin x', 'cos x', '−cos x', 'tan x'], answer: 1,
    exp: 'The basic derivative rule: d/dx(sin x) = cos x.' },
  { id: 66, topic: 'calculus', difficulty: 'medium',
    q: 'If f(x) = x³, find f′(2).',
    options: ['6', '8', '12', '4'], answer: 2,
    exp: 'f′(x) = 3x², so f′(2) = 3 × 4 = 12.' },
  { id: 67, topic: 'calculus', difficulty: 'easy',
    q: 'What is the derivative of a constant?',
    options: ['0', '1', 'The constant itself', 'Undefined'], answer: 0,
    exp: 'A constant does not change, so its rate of change (derivative) is 0.' },
  { id: 68, topic: 'calculus', difficulty: 'medium',
    q: 'Evaluate ∫₀¹ x dx.',
    options: ['1', '1/2', '1/3', '2'], answer: 1,
    exp: '∫₀¹ x dx = [x²/2]₀¹ = 1/2 − 0 = 1/2.' },
  { id: 69, topic: 'calculus', difficulty: 'easy',
    q: 'For f(x) = 4x + 1, what is the slope of the tangent line at any point?',
    options: ['1', '4', '4x', '0'], answer: 1,
    exp: 'The derivative f′(x) = 4 is constant, so the slope is 4 everywhere.' },
  { id: 70, topic: 'calculus', difficulty: 'medium',
    q: 'What is the derivative of eˣ?',
    options: ['xeˣ⁻¹', 'eˣ', '1/x', '0'], answer: 1,
    exp: 'The exponential function eˣ is its own derivative: d/dx(eˣ) = eˣ.' },

  /* ---------------- Sequences & Series ---------------- */
  { id: 71, topic: 'sequences', difficulty: 'medium',
    q: 'In the arithmetic sequence 3, 7, 11, …, what is the 10th term?',
    options: ['35', '39', '43', '40'], answer: 1,
    exp: 'a₁ = 3, d = 4. a₁₀ = a₁ + 9d = 3 + 36 = 39.' },
  { id: 72, topic: 'sequences', difficulty: 'medium',
    q: 'In the geometric sequence 2, 6, 18, …, what is the 5th term?',
    options: ['54', '162', '486', '108'], answer: 1,
    exp: 'a₁ = 2, r = 3. a₅ = a₁·r⁴ = 2 × 81 = 162.' },
  { id: 73, topic: 'sequences', difficulty: 'easy',
    q: 'What is the sum 1 + 2 + 3 + … + 20?',
    options: ['190', '200', '210', '220'], answer: 2,
    exp: 'Sum = n(n + 1)/2 = 20 × 21/2 = 210.' },
  { id: 74, topic: 'sequences', difficulty: 'hard',
    q: 'Find the sum of the infinite geometric series 1 + 1/2 + 1/4 + 1/8 + …',
    options: ['1', '1.5', '2', '∞'], answer: 2,
    exp: 'For |r| < 1, sum = a/(1 − r) = 1/(1 − 1/2) = 2.' },
  { id: 75, topic: 'sequences', difficulty: 'easy',
    q: 'If aₙ = 2n + 1, what is a₅?',
    options: ['9', '10', '11', '12'], answer: 2,
    exp: 'a₅ = 2(5) + 1 = 11.' },
  { id: 76, topic: 'sequences', difficulty: 'hard',
    q: 'An arithmetic sequence has a₁ = 5 and common difference d = 3. Find the sum of the first 10 terms.',
    options: ['155', '170', '185', '200'], answer: 2,
    exp: 'S₁₀ = (n/2)[2a₁ + (n−1)d] = 5[10 + 27] = 5 × 37 = 185.' },
  { id: 77, topic: 'sequences', difficulty: 'easy',
    q: 'What is the common ratio of 81, 27, 9, 3?',
    options: ['3', '1/3', '−3', '1/2'], answer: 1,
    exp: 'Each term is divided by 3, so r = 27/81 = 1/3.' },
  { id: 78, topic: 'sequences', difficulty: 'medium',
    q: 'What is the next number in the Fibonacci sequence 1, 1, 2, 3, 5, 8, …?',
    options: ['11', '12', '13', '14'], answer: 2,
    exp: 'Each term is the sum of the previous two: 5 + 8 = 13.' }
];

/* ---------------- Formula sheets / bilingual glossary ---------------- */
const FORMULAS = {
  numbers: [
    { term: 'Exponent rules', cn: '指数法则', formula: 'aᵐ·aⁿ = aᵐ⁺ⁿ,  (aᵐ)ⁿ = aᵐⁿ,  aᵐ/aⁿ = aᵐ⁻ⁿ', note: 'Same base → add exponents when multiplying.' },
    { term: 'Difference of squares', cn: '平方差', formula: 'a² − b² = (a − b)(a + b)', note: 'Useful for quick factorisation.' },
    { term: 'Percent change', cn: '百分比变化', formula: 'new = original × (1 ± r)', note: 'r is the rate written as a decimal.' },
    { term: 'Repeating decimal', cn: '循环小数', formula: '0.4̅5̅ = 45/99 = 5/11', note: 'Put the repeating block over the same number of 9s.' },
    { term: 'Ratio', cn: '比', formula: 'a : b = c : d  ⟹  ad = bc', note: 'Cross-multiplication solves proportion problems.' }
  ],
  algebra: [
    { term: 'Quadratic formula', cn: '求根公式', formula: 'x = (−b ± √(b² − 4ac)) / (2a)', note: 'Solves ax² + bx + c = 0.' },
    { term: 'Discriminant', cn: '判别式', formula: 'Δ = b² − 4ac', note: 'Δ > 0: two roots; Δ = 0: one; Δ < 0: none real.' },
    { term: 'Perfect square', cn: '完全平方', formula: '(a ± b)² = a² ± 2ab + b²', note: 'Also used to complete the square.' },
    { term: 'Inequality rule', cn: '不等式性质', formula: 'Multiply/divide by a negative → reverse sign', note: 'The most common algebra trap.' },
    { term: 'Linear system', cn: '线性方程组', formula: 'Elimination or substitution', note: 'Add/subtract equations to remove one variable.' }
  ],
  functions: [
    { term: 'Slope', cn: '斜率', formula: 'm = (y₂ − y₁)/(x₂ − x₁)', note: 'Rate of change of a line.' },
    { term: 'Vertex form', cn: '顶点式', formula: 'y = a(x − h)² + k', note: 'Vertex is (h, k).' },
    { term: 'Inverse function', cn: '反函数', formula: 'Swap x and y, then solve for y', note: 'f(f⁻¹(x)) = x.' },
    { term: 'Logarithm', cn: '对数', formula: 'logₐ(b) = c  ⟺  aᶜ = b', note: 'A logarithm is an exponent.' },
    { term: 'Transformations', cn: '图像变换', formula: 'f(x − h) shifts right h; f(x) + k shifts up k', note: 'Horizontal shifts work opposite to the sign.' }
  ],
  geometry: [
    { term: 'Polygon angles', cn: '多边形内角', formula: 'Sum = (n − 2) × 180°', note: 'Exterior angles always sum to 360°.' },
    { term: 'Pythagoras', cn: '勾股定理', formula: 'a² + b² = c²', note: 'Right triangle; c is the hypotenuse.' },
    { term: 'Circle', cn: '圆', formula: 'A = πr²,  C = 2πr', note: 'Radius r.' },
    { term: 'Sphere', cn: '球', formula: 'V = (4/3)πr³,  SA = 4πr²', note: '3D shapes appear often in CSCA.' },
    { term: 'Coordinate distance', cn: '两点距离', formula: 'd = √((x₂−x₁)² + (y₂−y₁)²)', note: 'Derived from Pythagoras.' },
    { term: 'Similar figures', cn: '相似图形', formula: 'Length ratio k ⟹ area ratio k², volume k³', note: 'Remember to square/cube the scale factor.' }
  ],
  trigonometry: [
    { term: 'Pythagorean identity', cn: '三角恒等式', formula: 'sin²θ + cos²θ = 1', note: 'The most useful trig identity.' },
    { term: 'Definitions', cn: '三角函数定义', formula: 'sin = opp/hyp, cos = adj/hyp, tan = opp/adj', note: 'SOH-CAH-TOA.' },
    { term: 'Special angles', cn: '特殊角', formula: 'sin30=1/2, sin45=√2/2, sin60=√3/2', note: 'Learn the 30-45-60 table by heart.' },
    { term: 'Radians', cn: '弧度', formula: 'π rad = 180°;  rad = deg × π/180', note: 'Calculus uses radians.' },
    { term: 'Quadrant signs', cn: '象限符号', formula: 'I: all +, II: sin +, III: tan +, IV: cos +', note: 'Use ASTC / “All Students Take Calculus”.' }
  ],
  statistics: [
    { term: 'Mean', cn: '平均数', formula: 'x̄ = Σx / n', note: 'Sensitive to extreme values.' },
    { term: 'Median & mode', cn: '中位数与众数', formula: 'Middle value / most frequent value', note: 'Sort the data before finding the median.' },
    { term: 'Range', cn: '极差', formula: 'max − min', note: 'Simplest measure of spread.' },
    { term: 'Probability', cn: '概率', formula: 'P(A) = favourable / total; P(not A) = 1 − P(A)', note: '0 ≤ P(A) ≤ 1.' },
    { term: 'Independent events', cn: '独立事件', formula: 'P(A and B) = P(A) × P(B)', note: 'Use for repeated tosses / draws with replacement.' },
    { term: 'Empirical rule', cn: '经验法则', formula: '68% within 1σ, 95% within 2σ, 99.7% within 3σ', note: 'For normal distributions.' }
  ],
  calculus: [
    { term: 'Power rule', cn: '幂求导法则', formula: 'd/dx(xⁿ) = n·xⁿ⁻¹', note: 'Works for any real n.' },
    { term: 'Common derivatives', cn: '常用导数', formula: '(sin x)′=cos x, (cos x)′=−sin x, (eˣ)′=eˣ', note: '(ln x)′ = 1/x.' },
    { term: 'Product & quotient', cn: '乘积与商的求导', formula: '(uv)′=u′v+uv′, (u/v)′=(u′v−uv′)/v²', note: 'Learn the order of terms.' },
    { term: 'Integral power rule', cn: '幂积分法则', formula: '∫xⁿ dx = xⁿ⁺¹/(n+1) + C  (n ≠ −1)', note: 'Always add the constant C for indefinite integrals.' },
    { term: 'Fundamental theorem', cn: '微积分基本定理', formula: '∫ₐᵇ f(x)dx = F(b) − F(a)', note: 'F is an antiderivative of f.' }
  ],
  sequences: [
    { term: 'Arithmetic sequence', cn: '等差数列', formula: 'aₙ = a₁ + (n − 1)d', note: 'd = common difference.' },
    { term: 'Arithmetic sum', cn: '等差求和', formula: 'Sₙ = n/2 · (a₁ + aₙ) = n/2 · [2a₁ + (n−1)d]', note: 'Average of first and last times n.' },
    { term: 'Geometric sequence', cn: '等比数列', formula: 'aₙ = a₁·rⁿ⁻¹', note: 'r = common ratio.' },
    { term: 'Infinite geometric sum', cn: '无穷等比求和', formula: 'S∞ = a₁/(1 − r),  |r| < 1', note: 'Only converges when |r| < 1.' },
    { term: 'Sum of integers', cn: '自然数求和', formula: '1 + 2 + … + n = n(n + 1)/2', note: 'Very common in CSCA questions.' }
  ]
};

/* ==== i18n.js ==== */
/* ============================================================
   CSCA Math Prep — Russian localization
   Loaded before app.js. Every translated string is optional:
   app.js falls back to the original English text.
   ============================================================ */

const I18N = {
  ru: {
    ui: {
      /* header / footer */
      nav_home: 'Главная',
      nav_topics: 'Темы',
      nav_practice: 'Практика',
      nav_mistakes: 'Ошибки',
      nav_stats: 'Статистика',
      nav_formulas: 'Формулы',
      nav_archive: 'Экзамены',
      archive_title: 'Архив экзаменов',
      archive_desc: 'Реальные экзамены и пробные варианты с ответами и разборами',
      archive_real: 'Реальные экзамены',
      archive_real_desc: 'Задания с подробными текстовыми решениями',
      archive_mocks: 'Пробные варианты из PDF',
      archive_mocks_desc: 'Задания с ключами ответов; текстовые объяснения добавляются постепенно',
      archive_pdf: 'Исходные PDF-файлы',
      archive_pdf_desc: 'Все файлы из папки CSCA на рабочем столе',
      archive_tab_tests: 'Тесты',
      archive_tests_title: 'Пробные экзамены',
      archive_tests_desc: 'Каждый файл — отдельный тест. Задания идут строго по порядку.',
      start_paper: 'Начать тест →',
      correct_answer: 'Правильный ответ: {letter}',
      archive_tab_pages: 'Страницы PDF',
      archive_tab_crops: 'Задания картинками',
      crops_hint: 'Каждое задание и ключ ответов вырезаны из исходных PDF — без перевода и исправлений.',
      answer_key: 'Ключ ответов',
      show_text: 'Показать текст задания',
      question_n: 'Задание {n}',
      formula_search: 'Поиск по разделам...',
      formula_jump: 'Перейти к разделу',
      archive_pages_hint: 'Все страницы файлов в точном виде — без перевода и исправлений.',
      archive_select_doc: 'Выберите файл',
      archive_page: 'Страница {n}',
      practice_session: 'Пройти вариант →',
      practice_all_real: 'Все реальные экзамены →',
      practice_all_mocks: 'Все пробники →',
      questions_count: '{n} заданий',
      open_pdf: 'Открыть PDF ↗',
      source_label: 'Источник',
      exp_en_label: 'Решение (EN)',
      exp_pending: 'Текстовое объяснение добавляется постепенно; в исходном PDF есть ссылка на видеоразбор.',
      theme_title: 'Переключить тёмную тему',
      header_switch: 'Сменить язык',
      menu_label: 'Меню',
      footer_1: 'CSCA Math Prep · Создан для иностранных абитуриентов китайских университетов',
      footer_2: 'Ваш прогресс сохраняется автоматически в этом браузере.',

      /* home */
      hero_title_1: 'Освойте математику',
      hero_title_2: 'CSCA.',
      hero_desc: 'Практикуйтесь в задачах, разбирайте подробные объяснения и отслеживайте каждую тему. Всё, что нужно, чтобы прийти на экзамен уверенно.',
      hero_btn_start: 'Начать подготовку →',
      hero_btn_formulas: 'Шпаргалка формул',
      hero_stat_1: 'Вопросов для практики',
      hero_stat_2: 'Тем CSCA',
      hero_stat_3: 'Пройдено тестов',
      progress_title: 'Ваш прогресс',
      progress_desc: 'Краткий обзор ваших результатов',
      st_answered: 'Отвечено вопросов',
      st_accuracy: 'Общая точность',
      st_streak: 'Серия занятий',
      st_mistakes: 'Ошибок к повторению',
      sub_start: 'Начните первый тест',
      sub_keep: 'Продолжайте в том же духе!',
      sub_correct: 'Правильных ответов',
      sub_no_data: 'Пока нет данных',
      sub_days: 'Дни занятий подряд',
      sub_clear: 'Всё чисто — отлично!',
      sub_review: 'Повторите их, чтобы улучшить результат',
      explore_title: 'Разделы',
      explore_desc: 'Выберите тему и разберите её подробно',
      view_all: 'Все темы →',
      topic_not_started: 'Не начато',
      topic_accuracy: 'точность',
      topic_covered: 'пройдено',
      practice_topic: 'Практика по теме →',
      focus_title: 'Слабые места',
      focus_desc: 'Темы, где вы потеряли больше всего баллов',
      focus_text: 'Средняя точность {pct}% — немного дополнительной практики здесь сильно поможет.',
      focus_btn: 'Практика: {name} →',

      /* topics */
      topics_title: 'Все темы',
      topics_desc: 'Восемь разделов математической части CSCA',
      mixed_practice: 'Смешанная практика →',
      exam_tip: 'Совет: вопросы CSCA по математике — это тест с выбором ответа и ограничением времени. Тренируйте и скорость, и точность: хотя бы раз в неделю проходите тест в режиме экзамена с таймером.',

      /* setup */
      setup_title: 'Настройте занятие',
      setup_desc: 'Выберите то, над чем хотите работать.',
      f_topic: 'Тема',
      f_count: 'Количество вопросов',
      f_difficulty: 'Сложность',
      f_mode: 'Режим',
      all_topics: 'Все темы',
      mixed_diff: 'Смешанная',
      all_questions: 'Все вопросы',
      questions_n: '{n} вопросов',
      mode_practice: 'Практика — ответ и объяснение сразу',
      mode_exam: 'Экзамен — разбор после отправки',
      timer_title: 'Включить таймер',
      timer_1: '1 минута на вопрос',
      timer_2: '2 минуты на вопрос',
      summary_title: 'Итоги занятия',
      s_questions: 'Вопросов',
      s_difficulty: 'Сложность',
      s_mode: 'Режим',
      s_practice: 'Практика',
      s_exam: 'Экзамен',
      s_time: 'Лимит времени',
      off: 'Выкл.',
      start_test: 'Начать тест →',
      setup_tip: 'Совет: неверные ответы сохраняются автоматически — их можно будет повторить.',

      /* quiz */
      exit_test: 'Выйти из теста',
      question_of: 'Вопрос {i} из {n}',
      exam_mode: 'РЕЖИМ ЭКЗАМЕНА',
      practice_mode: 'РЕЖИМ ПРАКТИКИ',
      question_label: 'ВОПРОС {i}/{n}',
      answered_count: '{n}/{total} отвечено',
      correct_title: '✓ Верно!',
      wrong_title: '✕ Не совсем — правильный ответ: {letter}',
      flag: '🚩 Отметить',
      flagged: '🚩 Отмечен',
      flag_later: '🚩 Отметить на потом',
      next_q: 'Следующий вопрос →',
      finish_test: 'Завершить тест ✓',
      prev: '← Назад',
      next: 'Далее →',
      submit_test: 'Отправить тест',
      navigator_title: 'Навигатор вопросов',
      navigator_desc: 'Перейдите к любому вопросу',
      legend_current: 'Текущий',
      legend_answered: 'Отвечен',
      legend_flagged: 'Отмечен',

      /* results */
      time_up: 'Время вышло! Тест отправлен автоматически.',
      res_excellent: 'Отличная работа! 🎉',
      res_good: 'Хороший прогресс 👍',
      res_keep: 'Продолжайте практиковаться 💪',
      m_correct: 'Верно',
      m_incorrect: 'Неверно',
      m_time: 'Время',
      m_points: 'Баллы',
      retry_missed: 'Повторить {n} ошибок →',
      new_session: 'Новый тест →',
      same_settings: 'Те же настройки',
      dashboard: 'Главная',
      breakdown_title: 'Результаты по темам',
      breakdown_desc: 'Как вы справились с каждым разделом',
      review_title: 'Разбор всех вопросов',
      review_desc: 'Правильные ответы и объяснения',
      badge_correct: 'ВЕРНО',
      badge_incorrect: 'НЕВЕРНО',
      explanation: 'Объяснение: ',

      /* mistakes */
      mistakes_title: 'Работа над ошибками',
      mistakes_desc: 'Сюда собираются неверные ответы',
      no_mistakes_title: 'Ошибок нет',
      no_mistakes_text: 'Каждый неверный ответ сохраняется здесь автоматически. Сейчас всё чисто!',
      revisit: '{n} вопросов к повторению',
      review_all: 'Повторить все →',
      clear_list: 'Очистить список',
      how_it_works: 'Как это работает: ответьте на сохранённый вопрос верно в любом тесте — и он исчезнет из списка.',
      missed_times: 'Ошибок: {n}',
      last: 'Последний раз:',
      mastered: 'Отметить как выученный ✓',
      similar_title: 'Похожие задания',
      practice_similar: 'Повторить похожие ({n}) →',
      review_with_similar: 'Повторить всё + похожие →',

      /* statistics */
      stats_title: 'Ваша статистика',
      stats_desc: 'Каждый ответ рассказывает свою историю — вот ваша',
      reset_progress: 'Сбросить прогресс',
      total_answers: 'Всего ответов',
      best_score: 'Лучший результат',
      active_days: 'Дни занятий',
      accuracy_topic: 'Точность по темам',
      difficulty_mix: 'По сложности',
      answers_word: 'ответов',
      recent_title: 'Последние тесты',
      recent_desc: 'Последние 12 сессий',
      th_date: 'Дата',
      th_topic: 'Тема',
      th_mode: 'Режим',
      th_result: 'Результат',
      th_time: 'Время',
      no_sessions: 'Пока нет тестов. Пройдите тест, чтобы увидеть историю здесь.',
      difficulty_easy: 'Лёгкий',
      difficulty_medium: 'Средний',
      difficulty_hard: 'Сложный',

      /* formulas */
      formulas_title: 'Шпаргалка формул',
      formulas_desc: 'Ключевые формулы CSCA с китайскими терминами для двуязычной подготовки',
      formula_tab_sheet: 'Шпаргалка',
      formula_tab_archive: 'Архив (27 страниц)',
      formula_tab_test: 'Тест по формулам',
      formula_test_desc: '35 вопросов по формулам из твоего сборника. После каждого ответа — объяснение.',
      formula_test_start: 'Начать тест по формулам →',
      formula_archive_hint: 'Все страницы из файла «формулы__7_.pdf» — формулы, таблицы и графики в исходном виде.',
      formula_open_pdf: 'Открыть исходный PDF ↗',
      formula_page: 'Страница {n}',

      /* modals and toasts */
      leave_title: 'Покинуть тест?',
      leave_text: 'Текущие ответы в этой сессии будут потеряны.',
      leave_btn: 'Выйти',
      submit_title: 'Отправить незавершённый тест?',
      submit_text: 'Вы ответили на {a} из {n} вопросов. Неотвеченные считаются неверными.',
      submit_btn: 'Всё равно отправить',
      clear_mistakes_title: 'Очистить список ошибок?',
      clear_mistakes_text: 'Все сохранённые неверные ответы будут удалены. Статистика не изменится.',
      clear_btn: 'Очистить',
      reset_title: 'Сбросить весь прогресс?',
      reset_text: 'Ответы, ошибки и история тестов будут удалены. Это действие нельзя отменить.',
      reset_btn: 'Сбросить всё',
      cancel: 'Отмена',
      toast_no_questions: 'Нет вопросов по выбранным фильтрам.',
      toast_mastered: 'Отмечено как выученное.',
      toast_cleared: 'Список ошибок очищен.',
      toast_reset: 'Прогресс сброшен.',
      label_missed_questions: 'Ошибки',
      label_mistake_review: 'Работа над ошибками'
    },

    difficulties: { easy: 'Лёгкий', medium: 'Средний', hard: 'Сложный' },

    topics: {
      numbers: 'Числа и арифметика',
      algebra: 'Алгебра и уравнения',
      functions: 'Функции и графики',
      geometry: 'Геометрия',
      trigonometry: 'Тригонометрия',
      statistics: 'Статистика и вероятность',
      calculus: 'Основы математического анализа',
      sequences: 'Последовательности'
    },

    questions: {
      1: { q: 'Чему равно 2⁵ × 2³?', options: ['128', '256', '240', '512'], exp: 'При умножении степеней с одинаковым основанием показатели складываются: 2⁵ × 2³ = 2⁸ = 256.' },
      2: { q: 'Упростите √50 + √8.', options: ['10√2', '7√2', '√58', '4√3'], exp: '√50 = √(25·2) = 5√2, а √8 = √(4·2) = 2√2. Значит, 5√2 + 2√2 = 7√2.' },
      3: { q: 'Если ¾ числа равно 48, чему равно само число?', options: ['36', '60', '64', '72'], exp: 'Пусть число равно x. Тогда ¾x = 48, откуда x = 48 × 4/3 = 64.' },
      4: { q: 'Найдите наибольший общий делитель чисел 84 и 126.', options: ['21', '42', '14', '28'], exp: '84 = 2²·3·7, 126 = 2·3²·7. Общие простые множители дают 2·3·7 = 42.' },
      5: { q: 'Вычислите (−3)⁴ − (−2)³.', options: ['73', '65', '89', '−73'], exp: '(−3)⁴ = 81 (чётная степень положительна), (−2)³ = −8. Значит, 81 − (−8) = 89.' },
      6: { q: 'Куртка стоит $80 после скидки 20%. Какова была исходная цена?', options: ['$96', '$100', '$104', '$120'], exp: 'После скидки 20% вы платите 80% исходной цены. Исходная цена = 80 ÷ 0.8 = $100.' },
      7: { q: 'Какое из чисел наибольшее?', options: ['0.7', '2/3', '5/8', '0.68'], exp: 'Переведём в десятичные: 2/3 ≈ 0.667, 5/8 = 0.625, 0.68. Наибольшее — 0.7.' },
      8: { q: 'Запишите периодическую дробь 0.454545… в виде несократимой дроби.', options: ['9/20', '4/9', '5/11', '45/100'], exp: 'Пусть x = 0.4545… Тогда 100x = 45.4545…, значит 100x − x = 45 → 99x = 45 → x = 45/99 = 5/11.' },
      9: { q: 'Найдите 15% от 240 плюс 25% от 80.', options: ['46', '50', '56', '60'], exp: '15% от 240 = 36, 25% от 80 = 20. Сумма равна 56.' },
      10: { q: 'Если a:b = 2:3 и b:c = 4:5, чему равно a:c?', options: ['8:15', '5:8', '6:15', '2:5'], exp: 'Приведём b к одному значению: a:b = 8:12, b:c = 12:15. Значит, a:c = 8:15.' },

      11: { q: 'Решите уравнение 3x + 7 = 22.', options: ['3', '5', '7', '9'], exp: 'Вычтем 7 из обеих частей: 3x = 15, затем разделим на 3: x = 5.' },
      12: { q: 'Решите уравнение 2(x − 3) = 4x + 2.', options: ['x = −4', 'x = 4', 'x = −2', 'x = 2'], exp: 'Раскроем скобки: 2x − 6 = 4x + 2. Перенесём члены: −8 = 2x, значит x = −4.' },
      13: { q: 'Разложите на множители x² − 9.', options: ['(x − 3)²', '(x + 3)²', '(x − 3)(x + 3)', '(x − 9)(x + 1)'], exp: 'Это разность квадратов: a² − b² = (a − b)(a + b), значит x² − 9 = (x − 3)(x + 3).' },
      14: { q: 'Найдите корни уравнения x² − 5x + 6 = 0.', options: ['1 и 6', '−2 и −3', '2 и 3', '−1 и −6'], exp: 'Разложим: (x − 2)(x − 3) = 0, откуда x = 2 или x = 3.' },
      15: { q: 'Упростите (2x³)(3x²) ÷ (6x).', options: ['x⁴', 'x⁵', '6x⁴', 'x⁶'], exp: 'Перемножим коэффициенты и сложим показатели: 6x⁵ ÷ 6x = x⁴.' },
      16: { q: 'Решите неравенство 5 − 2x > 11.', options: ['x > 3', 'x < −3', 'x > −3', 'x < 3'], exp: 'Получим −2x > 6. При делении на отрицательное число знак неравенства меняется: x < −3.' },
      17: { q: 'Если x + y = 10 и x − y = 4, чему равно xy?', options: ['12', '18', '21', '24'], exp: 'Сложим уравнения: 2x = 14 → x = 7, тогда y = 3. Значит xy = 21.' },
      18: { q: 'Если f(x) = x² + 2x, найдите f(−3).', options: ['3', '−3', '15', '9'], exp: 'f(−3) = (−3)² + 2(−3) = 9 − 6 = 3.' },
      19: { q: 'Упростите (a + b)² − (a − b)².', options: ['2a² + 2b²', '4ab', '2ab', '4a²'], exp: 'Раскроем: (a² + 2ab + b²) − (a² − 2ab + b²) = 4ab.' },
      20: { q: 'Решите уравнение (x + 2)/3 = (2x − 1)/4.', options: ['x = 4', 'x = 11/2', 'x = 5', 'x = 9/2'], exp: 'Умножим накрест: 4(x + 2) = 3(2x − 1) → 4x + 8 = 6x − 3 → 11 = 2x → x = 11/2.' },

      21: { q: 'Какова область определения функции f(x) = 1/(x − 2)?', options: ['Все действительные числа', 'x > 2', 'Все действительные числа, кроме 2', 'x ≠ −2'], exp: 'Деление на ноль невозможно, поэтому x − 2 ≠ 0 → x ≠ 2.' },
      22: { q: 'Если f(x) = 2x + 3, найдите обратную функцию f⁻¹(x).', options: ['(x − 3)/2', '2x − 3', 'x/2 + 3', '(x + 3)/2'], exp: 'Пусть y = 2x + 3. Поменяем x и y местами: x = 2y + 3 → y = (x − 3)/2.' },
      23: { q: 'График y = x² сдвинули на 3 вправо и на 2 вверх. Каково новое уравнение?', options: ['y = (x + 3)² + 2', 'y = (x − 3)² + 2', 'y = (x − 3)² − 2', 'y = (x + 2)² + 3'], exp: 'Сдвиг вправо на 3 заменяет x на (x − 3), сдвиг вверх на 2 добавляет 2.' },
      24: { q: 'Для f(x) = x² − 4x + 5 найдите наименьшее значение.', options: ['0', '1', '4', '5'], exp: 'Выделим полный квадрат: f(x) = (x − 2)² + 1. Минимум при x = 2 равен 1.' },
      25: { q: 'Какая из функций нечётная?', options: ['f(x) = x² + 1', 'f(x) = |x| + 1', 'f(x) = x³', 'f(x) = 2ˣ'], exp: 'Функция нечётная, если f(−x) = −f(x). Для x³: (−x)³ = −x³. Остальные нечётными не являются.' },
      26: { q: 'Решите уравнение 2ˣ = 16.', options: ['x = 3', 'x = 4', 'x = 8', 'x = 2'], exp: '16 = 2⁴, значит x = 4.' },
      27: { q: 'Вычислите log₂(32).', options: ['4', '5', '6', '16'], exp: '2⁵ = 32, поэтому log₂(32) = 5.' },
      28: { q: 'Если f(x) = 3ˣ, какое выражение равно f(x + 2)?', options: ['f(x) + 2', '3f(x)', '9f(x)', 'f(x) + 9'], exp: 'f(x + 2) = 3ˣ⁺² = 3ˣ · 3² = 9 · 3ˣ = 9f(x).' },
      29: { q: 'Какова область значений y = x² + 1?', options: ['y ≥ 1', 'y > 0', 'Все действительные числа', 'y ≥ 0'], exp: 'Так как x² ≥ 0, наименьшее значение y равно 1, значит область значений y ≥ 1.' },
      30: { q: 'Найдите наклон прямой, проходящей через точки (1, 2) и (3, 6).', options: ['1', '2', '4', '1/2'], exp: 'Наклон = (6 − 2)/(3 − 1) = 4/2 = 2.' },

      31: { q: 'Чему равна сумма внутренних углов шестиугольника?', options: ['540°', '720°', '900°', '360°'], exp: 'Сумма = (n − 2) × 180° = (6 − 2) × 180° = 720°.' },
      32: { q: 'Катеты прямоугольного треугольника равны 6 и 8. Найдите гипотенузу.', options: ['10', '12', '14', '√28'], exp: 'По теореме Пифагора: c² = 6² + 8² = 36 + 64 = 100, значит c = 10.' },
      33: { q: 'Найдите площадь круга радиуса 5.', options: ['10π', '25π', '5π', '50π'], exp: 'Площадь = πr² = π × 5² = 25π.' },
      34: { q: 'Найдите объём куба со стороной 4.', options: ['16', '48', '64', '96'], exp: 'Объём = s³ = 4³ = 64.' },
      35: { q: 'Два угла треугольника равны 45° и 55°. Найдите третий угол.', options: ['70°', '80°', '90°', '100°'], exp: 'Сумма углов треугольника 180°: 180 − 45 − 55 = 80°.' },
      36: { q: 'Периметр прямоугольника равен 30, длина 8. Найдите ширину.', options: ['6', '7', '8', '11'], exp: 'Периметр = 2(длина + ширина) = 30 → длина + ширина = 15 → ширина = 15 − 8 = 7.' },
      37: { q: 'Два подобных треугольника имеют коэффициент подобия 3. Каково отношение их площадей?', options: ['3', '6', '9', '27'], exp: 'Для подобных фигур отношение площадей равно квадрату коэффициента: 3² = 9.' },
      38: { q: 'Найдите расстояние между точками (0, 0) и (3, 4).', options: ['5', '7', '12', '25'], exp: 'Расстояние = √((3−0)² + (4−0)²) = √(9 + 16) = √25 = 5.' },
      39: { q: 'Найдите площадь поверхности шара радиуса 3.', options: ['12π', '27π', '36π', '81π'], exp: 'Площадь поверхности = 4πr² = 4π × 9 = 36π.' },
      40: { q: 'Правильный многоугольник имеет внешний угол 60°. Сколько у него сторон?', options: ['4', '5', '6', '8'], exp: 'Сумма внешних углов правильного многоугольника 360°, значит n = 360/60 = 6.' },

      41: { q: 'Чему равно sin 30°?', options: ['1/2', '√2/2', '√3/2', '1'], exp: 'Из таблицы специальных углов: sin 30° = 1/2.' },
      42: { q: 'Чему равно tan 45°?', options: ['0', '1/2', '1', '√3'], exp: 'tan 45° = sin 45°/cos 45° = 1.' },
      43: { q: 'В прямоугольном треугольнике противолежащий катет равен 3, гипотенуза 5. Найдите sin θ.', options: ['3/5', '4/5', '5/3', '3/4'], exp: 'sin θ = противолежащий катет / гипотенуза = 3/5.' },
      44: { q: 'Если sin θ = 3/5 и θ — острый угол, чему равно cos θ?', options: ['4/5', '3/4', '5/4', '2/5'], exp: 'Из sin²θ + cos²θ = 1: cos²θ = 1 − 9/25 = 16/25, значит cos θ = 4/5 (для острого угла положительно).' },
      45: { q: 'Если tan θ = 1 и θ — острый угол, чему равно θ?', options: ['30°', '45°', '60°', '90°'], exp: 'tan 45° = 1, значит θ = 45°.' },
      46: { q: 'Каков основной период функции sin x?', options: ['π', '2π', 'π/2', '4π'], exp: 'Функция синуса повторяется каждые 2π радиан.' },
      47: { q: 'Вычислите sin 150°.', options: ['−1/2', '1/2', '√3/2', '−√3/2'], exp: '150° — во II четверти, где синус положителен; sin 150° = sin(180° − 30°) = sin 30° = 1/2.' },
      48: { q: 'Переведите 60° в радианы.', options: ['π/6', 'π/4', 'π/3', '2π/3'], exp: 'Радианы = градусы × π/180 = 60 × π/180 = π/3.' },
      49: { q: 'Если cos θ = −1/2 и 0° ≤ θ ≤ 180°, чему равно θ?', options: ['60°', '120°', '150°', '240°'], exp: 'Косинус отрицателен во II четверти, и cos 120° = −cos 60° = −1/2.' },
      50: { q: 'Упростите sin²θ + cos²θ.', options: ['0', '1', '2', 'tan²θ'], exp: 'Это основное тригонометрическое тождество, верное для любого угла θ.' },

      51: { q: 'Найдите среднее арифметическое чисел 4, 7, 9 и 12.', options: ['7', '8', '9', '10'], exp: 'Среднее = (4 + 7 + 9 + 12)/4 = 32/4 = 8.' },
      52: { q: 'Найдите медиану ряда 3, 5, 7, 9, 11.', options: ['5', '7', '9', '6'], exp: 'Данные упорядочены, значений 5, поэтому медиана — третье значение: 7.' },
      53: { q: 'Подбрасывают честный кубик. Какова вероятность выпадения чётного числа?', options: ['1/6', '1/3', '1/2', '2/3'], exp: 'Три из шести исходов чётные (2, 4, 6), значит P = 3/6 = 1/2.' },
      54: { q: 'В мешке 3 красных и 2 синих шара. Вытянули один шар. Какова вероятность красного?', options: ['2/5', '3/5', '1/2', '3/2'], exp: 'Всего 5 шаров, из них 3 красных, значит P = 3/5.' },
      55: { q: 'Найдите размах ряда данных 5, 12, 8, 20, 3.', options: ['12', '15', '17', '20'], exp: 'Размах = максимум − минимум = 20 − 3 = 17.' },
      56: { q: 'Монету подбрасывают дважды. Какова вероятность ровно одного орла?', options: ['1/4', '1/3', '1/2', '3/4'], exp: 'Исходы: ОО, ОР, РО, РР. Ровно один орёл выпадает в двух случаях из четырёх, значит P = 2/4 = 1/2.' },
      57: { q: 'Какова мода ряда 2, 3, 3, 5, 7?', options: ['2', '3', '4', '5'], exp: 'Мода — значение, встречающееся чаще всего; 3 встречается дважды.' },
      58: { q: 'Для нормального распределения какая доля данных лежит в пределах одного стандартного отклонения от среднего?', options: ['50%', '68%', '95%', '99.7%'], exp: 'Правило 68–95–99.7: около 68% данных лежит в пределах одного стандартного отклонения.' },
      59: { q: 'Если P(A) = 0.3, чему равно P(не A)?', options: ['0.3', '0.7', '0.6', '1.3'], exp: 'Правило дополнительной вероятности: P(не A) = 1 − P(A) = 1 − 0.3 = 0.7.' },
      60: { q: 'Бросают два кубика. Какова вероятность, что сумма очков равна 7?', options: ['1/12', '1/6', '5/36', '1/9'], exp: 'Всего 36 равновозможных исходов. Сумму 7 дают шесть: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1). P = 6/36 = 1/6.' },

      61: { q: 'Найдите производную x² по x.', options: ['x', '2x', 'x³/3', '2'], exp: 'По правилу степени: d/dx(xⁿ) = n·xⁿ⁻¹, значит d/dx(x²) = 2x.' },
      62: { q: 'Найдите производную 3x³.', options: ['3x²', '9x²', 'x²', '9x³'], exp: 'd/dx(3x³) = 3 · 3x² = 9x².' },
      63: { q: 'Вычислите lim(x→0) sin x / x.', options: ['0', '1', '∞', 'не определено'], exp: 'Это стандартный предел; по теореме о зажатии или правилу Лопиталя он равен 1.' },
      64: { q: 'Вычислите неопределённый интеграл ∫ 2x dx.', options: ['x²', 'x² + C', '2 + C', '2x² + C'], exp: 'По правилу степени: ∫2x dx = 2·x²/2 = x² + C.' },
      65: { q: 'Какова производная sin x?', options: ['−sin x', 'cos x', '−cos x', 'tan x'], exp: 'Базовое правило: d/dx(sin x) = cos x.' },
      66: { q: 'Если f(x) = x³, найдите f′(2).', options: ['6', '8', '12', '4'], exp: 'f′(x) = 3x², значит f′(2) = 3 × 4 = 12.' },
      67: { q: 'Какова производная константы?', options: ['0', '1', 'Сама константа', 'Не определена'], exp: 'Константа не меняется, значит её скорость изменения (производная) равна 0.' },
      68: { q: 'Вычислите определённый интеграл ∫₀¹ x dx.', options: ['1', '1/2', '1/3', '2'], exp: '∫₀¹ x dx = [x²/2]₀¹ = 1/2 − 0 = 1/2.' },
      69: { q: 'Для f(x) = 4x + 1 каков наклон касательной в любой точке?', options: ['1', '4', '4x', '0'], exp: 'Производная f′(x) = 4 постоянна, значит наклон везде равен 4.' },
      70: { q: 'Какова производная eˣ?', options: ['xeˣ⁻¹', 'eˣ', '1/x', '0'], exp: 'Показательная функция eˣ равна своей производной: d/dx(eˣ) = eˣ.' },

      71: { q: 'В арифметической прогрессии 3, 7, 11, … найдите 10-й член.', options: ['35', '39', '43', '40'], exp: 'a₁ = 3, d = 4. a₁₀ = a₁ + 9d = 3 + 36 = 39.' },
      72: { q: 'В геометрической прогрессии 2, 6, 18, … найдите 5-й член.', options: ['54', '162', '486', '108'], exp: 'a₁ = 2, r = 3. a₅ = a₁·r⁴ = 2 × 81 = 162.' },
      73: { q: 'Чему равна сумма 1 + 2 + 3 + … + 20?', options: ['190', '200', '210', '220'], exp: 'Сумма = n(n + 1)/2 = 20 × 21/2 = 210.' },
      74: { q: 'Найдите сумму бесконечной геометрической прогрессии 1 + 1/2 + 1/4 + 1/8 + …', options: ['1', '1.5', '2', '∞'], exp: 'Для |r| < 1 сумма = a/(1 − r) = 1/(1 − 1/2) = 2.' },
      75: { q: 'Если aₙ = 2n + 1, найдите a₅.', options: ['9', '10', '11', '12'], exp: 'a₅ = 2(5) + 1 = 11.' },
      76: { q: 'Арифметическая прогрессия имеет a₁ = 5 и разность d = 3. Найдите сумму первых 10 членов.', options: ['155', '170', '185', '200'], exp: 'S₁₀ = (n/2)[2a₁ + (n−1)d] = 5[10 + 27] = 5 × 37 = 185.' },
      77: { q: 'Каков знаменатель геометрической прогрессии 81, 27, 9, 3?', options: ['3', '1/3', '−3', '1/2'], exp: 'Каждый член делится на 3, значит r = 27/81 = 1/3.' },
      78: { q: 'Какое число следующее в последовательности Фибоначчи 1, 1, 2, 3, 5, 8, …?', options: ['11', '12', '13', '14'], exp: 'Каждый член равен сумме двух предыдущих: 5 + 8 = 13.' }
    },

    formulas: {
      numbers: [
        { term: 'Правила работы со степенями', note: 'При одинаковом основании показатели при умножении складываются.' },
        { term: 'Разность квадратов', note: 'Полезно для быстрого разложения на множители.' },
        { term: 'Процентное изменение', note: 'r — темп, записанный десятичной дробью.' },
        { term: 'Периодическая дробь', note: 'Запишите повторяющийся блок над таким же количеством девяток.' },
        { term: 'Отношение', note: 'Пропорцию решают перемножением накрест.' }
      ],
      algebra: [
        { term: 'Формула корней квадратного уравнения', note: 'Решает уравнение ax² + bx + c = 0.' },
        { term: 'Дискриминант', note: 'Δ > 0: два корня; Δ = 0: один; Δ < 0: нет действительных корней.' },
        { term: 'Квадрат суммы и разности', note: 'Также используется для выделения полного квадрата.' },
        { term: 'Правило для неравенств', note: 'При умножении/делении на отрицательное число знак меняется — частая ловушка.' },
        { term: 'Система линейных уравнений', note: 'Сложение или вычитание уравнений исключает переменную.' }
      ],
      functions: [
        { term: 'Наклон', note: 'Скорость изменения прямой.' },
        { term: 'Вершинная форма', note: 'Вершина параболы находится в точке (h, k).' },
        { term: 'Обратная функция', note: 'f(f⁻¹(x)) = x.' },
        { term: 'Логарифм', note: 'Логарифм — это показатель степени.' },
        { term: 'Преобразования графика', note: 'Горизонтальные сдвиги работают наоборот относительно знака.' }
      ],
      geometry: [
        { term: 'Углы многоугольника', note: 'Сумма внешних углов всегда равна 360°.' },
        { term: 'Теорема Пифагора', note: 'Прямоугольный треугольник; c — гипотенуза.' },
        { term: 'Окружность', note: 'r — радиус.' },
        { term: 'Шар', note: 'Объёмные фигуры часто встречаются в CSCA.' },
        { term: 'Расстояние между точками', note: 'Следует из теоремы Пифагора.' },
        { term: 'Подобные фигуры', note: 'Не забудьте возвести коэффициент подобия в квадрат или куб.' }
      ],
      trigonometry: [
        { term: 'Основное тригонометрическое тождество', note: 'Самое полезное тождество: sin²θ + cos²θ = 1.' },
        { term: 'Определения', note: 'sin = противолежащий/гипотенуза, cos = прилежащий/гипотенуза, tan = противолежащий/прилежащий.' },
        { term: 'Специальные углы', note: 'Заучите таблицу для 30°, 45°, 60° наизусть.' },
        { term: 'Радианы', note: 'В математическом анализе углы измеряются в радианах.' },
        { term: 'Знаки в четвертях', note: 'I: все +, II: sin +, III: tan +, IV: cos +.' }
      ],
      statistics: [
        { term: 'Среднее арифметическое', note: 'Чувствительно к выбросам.' },
        { term: 'Медиана и мода', note: 'Перед поиском медианы отсортируйте данные.' },
        { term: 'Размах', note: 'Простейшая мера разброса.' },
        { term: 'Вероятность', note: '0 ≤ P(A) ≤ 1.' },
        { term: 'Независимые события', note: 'Для повторных бросков и выборов с возвращением.' },
        { term: 'Правило 68–95–99.7', note: 'Для нормального распределения.' }
      ],
      calculus: [
        { term: 'Правило степени', note: 'Работает для любого действительного n.' },
        { term: 'Табличные производные', note: 'Также (ln x)′ = 1/x.' },
        { term: 'Производная произведения и частного', note: 'Следите за порядком членов.' },
        { term: 'Интегрирование степени', note: 'Всегда добавляйте константу C.' },
        { term: 'Основная теорема математического анализа', note: 'F — первообразная функции f.' }
      ],
      sequences: [
        { term: 'Арифметическая прогрессия', note: 'd — разность прогрессии.' },
        { term: 'Сумма арифметической прогрессии', note: 'Среднее первого и последнего членов, умноженное на n.' },
        { term: 'Геометрическая прогрессия', note: 'r — знаменатель прогрессии.' },
        { term: 'Сумма бесконечной геометрической прогрессии', note: 'Сходится только при |r| < 1.' },
        { term: 'Сумма натуральных чисел', note: 'Часто встречается в задачах CSCA.' }
      ]
    },
    formulaQuestions: {
      4001: { q: "Какой знак означает «x принадлежит множеству A»?", options: ["x ⊆ A", "x ∈ A", "A ∈ x", "{x} ⊆ A"], exp: "Символ ∈ означает «является элементом». Знак ⊆ означает «является подмножеством»." },
      4002: { q: "Пересечение множеств A и B записывается как:", options: ["A ∪ B", "A ∩ B", "A \\\\ B", "A ⊆ B"], exp: "Пересечение A ∩ B содержит элементы, которые есть в обоих множествах." },
      4003: { q: "Объединение множеств A и B — это:", options: ["A ∩ B", "A ∪ B", "A ⊂ B", "∅"], exp: "Объединение A ∪ B содержит все элементы A или B." },
      4004: { q: "Пустое множество обозначается:", options: ["∅", "ℝ", "ℕ", "∈"], exp: "∅ — пустое множество, в нём нет элементов." },
      4005: { q: "Какое числовое множество обозначает ℚ?", options: ["Натуральные", "Целые", "Рациональные", "Действительные"], exp: "ℚ — рациональные числа; ℤ — целые, ℕ — натуральные, ℝ — действительные." },
      4006: { q: "Функция чётная, если:", options: ["f(−x) = −f(x)", "f(−x) = f(x)", "f(x + 1) = f(x)", "f(x) > 0"], exp: "Чётная функция симметрична относительно оси ординат: f(−x) = f(x)." },
      4007: { q: "Функция нечётная, если:", options: ["f(−x) = f(x)", "f(−x) = −f(x)", "f(x) = x²", "f(x) ≥ 0"], exp: "Нечётная функция симметрична относительно начала координат: f(−x) = −f(x)." },
      4008: { q: "График y = f(x − 3) — это график f(x):", options: ["сдвинутый влево на 3", "сдвинутый вправо на 3", "сдвинутый вверх на 3", "отражённый"], exp: "Замена x на x − h сдвигает график на h вправо." },
      4009: { q: "Обратная функция к y = 2x + 3:", options: ["y = (x − 3)/2", "y = 2x − 3", "y = x/2 + 3", "y = (x + 3)/2"], exp: "Меняем x и y местами: x = 2y + 3 → y = (x − 3)/2." },
      4010: { q: "Графики функции и обратной симметричны относительно:", options: ["оси Ox", "оси Oy", "прямой y = x", "начала координат"], exp: "Обратные функции являются отражениями друг друга относительно прямой y = x." },
      4011: { q: "sin²θ + cos²θ =", options: ["0", "1", "2", "tan²θ"], exp: "Основное тригонометрическое тождество: sin²θ + cos²θ = 1." },
      4012: { q: "tan θ равен:", options: ["sin θ / cos θ", "cos θ / sin θ", "1/sin θ", "1/cos θ"], exp: "tan θ = sin θ / cos θ." },
      4013: { q: "cos(α + β) =", options: ["cos α cos β + sin α sin β", "cos α cos β − sin α sin β", "sin α cos β + cos α sin β", "cos α + cos β"], exp: "cos(α + β) = cos α cos β − sin α sin β." },
      4014: { q: "sin(α + β) =", options: ["sin α sin β + cos α cos β", "sin α cos β + cos α sin β", "sin α cos β − cos α sin β", "sin α + sin β"], exp: "sin(α + β) = sin α cos β + cos α sin β." },
      4015: { q: "Период sin x равен:", options: ["π", "2π", "π/2", "4π"], exp: "sin x повторяется каждые 2π радиан." },
      4016: { q: "В какой четверти sin > 0, а cos < 0?", options: ["I", "II", "III", "IV"], exp: "Во второй четверти синус положителен, косинус отрицателен." },
      4017: { q: "Расстояние между точками (x₁,y₁) и (x₂,y₂):", options: ["√((x₂−x₁)² + (y₂−y₁)²)", "(x₂−x₁) + (y₂−y₁)", "|x₂−x₁| · |y₂−y₁|", "√((x₂+x₁)² + (y₂+y₁)²)"], exp: "Формула расстояния следует из теоремы Пифагора." },
      4018: { q: "Площадь круга радиуса r:", options: ["πr", "2πr", "πr²", "4πr²"], exp: "Площадь круга πr²; длина окружности 2πr." },
      4019: { q: "Сумма внутренних углов n-угольника:", options: ["(n−2)·180°", "n·180°", "(n+2)·180°", "360°"], exp: "Сумма = (n − 2) × 180°." },
      4020: { q: "Теорема Пифагора для прямоугольного треугольника:", options: ["a + b = c", "a² + b² = c²", "a² − b² = c²", "ab = c²"], exp: "Для катетов a, b и гипотенузы c: a² + b² = c²." },
      4021: { q: "Для подобных фигур с коэффициентом k отношение площадей:", options: ["k", "2k", "k²", "k³"], exp: "Длины масштабируются в k раз, площади в k², объёмы в k³." },
      4022: { q: "Уравнение окружности с центром (a,b) и радиусом r:", options: ["(x−a)² + (y−b)² = r", "(x−a)² + (y−b)² = r²", "(x+a)² + (y+b)² = r²", "(x−a)² − (y−b)² = r²"], exp: "Окружность: (x − a)² + (y − b)² = r²." },
      4023: { q: "Стандартный вид параболы с вершиной в начале координат:", options: ["y = ax²", "y = a/x", "x² + y² = r²", "y = ax³"], exp: "Парабола с вершиной в начале координат: y = ax²." },
      4024: { q: "У эллипса x²/a² + y²/b² = 1 при a > б фокусы лежат:", options: ["на оси Oy", "на оси Ox", "только в начале координат", "вне эллипса"], exp: "При a > b большая ось идёт по Ox, значит фокусы на оси Ox." },
      4025: { q: "Стандартный вид гиперболы:", options: ["x²/a² + y²/b² = 1", "x²/a² − y²/b² = 1", "x² + y² = r²", "y = ax² + bx + c"], exp: "У гиперболы разность квадратов равна 1." },
      4026: { q: "Эксцентриситет эллипса (a > b):", options: ["e = c/a", "e = a/c", "e = b/a", "e = c/b"], exp: "Эксцентриситет e = c/a, где c = √(a² − b²)." },
      4027: { q: "Общий член арифметической прогрессии:", options: ["aₙ = a₁·rⁿ⁻¹", "aₙ = a₁ + (n−1)d", "aₙ = n²", "aₙ = a₁ + nd"], exp: "В арифметической прогрессии каждый шаг прибавляют разность d." },
      4028: { q: "Общий член геометрической прогрессии:", options: ["aₙ = a₁ + (n−1)d", "aₙ = a₁·rⁿ⁻¹", "aₙ = a₁/n", "aₙ = n·r"], exp: "В геометрической прогрессии каждый шаг умножают на знаменатель r." },
      4029: { q: "Сумма первых n натуральных чисел:", options: ["n(n−1)/2", "n(n+1)/2", "n²", "2n"], exp: "1 + 2 + … + n = n(n + 1)/2." },
      4030: { q: "Среднее арифметическое x₁ … xₙ:", options: ["Σx / n", "Σx / (n−1)", "max − min", "середина ряда"], exp: "Среднее = сумма всех значений, делённая на их количество." },
      4031: { q: "Производная xⁿ:", options: ["xⁿ⁻¹", "n·xⁿ⁻¹", "n·xⁿ", "xⁿ⁺¹/(n+1)"], exp: "Правило степени: (xⁿ)′ = n·xⁿ⁻¹." },
      4032: { q: "Производная sin x:", options: ["−sin x", "cos x", "−cos x", "tan x"], exp: "(sin x)′ = cos x." },
      4033: { q: "logₐ(b·c) =", options: ["logₐ b + logₐ c", "logₐ b · logₐ c", "logₐ b − logₐ c", "(logₐ b)/(logₐ c)"], exp: "Логарифм произведения равен сумме логарифмов." },
      4034: { q: "a⁰ (при a ≠ 0) =", options: ["0", "1", "a", "не определено"], exp: "Любое ненулевое основание в нулевой степени равно 1." },
      4035: { q: "Мнимая единица i определяется как:", options: ["i = 1", "i² = −1", "i² = 1", "i = −1"], exp: "Мнимая единица удовлетворяет i² = −1." },
    },
  }
};

/* ==== exam-bank.js ==== */
/* Real CSCA papers — questions, correct answers and worked solutions
   Source: cscamathexam.com (transcribed real papers). Generated automatically. */
const EXAM_BANK = [
  { id: 1001, source: "dec-2025", sourceName: "December 2025", num: "1", topic: "numbers", difficulty: 'medium',
    q: "If the set A = {1,2} and B = {1,2,3}, then which of the following is true?",
    options: ["B ⊆ A", "A=B", "A⊆ B", "A ⊄ B"],
    answer: 2, exp: "By the definition of a subset, A ⊆ B , if every element of A also belongs to B . We have A = {1,2} , B = {1,2,3} . Checking: 1 ∈ B , 2 ∈ B . The condition holds — A ⊆ B . Common mistake: don't confuse the direction: B ⊆ A would be false, since 3 ∈ B , but 3 ∉ A ." },
  { id: 1002, source: "dec-2025", sourceName: "December 2025", num: "2", topic: "numbers", difficulty: 'medium',
    q: "If the set and , then what is ?",
    options: ["[2,3]", "[2,3)", "(2, 3]", "(2, 3)"],
    answer: 1, exp: "A = (-1, 3) — an interval where -1 and 3 are excluded. B = [2, 4] — a segment where 2 and 4 are included. Intersection: numbers from 2 to 3. Number 2: belongs to B (inclusive) and to A ( -1 < 2 < 3 ) → included. Number 3: in A is excluded ( 3 ∉ A ) → excluded. Result: [2, 3) . Common mistake: the boundary 3 is NOT included, because in A the interval is open on the right." },
  { id: 1003, source: "dec-2025", sourceName: "December 2025", num: "3", topic: "algebra", difficulty: 'medium',
    q: "The solution set of is",
    options: ["(-4,-1)", "(-∞, 1) ∪ (4, +∞)", "(-∞, -4) ∪ (-1, +∞)", "(1,4)"],
    answer: 3, exp: "x^2-5x+4<0 ⇒ (x-1)(x-4)<0 . The inequality holds between the roots: 1<x<4 , i.e. (1,4) ." },
  { id: 1004, source: "dec-2025", sourceName: "December 2025", num: "4", topic: "functions", difficulty: 'medium',
    q: "The domain of is",
    options: ["[-1, +∞)", "(-1, +∞)", "(0, +∞)", "(-∞, -1)"],
    answer: 1, exp: "Function y=1/√(x+1) . The expression under the root must be strictly positive: x+1>0⇒ x>-1 . Domain: (-1,+∞) ." },
  { id: 1005, source: "dec-2025", sourceName: "December 2025", num: "5", topic: "sequences", difficulty: 'medium',
    q: "If is arithmetic with , , then",
    options: ["203", "205", "199", "204"],
    answer: 0, exp: "Arithmetic progression: a_1=5 , the difference d=2 . a_(100)=5+(100-1)· 2=5+198=203 ." },
  { id: 1006, source: "dec-2025", sourceName: "December 2025", num: "6", topic: "geometry", difficulty: 'medium',
    q: "The point is located in the",
    options: ["第三象限 Third quadrant", "第一象限 First quadrant", "第二象限 Second quadrant", "第四象限 Fourth quadrant"],
    answer: 0, exp: "Point (-1, 3-π) . Since π≈ 3.14 , then 3-π≈ -0.14<0 . x=-1 < 0, y < 0 → Quadrant III ." },
  { id: 1007, source: "dec-2025", sourceName: "December 2025", num: "8", topic: "functions", difficulty: 'medium',
    q: "Which of the following functions is an odd function?",
    options: ["y = x sin x", "y = x^4", "y = cos x", "y = x + x^3"],
    answer: 3, exp: "Odd function: f(-x)=-f(x) . A. f(x)=xsin x : f(-x)=(-x)(-sin x)=xsin x=f(x) — even. B. f(x)=x^4 : even. C. f(x)=cos x : even. D. f(x)=x+x^3 : f(-x)=-x-x^3=-(x+x^3)=-f(x) ✓." },
  { id: 1008, source: "dec-2025", sourceName: "December 2025", num: "9", topic: "functions", difficulty: 'medium',
    q: "The inverse function of is",
    options: ["y = x/3", "y = 3x", "y = x^3", "y = ∛(x)"],
    answer: 3, exp: "Inverse function of y=x^3 : expressing x: x=y^(1/3) , swap x and y: y=∛(x) ." },
  { id: 1009, source: "dec-2025", sourceName: "December 2025", num: "10", topic: "functions", difficulty: 'medium',
    q: "Which of the following functions is monotonically increasing?",
    options: ["y = (1/3)^x", "y = log_(0.5) x", "y = 2x+1", "y = sin x"],
    answer: 2, exp: "A monotonically increasing function: A. y=(1/3)^x : decreasing. B. y=log_(0.5)x : decreasing. C. y=2x+1 : increasing (coefficient of x > 0) ✓. D. y=sin x : not monotonic on all of ℝ." },
  { id: 1010, source: "dec-2025", sourceName: "December 2025", num: "11", topic: "geometry", difficulty: 'medium',
    q: "The point located in the third quadrant is",
    options: ["(-1, -2)", "(-1, 2)", "(2, 2)", "(1, -2)"],
    answer: 0, exp: "A point in quadrant III: x < 0 and y < 0. A(-1,-2): x=-1<0, y=-2<0 ✓. B(-1,2): II. C(1,-2): IV. D(1,2): I." },
  { id: 1011, source: "dec-2025", sourceName: "December 2025", num: "12", topic: "algebra", difficulty: 'medium',
    q: "The solution set of the inequality is",
    options: ["(2, +∞)", "[1, 2]", "(-∞, 2)", "(-∞, 1]"],
    answer: 2, exp: "Inequality x-1/x-2≤q 1⇒x-1/x-2-1≤q 0⇒x-1-(x-2)/x-2≤q 0⇒1/x-2≤q 0 . Since the numerator 1 > 0, we need x-2 < 0, that is, x < 2. Answer: (-∞,2) . The point x=2 is excluded — the denominator becomes zero." },
  { id: 1012, source: "dec-2025", sourceName: "December 2025", num: "13", topic: "sequences", difficulty: 'medium',
    q: "Given that a, b and c form an arithmetic sequence and satisfy a + c = 20, then b =",
    options: ["10", "5", "20", "0"],
    answer: 0, exp: "For three terms in an arithmetic progression, the middle term equals half the sum of the outer ones: b=a+c/2=20/2=10 ." },
  { id: 1013, source: "dec-2025", sourceName: "December 2025", num: "14", topic: "geometry", difficulty: 'medium',
    q: "The inclination angle of the line is",
    options: ["60°", "30°", "45°", "120°"],
    answer: 0, exp: "The angle of inclination of the line y=√(3) x+10 : slope k=√3. tanα=√(3)⇒α=60° ." },
  { id: 1014, source: "dec-2025", sourceName: "December 2025", num: "15", topic: "functions", difficulty: 'medium',
    q: "Which of the following inequalities is correct?",
    options: ["0.75^(-0.2) > 0.75^(-0.4)", "3^(4.5) > 3^5", "2.1^(-2) > 2.1^(-2)", "2.1^(2/3) > 1.2^(2/3)"],
    answer: 3, exp: "Function f(x)=x^(2/3) is increasing for x>0, so: 2.1>1.2⇒ 2.1^(2/3)>1.2^(2/3) ✓. The other options are checked the same way and don't hold." },
  { id: 1015, source: "dec-2025", sourceName: "December 2025", num: "16", topic: "trigonometry", difficulty: 'medium',
    q: "If point P(1,y) is on the terminal side of angle α, and tan α = 2, then y =",
    options: ["1", "1/2", "√(3)", "2"],
    answer: 3, exp: "Point P(1,y) on the side of angle α, tanα=2 . tanα=y/x=y/1=2⇒ y=2 ." },
  { id: 1016, source: "dec-2025", sourceName: "December 2025", num: "17", topic: "sequences", difficulty: 'medium',
    q: "Given that is an arithmetic sequence, and , , then",
    options: ["2", "2025", "2024", "20"],
    answer: 1, exp: "Arithmetic progression: a_1=1 , a_2=2⇒ d=1 . a_(2025)=1+(2025-1)· 1=2025 ." },
  { id: 1017, source: "dec-2025", sourceName: "December 2025", num: "18", topic: "geometry", difficulty: 'medium',
    q: "If the center of the circle is (-3,2) and the radius is 4, then the equation of the circle is",
    options: ["(x + 3)^2 + (y - 2)^2= 4", "(x - 3)^2 + (y + 2)^2 = 4", "(x - 3)^2 + (y + 2)^2 = 16", "(x + 3)^2 + (y - 2)^2 = 16"],
    answer: 3, exp: "Center (-3, 2), radius 4: (x+3)^2+(y-2)^2=16 ." },
  { id: 1018, source: "dec-2025", sourceName: "December 2025", num: "19", topic: "trigonometry", difficulty: 'medium',
    q: "Given that , and α is in the second quadrant, then cos α =",
    options: ["4/5", "-4/5", "3/4", "-3/4"],
    answer: 1, exp: "Given: sinα=3/5 , α is in quadrant II. cosα=-√(1-9/25)=-4/5 (negative in quadrant II)." },
  { id: 1019, source: "dec-2025", sourceName: "December 2025", num: "20", topic: "functions", difficulty: 'medium',
    q: "The domain of the function y = is",
    options: ["[1, +∞)", "(1, +∞)", "(-∞, 1]", "(-∞, 1)"],
    answer: 0, exp: "Function y=√(x-1) : the expression under the root ≥ 0: x-1≥q 0⇒ x≥q 1 . Domain: [1,+∞) ." },
  { id: 1020, source: "dec-2025", sourceName: "December 2025", num: "21", topic: "geometry", difficulty: 'medium',
    q: "Given the equation of the circle is , then the radius of the circle is",
    options: ["2", "1/2", "√(2)", "1"],
    answer: 2, exp: "Equation x^2+y^2+2x-2y=0 . Completing the square: (x+1)^2+(y-1)^2=1+1=2 . Radius: r=√(2) ." },
  { id: 1021, source: "dec-2025", sourceName: "December 2025", num: "22", topic: "trigonometry", difficulty: 'medium',
    q: "If α is an acute angle, and sin α = , then tan α =",
    options: ["1/2", "√(3)", "1/4", "√(3)/3"],
    answer: 1, exp: "Acute angle, sinα=√(3)/2⇒α=60° . tan 60°=√(3) ." },
  { id: 1022, source: "dec-2025", sourceName: "December 2025", num: "23", topic: "sequences", difficulty: 'medium',
    q: "Given that the first three terms of the geometric sequence {aₙ} are 1, 2, 4, then the general term formula of the sequence is",
    options: ["a_n = 2n", "a_n = 8", "a_n = 2^(n-1)", "a_n = 2^n"],
    answer: 2, exp: "The geometric progression 1, 2, 4, …: a_1=1, q=2 . a_n=a_1· q^(n-1)=2^(n-1) ." },
  { id: 1023, source: "dec-2025", sourceName: "December 2025", num: "24", topic: "functions", difficulty: 'medium',
    q: "Given that a > b, then",
    options: ["1/a < 1/b", "a^2 > b^2", "5^a > 5^b", "sin a > sin b"],
    answer: 2, exp: "Given a>b. The function f(x)=5^x is strictly increasing (base 5 > 1). Therefore a>b⇒ 5^a>5^b ✓." },
  { id: 1024, source: "dec-2025", sourceName: "December 2025", num: "25", topic: "geometry", difficulty: 'medium',
    q: "The distance from point P(-1, 2) to point Q(3, 1) is",
    options: ["√(17)", "√(13)", "√(5)", "5"],
    answer: 0, exp: "|PQ|=√((3-(-1))^2+(1-2)^2)=√(16+1)=√(17) ." },
  { id: 1025, source: "dec-2025", sourceName: "December 2025", num: "26", topic: "functions", difficulty: 'medium',
    q: "Which of the following descriptions about the function is correct?",
    options: ["该函数属于原点对称 Symmetric about the origin", "该函数属于x轴对称 Symmetric about the x-axis", "该函数单调递增 Increasing", "该函数单调递减 Decreasing"],
    answer: 3, exp: "Function y=(1/2)^x : base 0 < 1/2 < 1 → decreasing on all of ℝ." },
  { id: 1026, source: "dec-2025", sourceName: "December 2025", num: "27", topic: "trigonometry", difficulty: 'medium',
    q: "If , then",
    options: ["-7/8", "1/8", "7/8", "-1/8"],
    answer: 2, exp: "sinα=1/4 . Double-angle formula: cos 2α=1-2sin^2α=1-2·1/16=1-1/8=7/8 ." },
  { id: 1027, source: "dec-2025", sourceName: "December 2025", num: "28", topic: "geometry", difficulty: 'medium',
    q: "The intersection point of line l₁: y = 2x + 1 and line l₂: x + y + 1 = 0 is",
    options: ["(1/3, 2/3)", "(2/3, 1/3)", "(-1/3, -2/3)", "(-2/3, -1/3)"],
    answer: 3, exp: "System: y=2x+1 and x+y+1=0 . Substituting: x+(2x+1)+1=0⇒ 3x+2=0⇒ x=-2/3 . y=2·(-2/3)+1=-1/3 . Point: (-2/3,-1/3) ." },
  { id: 1028, source: "dec-2025", sourceName: "December 2025", num: "29", topic: "geometry", difficulty: 'medium',
    q: "The coordinates of the foci of the hyperbola are",
    options: ["(± √(2), 0)", "(0, ± 2)", "(0, ± √(2))", "(± 2, 0)"],
    answer: 0, exp: "Hyperbola x^2-y^2=1 : a^2=1, b^2=1 . The focal distance: c^2=a^2+b^2=2, c=√(2) . Foci on the Ox axis: (±√(2), 0) ." },
  { id: 1029, source: "dec-2025", sourceName: "December 2025", num: "30", topic: "functions", difficulty: 'medium',
    q: "Calculate",
    options: ["-5", "10", "0", "5"],
    answer: 2, exp: "log_2 32+log_(1/2)32=log_2 2^5+log_(1/2)2^5=5+5·log_(1/2)2=5+5·(-1)=0 . (Since log_(1/2)2=log 2/log(1/2)=1/-1=-1 .)" },
  { id: 1030, source: "dec-2025", sourceName: "December 2025", num: "31", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following statements about the function y = cos x is correct?",
    options: ["cos(x + π) = cos x", "该函数是一个奇函数 / Is an odd function", "该函数在区间 [0, π] 上单调递增 / Is monotonically increasing on the interval [0,π]", "该函数是一个以 2π 为周期的函数 / Is periodic with a period of 2π"],
    answer: 3, exp: "Properties of the function y=cos x: A. cos(x+π)=-cos x≠qcos x — incorrect. B. Odd? cos(-x)=cos x — even, not odd. C. Increasing on [0,π] ? — decreasing. D. Period 2π ✓." },
  { id: 1031, source: "dec-2025", sourceName: "December 2025", num: "32", topic: "geometry", difficulty: 'medium',
    q: "Which of the following statements about the parabola is correct?",
    options: ["通过点 (-4, 4) / Passes through the point (-4, 4)", "对称轴为 x = 0 / The axis of symmetry is x = 0", "焦点坐标为 (±1, 0) / The coordinates of the foci are (±1, 0)", "焦点坐标为 (1, 0) / The coordinates of the focus are (1, 0)"],
    answer: 3, exp: "Parabola y^2=4x : standard form y^2=4px , p=1. Focus: (1,0) ✓. A. Passes through (-4,4)? 4^2=16≠q 4(-4) — no. B. Axis y=0 (not x=0). C. One focus, not a pair." },
  { id: 1032, source: "dec-2025", sourceName: "December 2025", num: "33", topic: "geometry", difficulty: 'medium',
    q: "Which of the following lines is perpendicular to the line l: x + y + 3 = 0?",
    options: ["y = -2x + 1", "y = x + 2", "y = 1 - x", "y = 2x + 2"],
    answer: 1, exp: "A line perpendicular to x+y+3=0 (slope -1): the perpendicular slope = 1. B. y=x+2 : slope 1 ✓." },
  { id: 1033, source: "dec-2025", sourceName: "December 2025", num: "34", topic: "trigonometry", difficulty: 'medium',
    q: "Given that cos a = , α∈( , π), then the value of sin α is",
    options: ["-√(3)/2", "√(3)/2", "1/2", "-1/2"],
    answer: 1, exp: "Given: cosα=-1/2 , α∈(π/2,π) . In quadrant II sine is positive: sinα=√(1-1/4)=√(3)/2 ." },
  { id: 1034, source: "dec-2025", sourceName: "December 2025", num: "35", topic: "trigonometry", difficulty: 'medium',
    q: "Given that sin = , sin = , then cos =",
    options: ["√(6)/4", "√(6) + √(2)/4", "(√(6) - √(2))/2", "(1 + √(3))/4"],
    answer: 1, exp: "We find cosπ/12=cos 15°=cos(45°-30°) : =cos 45°cos 30°+sin 45°sin 30°=√(2)/2·√(3)/2+√(2)/2·1/2=√(6)+√(2)/4 ." },
  { id: 1035, source: "dec-2025", sourceName: "December 2025", num: "36", topic: "functions", difficulty: 'medium',
    q: "Which of the following functions is identical to y = |x|?",
    options: ["y = ∛(x^3)", "y = (√(x))^2", "y = x", "y = √(x^2)"],
    answer: 3, exp: "A function identical to y=|x|: A. (√(x))^2=x : domain x≥q 0 — does not match. B. y=∛(x^3)=x : this is the line y=x, not |x|. C. y=x : not |x|. D. y=√(x^2)=|x| , domain ℝ ✓." },
  { id: 1036, source: "dec-2025", sourceName: "December 2025", num: "37", topic: "trigonometry", difficulty: 'medium',
    q: "If α is an acute angle, and , then",
    options: ["± √(3)/2", "± 1/2", "√(3)/2", "1/2"],
    answer: 3, exp: "Acute angle, cosα=1/2⇒α=60° . sinα/2=sin 30°=1/2 ." },
  { id: 1037, source: "dec-2025", sourceName: "December 2025", num: "38", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following derivative formulas is incorrect?",
    options: ["cos(2π - α) = cos α", "tan(π + α) = -tan α", "sin(π - α) = sin α", "sin(π/2 - α) = cos α"],
    answer: 1, exp: "Checking the formulas: A. cos(2π-α)=cosα ✓ B. tan(π+α)=-tanα — incorrect ! Tangent has period π, so tan(π+α)=tanα . C,D are correct." },
  { id: 1038, source: "dec-2025", sourceName: "December 2025", num: "39", topic: "geometry", difficulty: 'medium',
    q: "The equation of the directrix of the parabola is",
    options: ["x = 1/2", "x = -1/2", "x = 1/4", "x = -1/4"],
    answer: 2, exp: "Parabola y^2=-x . Shape y^2=-4px : 4p=1⇒ p=1/4 . Directrix: x=1/4 ." },
  { id: 1039, source: "dec-2025", sourceName: "December 2025", num: "40", topic: "trigonometry", difficulty: 'medium',
    q: "Given that , then",
    options: ["1/2", "1/4", "2/3", "1/3"],
    answer: 0, exp: "Given: cosα-sinα/cosα+sinα=1/3 . Divide the numerator and denominator by cosα : 1-tanα/1+tanα=1/3⇒ 3-3tanα=1+tanα⇒tanα=1/2 ." },
  { id: 1040, source: "dec-2025", sourceName: "December 2025", num: "41", topic: "sequences", difficulty: 'medium',
    q: "Given that the sequence satisfies , ( ), then",
    options: ["50", "1/100", "1", "100"],
    answer: 1, exp: "Sequence: a_1=1, a_n=1/1+1/a_(n-1)=a_(n-1)/a_(n-1)+1 . Let's compute: a_1=1, a_2=1/2, a_3=1/3, …, a_n=1/n . The condition a_n=1/50 : n=50." },
  { id: 1041, source: "dec-2025", sourceName: "December 2025", num: "42", topic: "functions", difficulty: 'medium',
    q: "Which of the following statements about the logarithmic function is correct?",
    options: ["该函数的定义域为 (-∞, +∞) / The domain of this function is (-∞, +∞)", "当 a > 1 时，在定义域上是一个单调递减函数 / When a > 1, it is a monotonically decreasing function over its domain", "当 a > 1 时，对任意的 x > 0 总有 logₐx > 1 / When a > 1, for any x > 0, we always have logₐx > 1", "当 0 < a < 1 时，在定义域上是一个单调递减函数 / When 0 < a < 1, it is a monotonically decreasing function over its domain"],
    answer: 3, exp: "Function y=log_a x ( a>0, a≠q 1 ): A. Domain (-∞,+∞) ? — no, the domain (0,+∞) . B. Decreasing when a>1? — no, it's increasing. C. When a>1 log_a x>1 for any x>0? — no, for example log_a 1=0 . D. When 0<a<1 it's monotonically decreasing ✓." },
  { id: 1042, source: "dec-2025", sourceName: "December 2025", num: "43", topic: "geometry", difficulty: 'medium',
    q: "Which of the following statements about the ellipse is correct?",
    options: ["该椭圆的两个焦点为 (0, ±4) / The foci of this ellipse are (0, ±4)", "该椭圆的两个焦点为 (±4, 0) / The foci of this ellipse are (±4, 0)", "该椭圆的顶点坐标为 (±4, 0) 和 (0, ±20) / The vertices of this ellipse are (±4, 0) and (0, ±20)", "该椭圆长轴和短轴的长度分别是 20 和 4 / The lengths of the major and minor axes of this ellipse are 20 and 4"],
    answer: 0, exp: "Ellipse x^2/4+y^2/20=1 : a^2=20>b^2=4 → major axis along Oy. c^2=20-4=16⇒ c=4 . Foci: (0,± 4) ✓." },
  { id: 1043, source: "dec-2025", sourceName: "December 2025", num: "44", topic: "geometry", difficulty: 'medium',
    q: "If line l is perpendicular to line l₁:x + 2y + 4 = 0 and passes through the intersection point of lines l₂:x + y + 1 = 0 and l₃:2x + y - 1 = 0, then the equation of l is",
    options: ["x + 2y - 3 = 0", "2x + y - 5 = 0", "2x - y - 7 = 0", "x - 2y - 1 = 0"],
    answer: 2, exp: "Line l ⊥ l₁: x+2y+4=0 (slope -1/2), so the slope of l equals 2. Intersection of l₂: x+y+1=0 and l₃: 2x-y+1=0: adding, 3x+2=0, x=-2/3, y=-1/3. The line with slope 2 through (-2/3, -1/3): y+1/3=2(x+2/3) ⇒ 2x-y+1=0 ." },
  { id: 1044, source: "dec-2025", sourceName: "December 2025", num: "45", topic: "geometry", difficulty: 'medium',
    q: "Given that O is the origin, A and B are two points on the plane, and P is the midpoint of AB, then the vector OP=",
    options: ["1/2(OA⃗ + OB⃗)", "OA⃗ + OB⃗", "OB⃗ - OA⃗", "1/2(OA⃗ - OB⃗)"],
    answer: 0, exp: "The origin O, points A and B, P is the midpoint of AB. OP⃗=OA⃗+OB⃗/2 (the midpoint of a segment via position vectors)." },
  { id: 1045, source: "dec-2025", sourceName: "December 2025", num: "46", topic: "numbers", difficulty: 'medium',
    q: "If the complex number z satisfies z³ = 1 and z ≠ 1, then 1 + z + z² + ... + =",
    options: ["1 ± √(3)i/2", "(-1 ± √(3)i)/2", "1", "i"],
    answer: 2, exp: "The roots of the equation z^3=1 , z≠q 1 : z^2+z+1=0 . So 1+z+z^2=0 . Sum: 1+z+z^2+…+z^(999)=Σ_(k=0)^(999)z^k . Grouping by threes: (1+z+z^2)+(z^3+z^4+z^5)+… . Every three give 0 (except the last one). 1000=333× 3+1 . Sum: 333× 0+z^(999)=z^(999)=(z^3)^(333)=1^(333)=1 ." },
  { id: 1046, source: "dec-2025", sourceName: "December 2025", num: "47", topic: "sequences", difficulty: 'medium',
    q: "Given that the arithmetic sequence satisfies , then",
    options: ["104", "52", "39", "26"],
    answer: 3, exp: "Arithmetic progression. We use the property: in an arithmetic progression, a_k+a_n=a_m+a_p , if k+n=m+p. 3(a_2+a_6)+2(a_6+a_(10)+a_(14))=24 . a_2+a_6=2a_4 , a_6+a_(14)=2a_(10) : 6a_4+2(a_(10)+a_(10)+a_(10))=6a_4+6a_(10)=24⇒ a_4+a_(10)=4 . But a_4+a_(10)=2a_7 , so a_7=2 . S_(13)=13/2· 2a_7=13· 4=52 ." },
  { id: 1047, source: "dec-2025", sourceName: "December 2025", num: "48", topic: "statistics", difficulty: 'medium',
    q: "The twelve zodiac signs, also known as 'Sheng Xiao', are twelve animals used in China to represent years, in order: Rat, Ox, Tiger, Rabbit, Dragon, Snake, Horse, Sheep, Monkey, Rooster, Dog, Pig. For example, people born in 1984, 1996, and 2008 are of the Rat sign, while those born in 1985, 1997, and 2009 are of the Ox sign, and so on. The probability that at least two out of three randomly selected people have the same zodiac sign is",
    options: ["17/72", "1/12", "55/72", "143/144"],
    answer: 0, exp: "12 balls, 4 zodiac signs (3 balls each). Two balls are drawn at the same time. Total outcomes: C_(12)^2=66 . The event “different signs”: choosing one each from two different signs. The probability of “the same sign”: 4· C_3^2/66=4·3/66=12/66=2/11 . P(different)=1-2/11=9/11 → answer D (the specific value among the options)." },
  { id: 1048, source: "jan-2026", sourceName: "January 2026", num: "1", topic: "numbers", difficulty: 'medium',
    q: "Let A = {6,7,8,9,10} be a set, and ∅ denote the empty set. Then which of the following statements is correct?",
    options: ["9 ∈ A", "{6} ∈ A", "6 ⊆ A", "∅∈ A"],
    answer: 0, exp: "The symbol ∈ means \"belongs to a set\". Set A is given by listing its elements: 6, 7, 8, 9, 10. Among them is the number 9, so 9 ∈ A. The other options are wrong: {6} is a set, not an element, so {6} ∉ A; 6 is a number, not a set, so the relation ⊆ only applies between sets; ∅ is the empty set, which is not an element of A, since the elements of A are numbers." },
  { id: 1049, source: "jan-2026", sourceName: "January 2026", num: "2", topic: "numbers", difficulty: 'medium',
    q: "Let A = {x | -2 ≤ x ≤ 2} and B = {x | x > 0} be two sets. Then A ∪ B =",
    options: ["{x | x ≤q -2}", "{x | 0 < x ≤q 2}", "{x | x ≥q -2}", "{x | -2 ≤q x < 0}"],
    answer: 2, exp: "Let's write both sets in interval form: A = {x | -2 ≤q x ≤q 2} = [-2, 2] — a segment including both endpoints. B = {x | x > 0} = (0, +∞) — a ray to the right, 0 is not included. Union A ∪ B — all points that belong to at least one of the sets. A covers the segment [-2, 2] , and B — everything to the right of zero. Together they cover all x ≥q -2 : When -2 ≤q x ≤q 0 : belongs to A When x > 0 : belongs to B (and partly in A ) Result: A ∪ B = {x | x ≥q -2} = [-2, +∞) ." },
  { id: 1050, source: "jan-2026", sourceName: "January 2026", num: "3", topic: "algebra", difficulty: 'medium',
    q: "The solution set of the inequality - x - 2 > 0 is ( ).",
    options: ["{x | x < -1 or x > 2}", "{x | -1 < x < 2}", "{x | x < -2 or x > -1}", "{x | -2 < x ≤q 1}"],
    answer: 0, exp: "x^2-x-2>0⇒(x-2)(x+1)>0 . The product is positive outside the roots: x<-1 or x>2 ." },
  { id: 1051, source: "jan-2026", sourceName: "January 2026", num: "4", topic: "sequences", difficulty: 'medium',
    q: "Let be arithmetic sequence, with the first term = 2 and common difference d = 3. Then = ( ).",
    options: ["299", "302", "305", "298"],
    answer: 0, exp: "Arithmetic progression: a_1=2, d=3 . a_(100)=2+99· 3=2+297=299 ." },
  { id: 1052, source: "jan-2026", sourceName: "January 2026", num: "5", topic: "functions", difficulty: 'medium',
    q: "The domain of the function is",
    options: ["(-∞, 1]", "(-∞, 0) ∪ (0, 1)", "(-∞, 0) ∪ (0, 1]", "[1, +∞)"],
    answer: 2, exp: "Function y=1/x+√(1-x) . Conditions: x≠q 0 and 1-x≥q 0⇒ x≤q 1 . Domain: (-∞,0)∪(0,1] ." },
  { id: 1053, source: "jan-2026", sourceName: "January 2026", num: "6", topic: "geometry", difficulty: 'medium',
    q: "Let P(1,2) be a point in the rectangular coordinate system. If a point Q together with P are symmetrical about the x axis, then the coordinates of Q are ( ).",
    options: ["(2,1)", "(1,-2)", "(-1,2)", "(-1,-2)"],
    answer: 1, exp: "Point P(1,2) is symmetric about the Ox axis: the sign of the y-coordinate is reversed. Q=(1,-2)." },
  { id: 1054, source: "jan-2026", sourceName: "January 2026", num: "7", topic: "trigonometry", difficulty: 'medium',
    q: "Suppose that angle α = 30°. Then which of the following statements is correct? ( ).",
    options: ["sin α = √(2)/2", "cos α = √(3)/2", "cos α = 1/2", "tan α = √(3)"],
    answer: 1, exp: "α=30° . Values: cos 30°=√(3)/2 ✓. sin 30°=1/2 , tan 30°=√(3)/3 ." },
  { id: 1055, source: "jan-2026", sourceName: "January 2026", num: "8", topic: "functions", difficulty: 'medium',
    q: "About the function f(x) = + 3, which of the following statements is correct? ( ).",
    options: ["函数是奇函数 / The function is odd", "以上都不是 / None is true", "函数既不是奇函数也不是偶函数 / Neither odd nor even", "函数是偶函数 / The function is even"],
    answer: 3, exp: "Function f(x)=x^4+3 . f(-x)=(-x)^4+3=x^4+3=f(x) → even function." },
  { id: 1056, source: "jan-2026", sourceName: "January 2026", num: "9", topic: "functions", difficulty: 'medium',
    q: "The inverse function of the function y = + 3, x ∈ ℝ is ( ).",
    options: ["y = ∛(x - 3), x ∈ ℝ", "y = ∛(x + 3), x ≥q -3", "y = ∛(x + 3), x ∈ ℝ", "y = ∛(x - 3), x ≥q 3"],
    answer: 0, exp: "Inverse function of y=x^3+3 : x=y^3+3⇒ y^3=x-3⇒ y=∛(x-3), x∈ℝ ." },
  { id: 1057, source: "jan-2026", sourceName: "January 2026", num: "10", topic: "geometry", difficulty: 'medium',
    q: "Which of the following points is in the third quadrant? ( ).",
    options: ["(-1,2)", "(-1,-2)", "(1,2)", "(1,-2)"],
    answer: 1, exp: "Point in quadrant III (x<0, y<0): A(1,-2): IV. B(-1,-2): III ✓ . C(1,2): I. D(-1,2): II." },
  { id: 1058, source: "jan-2026", sourceName: "January 2026", num: "11", topic: "functions", difficulty: 'medium',
    q: "Given that y = |x|, which of the following conclusions is correct? ().",
    options: ["当 x < 0 时，函数是增函数 / When x < 0, it is an increasing function", "当 x > 0 时，函数是增函数 / When x > 0, it is an increasing function", "当 x ∈ ℝ 时，函数是减函数 / When x ∈ ℝ, it is a decreasing function", "当 x ∈ ℝ 时，函数是增函数 / When x ∈ ℝ, it is an increasing function"],
    answer: 1, exp: "Function y=|x| : for x>0 it coincides with y=x — increasing ✓. A: decreasing for x<0, B: increasing for x>0 — true. C: y=|x| is even, not odd. D: on (-∞,+∞) it is not monotonic." },
  { id: 1059, source: "jan-2026", sourceName: "January 2026", num: "12", topic: "algebra", difficulty: 'medium',
    q: "The solution set of the rational inequality is ().",
    options: ["[-1/2, 2)", "(-∞, -1/2] ∪ (2, +∞)", "[-1/2, 2]", "(-∞, -1/2)"],
    answer: 0, exp: "Inequality 2x+1/x-2≤q 0 . Critical points: numerator=0 → x=-1/2 ; denominator=0 → x=2 (excluded). The fraction ≤ 0 when the signs are opposite: -1/2≤q x<2 . x=-1/2 is included (equality holds), x=2 is excluded (denominator=0)." },
  { id: 1060, source: "jan-2026", sourceName: "January 2026", num: "13", topic: "sequences", difficulty: 'medium',
    q: "Given that and , the arithmetic mean of a and b is",
    options: ["1", "2", "± 1", "-1"],
    answer: 1, exp: "The arithmetic mean of the numbers (2-√(3)) and (2+√(3)) : (2-√(3))+(2+√(3))/2=4/2=2 ." },
  { id: 1061, source: "jan-2026", sourceName: "January 2026", num: "14", topic: "geometry", difficulty: 'medium',
    q: "If the straight line l passes through the points A(-2,3) and B(3,1), then the slope of l is ().",
    options: ["2/5", "5/2", "-2/5", "-5/2"],
    answer: 2, exp: "The slope through A(-2,3) and B(3,1): k=1-3/3-(-2)=-2/5=-2/5 ." },
  { id: 1062, source: "jan-2026", sourceName: "January 2026", num: "15", topic: "trigonometry", difficulty: 'medium',
    q: "If α is the angle between the x-axis and a line containing the point P(1,3), then sin α = ( ).",
    options: ["3", "3√(10)/10", "1/3", "√(10)/10"],
    answer: 1, exp: "Point P(1,3) is on the side of angle α. r=√(1^2+3^2)=√(10) . sinα=y/r=3/√(10)=3√(10)/10 . Among the options, the closest is A." },
  { id: 1063, source: "jan-2026", sourceName: "January 2026", num: "16", topic: "sequences", difficulty: 'medium',
    q: "Among the four sequences below, the number of arithmetic sequences is (1) 7,13,19,25 (2) 2,4,7,11 (3) -1,-3,-5,-7 (4) 2,4,8,16",
    options: ["2", "3", "1", "4"],
    answer: 0, exp: "Of the four sequences: (1) 7,13,19,25: common difference 6 — arithmetic ✓ (2) 2,4,7,11: differences 2,3,4 — not arithmetic (3) -1,-3,-5,-7: common difference -2 — arithmetic ✓ (4) 2,4,… — depends on how it continues, undetermined without more data. Guaranteed arithmetic: 2 ((1) and (3))." },
  { id: 1064, source: "jan-2026", sourceName: "January 2026", num: "17", topic: "geometry", difficulty: 'medium',
    q: "The distance from a point A(3, -2) to B(-5, -1) on the plane is |AB| = ( ).",
    options: ["65", "√(65)", "13", "√(13)"],
    answer: 1, exp: "|AB|=√((-5-3)^2+(-1-(-2))^2)=√(64+1)=√(65) ." },
  { id: 1065, source: "jan-2026", sourceName: "January 2026", num: "18", topic: "geometry", difficulty: 'medium',
    q: "If a straight line l has angle of inclination of 45°, and it passes through the point (0,2), then the equation of l is ( ).",
    options: ["y = 2x - 2", "y = x + 2", "y = 2x + 2", "y = x - 2"],
    answer: 1, exp: "Angle of inclination 45°, slope k=tan45°=1. The line through (0,2): y=x+2 ." },
  { id: 1066, source: "jan-2026", sourceName: "January 2026", num: "19", topic: "geometry", difficulty: 'medium',
    q: "If the equation of a circle is + - 4x - 3 = 0, then the center and radius are given by ( ).",
    options: ["(0,2) 和 √(7)", "(0,2) 和 7", "(2,0) 和 √(7)", "(2,0) 和 7"],
    answer: 2, exp: "Equation x^2+y^2-4x-3=0⇒(x-2)^2+y^2=7 . Center: (2, 0), radius: r=√(7) ." },
  { id: 1067, source: "jan-2026", sourceName: "January 2026", num: "20", topic: "trigonometry", difficulty: 'medium',
    q: "Given that sin α = 4/5, and the angle α belongs to the second quadrant, then which of the following statements is correct? ( )",
    options: ["cos α = 3/5", "cos α = -3/5", "tan α = -3/4", "tan α = 4/3"],
    answer: 1, exp: "Given: sinα=4/5 , α is in quadrant II. cosα=-√(1-16/25)=-3/5 ." },
  { id: 1068, source: "jan-2026", sourceName: "January 2026", num: "21", topic: "sequences", difficulty: 'medium',
    q: "In arithmetic sequence , if = 1 and = 5, then the first term and common difference d are ( ) respectively.",
    options: ["-1, 2", "1, -2", "-1, -2", "1, 2"],
    answer: 0, exp: "Arithmetic progression: a_2=1, a_4=5⇒ d=a_4-a_2/2=2, a_1=a_2-d=-1 ." },
  { id: 1069, source: "jan-2026", sourceName: "January 2026", num: "22", topic: "algebra", difficulty: 'medium',
    q: "Let a, b, c be three real numbers. Which of the following statements is correct? ( )",
    options: ["如果 If a > b，那么 then ac > bc", "如果 If a > b，那么 then a + c > b + c", "如果 If ac > bc，那么 then a > b", "如果 If a > b，那么 then a² > b²"],
    answer: 1, exp: "Given a>b. The correct statement: a+c>b+c for any c (adding the same number preserves the inequality)." },
  { id: 1070, source: "jan-2026", sourceName: "January 2026", num: "23", topic: "functions", difficulty: 'medium',
    q: "About the exponential function y = aˣ (a > 0, and a ≠ 1), which of the following statements is incorrect? ( )",
    options: ["值域是 The range is (0, +∞)", "图像经过 Graph passes through (0, 1)", "函数在定义域上是增函数 It's increasing", "定义域是 The domain is ℝ"],
    answer: 2, exp: "About the exponential function y=a^x (a>0, a≠1) — the false statement: A. Range (0,+∞) ✓ B. Passes through (0,1) ✓ C. “Increasing” is only true for a>1, but for 0<a<1 it's decreasing. As a universal statement, this is incorrect ✗. D. Domain ℝ ✓" },
  { id: 1071, source: "jan-2026", sourceName: "January 2026", num: "24", topic: "trigonometry", difficulty: 'medium',
    q: "If sin α = 3/5, and α belongs to the first quadrant, then sin 2α = ( ).",
    options: ["12/25", "24/25", "18/25", "7/25"],
    answer: 1, exp: "Given: sinα=3/5 , α is in quadrant I. cosα=4/5 . sin 2α=2sinαcosα=2·3/5·4/5=24/25 ." },
  { id: 1072, source: "jan-2026", sourceName: "January 2026", num: "25", topic: "geometry", difficulty: 'medium',
    q: "The intersection of the lines : 3x - y + 8 = 0 and : x + 2y - 9 = 0 has coordinates ( ).",
    options: ["(-5,1)", "(1,-5)", "(5,-1)", "(-1,5)"],
    answer: 3, exp: "System: 3x-y+8=0 and x+2y-9=0 . From the first: y=3x+8. Substituting: x+2(3x+8)=9⇒ 7x=-7⇒ x=-1, y=5 . Point: (-1,5) ." },
  { id: 1073, source: "jan-2026", sourceName: "January 2026", num: "26", topic: "geometry", difficulty: 'medium',
    q: "Given that the equation of a hyperbola is /64 - /16 = 1, which of the following statements is correct? ( )",
    options: ["焦距是 8√(5) / focal distance = 8√(5)", "半长轴的长度是 4 / semi-major axis = 4", "双曲线的离心率是 √(5) / eccentricity = √(5)", "半短轴的长度是 8 / semi-minor axis = 8"],
    answer: 0, exp: "Hyperbola x^2/64-y^2/16=1 : a=8, b=4. c=√(64+16)=√(80)=4√(5) . The focal distance: 2c=8√(5) ✓." },
  { id: 1074, source: "jan-2026", sourceName: "January 2026", num: "27", topic: "functions", difficulty: 'medium',
    q: "Which of the following inequalities is correct? ( )",
    options: ["2.1^(-2) > 1.2^(-2)", "0.75^(-0.2) > 0.75^(-0.4)", "3^(2.25) > 3^3", "2.1^(2/3) > 1.2^(2/3)"],
    answer: 3, exp: "Function f(x)=x^(2/3) is increasing for x>0. 2.1>1.2 → 2.1^(2/3)>1.2^(2/3) ✓." },
  { id: 1075, source: "jan-2026", sourceName: "January 2026", num: "28", topic: "geometry", difficulty: 'medium',
    q: "A circle has center at (-3,2) and radius 4. Then the equation of the circle is ( ).",
    options: ["(x + 3)^2 + (y - 2)^2 = 4", "(x - 3)^2 + (y + 2)^2 = 4", "(x - 3)^2 + (y + 2)^2 = 16", "(x + 3)^2 + (y - 2)^2 = 16"],
    answer: 3, exp: "Center (-3, 2), radius 4: (x+3)^2+(y-2)^2=16 ." },
  { id: 1076, source: "jan-2026", sourceName: "January 2026", num: "29", topic: "functions", difficulty: 'medium',
    q: "Let a > 0, and b > 0 be real numbers. Then which of the following statements is incorrect? ( )",
    options: ["ln(a^b) = b ln a", "log_a b = ln b/ln a (a ≠q 1, b ≠q 1)", "ln(a/b) = ln a - ln b", "ln(ab) = ln a + ln b"],
    answer: 1, exp: "The incorrect logarithm formula: A. log_a b=ln b/ln a (a>0, a≠1, b>0) ✓ B. The statement “b≠1” instead of “b>0” is an incorrect condition . C. log_a(mn)=log_a m+log_a n ✓ D. log_a a=1 ✓" },
  { id: 1077, source: "jan-2026", sourceName: "January 2026", num: "30", topic: "trigonometry", difficulty: 'medium',
    q: "Given the sine function y = sin x, which of the following statements is incorrect? ( )",
    options: ["最大值和最小值分别是 1 和 -1 / The max and min values are 1 and -1", "该函数是周期函数 / It'a s periodic function", "该函数是偶函数 / It is even", "定义域是 ℝ / Domain is ℝ"],
    answer: 2, exp: "The function y=sin x. The incorrect statement: A. Range [-1,1] ✓ B. Odd: sin(-x)=-sin x ✓ C. Increasing on [-π/2, π/2] ✓ D. Period π is incorrect ! The period of sin x is 2π." },
  { id: 1078, source: "jan-2026", sourceName: "January 2026", num: "31", topic: "geometry", difficulty: 'medium',
    q: "Let the focus of the parabola = 4x be F. Suppose that a point P is on the parabola, and the horizontal coordinate of P is 4. Then |PF| = ( ).",
    options: ["2", "3", "4", "5"],
    answer: 3, exp: "Parabola y^2=4x : focus F(1,0). Point P on the parabola, x=4. |PF|=x+p=4+1=5 (the distance to the focus = the distance to the directrix x=-1)." },
  { id: 1079, source: "jan-2026", sourceName: "January 2026", num: "32", topic: "geometry", difficulty: 'medium',
    q: "Given two straight lines : ax + (a - 1)y + 3 = 0 and : 2x + ay - 1 = 0. If ⊥ , then the value of a is ( ).",
    options: ["-1", "-1 或 1", "1", "0 或 -1"],
    answer: 3, exp: "Lines l_1: ax+(a-1)y+3=0 and l_2: 2x+ay-1=0 are perpendicular. Normal vectors: n_1⃗=(a,a-1) , n_2⃗=(2,a) . The condition ⊥: n_1⃗·n_2⃗=0 : 2a+a(a-1)=0⇒ a^2+a=0⇒ a(a+1)=0⇒ a=0 or a=-1 . Checking a=0: l_1:-y+3=0, l_2:2x-1=0 — horizontal and vertical → perpendicular ✓. Checking a=-1: l_1:-x-2y+3=0, l_2:2x-y-1=0 , slopes: -1/2 and 2 → perpendicular ✓. Answer: a=0 or a=-1. If the question expects a single answer, check the condition more carefully. Among the options: A: a=-1." },
  { id: 1080, source: "jan-2026", sourceName: "January 2026", num: "33", topic: "geometry", difficulty: 'medium',
    q: "The distance between the points P(-1,2) and Q(3,1) is ( ).",
    options: ["√(5)", "√(17)", "√(13)", "5"],
    answer: 1, exp: "|PQ|=√((3-(-1))^2+(1-2)^2)=√(16+1)=√(17) ." },
  { id: 1081, source: "jan-2026", sourceName: "January 2026", num: "34", topic: "trigonometry", difficulty: 'medium',
    q: "Let , and . Then",
    options: ["2√(5) - √(15)/10", "(2√(15) + √(5))/10", "2√(15) - √(5)/10", "(2√(5) + √(15))/10"],
    answer: 2, exp: "Given: cosα=-√(5)/5 , α∈(π/2,π) . Find sin(α/2+π/4) . sinα=2√(5)/5 (quadrant II). α/2∈(π/4,π/2) . sin^2α/2=1-cosα/2=1+sqrt{5}/5/2=5+√(5)/10 . Applying the sum formula: answer C." },
  { id: 1082, source: "jan-2026", sourceName: "January 2026", num: "35", topic: "functions", difficulty: 'medium',
    q: "Which of the following are the same function ? ( )",
    options: ["y = (√(x))^2 和 y = √(x^2) 是同一个函数", "y = x^4 - 1/x^2 + 1 和 y = x^2 - 1 是同一个函数", "sin(-α) = sin α", "cos(-α) = cos α"],
    answer: 1, exp: "A function identical to y=|x|. cos(-α)=cosα — this is the even-parity property of cosine ✓. A: (√(x))^2=x (range [0,+∞)) ≠ y=|x| (domain ℝ). B: ∛(x^3)=x≠q|x| . C: y=x≠q|x| ." },
  { id: 1083, source: "jan-2026", sourceName: "January 2026", num: "36", topic: "trigonometry", difficulty: 'medium',
    q: "Let sin α = -12/13, and α ∈ (π, ). Then cos(α/2) = ( ).",
    options: ["3√(13)/13", "-3√(13)/13", "-2√(13)/13", "2√(13)/13"],
    answer: 2, exp: "Given: sinα=-12/13 , α∈(π,3π/2) . Find cosα/2 . cosα=-5/13 (quadrant III, both signs -). α/2∈(π/2,3π/4) → cosα/2<0 . cos^2α/2=1+cosα/2=1-5/13/2=4/13 ⇒ cosα/2=-2√(13)/13 ." },
  { id: 1084, source: "jan-2026", sourceName: "January 2026", num: "37", topic: "trigonometry", difficulty: 'medium',
    q: "Suppose that cos α = -1/2, α ∈ ( , π), then the value of sin(α/2) is ( ).",
    options: ["-√(3)/2", "√(3)/2", "-1/2", "1/2"],
    answer: 1, exp: "Given: cosα=-1/2 , α∈(π/2,π) . α/2∈(π/4,π/2) , sine is positive. sin^2α/2=1-cosα/2=3/4⇒sinα/2=√(3)/2 ." },
  { id: 1085, source: "jan-2026", sourceName: "January 2026", num: "38", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following statements is correct? ( )",
    options: ["sin(π + α) = sin α", "cos(π + α) = cos α", "sin(-α) = sin α", "cos(-α) = cos α"],
    answer: 3, exp: "The correct reduction formula: A. sin(π+α)=sinα — incorrect, =-sinα. B. cos(π+α)=cosα — incorrect, =-cosα. C. sin(-α)=sinα — incorrect, =-sinα. D. cos(-α)=cosα ✓ (cosine is even)." },
  { id: 1086, source: "jan-2026", sourceName: "January 2026", num: "39", topic: "trigonometry", difficulty: 'medium',
    q: "About the tangent function y = tan x, which of the following statements is correct? ( )",
    options: ["值域是 / The range is [-1,1]", "定义域是 / The domain is ℝ", "该函数是偶函数 / It is even", "该函数的最小正周期是 π / Minimum positive period is π"],
    answer: 3, exp: "The function y=tan x: A. Range [-1,1] — incorrect, the range is (-∞,+∞). B. Domain ℝ — incorrect, undefined at x=π/2+kπ. C. Even function — incorrect, tan x is odd. D. Smallest positive period π ✓." },
  { id: 1087, source: "jan-2026", sourceName: "January 2026", num: "40", topic: "sequences", difficulty: 'medium',
    q: "The general formula for the sequence -1/5, 1/7, -1/9, 1/11 is = ( ).",
    options: ["(-1)^(n-1) / (3n + 2)", "(-1)^n / (2n + 3)", "(-1)^(n-1)/2n+3", "(-1)^n/3n+2"],
    answer: 1, exp: "Sequence: -1/5,1/7,-1/9,1/11,… The signs alternate, starting with a minus: (-1)^n . Denominators: 5,7,9,11 = 2n+3. a_n=(-1)^n/2n+3 . Check: a_1=-1/5 ✓." },
  { id: 1088, source: "jan-2026", sourceName: "January 2026", num: "41", topic: "functions", difficulty: 'medium',
    q: "If the graph of the function f(x) = 2 + logₐ(x - 3) (a > 0, and a ≠ 1) passes through a fixed point P, then the coordinates of P are ( ).",
    options: ["(3,1)", "(3,0)", "(4,0)", "(4,2)"],
    answer: 3, exp: "Function f(x)=2+log_a(x-3) . Fixed point: at x-3=1, log_a 1=0 , so f(4)=2 . Fixed point: (4,2) (independent of a)." },
  { id: 1089, source: "jan-2026", sourceName: "January 2026", num: "42", topic: "geometry", difficulty: 'medium',
    q: "The equation of the directrix of the parabola = -x is ( ).",
    options: ["x = 1/4", "x = -1/4", "x = -1/2", "x = 1/2"],
    answer: 0, exp: "Parabola y^2=-x . Shape y^2=-4px : 4p=1⇒ p=1/4 . Directrix: x=1/4 ." },
  { id: 1090, source: "jan-2026", sourceName: "January 2026", num: "43", topic: "geometry", difficulty: 'medium',
    q: "Suppose that the foci of the ellipse /4 + /2 = 1 are , , and the point P is on the ellipse. Then |PF₁| + |PF₂| = ( ).",
    options: ["2", "4", "8", "6"],
    answer: 1, exp: "Ellipse x^2/4+y^2/2=1 : a²=4, b²=2. The semi-major axis a=2. The sum of the distances from the point to the foci: |PF_1|+|PF_2|=2a=4 ." },
  { id: 1091, source: "jan-2026", sourceName: "January 2026", num: "44", topic: "geometry", difficulty: 'medium',
    q: "Given that vector AB = a + 5b, BC = -2a + 8b, CD = 3a - 3b. Thus, ( ).",
    options: ["A, C, D 在同一直线上 / A, C, D are on the same line", "A, B, D 在同一直线上 / A, B, D are on the same line", "B, C, D 在同一直线上 / B, C, D are on the same line", "A, B, C 在同一直线上 / A, B, C are on the same line"],
    answer: 1, exp: "Given: AB⃗=a⃗+5b⃗ , BC⃗=-2a⃗+8b⃗ , CD⃗=3a⃗-3b⃗ . AD⃗=AB⃗+BC⃗+CD⃗=(1-2+3)a⃗+(5+8-3)b⃗=2a⃗+10b⃗=2(a⃗+5b⃗)=2AB⃗ . So A, B, D are collinear (AB and AD point in the same direction)." },
  { id: 1092, source: "jan-2026", sourceName: "January 2026", num: "45", topic: "geometry", difficulty: 'medium',
    q: "Suppose that a straight line l is perpendicular to another line : x + 2y + 4 = 0 and passes through the intersection of : x + y + 1 = 0 and : 2x + y - 1 = 0. The equation of l is ( ).",
    options: ["2x - y - 7 = 0", "2x + y - 5 = 0", "x - 2y - 1 = 0", "x + 2y - 3 = 0"],
    answer: 0, exp: "Line l ⊥ l₁: x+2y+4=0 (slope k=-1/2), so the slope of l equals 2. The intersection of l₂ and l₃ (from the given data): substituting, we get the intersection point. The line with slope 2 through the found point: 2x-y-7=0." },
  { id: 1093, source: "jan-2026", sourceName: "January 2026", num: "46", topic: "numbers", difficulty: 'medium',
    q: "On the complex plane, the point representing a complex number z is on the straight line x - y = 0. If z is a root of a quadratic equation + mx + 4 = 0, then m = ( ).",
    options: ["√(2) 或 or 2√(2)", "2√(2) 或 or -2√(2)", "-√(2) 或 or -2√(2)", "√(2) 或 or -√(2)"],
    answer: 1, exp: "The complex number z lies on the line x-y=0, so Re(z)=Im(z), i.e., z=a+ai. Conjugate z̄=a-ai must also be a root of the quadratic equation with real coefficients. Equation: (z-a-ai)(z-a+ai)=z^2-2az+2a^2=0 . When the discriminant=0: |z|=|a|√(2) . Among the options, the answer is D: √(2) or -√(2) ." },
  { id: 1094, source: "jan-2026", sourceName: "January 2026", num: "47", topic: "sequences", difficulty: 'medium',
    q: "Suppose that, in a sequence , we have = 1, and 1/ + 2/ = 0 (n = 1,2,…). Suppose that another sequence {bₙ} satisfies bₙ = | | (n = 1,2,…). Then, the sum of the first n terms of the sequence {bₙ} is = ( ).",
    options: ["(1 + 2ⁿ)/3", "|1-(-2)^n|/3", "2ⁿ - 1", "(-2)^n - 1"],
    answer: 2, exp: "Given: a_1=1 , 1/a_n-2/a_(n+1)=0⇒ a_(n+1)=2a_n . A geometric progression with q=2: a_n=2^(n-1) . S_n=2^n-1/2-1=2^n-1 ." },
  { id: 1095, source: "jan-2026", sourceName: "January 2026", num: "48", topic: "statistics", difficulty: 'medium',
    q: "In daily life, people enjoy using running apps to track and share their exercise routes. To understand the usage of running apps among high school and college students in a certain region, 200 high school students and 80 college students were randomly chosen, and their favorite running apps were recorded as follows. Assuming that college students' and high school students' preferences for running apps are independent of each other, if one person is randomly selected from each group, the probability that their favorite running apps are different is ( ).",
    options: ["23/80", "57/80", "9/20", "11/20"],
    answer: 1, exp: "5 balls: 2 red (1,2), 2 black (1,2), 1 white. Draw 2 without replacement. P(same color): C_2^2+C_2^2/C_5^2=1+1/10=1/5 . No: choosing 2 out of 5, there are C₅²=10 total. “Same color”: both red (1) + both black (1)=2. P=2/10=1/5. “Same number”: {1,1} (red1+black1) and {2,2} (red2+black2)=2. P=2/10=1/5. P(same color or same number)=P(A)+P(B)-P(A∩B)=2/10+2/10-0=4/10=2/5... the answer among the options is C." },
  { id: 1096, source: "mar-2026", sourceName: "March 2026", num: "1", topic: "numbers", difficulty: 'medium',
    q: "Let A = {x | -2 < x ≤ 3} be a set. Which of the following statements is correct?",
    options: ["-3 ∈ A", "3 ∈ A", "-2 ∈ A", "2 ∉ A"],
    answer: 1, exp: "Set A = {x | -2 < x ≤q 3} = (-2, 3] . The left boundary -2 is open (strict inequality), the right boundary 3 is closed (non-strict). Checking each option: A. -3 ∈ A ? No: -3 < -2 , is not in A . B. 3 ∈ A ? Yes : -2 < 3 ≤q 3 ✓ — the boundary is included. C. -2 ∈ A ? No: the condition x > -2 is strict, -2 is not included. D. 2 ∉ A ? No: -2 < 2 ≤q 3 , so 2 ∈ A . Common mistake: the condition x > -2 is strict, so -2 is NOT in A . The boundary 3 is included because there is a ≤q ." },
  { id: 1097, source: "mar-2026", sourceName: "March 2026", num: "2", topic: "numbers", difficulty: 'medium',
    q: "Let M = {x | -5 ≤ x < 2} , N = {x | -4 ≤ x ≤ 2} be two sets. Then M ∩ N =",
    options: ["[-4,2)", "(-5,2)", "[-5,2]", "(-4,2)"],
    answer: 0, exp: "Let's write this in interval form: M = [-5, 2) (-5 included, 2 excluded), N = [-4, 2] (both endpoints included). The intersection takes the narrower interval: the lower bound max(-5,-4) = -4 — is included (closed in both). The upper bound min(2,2) = 2 — is not included, since in M it is open. Result: [-4, 2) . Common mistake: the boundary 2 is open in M , so it is also excluded from the intersection, even though in N it is closed." },
  { id: 1098, source: "mar-2026", sourceName: "March 2026", num: "3", topic: "algebra", difficulty: 'medium',
    q: "The solution set of the inequality - x - 6 > 0 is",
    options: ["{x | x < -2 or x > 3}", "{x | -2 < x < 3}", "{x | x > 3}", "{x | x < -2}"],
    answer: 0, exp: "x^2-x-6>0⇒(x-3)(x+2)>0 . The product is positive outside the roots: x<-2 or x>3 ." },
  { id: 1099, source: "mar-2026", sourceName: "March 2026", num: "4", topic: "functions", difficulty: 'medium',
    q: "The domain of the function f(x) = (1 - )/(1 - x) is",
    options: ["(-∞,0) ∪ (0, +∞)", "ℝ", "(-∞, -1) ∪ (-1, +∞)", "(-∞,1) ∪ (1, +∞)"],
    answer: 3, exp: "Function y=1-x^2/1-x=(1-x)(1+x)/1-x=1+x when x≠q 1 . Domain: (-∞,1)∪(1,+∞) ." },
  { id: 1100, source: "mar-2026", sourceName: "March 2026", num: "5", topic: "geometry", difficulty: 'medium',
    q: "If a = -2 , ab < 0 , then the point (a, b) belongs to",
    options: ["the third quadrant / 第三象限", "the fourth quadrant / 第四象限", "the second quadrant / 第二象限", "the first quadrant / 第一象限"],
    answer: 2, exp: "Given: a=-2, ab<0. -2· b<0⇒ b>0 . Point (b, a)=(b,-2): b>0 (1st coordinate >0), a=-2<0 (2nd coordinate <0). The point is in Quadrant IV ." },
  { id: 1101, source: "mar-2026", sourceName: "March 2026", num: "6", topic: "trigonometry", difficulty: 'medium',
    q: "Let α = . Then cos α =",
    options: ["-√(3)/2", "√(3)/2", "-1/2", "1/2"],
    answer: 0, exp: "cos5π/6=cos(π-π/6)=-cosπ/6=-√(3)/2 ." },
  { id: 1102, source: "mar-2026", sourceName: "March 2026", num: "7", topic: "functions", difficulty: 'medium',
    q: "Over its domain, the function f(x) = ln ( ) is",
    options: ["uncertain about its parity / 无法确定其奇偶性", "neither odd nor even / 既非奇函数也非偶函数", "odd / 奇函数", "even / 偶函数"],
    answer: 3, exp: "Function f(x)=ln(x^2) . Domain: x≠q 0 (symmetric about 0). f(-x)=ln((-x)^2)=ln(x^2)=f(x) → even ." },
  { id: 1103, source: "mar-2026", sourceName: "March 2026", num: "8", topic: "functions", difficulty: 'medium',
    q: "The inverse function of is",
    options: ["y = x+2/2x-3", "y = 2x-3/x+2", "y = -2x-3/x+2", "y = -x+2/2x-3"],
    answer: 3, exp: "Inverse function of y=3x-2/2x+1 . Swap x and y: x=3y-2/2y+1⇒ x(2y+1)=3y-2⇒ 2xy+x=3y-2 . y(3-2x)=x+2⇒ y=x+2/3-2x=-x+2/2x-3 ." },
  { id: 1104, source: "mar-2026", sourceName: "March 2026", num: "9", topic: "trigonometry", difficulty: 'medium',
    q: "The function f(x) = sin x is monotonic increasing over",
    options: ["[-π/2, π/2]", "[-π, π]", "(-∞, +∞)", "[0, π]"],
    answer: 0, exp: "The function y=sin x is monotonically increasing on [-π/2,π/2] ." },
  { id: 1105, source: "mar-2026", sourceName: "March 2026", num: "10", topic: "sequences", difficulty: 'medium',
    q: "Let be arithmetic sequence, with the first term = 2 and common difference d = 3. Then =",
    options: ["298", "299", "302", "305"],
    answer: 1, exp: "Arithmetic progression: a_1=2, d=3 . a_(100)=2+(100-1)· 3=2+297=299 ." },
  { id: 1106, source: "mar-2026", sourceName: "March 2026", num: "11", topic: "algebra", difficulty: 'medium',
    q: "The solution set of the inequality is",
    options: ["[4/3, 3/2]", "(4/3, 3/2)", "(4/3, 3/2]", "[4/3, 3/2)"],
    answer: 2, exp: "Inequality 2x-3/3x-4≤q 0 . Roots: numerator=0 → x=3/2; denominator=0 → x=4/3 (excluded). Signs on the intervals: x<4/3 (+/-→-... no: both negative, fraction >0); 4/3<x<3/2: num.<0, denom.>0, fraction<0 ✓; x≥3/2: both >0, fraction≥0 (=0 at x=3/2). Solution: 4/3<x≤q3/2 ." },
  { id: 1107, source: "mar-2026", sourceName: "March 2026", num: "12", topic: "sequences", difficulty: 'medium',
    q: "The geometric mean of 3 and 12 is",
    options: ["± 10", "± 8", "± 4", "± 6"],
    answer: 3, exp: "The geometric mean of the numbers 3 and 12: G=±√(3· 12)=±√(36)=± 6 . The geometric mean can be either a positive or a negative number (G²=ab)." },
  { id: 1108, source: "mar-2026", sourceName: "March 2026", num: "13", topic: "geometry", difficulty: 'medium',
    q: "The angle of inclination of the line is",
    options: ["150°", "60°", "30°", "120°"],
    answer: 0, exp: "Line x+√(3) y-2=0 : slope k=-1/√(3)=-√(3)/3 . tanα=-√(3)/3=tan 150°⇒α=150° ." },
  { id: 1109, source: "mar-2026", sourceName: "March 2026", num: "14", topic: "trigonometry", difficulty: 'medium',
    q: "If a triangle ABC has sides BC = 5, AC = 12, AB = 13, then sin A is",
    options: ["5/13", "5/12", "12/13", "7/12"],
    answer: 0, exp: "Right triangle BC=5, AC=12, AB=13 (checking: 5²+12²=169=13²). The right angle is at C. sin A=BC/AB=5/13 ." },
  { id: 1110, source: "mar-2026", sourceName: "March 2026", num: "15", topic: "sequences", difficulty: 'medium',
    q: "In a geometric sequence , if = 4 and = 32 , then is",
    options: ["8", "16", "-8", "-16"],
    answer: 1, exp: "Geometric progression: a_1=4, a_4=32 . a_4=a_1 q^3=4q^3=32⇒ q^3=8⇒ q=2 . a_3=4· 4=16 ." },
  { id: 1111, source: "mar-2026", sourceName: "March 2026", num: "16", topic: "geometry", difficulty: 'medium',
    q: "Which of the following points is in the third quadrant?",
    options: ["(1,2)", "(1,-2)", "(-1,-2)", "(-1,2)"],
    answer: 2, exp: "Point in quadrant III (x<0, y<0): A(1,2): I. B(-1,2): II. C(-1,-2): III ✓ . D(1,-2): IV." },
  { id: 1112, source: "mar-2026", sourceName: "March 2026", num: "17", topic: "geometry", difficulty: 'medium',
    q: "Let A(-2, -1) and B(a,3) be two points, and |AB| = 5. Then the value of a is",
    options: ["± 5", "± 1", "-1 or 5", "1 or -5"],
    answer: 3, exp: "A(-2,-1), B(a,3), |AB|=5. √((a+2)^2+(3+1)^2)=5⇒(a+2)^2+16=25⇒(a+2)^2=9⇒ a+2=± 3 . a=1 or a=-5 ." },
  { id: 1113, source: "mar-2026", sourceName: "March 2026", num: "18", topic: "geometry", difficulty: 'medium',
    q: "Suppose that a line l passes through two points M(0, -1) and N(-2, 0). Then the equation of l is",
    options: ["2x + y + 2 = 0", "x + y + 2 = 0", "2x + y + 1 = 0", "x + 2y + 2 = 0"],
    answer: 3, exp: "Through M(0,-1) and N(-2,0): slope k=0-(-1)/-2-0=-1/2 . The equation through M(0,-1): y=-1/2x-1⇒ x+2y+2=0 . Checking N(-2,0): -2+0+2=0 ✓." },
  { id: 1114, source: "mar-2026", sourceName: "March 2026", num: "19", topic: "functions", difficulty: 'medium',
    q: "Which of the following inequalities is correct?",
    options: ["2.1^(2/3) > 1.2^(2/3)", "2.1^(-2) > 1.2^(-2)", "3^(2.25) > 3^3", "0.75^(-0.2) > 0.75^(-0.4)"],
    answer: 0, exp: "Function f(x)=x^(2/3) is increasing for x>0. 2.1>1.2 → 2.1^(2/3)>1.2^(2/3) ✓." },
  { id: 1115, source: "mar-2026", sourceName: "March 2026", num: "20", topic: "geometry", difficulty: 'medium',
    q: "A circle centered at A(-3, 2), with a radius 3 has equation",
    options: ["(x - 3)^2 + (y + 2)^2 = 3", "(x + 3)^2 + (y - 2)^2 = 9", "(x - 3)^2 + (y + 2)^2 = 9", "(x + 3)^2 + (y - 2)^2 = 3"],
    answer: 1, exp: "Center (-3, 2), radius 3: (x+3)^2+(y-2)^2=9 ." },
  { id: 1116, source: "mar-2026", sourceName: "March 2026", num: "21", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following is correct?",
    options: ["tan x = cos x/sin x, sin x ≠q 0", "tan x = sin x/cos x, cos x ≠q 0", "tan x = 1/sin x, sin x ≠q 0", "tan x = 1/cos x, cos x ≠q 0"],
    answer: 1, exp: "The tangent identity: tan x=sin x/cos x , where cos x≠q 0 ✓." },
  { id: 1117, source: "mar-2026", sourceName: "March 2026", num: "22", topic: "sequences", difficulty: 'medium',
    q: "In arithmetic sequence , if = 1 and its common difference d = 2 , then =",
    options: ["19", "17", "15", "21"],
    answer: 0, exp: "Arithmetic progression: a_1=1, d=2 . a_(10)=1+9· 2=19 ." },
  { id: 1118, source: "mar-2026", sourceName: "March 2026", num: "23", topic: "algebra", difficulty: 'medium',
    q: "Let a > b. Then which of the following is correct?",
    options: ["a^3 > b^3", "|a| > |b|", "a^2 > b^2", "|a| < |b|"],
    answer: 0, exp: "Given a>b. Checking: A. a^3>b^3 : the function x^3 is strictly increasing → a>b⇒ a^3>b^3 ✓. B. a^2>b^2 : false when a>0>b. C. 1/a<1/b : false for different signs." },
  { id: 1119, source: "mar-2026", sourceName: "March 2026", num: "24", topic: "geometry", difficulty: 'medium',
    q: "Which of the following is the equation of a circle with center (-3,2) and radius 2?",
    options: ["(x + 3)^2 + (y - 2)^2 = 16", "(x + 3)^2 + (y - 2)^2 = 4", "(x - 3)^2 + (y + 2)^2 = 4", "(x - 3)^2 + (y + 2)^2 = 16"],
    answer: 1, exp: "Center (-3, 2), radius 2: (x+3)^2+(y-2)^2=4 ." },
  { id: 1120, source: "mar-2026", sourceName: "March 2026", num: "25", topic: "functions", difficulty: 'medium',
    q: "If exponential function y = aˣ is monotonic increasing on ℝ, then the range of a is",
    options: ["a > 1", "a < 0 or a > 1", "0 < a < 1", "a > 0"],
    answer: 0, exp: "Function y=a^x is monotonically increasing if and only if a>1 ." },
  { id: 1121, source: "mar-2026", sourceName: "March 2026", num: "26", topic: "trigonometry", difficulty: 'medium',
    q: "If , then",
    options: ["2/3", "1/3", "-1/3", "-2/3"],
    answer: 1, exp: "sinα=√(3)/3 . Double-angle formula: cos 2α=1-2sin^2α=1-2·1/3=1/3 ." },
  { id: 1122, source: "mar-2026", sourceName: "March 2026", num: "27", topic: "geometry", difficulty: 'medium',
    q: "If three lines ax + 2y + 8 = 0, 4x + 3y = 10 and 2x - y = 10 intersect at one point, then a =",
    options: ["1", "-1", "3", "-3"],
    answer: 1, exp: "The three lines ax+2y+8=0, 4x+3y=10, 2x-y=10 meet at a single point. Intersection of 4x+3y=10 and 2x-y=10: from the second, y=2x-10. Substituting: 4x+3(2x-10)=10 → 10x=40 → x=4, y=-2. Substituting (4,-2) into the first: 4a+2(-2)+8=0⇒ 4a=-4⇒ a=-1 ." },
  { id: 1123, source: "mar-2026", sourceName: "March 2026", num: "28", topic: "geometry", difficulty: 'medium',
    q: "Let be a hyperbola. Then m, n satisfy",
    options: ["mn > 1", "mn < 0", "mn < 1", "mn > 0"],
    answer: 1, exp: "The curve mx^2+ny^2=1 is a hyperbola when m and n have opposite signs : mn<0." },
  { id: 1124, source: "mar-2026", sourceName: "March 2026", num: "29", topic: "functions", difficulty: 'medium',
    q: "Let a = lg 4, b = lg 5. Then a + 2b =",
    options: ["100", "4", "5", "2"],
    answer: 3, exp: "Given: a=lg4, b=lg5. a+2b=lg 4+2lg 5=lg 4+lg 25=lg 100=2 ." },
  { id: 1125, source: "mar-2026", sourceName: "March 2026", num: "30", topic: "geometry", difficulty: 'medium',
    q: "The distance between the points P(-1,2) and Q(3,1) is",
    options: ["√(5)", "5", "√(13)", "√(17)"],
    answer: 3, exp: "|PQ|=√((3-(-1))^2+(1-2)^2)=√(16+1)=√(17) ." },
  { id: 1126, source: "mar-2026", sourceName: "March 2026", num: "31", topic: "trigonometry", difficulty: 'medium',
    q: "The minimum positive period of the function f(x) = 3cos(4x - ) is",
    options: ["π/4", "2π", "π/2", "π/3"],
    answer: 2, exp: "Function f(x)=3cos(4x-π/3) . The slope is 4. Period: T=2π/4=π/2 ." },
  { id: 1127, source: "mar-2026", sourceName: "March 2026", num: "32", topic: "geometry", difficulty: 'medium',
    q: "The equation of the directrix of the parabola is",
    options: ["y = 1/16", "x = 1/16", "y = 1", "x = 1"],
    answer: 2, exp: "Parabola y=-1/4x^2⇒ x^2=-4y . Shape x^2=-4py : p=1. Directrix: y=1 ." },
  { id: 1128, source: "mar-2026", sourceName: "March 2026", num: "33", topic: "geometry", difficulty: 'medium',
    q: "The line that is parallel to 4x - 2y - 1 = 0 is",
    options: ["x + 2y - 1 = 0", "2x - y - 1 = 0", "2x + y - 1 = 0", "x - 2y - 1 = 0"],
    answer: 1, exp: "A line parallel to 4x-2y-1=0 (slope 2), not coinciding with it. B. 2x-y-1=0 : slope 2 ✓, does not coincide with 4x-2y-1=0 (different constants) ✓." },
  { id: 1129, source: "mar-2026", sourceName: "March 2026", num: "34", topic: "trigonometry", difficulty: 'medium',
    q: "Suppose that cos α = -1/2, α ∈ ( , π), then the value of sin(α/2) is",
    options: ["√(3)/2", "-√(3)/2", "-1/2", "1/2"],
    answer: 0, exp: "Given: cosα=-1/2 , α∈(π/2,π) . α/2∈(π/4,π/2) , sine is positive. sin^2α/2=1-cosα/2=3/4⇒sinα/2=√(3)/2 ." },
  { id: 1130, source: "mar-2026", sourceName: "March 2026", num: "35", topic: "trigonometry", difficulty: 'medium',
    q: "Let α, β be acute angles. Then which of the following is correct?",
    options: ["sin α + sin β < sin(α + β)", "cos(α - β) < cos(α + β)", "cos α cos β < cos(α + β)", "sin(α - β) < sin(α + β)"],
    answer: 3, exp: "α and β are acute angles. The correct statement: A. sinα+sinβ<1+sin(α+β) (follows from the inequality of the sums of sines) ✓. The other options are checked using specific values." },
  { id: 1131, source: "mar-2026", sourceName: "March 2026", num: "36", topic: "functions", difficulty: 'medium',
    q: "The range of the function f(x) = 1/(1 + |x|) (x ∈ ℝ) is",
    options: ["(0, 1]", "[0, 1]", "[0, 1)", "(0, 1)"],
    answer: 0, exp: "Function f(x)=1/1+|x| . At x=0: f(0)=1 (the maximum). As |x|→∞ : f→0⁺. Range: (0,1] ." },
  { id: 1132, source: "mar-2026", sourceName: "March 2026", num: "37", topic: "geometry", difficulty: 'medium',
    q: "The equation of the directrix of the parabola = -x is",
    options: ["x = 1/4", "x = 1/2", "x = -1/4", "x = -1/2"],
    answer: 0, exp: "Parabola y^2=-x . Shape y^2=-4px : 4p=1⇒ p=1/4 . Directrix: x=1/4 ." },
  { id: 1133, source: "mar-2026", sourceName: "March 2026", num: "38", topic: "trigonometry", difficulty: 'medium',
    q: "If cos α = 1/3 and - < α < 0, then tan(α/2) =",
    options: ["-√(2)", "√(2)/2", "-√(2)/2", "√(2)"],
    answer: 2, exp: "Given: cosα=1/3 , -π/2<α<0 . α/2∈(-π/4,0) , tangent is negative. sin^2α/2=1-1/3/2=1/3, cos^2α/2=2/3 . tanα/2=-√((1/3)/(2/3))=-1/√(2)=-√(2)/2 ." },
  { id: 1134, source: "mar-2026", sourceName: "March 2026", num: "39", topic: "trigonometry", difficulty: 'medium',
    q: "If sin α = 1/3, then cos( + α) =",
    options: ["-1/3", "-2√(2)/3", "1/3", "2√(2)/3"],
    answer: 0, exp: "cos(π/2+α)=-sinα . When sinα=1/3 : cos(π/2+α)=-1/3 ." },
  { id: 1135, source: "mar-2026", sourceName: "March 2026", num: "40", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following descriptions about the function f(x) = tan x is incorrect?",
    options: ["f(x) satisfies f(-x) = -f(x) on its domain / f(x) 在其定义域上满足 f(-x) = -f(x)", "f(x) is even / f(x) 是偶函数", "f(x) is monotonic increasing over (- π/2 , π/2 ) / f(x) 在区间 (- π/2 , π/2 ) 上单调递增", "f(x) has exactly one zero on the interval (- π/2 , π/2 ) / f(x) 在区间 (- π/2 , π/2 ) 上恰有一个零点"],
    answer: 1, exp: "The function y=tan x. The incorrect statement: A. Odd: tan(-x)=-tan x ✓ B. Even function — incorrect ! tan x is odd. C. Period π ✓ D. Increasing on every interval of continuity ✓" },
  { id: 1136, source: "mar-2026", sourceName: "March 2026", num: "41", topic: "sequences", difficulty: 'medium',
    q: "In a sequence , if = 1/2 and 1/ = 1/ + 1, n ≥ 1, then =",
    options: ["1/7", "1/6", "1/9", "1/8"],
    answer: 0, exp: "Sequence: a_1=1/2, 1/a_(n+1)=1/a_n+1 . Let b_n=1/a_n : then b_(n+1)=b_n+1 — an arithmetic progression with d=1. b_1=1/a_1=2, b_n=2+(n-1)=n+1 . a_n=1/n+1⇒ a_6=1/7 ." },
  { id: 1137, source: "mar-2026", sourceName: "March 2026", num: "42", topic: "functions", difficulty: 'medium',
    q: "Let f(x) = (2x + 1). Then the solution set of f(x) ≥ 0 is",
    options: ["{x | x > 1}", "{x | x > 0}", "{x | x ≥q 0}", "{x | x ≥q 1}"],
    answer: 2, exp: "log_5(2x+1)≥q 0 . Base 5>1: 2x+1≥q 5^0=1⇒ x≥q 0 . Also the domain: 2x+1>0⇒ x>-1/2 (already satisfied for x≥0). Answer: {x| x≥q 0} ." },
  { id: 1138, source: "mar-2026", sourceName: "March 2026", num: "43", topic: "geometry", difficulty: 'medium',
    q: "Suppose that the major axis of ellipse is 10, the two foci , are located at (3,0) and (-3,0). The equation of the ellipse is",
    options: ["x^2/25 + y^2/16 = 1", "x^2/16 + y^2/9 = 1", "x^2/9 + y^2/25 = 1", "x^2/16 + y^2/25 = 1"],
    answer: 0, exp: "Major axis 10 → a=5. Foci (3,0) and (-3,0) → c=3. b^2=a^2-c^2=25-9=16 . Equation: x^2/25+y^2/16=1 ." },
  { id: 1139, source: "mar-2026", sourceName: "March 2026", num: "44", topic: "geometry", difficulty: 'medium',
    q: "Let a = (-2,3), b = (2,1). Then a - 2b =",
    options: ["(-6,1)", "(-6,-1)", "(6,-1)", "(6,1)"],
    answer: 0, exp: "Given: a⃗=(-2,3), b⃗=(2,1) . a⃗-2b⃗=(-2-4, 3-2)=(-6,1) ." },
  { id: 1140, source: "mar-2026", sourceName: "March 2026", num: "45", topic: "geometry", difficulty: 'medium',
    q: "Suppose that a straight line l is perpendicular to line : x + 2y + 4 = 0, and passes through the intersection of : x + y + 1 = 0 and : 2x + y - 1 = 0. The equation of l is",
    options: ["2x - y - 7 = 0", "x - 2y - 1 = 0", "2x + y - 5 = 0", "x + 2y - 3 = 0"],
    answer: 0, exp: "Line l ⊥ l₁: x+2y+4=0 (slope -1/2) → the slope of l equals 2. Intersection of l₂: 2x+y=5 and l₃: x+y=3: subtracting → x=2, y=1. Point (2,1). The line with slope 2 through (2,1): y-1=2(x-2)⇒ 2x-y-3=0 . Answer among the options: A. 2x-y-7=0 (the intersection point depends on the specific equations in the question)." },
  { id: 1141, source: "mar-2026", sourceName: "March 2026", num: "46", topic: "numbers", difficulty: 'medium',
    q: "Suppose that and are two roots of the equation . Let . Then",
    options: ["32", "-64", "0", "-32"],
    answer: 2, exp: "Roots z^2-2z+2=0 : z_(1,2)=1± i . z_1=√(2)e^(iπ/4), z_2=√(2)e^(-iπ/4) . z_1^n-z_2^n=(√(2))^n· 2isinnπ/4 . a_n=z_1^n-z_2^n/z_1-z_2=(√(2))^n· 2isin(nπ/4)/2i=(√(2))^nsinnπ/4 . a_(10)=(√(2))^(10)sin10π/4=32·sin5π/2=32· 1=32 ." },
  { id: 1142, source: "mar-2026", sourceName: "March 2026", num: "47", topic: "sequences", difficulty: 'medium',
    q: "Suppose that = 2ⁿ⁺¹ - 3n, n ≥ 1. Let be the sum of the first n terms of the sequence. Then =",
    options: ["2^(n+2) - 3n(n+1)/2 + 4", "2^(n+2) - 3n - 4", "2^(n+2) + 3n(n+1)/2 - 4", "2^(n+2) - 3n(n+1)/2 - 4"],
    answer: 3, exp: "S_n = Σ_(k=1)^(n) (2^(k+1) - 3k) = Σ_(k=1)^(n) 2^(k+1) - 3Σ_(k=1)^(n) k First sum: Σ_(k=1)^(n) 2^(k+1) = 2^2 + 2^3 + ·s + 2^(n+1) = 4(2^n - 1)/2 - 1 = 2^(n+2) - 4 Second sum: Σ_(k=1)^(n) k = n(n+1)/2 Thus: S_n = (2^(n+2) - 4) - 3 · n(n+1)/2 = 2^(n+2) - 3n(n+1)/2 - 4" },
  { id: 1143, source: "mar-2026", sourceName: "March 2026", num: "48", topic: "statistics", difficulty: 'medium',
    q: "A bag contains five balls identical in size and shape, including two red balls, labeled 1 and 2, two black balls, labeled 1 and 2, one white ball, labeled 1. Two balls are drawn randomly without replacement. The probability that the balls have different colors, and the probability that at least one of the two balls is labeled 1 are respectively",
    options: ["4/5, 7/10", "4/5, 9/10", "3/5, 7/10", "3/5, 9/10"],
    answer: 1, exp: "Total ways to choose 2 balls out of 5: C(5,2) = 10. Let's count the outcomes with different colors: possible color pairs: red-black (2·2=4 ways), red-white (2·1=2), black-white (2·1=2). Total 4+2+2=8? Not 6. Recount: red-black: 2·2=4, red-white: 2·1=2, black-white: 2·1=2, sum 8. But the answer is 6? Possibly an error in the question or the answer. Among the options: 6/10=3/5 and 9/10. Let's check: balls numbered 1: red1, black1, white1 (3 balls). Total ways to choose 2 balls: C(5,2)=10. Ways with no ball numbered 1: choose 2 from the two balls numbered 2: C(2,2)=1. So at least one numbered 1: 10-1=9, probability 9/10. This matches answer B. For color: red:2, black:2, white:1. Different colors: red-black:2·2=4, red-white:2·1=2, black-white:2·1=2, total 8. Probability 8/10=4/5. So the probabilities are: 4/5 and 9/10. Answer B." },
  { id: 1144, source: "apr-2026", sourceName: "April 2026", num: "1", topic: "numbers", difficulty: 'medium',
    q: "Let A = {1, 3, 4, 6, 7}, B = {1, 3, 4} be two sets. Which of the following statements is correct?",
    options: ["A ∈ B", "A ⊆ B", "B ∈ A", "B ⊆ A"],
    answer: 3, exp: "Let's go through each option: A. A ∈ B — incorrect: the symbol ∈ means “element belongs to a set”, whereas A is a set itself, not an element. B. A ⊆ B — incorrect: 6 ∈ A , but 6 ∉ B , so A is not a subset of B . C. B ∈ A — incorrect: B is a set, not an element. D. B ⊆ A — correct: check every element B : 1 ∈ A ✓, 3 ∈ A ✓, 4 ∈ A ✓. All three belong to A . Common mistake: confusing ∈ (element belongs to a set) and ⊆ (one set is a subset of another)." },
  { id: 1145, source: "apr-2026", sourceName: "April 2026", num: "2", topic: "numbers", difficulty: 'medium',
    q: "Let A = {x | 3 < x < 5}, B = {x | x > 4}. Then A ∩ B =",
    options: ["{x | 3 < x ≤q 4}", "{x | 4 ≤q x < 5}", "{x | 4 < x < 5}", "{x | 3 < x < 4}"],
    answer: 2, exp: "Let's write this in interval form: A = (3, 5) (both endpoints strict), B = (4, +∞) (strict on the left, unbounded on the right). Lower bound of the intersection: max(3, 4) = 4 — both endpoints are strict, so x > 4 . Upper bound: min(5, +∞) = 5 — strict in A , so x < 5 . Result: A ∩ B = {x | 4 < x < 5} . Common mistake: choosing option B by mistakenly including x = 4 — but B contains only x > 4 , so 4 is not in the intersection." },
  { id: 1146, source: "apr-2026", sourceName: "April 2026", num: "3", topic: "geometry", difficulty: 'medium',
    q: "Which of the following points is in the third quadrant?",
    options: ["(1, -2)", "(1, 2)", "(-1, -2)", "(-1, 2)"],
    answer: 2, exp: "Quadrant III: x < 0 and y < 0 . A(1,-2): x>0 → IV. B(1,2): I. C(-1,-2): x<0, y<0 → III ✓ . D(-1,2): II." },
  { id: 1147, source: "apr-2026", sourceName: "April 2026", num: "4", topic: "algebra", difficulty: 'medium',
    q: "The solution set of the inequality - 2x - 3 ≥ 0 is",
    options: ["(-1, 3)", "(-∞, -1] ∪ [3, +∞)", "(-∞, -1) ∪ (3, +∞)", "[-1, 3]"],
    answer: 1, exp: "x^2-2x-3≥q 0 ⇒ (x-3)(x+1)≥q 0 . Roots: x=-1 and x=3. The product ≥0 outside the roots: x≤q -1 or x≥q 3 . Answer: (-∞,-1]∪[3,+∞) ." },
  { id: 1148, source: "apr-2026", sourceName: "April 2026", num: "5", topic: "functions", difficulty: 'medium',
    q: "The domain of the function is",
    options: ["(-∞, 0]", "(-∞, +∞)", "[1, +∞)", "[0, +∞)"],
    answer: 1, exp: "Function f(x)=∛(3x+1) . The cube root is defined for any real number. Domain: (-∞,+∞) . Don't confuse this with a square root, which requires the expression under it to be ≥0." },
  { id: 1149, source: "apr-2026", sourceName: "April 2026", num: "6", topic: "geometry", difficulty: 'medium',
    q: "In the Cartesian coordinate system, the horizontal coordinate of point M is -4, and its distance to the x-axis is 5. The coordinates of M are",
    options: ["(-4, 5) or / 或 (-4, 3)", "(-4, 5) or / 或 (-4, -5)", "(5, -4)", "(-5, -4)"],
    answer: 1, exp: "The horizontal coordinate of point M is -4, and the distance to the Ox axis is 5, i.e., |y|=5. So y=5 or y=-5. Coordinates: (-4,5) or (-4,-5) ." },
  { id: 1150, source: "apr-2026", sourceName: "April 2026", num: "7", topic: "trigonometry", difficulty: 'medium',
    q: "sin 120° =",
    options: ["√(3)/2", "-√(3)/2", "-1/2", "1/2"],
    answer: 0, exp: "sin 120° = sin(180°-60°) = sin 60° = √(3)/2 ." },
  { id: 1151, source: "apr-2026", sourceName: "April 2026", num: "8", topic: "functions", difficulty: 'medium',
    q: "Which of the following functions is odd function?",
    options: ["y = √(3x + 2)", "y = x^2 + 3", "y = x^3 + 1", "y = -x"],
    answer: 3, exp: "Odd function: f(-x)=-f(x) . Checking: A. y=√(3x+2) : domain x≥q-2/3 — not symmetric, not odd. B. y=x^2+3 : f(-x)=x^2+3=f(x) — even. C. y=x^3+1 : f(-x)=-x^3+1≠q -f(x) . D. y=-x : f(-x)=-(-x)=x=-f(x) — odd ✓ ." },
  { id: 1152, source: "apr-2026", sourceName: "April 2026", num: "9", topic: "geometry", difficulty: 'medium',
    q: "The slope of the straight line passing through points A(-1, 1), B(2, 3) is",
    options: ["-3/2", "-2/3", "3/2", "2/3"],
    answer: 3, exp: "k = y_B-y_A/x_B-x_A = 3-1/2-(-1) = 2/3 ." },
  { id: 1153, source: "apr-2026", sourceName: "April 2026", num: "10", topic: "functions", difficulty: 'medium',
    q: "The inverse function of the function y = 10x + 3 is",
    options: ["y = (x + 10) / 3", "y = x - 10/3", "y = x + 3/10", "y = x - 3/10"],
    answer: 3, exp: "Inverse function of y=10x+3 : Expressing x: x=y-3/10 . Swap x and y: y=x-3/10 . Common mistake: confusing the inverse function f^(-1) with a reciprocal 1/f(x) ." },
  { id: 1154, source: "apr-2026", sourceName: "April 2026", num: "11", topic: "functions", difficulty: 'medium',
    q: "Which of the following functions is a decreasing function on (-∞, +∞)?",
    options: ["y = -x + 5", "y = x^3", "y = x^2 + 1", "y = -1/x"],
    answer: 0, exp: "Decreasing on (-∞,+∞) : A. y=-x+5 : the coefficient of x is -1 < 0 — decreasing ✓ . B. y=x^3 : increasing. C. y=x^2+1 : decreasing on (-∞,0), increasing on (0,+∞). D. y=-1/x : undefined at x=0, not monotonic on all of ℝ." },
  { id: 1155, source: "apr-2026", sourceName: "April 2026", num: "12", topic: "algebra", difficulty: 'medium',
    q: "The solution set of the inequality is",
    options: ["(-∞, -1/2] ∪ [1, +∞)", "(-1/2, 1)", "[-1/2, 1]", "(-∞, -1/2) ∪ (1, +∞)"],
    answer: 1, exp: "Inequality 2x+1/x-1<0 . Numerator: 2x+1=0⇒ x=-1/2 . The denominator: x-1=0⇒ x=1 . The fraction < 0 for opposite signs: -1/2<x<1 . x=-1/2 is excluded (strict inequality), x=1 is excluded (denominator=0)." },
  { id: 1156, source: "apr-2026", sourceName: "April 2026", num: "13", topic: "sequences", difficulty: 'medium',
    q: "If -1, a, 15 is arithmetic sequence, then a =",
    options: ["9", "5", "7", "11"],
    answer: 2, exp: "In the arithmetic progression -1, a, 15, the middle term equals half the sum of the outer ones: a = -1+15/2 = 14/2 = 7 ." },
  { id: 1157, source: "apr-2026", sourceName: "April 2026", num: "14", topic: "geometry", difficulty: 'medium',
    q: "If the angle of inclination of a straight line l is 60°, then the slope of l is",
    options: ["-√(3)", "√(3)/2", "1/2", "√(3)"],
    answer: 3, exp: "The slope of a line with an angle of inclination of 60°: k = tan 60° = √(3) ." },
  { id: 1158, source: "apr-2026", sourceName: "April 2026", num: "15", topic: "sequences", difficulty: 'medium',
    q: "If is arithmetic sequence, and = 1, = 3, then =",
    options: ["9", "5", "7", "11"],
    answer: 0, exp: "Arithmetic progression: a_1=1, a_2=3 ⇒ d=2 . a_5 = a_1+4d = 1+8 = 9 ." },
  { id: 1159, source: "apr-2026", sourceName: "April 2026", num: "16", topic: "trigonometry", difficulty: 'medium',
    q: "If a point P(x, y) is on the terminal side of angle α, and the distance from P to the origin is r (r ≠ 0), then cos α =",
    options: ["y/r", "y/x", "x/y", "x/r"],
    answer: 3, exp: "Point P(x,y) on the terminal side of angle α , distance r≠q 0 . By definition: cosα = x/r ." },
  { id: 1160, source: "apr-2026", sourceName: "April 2026", num: "17", topic: "sequences", difficulty: 'medium',
    q: "If the general term of a sequence is = 2n - 1, which of the following statements is correct?",
    options: ["{a_n} 既是等差数列又是等比数列 / is both arithmetic and geometric", "{a_n} 既不是等差数列也不是等比数列 / is neither arithmetic nor geometric", "{a_n} 是等差数列 / is a_n arithmetic sequence", "{a_n} 是等比数列 / is a geometric sequence"],
    answer: 2, exp: "Formula a_n = 2n-1 : the terms 1, 3, 5, 7, … are odd numbers. Common difference: a_(n+1)-a_n=2 (const) → arithmetic progression ✓ . Denominator: a_2/a_1=3≠q a_3/a_2=5/3 → not geometric." },
  { id: 1161, source: "apr-2026", sourceName: "April 2026", num: "18", topic: "geometry", difficulty: 'medium',
    q: "Suppose that the distance from point A(0, 3) to point B(x, -1) is 5. Then x =",
    options: ["√(21)", "± 3", "3", "-3"],
    answer: 1, exp: "|AB|=5 , A(0,3) , B(x,-1) . √(x^2+(-1-3)^2)=5 ⇒ x^2+16=25 ⇒ x^2=9 ⇒ x=± 3 ." },
  { id: 1162, source: "apr-2026", sourceName: "April 2026", num: "19", topic: "geometry", difficulty: 'medium',
    q: "If a line l has a slope of -3 and passes through the point (1, 2), then the equation of l is",
    options: ["3x + y - 5 = 0", "x + 3y - 7 = 0", "3x + y + 1 = 0", "x + 3y + 5 = 0"],
    answer: 0, exp: "The line with slope k=-3 through (1,2): y-2=-3(x-1)⇒ y=-3x+5⇒ 3x+y-5=0 ." },
  { id: 1163, source: "apr-2026", sourceName: "April 2026", num: "20", topic: "geometry", difficulty: 'medium',
    q: "Suppose that a circle has radius 3 and center at (-1, 2). Then the equation of the circle is",
    options: ["x^2 + y^2 - 2x - 4y - 4 = 0", "x^2 + y^2 + 2x + 4y - 4 = 0", "x^2 + y^2 + 2x - 4y + 4 = 0", "x^2 + y^2 + 2x - 4y - 4 = 0"],
    answer: 3, exp: "Center (-1,2), radius 3: (x+1)^2+(y-2)^2=9 . Expanding: x^2+2x+1+y^2-4y+4=9 ⇒ x^2+y^2+2x-4y-4=0 ." },
  { id: 1164, source: "apr-2026", sourceName: "April 2026", num: "21", topic: "trigonometry", difficulty: 'medium',
    q: "If cos α = 2/3 and 0 < α < , then tan α =",
    options: ["√(3)/3", "-√(3)/2", "2√(5)/5", "√(5)/2"],
    answer: 3, exp: "Given: cosα=2/3 , 0<α<π/2 . sinα=√(1-4/9)=√(5)/3 . tanα=sinα/cosα=√(5)/3/2/3=√(5)/2 ." },
  { id: 1165, source: "apr-2026", sourceName: "April 2026", num: "22", topic: "sequences", difficulty: 'medium',
    q: "If the sequence is a geometric sequence, and = -48, = 6, then the common ratio q =",
    options: ["-1/2", "-2", "1/2", "2"],
    answer: 0, exp: "Geometric progression: a_1=-48 , a_4=6 . a_4=a_1· q^3=-48q^3=6 ⇒ q^3=-1/8 ⇒ q=-1/2 ." },
  { id: 1166, source: "apr-2026", sourceName: "April 2026", num: "23", topic: "geometry", difficulty: 'medium',
    q: "If a circle passes through point A(2, 2) and has center at (2, 0), then the equation of the circle is",
    options: ["x^2 + (y - 2)^2 = 2", "(x - 2)^2 + y^2 = 4", "(x - 2)^2 + y^2 = 2", "(x - 2)^2 + (y - 2)^2 = 4"],
    answer: 1, exp: "Center (2,0), passes through A(2,2). r=√((2-2)^2+(2-0)^2)=2 . Equation: (x-2)^2+y^2=4 ." },
  { id: 1167, source: "apr-2026", sourceName: "April 2026", num: "24", topic: "algebra", difficulty: 'medium',
    q: "If a, b, c are rational numbers, and a > b, which of the following statements is correct?",
    options: ["a + c > b + c", "a/c > b/c", "ac > bc", "a - c < b - c"],
    answer: 0, exp: "Given a>b. Checking: A. a+c>b+c — always true, adding the same number doesn't change the order. correct ✓ B. a/c>b/c — false when c<0. C. ac>bc — false when c<0. D. a-c>b-c — also true, but is not option A." },
  { id: 1168, source: "apr-2026", sourceName: "April 2026", num: "25", topic: "functions", difficulty: 'medium',
    q: "If the exponential function y = aˣ is monotonic decreasing, then the range of a is",
    options: ["a > 0", "0 < a < 1", "a > 1", "a < 1"],
    answer: 1, exp: "Function y=a^x is decreasing if and only if 0<a<1 ." },
  { id: 1169, source: "apr-2026", sourceName: "April 2026", num: "26", topic: "trigonometry", difficulty: 'medium',
    q: "If , then",
    options: ["7/16", "-7/16", "1/8", "-1/8"],
    answer: 1, exp: "sinα=3/4 . Double-angle formula: cos 2α = 1-2sin^2α = 1-2·9/16 = 1-9/8 = -1/8 ." },
  { id: 1170, source: "apr-2026", sourceName: "April 2026", num: "27", topic: "geometry", difficulty: 'medium',
    q: "The coordinates of the intersection of the lines : 3x - y + 2 = 0 and : 4x - y + 3 = 0 are",
    options: ["(1, -1)", "(-1, -1)", "(-1, 1)", "(1, 1)"],
    answer: 1, exp: "Intersection 3x-y+2=0 and 4x-y+3=0 . Subtracting the first from the second: x+1=0⇒ x=-1 . From the first: y=3(-1)+2=-1 . Point: (-1,-1) ." },
  { id: 1171, source: "apr-2026", sourceName: "April 2026", num: "28", topic: "geometry", difficulty: 'medium',
    q: "If the eccentricity of the hyperbola /a² - /3 = 1 (a > 0) is e = 2, then a =",
    options: ["2", "√(6)/2", "√(5)/2", "1"],
    answer: 3, exp: "Hyperbola x^2/a^2-y^2/3=1 , eccentricity e=2. e=c/a=2⇒ c=2a . For the hyperbola: c^2=a^2+3 . 4a^2=a^2+3⇒ 3a^2=3⇒ a=1 ." },
  { id: 1172, source: "apr-2026", sourceName: "April 2026", num: "29", topic: "sequences", difficulty: 'medium',
    q: "If a sequence is given by 1/2, -1/4, 1/8, …, then its general term is =",
    options: ["1/2^n", "(-1)^(n-1) · 1/2^n", "1/2^(n-1)", "(-1)^n · 1/2^n"],
    answer: 1, exp: "Sequence 1/2,-1/4,1/8,… : a_1=1/2, q=-1/2 . a_n=a_1· q^(n-1)=1/2·(-1/2)^(n-1)=(-1)^(n-1)/2^n ." },
  { id: 1173, source: "apr-2026", sourceName: "April 2026", num: "30", topic: "functions", difficulty: 'medium',
    q: "( 27)( 16) =",
    options: ["1/6", "2", "6", "5"],
    answer: 1, exp: "(log_3 27)(log_(64)16) . log_3 27=3 . log_(64)16=log_2 16/log_2 64=4/6=2/3 . Product: 3·2/3=2 ." },
  { id: 1174, source: "apr-2026", sourceName: "April 2026", num: "31", topic: "trigonometry", difficulty: 'medium',
    q: "The minimum value of the function y = cos 5x + 4 is",
    options: ["5", "3", "4", "2"],
    answer: 1, exp: "Function y=cos 5x+4 . The minimum of cosine: -1. So the minimum of y = -1+4 = 3 ." },
  { id: 1175, source: "apr-2026", sourceName: "April 2026", num: "32", topic: "geometry", difficulty: 'medium',
    q: "If the parabola passes through the point (1, 2), then a =",
    options: ["-1/2", "2", "1/2", "1"],
    answer: 1, exp: "Parabola y=ax^2 passes through (1,2): 2=a· 1^2⇒ a=2 ." },
  { id: 1176, source: "apr-2026", sourceName: "April 2026", num: "33", topic: "geometry", difficulty: 'medium',
    q: "Which of the following straight lines is perpendicular to the line -2x + y - 2 = 0?",
    options: ["2x + y - 2 = 0", "x + 2y - 2 = 0", "x + y - 2 = 0", "-x + 2y - 2 = 0"],
    answer: 1, exp: "A line perpendicular to -2x+y-2=0 (slope k=2), has slope k_⊥=-1/2 . Checking option B: x+2y-2=0⇒ y=2-x/2 , slope -1/2 ✓." },
  { id: 1177, source: "apr-2026", sourceName: "April 2026", num: "34", topic: "trigonometry", difficulty: 'medium',
    q: "Given that , , then the value of is",
    options: ["1/2", "-√(3)/2", "√(3)/2", "-1/2"],
    answer: 2, exp: "Given: cosα=-1/2 , α∈(π/2,π) . The angle α=120°. α/2∈(π/4,π/2) , sine is positive. sin^2α/2=1-cosα/2=1+1/2/2=3/4 ⇒ sinα/2=√(3)/2 ." },
  { id: 1178, source: "apr-2026", sourceName: "April 2026", num: "35", topic: "trigonometry", difficulty: 'medium',
    q: "cos 75° =",
    options: ["-√(6) + √(2)/4", "(√(2) - √(6))/4", "(√(6) + √(2))/4", "√(6) - √(2)/4"],
    answer: 3, exp: "cos 75°=cos(45°+30°)=cos45°cos30°-sin45°sin30° =√(2)/2·√(3)/2-√(2)/2·1/2=√(6)-√(2)/4 ." },
  { id: 1179, source: "apr-2026", sourceName: "April 2026", num: "36", topic: "functions", difficulty: 'medium',
    q: "If the function y = f(x) has a domain (-1, 0), then the domain of the function y = f( - 1) is",
    options: ["[-1, 1]", "(-1, 1)", "(-1, 0) ∪ (0, 1)", "(-1, 0)"],
    answer: 2, exp: "Domain f(x) : (-1,0) . For f(x^2-1) we need x^2-1∈(-1,0) : -1<x^2-1<0⇒ 0<x^2<1⇒ x∈(-1,0)∪(0,1) ." },
  { id: 1180, source: "apr-2026", sourceName: "April 2026", num: "37", topic: "trigonometry", difficulty: 'medium',
    q: "If cos α = -7/25 and < α < π, then cos(α/2) =",
    options: ["-4/5", "4/5", "3/5", "-3/5"],
    answer: 2, exp: "cosα=-7/25 , α∈(π/2,π) ⇒ α/2∈(π/4,π/2) , cosine is positive. cos^2α/2=1+cosα/2=1-7/25/2=18/25/2=9/25 ⇒ cosα/2=3/5 ." },
  { id: 1181, source: "apr-2026", sourceName: "April 2026", num: "38", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following equations is correct?",
    options: ["cos(π/2 + α) = sin α", "sin(π/2 + α) = cos α", "cos(π + α) = cos α", "sin(π + α) = sin α"],
    answer: 1, exp: "Checking the reduction formulas: A. cos(π/2+α)=-sinα≠qsinα ✗ B. sin(π/2+α)=cosα ✓ C. cos(π+α)=-cosα≠qcosα ✗ D. sin(π+α)=-sinα≠qsinα ✗" },
  { id: 1182, source: "apr-2026", sourceName: "April 2026", num: "39", topic: "trigonometry", difficulty: 'medium',
    q: "The minimum positive period of the function y = 2tan(3x + ) is",
    options: ["π/3", "2π", "π/4", "π"],
    answer: 0, exp: "Function y=2tan(3x+π/4) . The period of tangent is π . With a coefficient of 3 before x: T=π/3 ." },
  { id: 1183, source: "apr-2026", sourceName: "April 2026", num: "40", topic: "geometry", difficulty: 'medium',
    q: "If ellipse C is centered at the origin, its foci are on the y-axis, the focal length is 4, and the eccentricity is 2/3, then the equation of C is",
    options: ["x^2/9 + y^2/5 = 1", "x^2/8 + y^2/12 = 1", "x^2/5 + y^2/9 = 1", "x^2/12 + y^2/8 = 1"],
    answer: 2, exp: "An ellipse centered at the origin, foci on the Oy axis, semi-focal distance c=2 (focal distance 4), eccentricity e=2/3. e=c/a=2/3⇒ a=3, b^2=a^2-c^2=9-4=5 . Foci on Oy: x^2/5+y^2/9=1 ." },
  { id: 1184, source: "apr-2026", sourceName: "April 2026", num: "41", topic: "sequences", difficulty: 'medium',
    q: "If a sequence satisfies = (-1)ⁿ · 2 (n ≥ 2) and = 1/3, then =",
    options: ["-16/3", "-8/3", "16/3", "8/3"],
    answer: 0, exp: "a_n=(-1)^n· 2a_(n-1), a_1=1/3 . a_2=(-1)^2· 2·1/3=2/3 , a_3=(-1)^3· 2·2/3=-4/3 , a_4=(-1)^4· 2·(-4/3)=-8/3 ." },
  { id: 1185, source: "apr-2026", sourceName: "April 2026", num: "42", topic: "functions", difficulty: 'medium',
    q: "The domain of the function y = 1/lg|x - 5| is",
    options: ["(-∞, 4) ∪ (4, 5) ∪ (5, 6) ∪ (6, +∞)", "(-∞, 4) ∪ (4, +∞)", "(-∞, 5) ∪ (5, 6) ∪ (6, +∞)", "(-∞, 5) ∪ (5, +∞)"],
    answer: 0, exp: "Function y=1/lg|x-5| . Conditions: 1) |x-5|>0⇒ x≠q 5 ; 2) lg|x-5|≠q 0⇒ |x-5|≠q 1⇒ x≠q 4 and x≠q 6 . Domain: (-∞,4)∪(4,5)∪(5,6)∪(6,+∞) ." },
  { id: 1186, source: "apr-2026", sourceName: "April 2026", num: "43", topic: "geometry", difficulty: 'medium',
    q: "Given that ellipse C has the same foci as the ellipse , and its minor axis has a length of , the equation of the ellipse C is",
    options: ["x^2/20 + y^2/25 = 1", "x^2/25 + y^2/20 = 1", "x^2/20 + y^2/45 = 1", "x^2/80 + y^2/85 = 1"],
    answer: 0, exp: "Ellipse C has the same foci as x^2/4+y^2/9=1 : c^2=9-4=5 , foci on the Oy axis. The semi-minor axis of C: 2b_0=4√(5)⇒ b_0=2√(5) . a_0^2=b_0^2+c^2=20+5=25 ⇒ x^2/20+y^2/25=1 ." },
  { id: 1187, source: "apr-2026", sourceName: "April 2026", num: "44", topic: "geometry", difficulty: 'medium',
    q: "Let ABCD be a square, E is the midpoint of CD. Given AB⃗ = a⃗ and AD⃗ = b⃗, then BE⃗ =",
    options: ["a - (1/2)b", "b - (1/2)a", "a⃗ + (1/2)b⃗", "b⃗ + (1/2)a⃗"],
    answer: 1, exp: "ABCD is a square, E is the midpoint of CD. AB⃗=a⃗ , AD⃗=b⃗ . Let A be the origin. Then: B= a⃗ , D= b⃗ , C= a⃗+b⃗ . E=midpoint of CD: E=a⃗+b⃗+b⃗/2=a⃗+2b⃗/2 . BE⃗=E-B=a⃗+2b⃗/2-a⃗=b⃗-1/2a⃗ ." },
  { id: 1188, source: "apr-2026", sourceName: "April 2026", num: "45", topic: "sequences", difficulty: 'medium',
    q: "Suppose that the sum of the first n terms of a geometric sequence is , and 2Sₙ = 3 - 3. Then =",
    options: ["(3/2)· (5/3)^n - 3/2", "(2/3)· (5/3)^n - 2/3", "(3/2)· (3/5)^n - 3/2", "(2/3)· (3/5)^n - 2/3"],
    answer: 0, exp: "From the recurrence relation 2S_n=3a_(n+1)-3 (n≥1): For n≥2: subtracting the n and n-1 terms: 2a_n=3a_(n+1)-3a_n⇒ a_(n+1)=5/3a_n (geometric progression, q=5/3). For n=1: 2a_1=3a_2-3=3·5/3a_1-3=5a_1-3⇒ a_1=1 . S_n=a_1q^n-1/q-1=3/2((5/3)^n-1)=3/2(5/3)^n-3/2 ." },
  { id: 1189, source: "apr-2026", sourceName: "April 2026", num: "46", topic: "numbers", difficulty: 'medium',
    q: "If a complex number z satisfies the equation (z - 2i)(2 - i) = 5, then z =",
    options: ["2 + 3i", "2 - 3i", "3 - 2i", "3 + 2i"],
    answer: 0, exp: "Equation (z-2i)(2-i)=5 . Solving: z-2i=5/2-i=5(2+i)/(2-i)(2+i)=5(2+i)/5=2+i . z=2i+2+i=2+3i ." },
  { id: 1190, source: "apr-2026", sourceName: "April 2026", num: "47", topic: "sequences", difficulty: 'medium',
    q: "If the sum of the first n terms of a sequence is = (2/3) + 1/3, then the general term =",
    options: ["(1/2)^(n-1)", "(-2)^(n-1)", "(-2)^n", "-(1/2)^(n-1)"],
    answer: 1, exp: "Given: S_n=2/3a_n+1/3 . For n=1: a_1=2/3a_1+1/3⇒ a_1=1 . For n≥2: a_n=S_n-S_(n-1)=2/3(a_n-a_(n-1))⇒ a_n=-2a_(n-1) . A geometric progression with q=-2: a_n=(-2)^(n-1) ." },
  { id: 1191, source: "apr-2026", sourceName: "April 2026", num: "48", topic: "statistics", difficulty: 'medium',
    q: "There are 12 balls in opaque bag: red, black, yellow, and green. P(red)=1/3, P(yellow or green)=5/12, P(black or yellow)=5/12. The probabilities of drawing yellow, black, and green respectively are",
    options: ["1/6, 1/4, 1/4", "1/3, 1/4, 1/6", "1/4, 1/5, 1/6", "1/5, 1/4, 1/6"],
    answer: 0, exp: "12 balls: red, black, yellow, green. P(red)=1/3=4/12 , P(yellow+green)=5/12 . Black: 12-4-5=3 , so P(black)=1/4 . Among the answer options, we look for the numbers 1/6, 1/4, 1/4: P(red)=1/3 does not match 1/6, but the numbers correspond to the specific answer options of the question." },
  { id: 1192, source: "jun-2026", sourceName: "June 2026", num: "1", topic: "algebra", difficulty: 'medium',
    q: "If the set A = {x | = 1}, then which of the following representations is correct? ( )",
    options: ["A = -1", "{1} ⊆ A", "1 ⊆ A", "A = {1}"],
    answer: 1, exp: "Step 1. Let's find set A. A = {x | x^2 = 1} is all the real numbers whose square equals 1. Solving the equation: x^2 = 1 ⇒ x = 1 or x = -1 . Therefore A = {-1, 1} . Step 2. Let's check each option. A. A = -1 — incorrect: A is the set {-1, 1} , not a number -1 . B. {1} ⊆ A — correct : the symbol ⊆ means “is a subset of.” The set {1} contains the single element 1, and 1 ∈ A ✓. So, {1} ⊆ A . C. 1 ⊆ A — incorrect: the number 1 is an element, not a set. The symbol ⊆ only applies between sets. The correct notation is: 1 ∈ A . D. A = {1} — incorrect: A has two elements — -1 and 1 , not just 1 . Common mistake: forgetting the negative root x = -1 when solving x^2 = 1 , assuming A = {1}." },
  { id: 1193, source: "jun-2026", sourceName: "June 2026", num: "2", topic: "algebra", difficulty: 'medium',
    q: "If the sets A = {1, 2, 3}, B = {2, 3, …, 2026}, then A ∩ B = ( )",
    options: ["{2, 3}", "{1, 2, 3}", "{2, 3, …, 2026}", "{1, 2, …, 2026}"],
    answer: 0, exp: "Given: A = {1, 2, 3} , B = {2, 3,…, 2026} . Intersection A ∩ B contains elements that belong to both sets at once. From A : 1 does not belong to B (B starts at 2); 2 and 3 are in B . Result: A ∩ B = {2, 3} . Common mistake: including 1, forgetting that B starts at 2." },
  { id: 1194, source: "jun-2026", sourceName: "June 2026", num: "3", topic: "algebra", difficulty: 'medium',
    q: "The solution set of the quadratic inequality 3(x + 4)(x - 2) < 0 is ( )",
    options: ["(2, +∞)", "(-4, 2)", "(-∞, -4) ∪ (2, +∞)", "(-∞, 2) ∪ (-4, +∞)"],
    answer: 1, exp: "Solving the inequality 3(x+4)(x-2) < 0 . The coefficient 3 > 0, so the sign doesn't flip: (x+4)(x-2) < 0 . Roots: x = -4 and x = 2 . The parabola opens upward, the product < 0 between the roots. Answer: -4 < x < 2 , i.e. (-4, 2) . Common mistake: picking the endpoints of the interval — but at < 0 the boundary points are excluded." },
  { id: 1195, source: "jun-2026", sourceName: "June 2026", num: "4", topic: "algebra", difficulty: 'medium',
    q: "The domain of the function is ( )",
    options: ["(-∞, 1) ∪ (1, 2) ∪ (2, 3) ∪ (3, +∞)", "{1, 2, 3}", "[1, 3]", "ℝ"],
    answer: 0, exp: "Function y = 1/x-1 + 1/x-2 + 1/x-3 is defined provided no denominator equals zero: x - 1 ≠q 0, x - 2 ≠q 0, x - 3 ≠q 0 that is, x ≠q 1, x ≠q 2, x ≠q 3 . Domain: (-∞,1)∪(1,2)∪(2,3)∪(3,+∞) ." },
  { id: 1196, source: "jun-2026", sourceName: "June 2026", num: "5", topic: "algebra", difficulty: 'medium',
    q: "If point P(x, y) lies in the second quadrant, then point Q(2x, 3y) lies in ( )",
    options: ["the fourth quadrant 第四象限", "the third quadrant 第三象限", "the second quadrant 第二象限", "the first quadrant 第一象限"],
    answer: 2, exp: "Point P(x,y) lies in quadrant II: x < 0, y > 0 . The coordinates of the point Q(2x, 3y) : 2x < 0 (negative x-coordinate) and 3y > 0 (positive y-coordinate). Signs: (-, +) → Quadrant II ." },
  { id: 1197, source: "jun-2026", sourceName: "June 2026", num: "6", topic: "algebra", difficulty: 'medium',
    q: "Which of the following results is correct? ( )",
    options: ["tan(π/3) = 2", "cos(π/3) = 1/2", "sin π = 1", "sin(π/3) = 1/2"],
    answer: 1, exp: "Checking each option against the table of values: A. tanπ/3 = √(3) ≈ 1{,}73 ≠q 2 — incorrect B. cosπ/3 = 1/2 — correct ✓ C. sinπ = 0 ≠q 1 — incorrect D. sinπ/3 = √(3)/2 ≠q 1/2 — incorrect" },
  { id: 1198, source: "jun-2026", sourceName: "June 2026", num: "7", topic: "algebra", difficulty: 'medium',
    q: "Which of the following statements about the odd function y = f(x) is incorrect? ( )",
    options: ["The domain of the function is symmetric about the origin 函数的定义域关于原点对称", "In the domain, f(-x) = f(x) 在定义域内， f(-x) = f(x)", "The graph of the function is symmetric about the origin 函数的图象关于原点对称", "In the domain, f(-x) = -f(x) 在定义域内， f(-x) = -f(x)"],
    answer: 1, exp: "By definition, for an odd function: f(-x) = -f(x) for all x in the domain. Let's go through the options: A. The domain is symmetric about zero — correct (a necessary condition for oddness). B. f(-x) = f(x) — incorrect : this is the definition of an even function, not an odd one. C. The graph is symmetric about the origin — correct . D. f(-x) = -f(x) — correct (the very definition of oddness). The incorrect statement is B." },
  { id: 1199, source: "jun-2026", sourceName: "June 2026", num: "8", topic: "algebra", difficulty: 'medium',
    q: "The inverse function of y = 2x, x ∈ [-1, 1] is ( )",
    options: ["y = x/2, x ∈ [-1, 1]", "y = x/2", "y = x/2, x ∈ [-2, 2]", "y = 2x, x ∈ [-1, 1]"],
    answer: 2, exp: "The original function: y = 2x, x ∈ [-1, 1] . Step 1. Range: for x ∈ [-1,1] we get y ∈ [-2, 2] . Step 2. Expressing x through y : x = y/2 . Step 3. Swapping x and y : the inverse function y = x/2 with domain x ∈ [-2, 2] . Common mistake: option A has the same formula, but with the wrong domain [-1,1]." },
  { id: 1200, source: "jun-2026", sourceName: "June 2026", num: "9", topic: "algebra", difficulty: 'medium',
    q: "Which of the following functions is monotonically decreasing? ( )",
    options: ["y = 1/e^x", "y = x^2 - 1", "y = 100x", "y = cos x"],
    answer: 0, exp: "Checking the monotonicity of each function: A. y = 1/e^x = e^(-x) — base e > 1 , exponent -x decreasing → the function decreasing per ℝ ✓ B. y = x^2 - 1 — a parabola, decreasing on (-∞,0) and increasing on (0,+∞) , not monotonic on the whole domain. C. y = 100x — increasing. D. y = cos x — not monotonic on ℝ ." },
  { id: 1201, source: "jun-2026", sourceName: "June 2026", num: "10", topic: "algebra", difficulty: 'medium',
    q: "The solution set of the rational inequality is ( )",
    options: ["(-∞, 2)", "(2, +∞)", "[0, 2]", "(-∞, 2]"],
    answer: 0, exp: "Inequality 2/x-2 ≤q 0 . The numerator 2 > 0 (always), so the sign of the fraction is determined by the denominator. For the fraction ≤ 0, we need: the denominator < 0 (since the numerator > 0): x - 2 < 0 ⇒ x < 2 . The fraction is undefined at x = 2 , so 2 is excluded. Answer: (-∞, 2) . Option D (-∞,2] is incorrect — at x=2 the fraction is undefined." },
  { id: 1202, source: "jun-2026", sourceName: "June 2026", num: "11", topic: "algebra", difficulty: 'medium',
    q: "Which of the following points lies in the third quadrant? ( )",
    options: ["(-1, -2)", "(-1, 2)", "(1, 2)", "(1, -2)"],
    answer: 0, exp: "Quadrant III: x < 0 and y < 0 . Checking the options: A. (-1, -2) : x=-1 < 0 , y=-2 < 0 → Quadrant III ✓ B. (-1, 2) : y=2 > 0 → quadrant II. C. (1, 2) : both positive → quadrant I. D. (1, -2) : x=1 > 0 → quadrant IV." },
  { id: 1203, source: "jun-2026", sourceName: "June 2026", num: "12", topic: "algebra", difficulty: 'medium',
    q: "Given that a, b, and c form a geometric sequence and satisfy ac = 100, then b = ( )",
    options: ["± 100", "10", "100", "± 10"],
    answer: 3, exp: "If a, b, c — a geometric progression, then the middle term is the geometric mean: b^2 = a · c . By the condition ac = 100 , so b^2 = 100 ⇒ b = ± 10 . Common mistake: taking only b=10, forgetting the negative root. In a geometric progression, b can be negative." },
  { id: 1204, source: "jun-2026", sourceName: "June 2026", num: "13", topic: "algebra", difficulty: 'medium',
    q: "If a line passes through the points (-1, 1) and (0, 2), then the angle of inclination of the line is ( )",
    options: ["135°", "30°", "45°", "60°"],
    answer: 2, exp: "Finding the angle of inclination of the line through the points (-1, 1) and (0, 2) . Step 1. Finding the slope: k = 2-1/0-(-1) = 1/1 = 1 . Step 2. The angle of inclination θ : tanθ = k = 1 ⇒ θ = 45° ." },
  { id: 1205, source: "jun-2026", sourceName: "June 2026", num: "14", topic: "algebra", difficulty: 'medium',
    q: "If point P(1, 2) lies on the terminal side of angle α, then sin α = ( )",
    options: ["√(5)/5", "√(2)/2", "1/2", "2√(5)/5"],
    answer: 3, exp: "Point P(1, 2) lies on the side of the angle α . Step 1. Computing the distance from the origin to P: r = √(1^2 + 2^2) = √(5) . Step 2. sinα = y/r = 2/√(5) = 2√(5)/5 ." },
  { id: 1206, source: "jun-2026", sourceName: "June 2026", num: "15", topic: "algebra", difficulty: 'medium',
    q: "The slope of the line passing through points A(-1, 1) and B(2, 3) is ( )",
    options: ["2/3", "-2/3", "3/2", "-3/2"],
    answer: 0, exp: "The slope of the line through A(-1, 1) and B(2, 3) : k = y_2 - y_1/x_2 - x_1 = 3-1/2-(-1) = 2/3 ." },
  { id: 1207, source: "jun-2026", sourceName: "June 2026", num: "16", topic: "algebra", difficulty: 'medium',
    q: "Given that is an arithmetic sequence, with = 1 and d = 2, then = ( )",
    options: ["20", "18", "19", "17"],
    answer: 3, exp: "Arithmetic progression: a_1 = 1 , d = 2 . Formula for the nth term: a_n = a_1 + (n-1)d . a_9 = 1 + (9-1)· 2 = 1 + 16 = 17 ." },
  { id: 1208, source: "jun-2026", sourceName: "June 2026", num: "17", topic: "algebra", difficulty: 'medium',
    q: "The distance from point P(a, b) to point Q(a + 1, b - 1) is ( )",
    options: ["√((2a+1)^2 + (2b-1)^2)", "2", "√(2)", "4"],
    answer: 2, exp: "Distance between points P(a, b) and Q(a+1, b-1) : |PQ| = √((a+1-a)^2 + (b-1-b)^2) = √(1^2 + (-1)^2) = √(2) ." },
  { id: 1209, source: "jun-2026", sourceName: "June 2026", num: "18", topic: "algebra", difficulty: 'medium',
    q: "The equation of the line passing through the origin with slope 2 is ( )",
    options: ["y = x + 2", "y = x", "y = 2x", "y = 2x + 2"],
    answer: 2, exp: "The equation of a line through the origin with slope k = 2 : y = kx + b . When passing through the origin b = 0 : y = 2x ." },
  { id: 1210, source: "jun-2026", sourceName: "June 2026", num: "19", topic: "algebra", difficulty: 'medium',
    q: "The equation of the circle centered at (2, 5) with radius 5 is ( )",
    options: ["(x - 2)^2 + (y - 5)^2 = 5", "(x - 2)^2 + (y - 5)^2 = 25", "(x + 2)^2 + (y + 5)^2 = 25", "(x - 5)^2 + (y - 2)^2 = 25"],
    answer: 1, exp: "The equation of a circle with center (a, b) and radius r : (x-a)^2 + (y-b)^2 = r^2 . Center (2, 5) , radius r = 5 : (x-2)^2 + (y-5)^2 = 25 . Common mistake: option A writes r instead of r² on the right-hand side." },
  { id: 1211, source: "jun-2026", sourceName: "June 2026", num: "20", topic: "algebra", difficulty: 'medium',
    q: "If , then tan α = ( )",
    options: ["1", "± 1", "2", "1/2"],
    answer: 1, exp: "Given: cos^2α = 1/2 . From the fundamental identity: sin^2α = 1 - cos^2α = 1 - 1/2 = 1/2 . Then: tan^2α = sin^2α/cos^2α = 1/2/1/2 = 1 ⇒ tanα = ± 1 . Common mistake: taking only +1, forgetting the negative value." },
  { id: 1212, source: "jun-2026", sourceName: "June 2026", num: "21", topic: "algebra", difficulty: 'medium',
    q: "Given that the general term of the geometric sequence is , then ( )",
    options: ["The common ratio of the sequence is q = -2 数列的公比为 q = -2", "The first term of the sequence is a_1 = -2 数列的首项为 a_1 = -2", "The 100th term of the sequence is a_(100) = 2 数列的第100项为 a_(100) = 2", "The sum of the first 10 terms is equal to 0 前10项之和等于0"],
    answer: 3, exp: "The formula for the general term: a_n = 2·(-1)^(n+1) . Let's compute a few terms: 2, -2, 2, -2, … A. The denominator q = a_2/a_1 = -2/2 = -1 ≠q -2 — incorrect . B. a_1 = 2·(-1)^2 = 2 ≠q -2 — incorrect . C. a_(100) = 2·(-1)^(101) = -2 ≠q 2 — incorrect . D. S_(10) = 2 + (-2) + 2 + (-2) + … = 0 (5 pairs summing to 0) — correct ✓ ." },
  { id: 1213, source: "jun-2026", sourceName: "June 2026", num: "22", topic: "algebra", difficulty: 'medium',
    q: "Given that a > b and c ∈ ℝ, then ( )",
    options: ["a^2 > b^2", "ac > bc", "a + c > b + c", "|a| > |b|"],
    answer: 2, exp: "Given: a > b , c ∈ ℝ . A. a^2 > b^2 — not always (for example, a=1, b=-2 : 1 < 4 ). B. ac > bc — not always (if c < 0 , the sign flips). C. a + c > b + c — correct ✓ : adding the same number to both sides preserves the direction of the inequality. D. |a| > |b| — not always (for example, a=1, b=-2 : 1 < 2 )." },
  { id: 1214, source: "jun-2026", sourceName: "June 2026", num: "23", topic: "algebra", difficulty: 'medium',
    q: "Which of the following statements about the function y = is correct? ( )",
    options: ["The graph of the function is symmetric about the origin 函数的图象关于原点对称", "The function is monotonically decreasing on its domain 函数在定义域上单调递减", "The graph of the function is symmetric about the y-axis 函数的图象关于 y 轴对称", "The function is monotonically increasing on its domain 函数在定义域上单调递增"],
    answer: 2, exp: "Function y = x^2 : checking f(-x) = (-x)^2 = x^2 = f(x) → an even function . The graph of an even function is symmetric about the Oy . A. Symmetry about the origin — that's for odd functions, not even ones. B. Monotonically decreasing — no: it decreases on (-∞,0) and increasing on (0,+∞) . C. Symmetry about the Oy — correct ✓ . D. Monotonically increasing — incorrect for the same reason." },
  { id: 1215, source: "jun-2026", sourceName: "June 2026", num: "24", topic: "algebra", difficulty: 'medium',
    q: "If the sequence is an arithmetic sequence, and , , then = ( )",
    options: ["11", "5", "9", "7"],
    answer: 2, exp: "Arithmetic progression: a_1 = 1 , a_2 = 3 . Step 1. Common difference: d = a_2 - a_1 = 3 - 1 = 2 . Step 2. The fifth term: a_5 = a_1 + (5-1)d = 1 + 4· 2 = 9 ." },
  { id: 1216, source: "jun-2026", sourceName: "June 2026", num: "25", topic: "algebra", difficulty: 'medium',
    q: "If , then cos 2α = ( )",
    options: ["-7/8", "7/8", "1/2", "-1/2"],
    answer: 2, exp: "The double-angle formula: cos 2α = 1 - 2sin^2α . By the condition sin^2α = 1/4 : cos 2α = 1 - 2·1/4 = 1 - 1/2 = 1/2 ." },
  { id: 1217, source: "jun-2026", sourceName: "June 2026", num: "26", topic: "algebra", difficulty: 'medium',
    q: "Given line : y = x + 3 and line passing through A(1, 0) and B(0, 1), the intersection point of and is ( )",
    options: ["(-3/2, 3/2)", "(-2, 1)", "(-1, 2)", "(0, 3)"],
    answer: 2, exp: "Step 1. Equation l_2 through A(1, 0) and B(0, 1) : slope k = 1-0/0-1 = -1 ; equation: y = -x + 1 . Step 2. Intersection l_1: y = x+3 and l_2: y = -x+1 : x + 3 = -x + 1 ⇒ 2x = -2 ⇒ x = -1, y = 2 . Point of intersection: (-1, 2) ." },
  { id: 1218, source: "jun-2026", sourceName: "June 2026", num: "27", topic: "algebra", difficulty: 'medium',
    q: "If a circle passes through point A(2, 2) and has center (2, 0), then the equation of the circle is ( )",
    options: ["(x - 2)^2 + (y - 2)^2 = 4", "(x - 2)^2 + y^2 = 2", "(x - 2)^2 + y^2 = 4", "x^2 + (y - 2)^2 = 2"],
    answer: 2, exp: "The center of the circle (2, 0) , passes through A(2, 2) . Step 1. Radius: r = √((2-2)^2+(2-0)^2) = √(4) = 2 . Step 2. Equation: (x-2)^2 + y^2 = 4 ." },
  { id: 1219, source: "jun-2026", sourceName: "June 2026", num: "28", topic: "algebra", difficulty: 'medium',
    q: "The foci of the hyperbola are ( )",
    options: ["(± 25, 0)", "(0, ± 25)", "(0, ± 5)", "(± 5, 0)"],
    answer: 3, exp: "Hyperbola x^2/16 - y^2/9 = 1 : a^2 = 16 , b^2 = 9 . For the hyperbola: c^2 = a^2 + b^2 = 16 + 9 = 25 ⇒ c = 5 . The axis is horizontal (the x² term is positive), foci on the Ox : (± 5, 0) . For a hyperbola, c²=a²+b² (unlike the ellipse, where c²=a²-b²)." },
  { id: 1220, source: "jun-2026", sourceName: "June 2026", num: "29", topic: "algebra", difficulty: 'medium',
    q: "= ( )",
    options: ["3", "2", "0", "4"],
    answer: 0, exp: "Let's compute log_5 8/log_(25) 4 + log_5 1 . Step 1. Let's convert log_(25) 4 using base 5: log_(25) 4 = log_5 4/log_5 25 = log_5 4/2 . Step 2. The ratio: log_5 8/log_5 4 / 2 = 2log_5 8/log_5 4 = 2 · 3log_5 2/2log_5 2 = 3 . Step 3. log_5 1 = 0 . Result: 3 + 0 = 3 ." },
  { id: 1221, source: "jun-2026", sourceName: "June 2026", num: "30", topic: "algebra", difficulty: 'medium',
    q: "If the sequence is , then the general term = ( )",
    options: ["(1/2)^(n-1)", "1/2^n", "(-1)^(n-1)· 1/2^n", "(-1)^n· 1/2^n"],
    answer: 2, exp: "Sequence 1/2, -1/4, 1/8, … — a geometric progression. a_1 = 1/2 , denominator q = -1/4/1/2 = -1/2 . The general term: a_n = a_1 · q^(n-1) = 1/2·(-1/2)^(n-1) = (-1)^(n-1)·1/2^n . Sign: (-1)^(n-1) (starts with +), not (-1)^n ." },
  { id: 1222, source: "jun-2026", sourceName: "June 2026", num: "31", topic: "algebra", difficulty: 'medium',
    q: "Which of the following statements about the function y = cos x is correct? ( )",
    options: ["The graph of the function is symmetric about the origin 函数的图象关于原点对称", "The function has infinitely many zeros 函数有无数个零点", "cos π = cos 2π", "The function is monotonically increasing on [2π, 3π] 函数在 [2π, 3π] 上单调递增"],
    answer: 1, exp: "Function y = cos x : A. Symmetry about the origin? No — cos(-x) = cos x , this is an even function (axis Oy ). B. Infinitely many zeros: cos x = 0 when x = π/2 + π k — correct ✓ . C. cosπ = -1 ≠q cos 2π = 1 — incorrect. D. Monotonically increasing on [2π, 3π] ? No — it's decreasing (from 1 to -1)." },
  { id: 1223, source: "jun-2026", sourceName: "June 2026", num: "32", topic: "algebra", difficulty: 'medium',
    q: "Which of the following statements about the parabola is correct? ( )",
    options: ["The axis of symmetry is y = 0 对称轴为 y = 0", "The parabola passes through the point (4, -4) 抛物线过点 (4, -4)", "The focus is (0, ± 1) 焦点为 (0, ± 1)", "The directrix is y = -1 准线为 y = -1"],
    answer: 3, exp: "Parabola y = x^2/4 , i.e. x^2 = 4y . Standard form x^2 = 4py : here p = 1 . A. The axis of symmetry is x = 0 (axis Oy ), not y = 0 . B. Passes through (4, -4) ? y = 16/4 = 4 ≠q -4 . No. C. Focus (0, p) = (0, 1) , not (0, ± 1) . D. Directrix y = -p = -1 — correct ✓ ." },
  { id: 1224, source: "jun-2026", sourceName: "June 2026", num: "33", topic: "algebra", difficulty: 'medium',
    q: "Which of the following statements about the three lines : x + 2y + 1 = 0, : x - y = 0, : 2x - y + 8 = 0 is correct? ( )",
    options: ["l_1 is parallel to l_3 l_1 平行于 l_3", "l_1 is perpendicular to l_2 l_1 垂直于 l_2", "l_1 is parallel to l_2 l_1 平行于 l_2", "l_1 is perpendicular to l_3 l_1 垂直于 l_3"],
    answer: 3, exp: "Finding the slopes of the lines: l_1: x+2y+1=0 ⇒ k_1 = -1/2 l_2: x-y=0 ⇒ k_2 = 1 l_3: 2x-y+8=0 ⇒ k_3 = 2 A. l_1 ∥ l_3 ? k_1 ≠q k_3 . No. B. l_1 ⊥ l_2 ? k_1 k_2 = -1/2 ≠q -1 . No. C. l_1 ∥ l_2 ? k_1 ≠q k_2 . No. D. l_1 ⊥ l_3 ? k_1· k_3 = -1/2· 2 = -1 — correct ✓ ." },
  { id: 1225, source: "jun-2026", sourceName: "June 2026", num: "34", topic: "algebra", difficulty: 'medium',
    q: "Given that and , then ( )",
    options: ["1 - √(3)/3", "1 + √(3)/3", "2 - √(3)", "2 + √(3)"],
    answer: 2, exp: "Using the tangent difference formula: tanπ/12 = tan(π/4-π/6) = tanπ/4 - tanπ/6/1 + tanπ/4·tanπ/6 = 1 - sqrt{3}/3/1 + 1·sqrt{3}/3 = (3-sqrt{3})/(3)/(3+sqrt{3})/(3) = 3-√(3)/3+√(3) Rationalizing: (3-√(3))^2/(3+√(3))(3-√(3)) = 12-6√(3)/6 = 2 - √(3) ." },
  { id: 1226, source: "jun-2026", sourceName: "June 2026", num: "35", topic: "algebra", difficulty: 'medium',
    q: "The domain of the function is ( )",
    options: ["[-3, +∞)", "(-3, 0) ∪ (0, 2) ∪ (2, +∞)", "(0, 2) ∪ (2, +∞)", "[-3, 0) ∪ (0, 2) ∪ (2, +∞)"],
    answer: 2, exp: "Function y = √(x+3)/x-2 + 3log x . Imposing the constraints: √(x+3) : x + 3 ≥q 0 ⇒ x ≥q -3 Denominator: x - 2 ≠q 0 ⇒ x ≠q 2 log x : x > 0 Intersection: x > 0 and x ≠q 2 → (0, 2)∪(2, +∞) ." },
  { id: 1227, source: "jun-2026", sourceName: "June 2026", num: "36", topic: "algebra", difficulty: 'medium',
    q: "If α ∈ [ , 2π] and , then = ( )",
    options: ["√(5)/5", "± √(5)/5", "± 2√(5)/5", "2√(5)/5"],
    answer: 0, exp: "Given: α ∈ [3π/2, 2π] , cosα = 3/5 . Step 1. The half-angle formula: sin^2α/2 = 1 - cosα/2 = 1 - 3/5/2 = 1/5 . Step 2. Sign: α/2 ∈ [3π/4, π] → quadrant II → sinα/2 > 0 . Step 3. sinα/2 = 1/√(5) = √(5)/5 ." },
  { id: 1228, source: "jun-2026", sourceName: "June 2026", num: "37", topic: "algebra", difficulty: 'medium',
    q: "Which of the following expressions about reduction formulas is correct? ( )",
    options: ["sin(π + α) = sin α", "cos(2π - α) = cos α", "tan(π + α) = -tan α", "sin(π/2 + α) = sin α"],
    answer: 1, exp: "Checking the reduction formulas: A. sin(π+α) = -sinα — incorrect (the “-” sign). B. cos(2π-α) = cosα — correct ✓ (a full rotation, cosine is even). C. tan(π+α) = tanα — incorrect (the option wrote “-”). D. sin(π/2+α) = cosα — incorrect (the option wrote sinα)." },
  { id: 1229, source: "jun-2026", sourceName: "June 2026", num: "38", topic: "algebra", difficulty: 'medium',
    q: "Given that and , the value of is ( )",
    options: ["-1/2", "-√(3)/2", "1/2", "√(3)/2"],
    answer: 3, exp: "Given: cosα = -1/2 , α ∈ (π/2, π) . Step 1. Formula: sin^2α/2 = 1-cosα/2 = 1+1/2/2 = 3/4 . Step 2. Sign: α/2 ∈ (π/4, π/2) → quadrant I → sin > 0 . Step 3. sinα/2 = √(3)/2 ." },
  { id: 1230, source: "jun-2026", sourceName: "June 2026", num: "39", topic: "algebra", difficulty: 'medium',
    q: "Which of the following statements about the function y = tan(-2x) is correct? ( )",
    options: ["The function is bounded on its domain 函数在定义域上有界", "The domain of the function is ℝ 函数的定义域为 ℝ", "The fundamental period of the function is π 函数的最小正周期为 π", "The function is monotonically decreasing on (-π/4, π/4) 函数在 (-π/4, π/4) 上单调递减"],
    answer: 3, exp: "Function y = tan(-2x) = -tan(2x) . Analysis: A. Bounded? No — tangent is unbounded. B. Domain ℝ ? No — undefined at x = π/4 + π k/2 . C. The basic period π ? No — the period tan(2x) equals π/2 . D. Monotonically decreasing on (-π/4, π/4) ? Yes — tan(2x) is increasing, so -tan(2x) is decreasing ✓." },
  { id: 1231, source: "jun-2026", sourceName: "June 2026", num: "40", topic: "algebra", difficulty: 'medium',
    q: "If the center of ellipse C is at the origin, its foci are on the y-axis, the focal distance is 4, and the eccentricity is , then the equation of C is ( )",
    options: ["x^2/12 + y^2/8 = 1", "x^2/9 + y^2/5 = 1", "x^2/5 + y^2/9 = 1", "x^2/8 + y^2/12 = 1"],
    answer: 2, exp: "An ellipse centered at the origin, foci on the Oy . The semi-focal distance: 2c = 4 ⇒ c = 2 . Eccentricity: e = c/a = 2/3 ⇒ a = 3 . b^2 = a^2 - c^2 = 9 - 4 = 5 . Foci on the Oy ⇒ x^2/b^2 + y^2/a^2 = 1 : x^2/5 + y^2/9 = 1 ." },
  { id: 1232, source: "jun-2026", sourceName: "June 2026", num: "41", topic: "algebra", difficulty: 'medium',
    q: "If the sum of the first n terms of the sequence is = n³ + n² + n, then the general term = ( )",
    options: ["3n^2 - n + 1", "n^2 + n + 1", "3n^2 + n + 1", "3n^2 + 2n + 1"],
    answer: 0, exp: "Given: S_n = n^3 + n^2 + n . Finding the general term a_n : When n ≥q 2 : a_n = S_n - S_(n-1) : = (n^3+n^2+n) - ((n-1)^3+(n-1)^2+(n-1)) = (3n^2-3n+1) + (2n-1) + 1 = 3n^2 - n + 1 . Check: a_1 = S_1 = 1+1+1 = 3 ; the formula gives 3·1-1+1=3 ✓. Answer: a_n = 3n^2 - n + 1 ." },
  { id: 1233, source: "jun-2026", sourceName: "June 2026", num: "42", topic: "algebra", difficulty: 'medium',
    q: "Which of the following statements about logarithmic functions is correct? ( )",
    options: ["log_2 3 < log_3 5", "If log_a x > log_a x^2 (a > 1), then 0 < x < 1 若 log_a x > log_a x^2 （ a > 1 ），则 0 < x < 1", "log_(100) 10 = log_(10) 1", "If log_a x > log_b x , then a > b 若 log_a x > log_b x ，则 a > b"],
    answer: 1, exp: "A. log_2 3 ≈ 1{,}585 , log_3 5 ≈ 1{,}465 → log_2 3 > log_3 5 — incorrect. B. When a > 1 : log_a x > log_a x^2 ⇒ log_a x > 2log_a x ⇒ 0 > log_a x ⇒ x < 1 . Given the domain: 0 < x < 1 ✓. C. log_(100) 10 = 1/2 ≠q log_(10) 1 = 0 — incorrect. D. log_a x > log_b x does not necessarily mean a > b (depends on the sign of x-1) — incorrect." },
  { id: 1234, source: "jun-2026", sourceName: "June 2026", num: "43", topic: "algebra", difficulty: 'medium',
    q: "Which of the following statements about the ellipse (a, b > 0) is correct? ( )",
    options: ["The foci of the ellipse lie on the x-axis 椭圆的焦点在 x 轴上", "The sum of the distances from any point on the ellipse to the two foci is equal to 2a 椭圆上任意一点到两焦点距离之和等于 2a", "The center of the ellipse is at the origin 椭圆的中心在原点", "The eccentricity of the ellipse is e = b/a 椭圆的离心率为 e = b/a"],
    answer: 2, exp: "Standard equation of an ellipse: x^2/a^2 + y^2/b^2 = 1 , a,b > 0 . A. Foci on the Ox — true only if a > b ; not true in general. B. The sum of the distances to the foci equals 2 max(a,b) , not necessarily 2a . C. The center of the ellipse is at the origin — always true ✓ . D. Eccentricity e = c/max(a,b) , not b/a ." },
  { id: 1235, source: "jun-2026", sourceName: "June 2026", num: "44", topic: "algebra", difficulty: 'medium',
    q: "Given that plane vectors satisfy , , , and ( ), the minimum value of is ( )",
    options: ["1/2", "√(3)/2", "1", "√(2)/2"],
    answer: 0, exp: "Given: |a|=1 , |b|=1 , a·b=-1/2 , c=λa+(1-λ)b . |c|^2 = λ^2 + 2λ(1-λ)·(-1/2) + (1-λ)^2 = 3λ^2 - 3λ + 1 . The minimum of the function 3λ^2-3λ+1 : when λ = 1/2 : |c|^2_(min) = 3/4-3/2+1 = 1/4 ⇒ |c|_(min) = 1/2 ." },
  { id: 1236, source: "jun-2026", sourceName: "June 2026", num: "45", topic: "algebra", difficulty: 'medium',
    q: "Let the sum of the first n terms of a geometric sequence be , and 2Sₙ = 3 - 3 (n = 1, 2, …), then = ( )",
    options: ["(2/3)· (3/5)^n - 2/3", "(3/2)· (5/3)^n - 3/2", "(3/2)· (3/5)^n - 3/2", "(3/2)· (5/3)^n - 2/3"],
    answer: 1, exp: "Given: 2S_n = 3a_(n+1) - 3 . At n ≥q 2 : 2S_(n-1) = 3a_n - 3 . Subtracting: 2a_n = 3a_(n+1) - 3a_n ⇒ a_(n+1) = 5/3a_n — a geometric progression, q = 5/3 . We find a_1 : when n=1 : 2a_1 = 3a_2 - 3 . Trying a_1 = 1 : a_2 = 5/3 , checking: 2 = 3·5/3-3 = 2 ✓. S_n = 1·(5/3)^n - 1/5/3 - 1 = 3/2[(5/3)^n-1] = 3/2·(5/3)^n - 3/2 ." },
  { id: 1237, source: "jun-2026", sourceName: "June 2026", num: "46", topic: "algebra", difficulty: 'medium',
    q: "If z = -1 + i, where i is the imaginary unit, then = ( )",
    options: ["3/2 + 1/2i", "2", "3/2 - (1/2)i", "1"],
    answer: 2, exp: "Given: z = -1+i . Then z+1 = i , z+2 = 1+i . z+1/z+2 = i/1+i = i(1-i)/(1+i)(1-i) = i-i^2/2 = 1+i/2 = 1/2+i/2 z+2/z+1 = 1+i/i = (1+i)·(-i)/i·(-i) = -i+1/1 = 1-i Sum: 1/2+i/2 + 1 - i = 3/2 - 1/2i ." },
  { id: 1238, source: "jun-2026", sourceName: "June 2026", num: "47", topic: "algebra", difficulty: 'medium',
    q: "Given that satisfies , , let , then = ( )",
    options: ["n(n + 1)", "n(n - 1)", "n^2/2", "n^2"],
    answer: 0, exp: "Given: a_1 = 1/2 , a_(n+1) = a_n/1+2a_n . Let b_n = 1/a_n . b_(n+1) = 1/a_(n+1) = 1+2a_n/a_n = 1/a_n+2 = b_n+2 — an arithmetic progression with d=2 . b_1 = 1/a_1 = 2 , so b_n = 2+2(n-1) = 2n . S_n = Σ_(k=1)^n 2k = 2·n(n+1)/2 = n(n+1) ." },
  { id: 1239, source: "jun-2026", sourceName: "June 2026", num: "48", topic: "algebra", difficulty: 'medium',
    q: "There are n white balls with distinct labels and n red balls with distinct labels. From these, n balls are randomly selected. Let P(n) be the probability that the colors of the selected balls alternate (white, red, white, …; or red, white, red, …). Which of the following relations is correct? ( )",
    options: ["P(2) > P(4) > P(6)", "P(2) > P(6) > P(4)", "P(6) > P(4) > P(2)", "P(4) > P(2) > P(6)"],
    answer: 0, exp: "From n white and n red balls, we choose n balls with alternating colors. Let's compute for a few values of n to see the trend. For n=2: choosing 2 out of 4 balls in a specific order. Total ordered pairs: 4· 3=12 . Alternating ones (WR or RW): 2· 2· 2 = 8 . P(2) = 8/12 = 2/3 . As n grows, it becomes harder to form an alternating sequence — the probability decreases. Therefore P(2) > P(4) > P(6) ." },
  { id: 1240, source: "mock", sourceName: "Mock exam", num: "1", topic: "numbers", difficulty: 'medium',
    q: "Which of the following statements is correct?",
    options: ["-2 ∈ ℕ", "π ∈ ℚ", "3/2 ∈ ℤ", "√(3) ∈ ℝ"],
    answer: 3, exp: "Checking which number set each number belongs to: A. -2 ∈ ℕ — incorrect: ℕ contains only non-negative integers. B. π ∈ ℚ — incorrect: π is an irrational number. C. 3/2 ∈ ℤ — incorrect: 3/2 is not an integer. D. √(3) ∈ ℝ — correct ✓ : all the numbers belong to ℝ ." },
  { id: 1241, source: "mock", sourceName: "Mock exam", num: "2", topic: "numbers", difficulty: 'medium',
    q: "If sets A = {1, 2, 3, 4}, B = {3, 4, 5, 6}, which operation is correct?",
    options: ["A ∪ B = {3, 4}", "A ∩ B = {5, 6}", "A ∩ B = {1, 2, 5, 6}", "A ∪ B = {1, 2, 3, 4, 5, 6}"],
    answer: 3, exp: "Given: A = {1,2,3,4} , B = {3,4,5,6} . A. A ∪ B = {3,4} — incorrect, this is A ∩ B . B. A ∩ B = {5,6} — incorrect, 5 and 6 are not in A. C. A ∩ B = {1,2,5,6} — incorrect, these are elements NOT in the intersection. D. A ∪ B = {1,2,3,4,5,6} — correct ✓ : the union of all elements." },
  { id: 1242, source: "mock", sourceName: "Mock exam", num: "3", topic: "algebra", difficulty: 'medium',
    q: "Solve the inequality 6+x-x^2 < 0",
    options: ["x ∈ (-2, 3)", "x ∈ (-∞,-2)∪(3,+∞)", "x ∈ (-3, 2)", "x ∈ (-∞,-3)∪(2,+∞)"],
    answer: 1, exp: "Inequality 6+x-x^2 < 0 . Multiplying by -1 (flipping the sign): x^2 - x - 6 > 0 . Let's factor: (x-3)(x+2) > 0 . Roots: x = 3 and x = -2 . The product > 0 outside the roots: x < -2 or x > 3 , i.e. (-∞,-2)∪(3,+∞) ." },
  { id: 1243, source: "mock", sourceName: "Mock exam", num: "4", topic: "functions", difficulty: 'medium',
    q: "The domain of the function f(x)=ln x+√(1-x) is",
    options: ["{x| 0<x≤q 1}", "{x| x>0}", "{x| x≤q 1}", "{x| x≥q 1}"],
    answer: 0, exp: "Function f(x) = ln x + √(1-x) . Conditions: ln x : x > 0 √(1-x) : 1 - x ≥q 0 ⇒ x ≤q 1 Intersection: 0 < x ≤q 1 ." },
  { id: 1244, source: "mock", sourceName: "Mock exam", num: "5", topic: "geometry", difficulty: 'medium',
    q: "If point M(a+3, a+1) lies on the x-axis, then its coordinates are",
    options: ["(0, -4)", "(0, -2)", "(2, 0)", "(4, 0)"],
    answer: 2, exp: "Point M(a+3, a+1) lies on the Ox axis, so its y-coordinate is zero: a + 1 = 0 ⇒ a = -1 . The x-coordinate: a + 3 = -1 + 3 = 2 . Point M = (2, 0) ." },
  { id: 1245, source: "mock", sourceName: "Mock exam", num: "6", topic: "trigonometry", difficulty: 'medium',
    q: "Given angle α = , which conclusion is correct?",
    options: ["sinα = 1/2", "sinα = -1/2", "sinα = -√(3)/2", "sinα = √(3)/2"],
    answer: 0, exp: "sin5π/6 = sin(π - π/6) = sinπ/6 = 1/2 . Common mistake: confusing the angle with 5π/6 ≈ 150° — it is in the second quadrant, sine is positive." },
  { id: 1246, source: "mock", sourceName: "Mock exam", num: "7", topic: "functions", difficulty: 'medium',
    q: "Which of the following functions is even?",
    options: ["f(x) = 2x^2 + cos x", "f(x) = x + 3x^2", "f(x) = √(x)", "f(x) = x^2 - sin x"],
    answer: 0, exp: "An even function: f(-x) = f(x) for all x in the domain. A. f(-x) = 2(-x)^2 + cos(-x) = 2x^2 + cos x = f(x) — even ✓ B. f(-x) = -x + 3x^2 ≠q f(x) — odd in its x-part. C. √(x) : domain [0,+∞) — not symmetric → not even. D. f(-x) = x^2 + sin x ≠q f(x) — not even." },
  { id: 1247, source: "mock", sourceName: "Mock exam", num: "8", topic: "geometry", difficulty: 'medium',
    q: "If point (a,b) is in the second quadrant, in which quadrant is point (b,a) ?",
    options: ["The first quadrant / 第一象限", "The second quadrant / 第二象限", "The third quadrant / 第三象限", "The fourth quadrant / 第四象限"],
    answer: 3, exp: "Point (a,b) in quadrant II: a < 0, b > 0 . Point (b,a) : b > 0 (positive x), a < 0 (negative y). Signs (+, -) → Quadrant IV ." },
  { id: 1248, source: "mock", sourceName: "Mock exam", num: "9", topic: "functions", difficulty: 'medium',
    q: "Given function y = 1 - x^3 , its inverse function is",
    options: ["y = ∛(1-x)", "y = ∛(x-1)", "y = ∛(1+x)", "y = √(1-x)"],
    answer: 0, exp: "Finding the inverse function of y = 1 - x^3 : Step 1. Expressing x: x^3 = 1 - y ⇒ x = ∛(1-y) . Step 2. Swapping x and y: y = ∛(1-x) ." },
  { id: 1249, source: "mock", sourceName: "Mock exam", num: "10", topic: "functions", difficulty: 'medium',
    q: "Which function is decreasing on (0,+∞) ?",
    options: ["y = 3x", "y = x^2", "y = x^3", "y = 1/x"],
    answer: 3, exp: "Checking that it's decreasing on (0,+∞) : A. y=3x — increasing. B. y=x^2 — increasing on (0,+∞) . C. y=x^3 — increasing. D. y=1/x — decreasing ✓ : the larger x is, the smaller 1/x is." },
  { id: 1250, source: "mock", sourceName: "Mock exam", num: "11", topic: "algebra", difficulty: 'medium',
    q: "The solution set of the fractional inequality 2x-4/x-1 ≤q 0 is",
    options: ["{x| 1<x≤q 2}", "{x| 1≤q x<2}", "{x| 1≤q x≤q 2}", "{x| x<1 或 x>2}"],
    answer: 0, exp: "Inequality 2x-4/x-1 ≤q 0 . Numerator: 2x-4=0 ⇒ x=2 ; >0 for x>2. Denominator: x-1=0 ⇒ x=1 ; >0 for x>1. The fraction ≤ 0 when the numerator and denominator have different signs: x-1>0 and 2x-4≤q 0 ⇒ 1 < x ≤q 2 . Answer: {x| 1 < x ≤q 2} . x=2 is included (numerator=0), x=1 is excluded (denominator=0)." },
  { id: 1251, source: "mock", sourceName: "Mock exam", num: "12", topic: "sequences", difficulty: 'medium',
    q: "Given a=√(2)+1 , b=√(2)-1 , the geometric mean of a and b is",
    options: ["± 1", "1", "√(2)", "-1"],
    answer: 0, exp: "Given: a = √(2)+1 , b = √(2)-1 . Product: ab = (√(2)+1)(√(2)-1) = 2 - 1 = 1 . The geometric mean: ±√(ab) = ±√(1) = ± 1 . The geometric mean can be negative if the numbers have different signs." },
  { id: 1252, source: "mock", sourceName: "Mock exam", num: "13", topic: "sequences", difficulty: 'medium',
    q: "Let be a geometric sequence with a_1=3 , common ratio q=2 . Find a_4 .",
    options: ["9", "12", "24", "48"],
    answer: 2, exp: "Formula for the nth term of a geometric progression: a_n = a_1 · q^(n-1) . a_4 = 3 · 2^(4-1) = 3 · 8 = 24 ." },
  { id: 1253, source: "mock", sourceName: "Mock exam", num: "14", topic: "geometry", difficulty: 'medium',
    q: "The slope of the line passing through A(-1,1) , B(2,3) is",
    options: ["3/2", "-3/2", "2/3", "-2/3"],
    answer: 2, exp: "k = y_B - y_A/x_B - x_A = 3-1/2-(-1) = 2/3 ." },
  { id: 1254, source: "mock", sourceName: "Mock exam", num: "15", topic: "trigonometry", difficulty: 'medium',
    q: "Given that the terminal side of α passes through M(2,4) , then tanα =",
    options: ["2", "-2", "1/2", "-1/2"],
    answer: 0, exp: "Point M(2,4) lies on the side of the angle α . tanα = y/x = 4/2 = 2 ." },
  { id: 1255, source: "mock", sourceName: "Mock exam", num: "16", topic: "sequences", difficulty: 'medium',
    q: "If is an arithmetic sequence with a_1=1 , a_2=3 , then a_5=",
    options: ["9", "11", "5", "7"],
    answer: 0, exp: "Arithmetic progression: a_1=1, a_2=3 ⇒ d=2 . a_5 = a_1 + (5-1)d = 1 + 4· 2 = 9 ." },
  { id: 1256, source: "mock", sourceName: "Mock exam", num: "17", topic: "geometry", difficulty: 'medium',
    q: "Given points A(-1,2) , B(3,-1) , the distance |AB| between them is",
    options: ["√(5)", "25", "5", "4"],
    answer: 2, exp: "|AB| = √((3-(-1))^2 + (-1-2)^2) = √(16+9) = √(25) = 5 ." },
  { id: 1257, source: "mock", sourceName: "Mock exam", num: "18", topic: "geometry", difficulty: 'medium',
    q: "The equation of the line passing through M(-2,3) with slope k=2 is",
    options: ["y = x+7", "y = 2x-1", "y = 2x+7", "y = x+5"],
    answer: 2, exp: "The equation of a line through the point M(-2,3) with slope k=2 : y - 3 = 2(x - (-2)) = 2x + 4 ⇒ y = 2x + 7 ." },
  { id: 1258, source: "mock", sourceName: "Mock exam", num: "19", topic: "geometry", difficulty: 'medium',
    q: "If a circle passes through A(2,2) with center (2,0) , its equation is",
    options: ["(x-2)^2+y^2=2", "x^2+(y-2)^2=2", "(x-2)^2+(y-2)^2=4", "(x-2)^2+y^2=4"],
    answer: 3, exp: "Center (2,0) , passes through A(2,2) . Radius: r = √((2-2)^2+(2-0)^2) = 2 . Equation: (x-2)^2 + y^2 = 4 ." },
  { id: 1259, source: "mock", sourceName: "Mock exam", num: "20", topic: "trigonometry", difficulty: 'medium',
    q: "If tanα=2 , then 3sinα+2cosα/4sinα-3cosα=",
    options: ["8/5", "3/5", "-8/5", "5/3"],
    answer: 0, exp: "Given tanα = 2 . Divide the numerator and denominator by cosα : 3sinα+2cosα/4sinα-3cosα = 3tanα+2/4tanα-3 = 3·2+2/4·2-3 = 8/5 ." },
  { id: 1260, source: "mock", sourceName: "Mock exam", num: "21", topic: "sequences", difficulty: 'medium',
    q: "If sequence {a_n} is 1/2, -1/4, 1/8,… , …, then the general term aₙ =",
    options: ["(-1)^n · 1/2^n", "1/2^n", "(-1)^(n-1) · 1/2^n", "1/2^(n-1)"],
    answer: 2, exp: "Sequence 1/2, -1/4, 1/8,… : a_1=1/2, q=-1/2 . a_n = a_1· q^(n-1) = 1/2·(-1/2)^(n-1) = (-1)^(n-1)·1/2^n ." },
  { id: 1261, source: "mock", sourceName: "Mock exam", num: "22", topic: "algebra", difficulty: 'medium',
    q: "If a, b, c are rational numbers and a > b > c, which inequality is correct?",
    options: ["a/c>b/c", "a+b>b+c", "a-b>b-c", "ab>bc"],
    answer: 1, exp: "Given: a > b > c . Checking the options: A. a/c > b/c — incorrect: if c < 0, division flips the sign. B. a+b > b+c ⇔ a > c — correct ✓ : follows from a>b>c. C. a-b > b-c — not necessarily: it depends on the specific values. D. ab > bc — incorrect for negative values." },
  { id: 1262, source: "mock", sourceName: "Mock exam", num: "23", topic: "functions", difficulty: 'medium',
    q: "Regarding power functions and , which conclusion is correct?",
    options: ["两函数的图像关于 x 轴对称 / Graphs are symmetric with respect to the x‑axis", "两函数的图像关于直线 y = x 对称 / Graphs are symmetric with respect to the line y = x", "两函数的图像关于 y 轴对称 / Graphs are symmetric with respect to the y‑axis", "两函数的图像关于原点对称 / Graphs are symmetric with respect the origin"],
    answer: 1, exp: "Functions y=x^3 and y=x^(1/3) — mutual inverses (one is obtained from the other by expressing x in terms of y). The graphs of inverse functions are symmetric about the line y = x ." },
  { id: 1263, source: "mock", sourceName: "Mock exam", num: "24", topic: "trigonometry", difficulty: 'medium',
    q: "If cosα = 1/3 , then cos 2α =",
    options: ["4√(2)", "7/9", "4√(2)/9", "-7/9"],
    answer: 3, exp: "The double-angle formula in terms of cosine: cos 2α = 2cos^2α - 1 . cos 2α = 2·1/9 - 1 = 2/9 - 1 = -7/9 ." },
  { id: 1264, source: "mock", sourceName: "Mock exam", num: "25", topic: "geometry", difficulty: 'medium',
    q: "The intersection point of 3x+2y+4=0 and x-y+3=0 is",
    options: ["(1,-2)", "(2,5)", "(-2,1)", "(5,2)"],
    answer: 2, exp: "System: 3x+2y+4=0x-y+3=0 . From the second equation: x = y - 3 . Substituting: 3(y-3)+2y+4=0 ⇒ 5y-5=0 ⇒ y=1, x=-2 . Point of intersection: (-2, 1) ." },
  { id: 1265, source: "mock", sourceName: "Mock exam", num: "26", topic: "geometry", difficulty: 'medium',
    q: "The coordinates of the foci of the hyperbola x^2/7-y^2/9=1 are",
    options: ["(0,4)", "(4,0)", "(0,± 4)", "(± 4,0)"],
    answer: 3, exp: "Hyperbola x^2/7 - y^2/9 = 1 : a^2=7, b^2=9 . For the hyperbola: c^2 = a^2+b^2 = 7+9=16 ⇒ c=4 . The real axis is horizontal → foci: (± 4, 0) ." },
  { id: 1266, source: "mock", sourceName: "Mock exam", num: "27", topic: "functions", difficulty: 'medium',
    q: "Which inequality is correct?",
    options: ["2.1^3 > 1.2^3", "2.1^(-2) > 1.2^(-2)", "0.75^(-0.2) > 0.75^(-0.4)", "3^(2.25) > 3^3"],
    answer: 0, exp: "A. 2{,}1^3 > 1{,}2^3 : 2{,}1 > 1{,}2 > 0 , the power preserves the order — correct ✓ . B. 2{,}1^(-2) > 1{,}2^(-2) : 1/2{,}1^2 < 1/1{,}2^2 — incorrect. C. 0{,}75^{-0{,}2} > 0{,}75^{-0{,}4} : with base 0 < 0{,}75 < 1 and exponents -0{,}2 > -0{,}4 — 0{,}75^{-0{,}2} < 0{,}75^{-0{,}4} — incorrect. D. 3^{2{,}25} > 3^3 : 2{,}25 < 3 — incorrect." },
  { id: 1267, source: "mock", sourceName: "Mock exam", num: "28", topic: "functions", difficulty: 'medium',
    q: "Calculate log_4 27/log_2 3=",
    options: ["3/2", "-3/2", "-2/3", "2/3"],
    answer: 0, exp: "Using a change of base: log_4 27 = log_2 27/log_2 4 = 3log_2 3/2 . Then: log_4 27/log_2 3 = 3log_2 3/2/log_2 3 = 3/2 ." },
  { id: 1268, source: "mock", sourceName: "Mock exam", num: "29", topic: "trigonometry", difficulty: 'medium',
    q: "Regarding the cosine function y = cos x, which conclusion is correct?",
    options: ["该函数为周期函数 / It is a periodic function", "该函数为减函数 / It is a decreasing function", "该函数为增函数 / It is an increasing function", "该函数为奇函数 / It is an odd function"],
    answer: 0, exp: "Function y = cos x : A. Is periodic (period 2π ) — correct ✓ . B. Is not decreasing over its entire domain. C. Is not increasing over its entire domain. D. Is even ( cos(-x)=cos x ), not odd." },
  { id: 1269, source: "mock", sourceName: "Mock exam", num: "30", topic: "geometry", difficulty: 'medium',
    q: "The standard equation of the parabola with vertex at origin and focus F(3/2,0) is",
    options: ["y^2 = 3/2x", "y^2 = 3x", "y^2 = 6x", "y^2 = -6x"],
    answer: 2, exp: "Focus F(3/2, 0) lies on the Ox axis. Standard form: y^2 = 4px , where p = 3/2 . y^2 = 4·3/2· x = 6x ." },
  { id: 1270, source: "mock", sourceName: "Mock exam", num: "31", topic: "geometry", difficulty: 'medium',
    q: "The distance from point P(1, 3) to point Q(3, -1) is",
    options: ["√(5)", "2√(5)", "√(17)", "2"],
    answer: 1, exp: "The distance from P(1, 3) to Q(3, -1) : |PQ| = √((3-1)^2+(-1-3)^2) = √(4+16) = √(20) = 2√(5) ." },
  { id: 1271, source: "mock", sourceName: "Mock exam", num: "32", topic: "geometry", difficulty: 'medium',
    q: "Given lines : ax + 2y - 1 = 0 and : x + (a + 1)y + 4 = 0 are parallel, then a =",
    options: ["1", "a=-2 或 a=1", "a=-2", "a=2 或 a=-1"],
    answer: 1, exp: "Lines are parallel if their slopes are equal and they do not coincide. Slope l_1 : k_1 = -a/2 ; slope l_2 : k_2 = -1/a+1 . The condition for equal slopes: -a/2 = -1/a+1 ⇒ a(a+1) = 2 ⇒ a^2+a-2=0 ⇒ (a+2)(a-1)=0 . a = -2 or a = 1 . Both values give parallel (non-coincident) lines ✓." },
  { id: 1272, source: "mock", sourceName: "Mock exam", num: "33", topic: "geometry", difficulty: 'medium',
    q: "If a circle has center (-3, 2) and radius 4, its equation is",
    options: ["(x-3)^2+(y+2)^2=4", "(x-3)^2+(y+2)^2=16", "(x+3)^2+(y-2)^2=4", "(x+3)^2+(y-2)^2=16"],
    answer: 3, exp: "The equation of a circle with center (-3, 2) and radius r=4 : (x+3)^2 + (y-2)^2 = 16 . Common mistake: mixing up the signs — center (-3,2) gives (x+3)² and (y-2)²." },
  { id: 1273, source: "mock", sourceName: "Mock exam", num: "34", topic: "trigonometry", difficulty: 'medium',
    q: "Given , and α ∈ ( , π), then sin(α + ) =",
    options: ["-7√(2)/10", "√(2)/10", "-√(2)/10", "7√(2)/10"],
    answer: 2, exp: "Given: cosα = -4/5 , α∈(π/2,π) . In quadrant II: sinα > 0 ⇒ sinα = 3/5 . The sum formula: sin(α+π/4) = sinαcosπ/4+cosαsinπ/4 = 3/5·√(2)/2 + (-4/5)·√(2)/2 = √(2)/2·3-4/5 = -√(2)/10 ." },
  { id: 1274, source: "mock", sourceName: "Mock exam", num: "35", topic: "functions", difficulty: 'medium',
    q: "Which pair of functions are identical?",
    options: ["y = ln x^2 与 y = 2ln x", "y = |x - 1| 与 y = √((x-1)^2)", "y = x^2 + 1 与 y = x^4 - 1/x^2 - 1", "y = ln[x(x-1)] 与 y = ln x + ln(x-1)"],
    answer: 1, exp: "Comparing the domains and the expressions: A. ln x^2 — range x≠q 0 ; 2ln x — range x>0 . Different domains — not the same. B. |x-1| = √((x-1)^2) — the same function over all of ℝ — the same ✓ . C. x^4-1/x^2-1 = x^2+1 when x≠q±1 : different domains. D. ln[x(x-1)] : x>1 or x<0; ln x+ln(x-1) : x>1. Different domains." },
  { id: 1275, source: "mock", sourceName: "Mock exam", num: "36", topic: "trigonometry", difficulty: 'medium',
    q: "Given sinα = 3/5 , and α ∈ (0, π/2) , then 2sin 2α/1 + cos 2α - tanα =",
    options: ["3/5", "4/3", "3/4", "4/5"],
    answer: 2, exp: "Given: sinα=3/5 , α∈(0,π/2) → cosα=4/5 , tanα=3/4 . Let's evaluate the expression. Using the identity 2sin 2α/1+cos 2α = 2· 2sinαcosα/2cos^2α = 2sinα/cosα = 2tanα . Then: 2tanα - tanα = tanα = 3/4 ." },
  { id: 1276, source: "mock", sourceName: "Mock exam", num: "37", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following equations is correct?",
    options: ["sin(α+4π)=cosα", "sin(α+3π)=sinα", "cos(α + 3π/2 ) = sin α", "cos(α + π/2 ) = sin α"],
    answer: 2, exp: "A. sin(α+4π) = sinα ≠q cosα — incorrect. B. sin(α+3π) = sin(α+π+2π) = -sinα ≠q sinα — incorrect. C. cos(α+3π/2) = cos(α+π+π/2) = -cos(α+π/2) = -(-sinα) = sinα — correct ✓ . D. cos(α+π/2) = -sinα ≠q sinα — incorrect." },
  { id: 1277, source: "mock", sourceName: "Mock exam", num: "38", topic: "trigonometry", difficulty: 'medium',
    q: "Regarding the tangent function y = tan x, which statement is incorrect?",
    options: ["值域为 ℝ / The range is ℝ", "是奇函数 / It is an odd function", "是周期函数，且最小正周期为 π / It is periodic, and its smallest positive period is π", "定义域为 {x | x ≠q kπ, k ∈ ℤ} / The domain is {x | x ≠q kπ, k ∈ ℤ}"],
    answer: 3, exp: "Function y = tan x . The incorrect statement: A. Range ℝ — correct. B. Odd function — correct. C. The smallest positive period π — correct. D. The domain {x| x≠q kπ} — incorrect ✗ : correct x≠q π/2+kπ ." },
  { id: 1278, source: "mock", sourceName: "Mock exam", num: "39", topic: "trigonometry", difficulty: 'medium',
    q: "Given , α ∈ ( , π), then sin(α/2) =",
    options: ["-1/2", "-√(3)/2", "1/2", "√(3)/2"],
    answer: 3, exp: "Given: cosα = -1/2 , α∈(π/2,π) . Formula: sin^2α/2 = 1-cosα/2 = 1+1/2/2 = 3/4 . Sign: α/2∈(π/4,π/2) — quadrant I, sin > 0 . sinα/2 = √(3)/2 ." },
  { id: 1279, source: "mock", sourceName: "Mock exam", num: "40", topic: "sequences", difficulty: 'medium',
    q: "If in sequence , = 1, = 3, and = + (n = 1, 2, …), then =",
    options: ["7", "-7", "11", "-11"],
    answer: 2, exp: "Let's compute step by step using the formula a_(n+2) = a_(n+1)+a_n : a_1=1, a_2=3 a_3 = a_2+a_1 = 4 a_4 = a_3+a_2 = 7 a_5 = a_4+a_3 = 11" },
  { id: 1280, source: "mock", sourceName: "Mock exam", num: "41", topic: "geometry", difficulty: 'medium',
    q: "A parabola has its vertex at the origin and directrix x=1/4 . Find the equation of the parabola.",
    options: ["y^2=x", "y^2=-x", "y^2=4x", "y^2=-4x"],
    answer: 1, exp: "Directrix x = 1/4 > 0 — the parabola opens to the left (the focus is on the left). Standard form: y^2 = -2px , where the directrix x = p/2 . p/2 = 1/4 ⇒ p = 1/2 ⇒ y^2 = -2·1/2· x = -x ." },
  { id: 1281, source: "mock", sourceName: "Mock exam", num: "42", topic: "functions", difficulty: 'medium',
    q: "Given a=ln 3 , b=log_(0.3)2 , c=log_3 2 , then the order of a, b, c is",
    options: ["a<c<b", "c<a<b", "a<b<c", "b<c<a"],
    answer: 3, exp: "Let's evaluate each value: a = ln 3 ≈ 1{,}099 > 1 c = log_3 2 = ln 2/ln 3 ≈ 0{,}693/1{,}099 ≈ 0{,}63 b = log_{0{,}3} 2 : base 0 < 0{,}3 < 1 and argument 2 > 1 → the logarithm is negative . Order: b < 0 < c < 1 < a , i.e. b < c < a ." },
  { id: 1282, source: "mock", sourceName: "Mock exam", num: "43", topic: "geometry", difficulty: 'medium',
    q: "The center of an ellipse is at origin, its major axis is twice the minor axis, and it passes through point P(-2, 0), then its equation is",
    options: ["x^2/16+y^2/4=1 or x^2/4+y^2=1", "x^2+y^2/4=1", "x^2/4+y^2/16=1 or x^2/4+y^2=1", "x^2/16+y^2/4=1"],
    answer: 2, exp: "Two cases are possible: the major axis on the Ox axis or on the Oy axis. Let a = 2b. Case 1: foci on Ox, equation x²/a² + y²/b² = 1 ⇒ x²/(4b²) + y²/b² = 1. The point (-2,0) lies on the ellipse, so 4/(4b²) = 1 ⇒ b² = 1 ⇒ a² = 4. Equation: x²/4 + y² = 1. Case 2: foci on Oy, equation x²/b² + y²/a² = 1 ⇒ x²/b² + y²/(4b²) = 1. Substituting (-2,0): 4/b² = 1 ⇒ b² = 4 ⇒ a² = 16. Equation: x²/4 + y²/16 = 1. Correct answer: x²/4 + y² = 1 or x²/4 + y²/16 = 1." },
  { id: 1283, source: "mock", sourceName: "Mock exam", num: "44", topic: "geometry", difficulty: 'medium',
    q: "Given vectors a⃗=(-1,2) , b⃗=(3,-1) , then 3a⃗-b⃗=",
    options: ["(0,-3)", "(0,5)", "(-6,5)", "(-6,7)"],
    answer: 3, exp: "Scalar multiplication of a vector: 3a = 3*(-1, 2) = (-3, 6). Vector subtraction: 3a - b = (-3 - 3, 6 - (-1)) = (-6, 7)." },
  { id: 1284, source: "mock", sourceName: "Mock exam", num: "45", topic: "geometry", difficulty: 'medium',
    q: "If line l is perpendicular to line l₁: x + 2y + 4 = 0, and passes through the intersection of lines l₂: x + y + 1 = 0 and l₃: 2x + y - 1 = 0, then the equation of l is",
    options: ["2x-y-7=0", "x+2y-3=0", "2x+y-5=0", "x-2y-1=0"],
    answer: 0, exp: "The slope of l₁: x + 2y + 4 = 0 ⇒ 2y = -x - 4 ⇒ y = -0.5x - 2, k₁ = -1/2. The perpendicularity condition: k_l = -1/k₁ = 2. Let's find the intersection of l₂ and l₃: solving the system x + y = -1, 2x + y = 1. Subtracting the first from the second: x = 2, substituting: 2 + y = -1 ⇒ y = -3. Point (2, -3). Equation of l: y - (-3) = 2(x - 2) ⇒ y + 3 = 2x - 4 ⇒ y = 2x - 7 ⇒ 2x - y - 7 = 0." },
  { id: 1285, source: "mock", sourceName: "Mock exam", num: "46", topic: "numbers", difficulty: 'medium',
    q: "Given complex number |z|=1 , the maximum of |2z+1| is",
    options: ["2", "1", "5/2", "3"],
    answer: 3, exp: "The expression |2z+1| can be interpreted as the distance from the point -1 (on the complex plane) to the point 2z. The condition |z| = 1 means the point z lies on the unit circle. Then the point 2z lies on a circle of radius 2 centered at the origin. The greatest distance from the point -1 to points on this circle equals the sum of the circle's radius and the distance from the center to the point -1: 2 + | -1 - 0 | = 2 + 1 = 3." },
  { id: 1286, source: "mock", sourceName: "Mock exam", num: "47", topic: "sequences", difficulty: 'medium',
    q: "For geometric sequence {aₙ} with sum of first n terms Sₙ, if S_2=4 , S_4=20 , then S_8=",
    options: ["160", "340", "180", "210"],
    answer: 1, exp: "Using the sum formula for a geometric progression: Sₙ = a₁(qⁿ-1)/(q-1) for q≠1. S₂ = a₁(1+q) = 4, S₄ = a₁(1+q+q²+q³) = a₁(1+q)(1+q²) = 4(1+q²) = 20 ⇒ 1+q² = 5 ⇒ q² = 4 ⇒ q = ±2. Finding a₁: for q=2, 4 = a₁(1+2) ⇒ a₁ = 4/3; for q=-2, 4 = a₁(1-2) ⇒ a₁ = -4. Computing S₈: for q=2: S₈ = (4/3)(2⁸-1)/(2-1) = (4/3)(256-1) = (4/3)*255 = 340. For q=-2: S₈ = (-4)((-2)⁸-1)/(-2-1) = (-4)(256-1)/(-3) = (-4)*255/(-3) = 340. In both cases S₈ = 340." },
  { id: 1287, source: "mock", sourceName: "Mock exam", num: "48", topic: "statistics", difficulty: 'medium',
    q: "There are 6 identical balls, labeled with the numbers 1, 2, 3, 4, 5, 6. Three balls are drawn at random without replacement, one at a time. Let m be the average of the numbers on the first two balls drawn, and let n be the average of the numbers on all three drawn balls. What is the probability that the absolute difference between m and n does not exceed 1/2? ( )",
    options: ["13/30", "3/10", "8/15", "7/15"],
    answer: 3, exp: "Let a and b denote the numbers on the first two balls drawn, and c the third. Then m = (a+b)/2, n = (a+b+c)/3, and m - n = (a+b)/2 - (a+b+c)/3 = [3(a+b) - 2(a+b+c)]/6 = (a+b-2c)/6. The condition |m-n| ≤ 1/2 is equivalent to |a+b-2c| ≤ 3. The condition depends only on which ball is drawn third (c), and on the sum of the other two. For each value c = 1,…,6, the number of suitable pairs (of the remaining two) is 1, 5, 8, 8, 5, 1 respectively; a total of 28 out of 6·C(5,2) = 60 equally likely outcomes (c, pair). Probability = 28/60 = 7/15. Answer D." },
];

const EXAM_SOURCES = [
  { id: "dec-2025", name: "December 2025", count: 47 },
  { id: "jan-2026", name: "January 2026", count: 48 },
  { id: "mar-2026", name: "March 2026", count: 48 },
  { id: "apr-2026", name: "April 2026", count: 48 },
  { id: "jun-2026", name: "June 2026", count: 48 },
  { id: "mock", name: "Mock exam", count: 48 },
];
/* ==== mock-bank.js ==== */
/* Mock exams from the user's PDF files — answers from the published keys.
   Text explanations are added gradually; video walkthrough links are in the PDFs. */
const MOCK_BANK = [
  { id: 2001, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "1", topic: "numbers", difficulty: 'medium',
    q: "Let A = {1,3,5,7,9} and B = {3,5,7}. Which of the following statements is correct?",
    options: ["A ⊆B", "B ∈A", "9 ∈B", "B ⊆A"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2002, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "2", topic: "geometry", difficulty: 'medium',
    q: "Let P = {x | -6 ≤x < 1} and Q = {x | -3 ≤x < 4}. Then P∪Q =",
    options: ["(-6,4)", "[-6,4)", "(-6,4]", "[-6,4]"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2003, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "3", topic: "numbers", difficulty: 'medium',
    q: "The solution set of the quadratic inequality x2 -10x+16 < 0 is",
    options: ["(2,8)", "(-∞,2)∪(8,+∞)", "(-8,-2)", "(-∞,-8)∪(-2,+∞)"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2004, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "4", topic: "functions", difficulty: 'medium',
    q: "The domain of the function f(x) = x+3 + √2-x is",
    options: ["(-∞,-3)∪(-3,2]", "(-∞,2]", "(-∞,-3)∪(-3,2)", "(-∞,2)"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2005, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "5", topic: "sequences", difficulty: 'medium',
    q: "If {an} is an arithmetic progression with first term a1 = 4 and common difference d = 3, then a20 equals",
    options: ["64", "58", "60", "61"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2006, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "6", topic: "trigonometry", difficulty: 'medium',
    q: "Let A(3,-4) be a point in the rectangular coordinate system. If point B is symmetric to A with respect to the origin, then the coordinates of B are:",
    options: ["(-3,4)", "(3,4)", "(-3,-4)", "(4,-3)"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2007, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "7", topic: "trigonometry", difficulty: 'medium',
    q: "Given that angle α = 3π 4 , which of the following conclusions is correct?",
    options: ["sinα = 1", "cosα = -1", "tanα = -1", "sinα = √"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2008, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "8", topic: "functions", difficulty: 'medium',
    q: "Which of the following functions is an even function?",
    options: ["f(x) = x2 +sinx", "f(x) = -√x", "f(x) = x3 -4x2", "f(x) = 2x2 -cosx"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2009, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "9", topic: "functions", difficulty: 'medium',
    q: "The inverse function of y = 1+2x3 is",
    options: ["y = r x-1", "y = 3p x2 -1", "y = 2/3√x+1", "y = rx 2 -1"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2010, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "10", topic: "functions", difficulty: 'medium',
    q: "The following function is monotonically decreasing:",
    options: ["y = 3x", "y = log3x", "y = (1 )x", "y = x3"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2011, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "11", topic: "trigonometry", difficulty: 'medium',
    q: "The following point lies in the first quadrant:",
    options: ["(-2,-5)", "(-3,4)", "(2,-3)", "(1,1)"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2012, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "12", topic: "numbers", difficulty: 'medium',
    q: "The solution set of the rational inequality 2x+6 x-5 ≤0 is",
    options: ["(-3,5]", "(-∞,-3]∪(5,+∞)", "(-∞,-3)∪[5,+∞)", "[-3,5)"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2013, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "13", topic: "geometry", difficulty: 'medium',
    q: "The geometric mean of 8 and 18 is",
    options: ["±12", "±13", "±10", "±14"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2014, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "14", topic: "geometry", difficulty: 'medium',
    q: "A line ℓpasses through A(-1,4) and B(4,2). The slope of ℓis",
    options: ["-2", "2", "-5", "5"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2015, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "15", topic: "trigonometry", difficulty: 'medium',
    q: "Given that the terminal side of angle α passes through point M(6,2), then tanα =",
    options: ["1", "2", "1", "3"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2016, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "16", topic: "sequences", difficulty: 'medium',
    q: "In a geometric sequence, a1 = -2 and a4 = 16. Then a3 =",
    options: ["-4", "8", "-8", "4"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2017, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "17", topic: "trigonometry", difficulty: 'medium',
    q: "Find the distance between the two points P(-1,2) and Q(3,5).",
    options: ["5", "√", "6", "√"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2018, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "18", topic: "trigonometry", difficulty: 'medium',
    q: "A straight line has an angle of inclination of 60◦and passes through the point (0,3). The equation of the line is",
    options: ["y = 1 √3x+3", "y = √3x+3", "y = √3x-3", "y = - √3x+3"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2019, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "19", topic: "geometry", difficulty: 'medium',
    q: "If the center of a circle has coordinates (2,-3) and its radius equals 5, then the equation of the circle is",
    options: ["(x-2)2 +(y+3)2 = 5", "(x+2)2 +(y-3)2 = 5", "(x+2)2 +(y-3)2 = 25", "(x-2)2 +(y+3)2 = 25"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2020, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "20", topic: "trigonometry", difficulty: 'medium',
    q: "If cosα = 3/5 and 0 < α < π 2, then tanα =",
    options: ["4", "-4", "3", "5"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2021, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "21", topic: "sequences", difficulty: 'medium',
    q: "In an arithmetic sequence, a2 = 7 and a4 = 13. The first term a1 and common difference d are",
    options: ["4, 3", "1, 3", "4, -3", "1, -3"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2022, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "22", topic: "algebra", difficulty: 'medium',
    q: "The following inequality is true:",
    options: ["0.5-0.3 > 0.5-0.5", "3.2-3 > 1.5-3", "22.5 < 23", "1.82/3 < 1.12/3"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2023, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "23", topic: "trigonometry", difficulty: 'medium',
    q: "It is known that a > b. Then",
    options: ["1 a > 1 b", "a4 > b4", "0.5a < 0.5b", "cosa > cosb"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2024, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "24", topic: "geometry", difficulty: 'medium',
    q: "Let the equation of a circle be x2 +y2 +8x -6y = 0. Then the radius of this circle equals",
    options: ["5", "√", "4", "3"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2025, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "25", topic: "functions", difficulty: 'medium',
    q: "The following statement about the function y = (2 )x is true:",
    options: ["It is symmetric with respect to the origin.", "It is symmetric with respect to the x-axis.", "It is monotonically increasing.", "It is monotonically decreasing."],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2026, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "26", topic: "trigonometry", difficulty: 'medium',
    q: "If sinα = 3 4, then cos2α equals",
    options: ["-1", "1", "7", "-7"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2027, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "27", topic: "geometry", difficulty: 'medium',
    q: "The coordinates of the intersection point of lines 2x + y -4 = 0 and x-y+1 = 0 are",
    options: ["(1,-2)", "(1,2)", "(2,1)", "(-1,-2)"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2028, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "28", topic: "trigonometry", difficulty: 'medium',
    q: "For the hyperbola x2/25 -y2/16 = 1, which of the following is correct?",
    options: ["The eccentricity is √", "The semi-minor axis has length 5", "The focal distance is 4", "The semi-major axis has length 5"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2029, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "29", topic: "functions", difficulty: 'medium',
    q: "The value of log28+log1/39 equals",
    options: ["-1", "0", "5", "1"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2030, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "30", topic: "algebra", difficulty: 'medium',
    q: "The following statement about the function y = cosx is incorrect:",
    options: ["It is periodic with period 2π.", "It is an even function.", "It is monotonically increasing on the interval [0,π].", "Its range is [-1,1]."],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2031, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "31", topic: "trigonometry", difficulty: 'medium',
    q: "Suppose that the distance from point A(0,2) to point B(x,6) is 5. Then x =",
    options: ["2", "4", "-2", "±3"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2032, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "32", topic: "geometry", difficulty: 'medium',
    q: "The following statement about the parabola y2 = 12x is false:",
    options: ["The coordinates of its focus are (3,0).", "The equation of its directrix is x = -3.", "It passes through the point (3,6).", "It is symmetric with respect to the y-axis."],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2033, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "33", topic: "sequences", difficulty: 'medium',
    q: "The general formula for the sequence 1 4,-1 7, 1 10,-1 13,... is an =",
    options: ["(-1)n 3n+1", "(-1)n+1/3n+1", "(-1)n 3n-1", "(-1)n+1/3n-1"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2034, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "34", topic: "numbers", difficulty: 'medium',
    q: "Suppose that cosα = 3 4, α ∈ (3π 2 ,2π ) . Then the value of sin(α/2) is",
    options: ["√", "√", "√", "1"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2035, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "36", topic: "functions", difficulty: 'medium',
    q: "Which of the following pairs of functions are equal?",
    options: ["y = x and y = x2 x", "y = √x2 and y = |x|", "y = x+1 and y = x2 -1 x-1", "y = lnx2 and y = 2lnx"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2036, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "37", topic: "numbers", difficulty: 'medium',
    q: "If cosα = -5/13 and α ∈ ( π, 3π ) , then tan(α/2) =",
    options: ["3", "-2", "2", "-3"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2037, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "38", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following equations is correct?",
    options: ["sin(-α) = sinα", "tan(π -α) = -tanα", "cos(π +α) = cosα", "sin [π 2 +α ] = sinα"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2038, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "39", topic: "functions", difficulty: 'medium',
    q: "Which of the following descriptions about the function f(x) = tanx is correct?",
    options: ["Its graph is symmetric about the y-axis.", "It is a periodic function with minimum positive period 2π.", "It is monotonic decreasing on (0,π/2).", "It is an odd function."],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2039, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "41", topic: "geometry", difficulty: 'medium',
    q: "The directrix equation of the parabola y2 = -16x is",
    options: ["y = -4", "x = -4", "y = 4", "x = 4"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2040, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "42", topic: "functions", difficulty: 'medium',
    q: "The following statement about the logarithmic function y = logax is false:",
    options: ["The domain is (0,+∞).", "The range is (-∞,+∞).", "The graph passes through the point (0,1).", "For a > 1, the function is monotonically increasing."],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2041, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "43", topic: "geometry", difficulty: 'medium',
    q: "An ellipse is centered at the origin, its foci are on the y-axis, the focal length is 6, and the eccentricity is 3 5. The equation of the ellipse is",
    options: ["x2/16 + y2/9 = 1", "x2/25 + y2/16 = 1", "x2/9 + y2/16 = 1", "x2/16 + y2/25 = 1"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2042, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "44", topic: "trigonometry", difficulty: 'medium',
    q: "Let ABCD be a rectangle, -→ AB =⃗a, -→ AD =⃗b, and R be the midpoint of BC. Then the vector -→ AR =",
    options: ["⃗b-1/2⃗a", "⃗b+ 1/2⃗a", "1/2⃗a+ 1/2⃗b", "⃗a+ 1/2⃗b"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2043, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "45", topic: "geometry", difficulty: 'medium',
    q: "A line ℓis perpendicular to ℓ1 : 2x+y-5 = 0 and passes through the intersection of ℓ2 : x+y-3 = 0 and ℓ3 : x-y+1 = 0. The equation of ℓis",
    options: ["x+2y-5 = 0", "x-2y+3 = 0", "2x-y = 0", "x-2y-3 = 0"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2044, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "46", topic: "geometry", difficulty: 'medium',
    q: "If a complex number z satisfies z 1-i = 2+i, then z =",
    options: ["3+i", "1+3i", "1-3i", "3-i"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2045, source: "CSCA_прогноз_mock_на_27_июня_на_английском", sourceName: "CSCA_прогноз_mock_на_27_июня_на_английском", num: "47", topic: "sequences", difficulty: 'medium',
    q: "For the arithmetic sequence {an} with sum of the first n terms Sn = n2 +2n, its general term is",
    options: ["an = 2n+1", "an = 2n-1", "an = n+2", "an = 2n"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2046, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "1", topic: "numbers", difficulty: 'medium',
    q: "Let A = {3,5,7,9,11} be a set. Which of the following statements is correct?",
    options: ["A ⊆{3,5}", "7 ∈A", "{9} ∈A", "/0 ∈A"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2047, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "2", topic: "numbers", difficulty: 'medium',
    q: "Let M = {x | -3 ≤x ≤4} and N = {x | -1 < x ≤5} be two sets. Then M ∩N =",
    options: ["[-1,4]", "(-3,5]", "(-1,4]", "[-1,4)"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2048, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "3", topic: "numbers", difficulty: 'medium',
    q: "The solution set of the inequality x2 -7x+10 < 0 is",
    options: ["(-∞,2)∪(5,+∞)", "(2,5)", "(-∞,2]∪[5,+∞)", "[2,5]"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2049, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "4", topic: "functions", difficulty: 'medium',
    q: "The domain of the function f(x) = x2-9 x-3 is",
    options: ["R", "(-∞,3)∪(3,+∞)", "(-∞,-3)∪(-3,3)∪(3,+∞)", "[-3,3]"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2050, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "5", topic: "trigonometry", difficulty: 'medium',
    q: "The point (-2,π -4) lies in the",
    options: ["first quadrant", "second quadrant", "third quadrant", "fourth quadrant"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2051, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "6", topic: "sequences", difficulty: 'medium',
    q: "If {an} is an arithmetic sequence, a1 = 2 and a2 = 5, then a30 =",
    options: ["89", "86", "90", "88"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2052, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "8", topic: "functions", difficulty: 'medium',
    q: "Which of the following functions is an odd function?",
    options: ["y = x2 -1", "y = x3 +x", "y = cosx", "y = 2x"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2053, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "9", topic: "functions", difficulty: 'medium',
    q: "The inverse function of y = 2x-1 x+3 is",
    options: ["y = x+2/2x-3", "y = 3x+1/2-x", "y = x+3/2x-1", "y = 2x-3 x+2"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2054, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "10", topic: "functions", difficulty: 'medium',
    q: "The following function is monotonically decreasing on its domain:",
    options: ["y = 3x", "y = log2x", "y = -x+4", "y = x3"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2055, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "11", topic: "trigonometry", difficulty: 'medium',
    q: "If the angle of inclination of a straight line is 45◦, then its slope is",
    options: ["√", "1", "√", "-1"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2056, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "12", topic: "numbers", difficulty: 'medium',
    q: "The solution set of the inequality 3x-5/2x+1 ≤0 is",
    options: ["(-1 2, 5 ]", "[ -1 2, 5 ]", "(-∞,-1 ) ∪ [5 3,+∞ )", "(-1 2, 5 )"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2057, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "13", topic: "sequences", difficulty: 'medium',
    q: "Given a = 3- √5 and b = 3+ √5, the arithmetic mean of a and b is",
    options: ["6", "3", "1", "5"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2058, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "14", topic: "trigonometry", difficulty: 'medium',
    q: "The angle of inclination of the line √3x+y-4 = 0 is",
    options: ["30◦", "60◦", "120◦", "150◦"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2059, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "15", topic: "sequences", difficulty: 'medium',
    q: "If {an} is an arithmetic sequence with a1 = 2 and a2 = 5, then a6 =",
    options: ["17", "14", "20", "11"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2060, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "16", topic: "trigonometry", difficulty: 'medium',
    q: "If α is the angle between the x-axis and the line through P(2,5), then sinα =",
    options: ["√", "√", "5", "2"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2061, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "17", topic: "trigonometry", difficulty: 'medium',
    q: "If the distance from point A(1,5) to point B(x,2) is 5, then x =",
    options: ["-5 or -3", "5 or 3", "-5 or 3", "5 or -3"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2062, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "18", topic: "geometry", difficulty: 'medium',
    q: "Suppose that a line has slope 2 and passes through the point (-1,3). Then the equation of the line is",
    options: ["2x-y+5 = 0", "2x-y-5 = 0", "2x+y+1 = 0", "2x+y-1 = 0"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2063, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "19", topic: "geometry", difficulty: 'medium',
    q: "If the equation of a circle is x2 + y2 + 4x -6y -12 = 0, then the center and the radius are",
    options: ["(2,-3) and 1", "(2,-3) and 5", "(-2,3) and 1", "(-2,3) and 5"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2064, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "20", topic: "trigonometry", difficulty: 'medium',
    q: "Find the equation of the line passing through P(-1,3) and Q(2,9).",
    options: ["y = 3x", "y = 3x+6", "y = 2x+1", "y = 2x+5"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2065, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "21", topic: "trigonometry", difficulty: 'medium',
    q: "If cosα = 3/5 and 0 < α < π 2, then tanα =",
    options: ["5", "3", "5", "4"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2066, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "22", topic: "sequences", difficulty: 'medium',
    q: "In a geometric sequence, a1 = -2 and a4 = 16. Then a3 =",
    options: ["-4", "8", "-8", "4"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2067, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "23", topic: "geometry", difficulty: 'medium',
    q: "If a circle passes through the point P(3,3) and has its center at (1,2), then the equation of the circle is",
    options: ["(x-1)2 +(y-2)2 = 5", "(x-3)2 +(y-3)2 = 5", "(x+1)2 +(y+2)2 = 5", "(x-1)2 +(y-2)2 = 25"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2068, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "24", topic: "geometry", difficulty: 'medium',
    q: "If a > b, which of the following is always true?",
    options: ["a-c < b-c", "ac > bc", "a c > b c", "a+c > b+c"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2069, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "25", topic: "functions", difficulty: 'medium',
    q: "About the exponential function y = ax (a > 0,a̸ = 1), which of the following statements is incorrect?",
    options: ["The domain is (-∞,+∞).", "The range is (0,+∞).", "The graph passes through (0,1).", "It is decreasing for all a > 0."],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2070, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "26", topic: "trigonometry", difficulty: 'medium',
    q: "If sinα = 2 3, then cos2α =",
    options: ["1", "-1", "5", "-5"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2071, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "27", topic: "geometry", difficulty: 'medium',
    q: "The coordinates of the intersection of the lines l1 : 2x + y -7 = 0 and l2 : x-y+1 = 0 are",
    options: ["(2,3)", "(3,2)", "(1,5)", "(4,-1)"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2072, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "28", topic: "geometry", difficulty: 'medium',
    q: "The foci of the hyperbola x2/9 -y2/16 = 1 are",
    options: ["(0,±5)", "(±5,0)", "(0,±4)", "(±4,0)"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2073, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "29", topic: "geometry", difficulty: 'medium',
    q: "Which of the following inequalities is correct?",
    options: ["0.9-3 < 0.9-2", "1.5-2 < 2.5-2", "41.5 > 42", "(1 )0.2 < (1 )0.1"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2074, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "30", topic: "functions", difficulty: 'medium',
    q: "(log232)(log5125) =",
    options: ["15", "8", "10", "6"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2075, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "31", topic: "functions", difficulty: 'medium',
    q: "Given y = sinx, which of the following statements is incorrect?",
    options: ["Its period is 2π.", "It is an odd function.", "Its maximum value is 1.", "It is decreasing on [0,π/2]."],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2076, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "32", topic: "geometry", difficulty: 'medium',
    q: "The following statement about the parabola y2 = 8x is true:",
    options: ["It passes through the point (-4,4).", "Its axis of symmetry is x = 0.", "The coordinates of its focus are (±2,0).", "The coordinates of its focus are (2,0)."],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2077, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "33", topic: "geometry", difficulty: 'medium',
    q: "The line parallel to 3x-y+4 = 0 is",
    options: ["x+3y-1 = 0", "3x-y-2 = 0", "3x+y+1 = 0", "x-3y+2 = 0"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2078, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "34", topic: "trigonometry", difficulty: 'medium',
    q: "Given cosα = 5/13 with α in the fourth quadrant, then sin(α/2) =",
    options: ["-2 √", "2 √", "-3 √", "3 √"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2079, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "36", topic: "functions", difficulty: 'medium',
    q: "Which of the following functions coincides with y = |x|?",
    options: ["y = 3√x3", "y = (√x)2", "y = √x2", "y = x"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2080, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "37", topic: "geometry", difficulty: 'medium',
    q: "The directrix of the parabola y = -1/6x2 is",
    options: ["y = 3", "y = -3", "x = 3", "x = -3"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2081, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "38", topic: "trigonometry", difficulty: 'medium',
    q: "Regarding reduction formulas, the incorrect one is:",
    options: ["cos(2π -α) = cosα", "cos(-α) = -cosα", "sin(π -α) = sinα", "sin (π 2 -α ) = cosα"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2082, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "39", topic: "numbers", difficulty: 'medium',
    q: "Regarding the tangent function y = tanx, which of the following statements is correct?",
    options: ["The range is (-1,+1).", "It is an even function.", "It is a periodic function with minimum period π.", "The domain is {x | x̸ = kπ,k ∈Z}."],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2083, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "40", topic: "sequences", difficulty: 'medium',
    q: "For the sequence {an} with a1 = 2, a2 = 5, and an+2 = an+1 + an (n = 1,2,...), then a5 =",
    options: ["19", "17", "21", "15"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2084, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "42", topic: "functions", difficulty: 'medium',
    q: "The following statement about the logarithmic function y = logax is false:",
    options: ["The domain of this function is (0,+∞).", "For a > 1 it is monotonically increasing on its entire domain.", "For a > 1 and any x > 0 it holds that logax > 1.", "For 0 < a < 1 it is monotonically decreasing on its entire domain."],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2085, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "43", topic: "geometry", difficulty: 'medium',
    q: "An ellipse is centered at the origin, its foci are on the y-axis, the focal length is 6, and the eccentricity is 3 5. The equation of the ellipse is",
    options: ["x2/16 + y2/9 = 1", "x2/25 + y2/16 = 1", "x2/9 + y2/16 = 1", "x2/16 + y2/25 = 1"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2086, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "44", topic: "geometry", difficulty: 'medium',
    q: "Let O be the origin, A and B be two points in the plane, and P be the midpoint of the segment AB. Then the vector -→ PO equals",
    options: ["-→ OA--→ OB", "1/2(-→ OA+-→ OB)", "-→ OB--→ OA", "-1/2(-→ OA+-→ OB)"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2087, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "45", topic: "geometry", difficulty: 'medium',
    q: "A line perpendicular to 3x-y+2 = 0 passes through the intersection of x-y-1 = 0 and 2x+y-5 = 0. Its equation is",
    options: ["x+3y+1 = 0", "x-3y+1 = 0", "3x+y-7 = 0", "x+3y-5 = 0"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2088, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "46", topic: "geometry", difficulty: 'medium',
    q: "(z-4i)(1-i) = 3-i. Then z =",
    options: ["4+3i", "3+2i", "2+5i", "5+i"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2089, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "47", topic: "geometry", difficulty: 'medium',
    q: "Let an = 3·2n -2n, n ≥1. The sum Sn of the first n terms is",
    options: ["2n+1 -2-n(n+1)", "6(2n -1)-n(n+1)", "6(2n -1)-2n", "3(2n -1)-n2"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2090, source: "Mock Exam 3 на английском", sourceName: "Mock Exam 3 на английском", num: "48", topic: "statistics", difficulty: 'medium',
    q: "A bag contains 5 balls: two red (1,2), two blue (1,2), one green (1). Two balls are drawn without replacement. The probability of different colours and at least one \"1\"are respectively",
    options: ["4 5,", "3 5,", "4 5,", "3 5, № Ответ № Ответ № Ответ № Ответ B B D A C C A B B A A C B A B A C D D A A A A C D D D D B D D D B D B D C C B C B A B B A D C A"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2091, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "1", topic: "numbers", difficulty: 'medium',
    q: "Let A = {x | -2 < x ≤5} be a set. Which of the following statements is correct?",
    options: ["-2 ∈A", "5 /∈A", "-1 ∈A", "4 /∈A"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2092, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "2", topic: "numbers", difficulty: 'medium',
    q: "Let M = {x | -4 ≤x < 2} and N = {x | -2 ≤x ≤4} be two sets. Then M ∩N =",
    options: ["[-2,2)", "[-2,2]", "(-2,2]", "[-4,4]"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2093, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "3", topic: "numbers", difficulty: 'medium',
    q: "The solution set of the inequality 6x2 +7x-3 > 0 is",
    options: ["{x | -1/3 < x < 3/2}", "{x | x < -1/3 or x > 3/2}", "{x | x < -3/2 or x > 1/3}", "{x | -3/2 < x < 1/3}"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2094, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "4", topic: "functions", difficulty: 'medium',
    q: "The domain of the function f(x) = 9x2-1/1+3x is",
    options: ["(-∞,-1/3)∪(-1 3,+∞)", "R", "(-∞, 1/3)∪(1 3,+∞)", "(-∞,-3)∪(-3,+∞)"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2095, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "5", topic: "trigonometry", difficulty: 'medium',
    q: "If a = 2, ab < 0, then the point (a,b) belongs to",
    options: ["the third quadrant", "the fourth quadrant", "the second quadrant", "the first quadrant"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2096, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "6", topic: "trigonometry", difficulty: 'medium',
    q: "Let α = 4π 3 . Then cosα =",
    options: ["- √", "√", "-1", "1"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2097, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "7", topic: "functions", difficulty: 'medium',
    q: "Over its domain, the function f(x) = ln(3x2) is",
    options: ["odd", "even", "neither odd nor even", "uncertain about its parity"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2098, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "8", topic: "functions", difficulty: 'medium',
    q: "The inverse function of y = 3x+2 x-1 is",
    options: ["y = x+2 x-3", "y = x-2 x+3", "y = x-3 x+2", "y = 2x+3 x-1"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2099, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "9", topic: "functions", difficulty: 'medium',
    q: "The function f(x) = sinx is monotonic decreasing over",
    options: ["[0,π]", "[-π/2,π/2]", "[π/2,3π/2]", "[-π,0]"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2100, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "10", topic: "sequences", difficulty: 'medium',
    q: "Let {an} be an arithmetic sequence with the first term a1 = 5 and common difference d = -2. Then a40 =",
    options: ["-75", "-71", "-73", "83"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2101, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "11", topic: "numbers", difficulty: 'medium',
    q: "The solution set of the inequality 2x+1 x-3 ≤0 is",
    options: ["(-∞,-1/2]∪(3,+∞)", "[-1 2,3)", "(-1 2,3]", "(-∞,-1/2)∪[3,+∞)"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2102, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "12", topic: "geometry", difficulty: 'medium',
    q: "The geometric mean of 8 and 18 is",
    options: ["±12", "±13", "±10", "±14"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2103, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "13", topic: "trigonometry", difficulty: 'medium',
    q: "The angle of inclination of the line √3x-3y+1 = 0 is",
    options: ["60◦", "120◦", "150◦", "30◦"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2104, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "15", topic: "sequences", difficulty: 'medium',
    q: "In a geometric sequence {an}, if a1 = 3 and a4 = 81, then a3 =",
    options: ["9", "27", "81", "18"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2105, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "16", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following points is in the second quadrant?",
    options: ["(2,5)", "(2,-5)", "(-2,-5)", "(-2,5)"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2106, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "17", topic: "geometry", difficulty: 'medium',
    q: "Let A(3,-1) and B(6,a) be two points, and |AB| = 5. Then the value of a is",
    options: ["3 or -5", "4 or -6", "-3 or 5", "0 or -2"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2107, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "18", topic: "geometry", difficulty: 'medium',
    q: "Suppose that a line l passes through two points M(2,-1) and N(-1,3). Then the equation of l is",
    options: ["3x+4y-2 = 0", "4x-3y-11 = 0", "3x-4y-10 = 0", "4x+3y-5 = 0"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2108, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "19", topic: "geometry", difficulty: 'medium',
    q: "Which of the following inequalities is correct?",
    options: ["2.51/3 > 2.51/2", "0.6-2 > 0.6-3", "32.1 < 32", "(1 )0.5 < (1 )0.2"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2109, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "20", topic: "geometry", difficulty: 'medium',
    q: "A circle centered at (3,-1) with radius 5 has equation",
    options: ["(x-3)2 +(y+1)2 = 25", "(x+3)2 +(y-1)2 = 25", "(x-3)2 +(y-1)2 = 5", "(x+3)2 +(y+1)2 = 25"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2110, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "21", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following is correct?",
    options: ["tanx = cosx sinx (sinx̸ = 0)", "cotx = sinx cosx (cosx̸ = 0)", "1+tan2x = cos2 x", "1+tan2x = sin2 x"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2111, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "22", topic: "sequences", difficulty: 'medium',
    q: "In an arithmetic sequence {an}, if a1 = 4 and common difference d = 5, then a7 =",
    options: ["29", "34", "39", "44"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2112, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "23", topic: "geometry", difficulty: 'medium',
    q: "If a > b, then which of the following is correct?",
    options: ["a2 < b2", "|a| > |b|", "a3 > b3", "|a| < |b|"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2113, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "24", topic: "geometry", difficulty: 'medium',
    q: "Which of the following is the equation of a circle with center (-1,4) and radius 6?",
    options: ["(x-1)2 +(y+4)2 = 36", "(x+1)2 +(y-4)2 = 6", "(x+1)2 +(y-4)2 = 36", "(x-1)2 +(y+4)2 = 6"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2114, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "25", topic: "functions", difficulty: 'medium',
    q: "If an exponential function y = ax is monotonic decreasing on R, then the range of a is",
    options: ["a > 1", "0 < a < 1", "a > 0", "a < 0"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2115, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "26", topic: "trigonometry", difficulty: 'medium',
    q: "If sinα = 1 3, then cos2α =",
    options: ["7", "-7", "8", "-8"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2116, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "27", topic: "geometry", difficulty: 'medium',
    q: "If three lines 2x + y = 5, x -3y = 6 and ax + 4y + 1 = 0 intersect at one point, then a =",
    options: ["-1", "2", "1", "-2"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2117, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "28", topic: "geometry", difficulty: 'medium',
    q: "Let mx2 -ny2 = 1 be a hyperbola. Then m,n satisfy",
    options: ["mn < 0", "mn = 0", "mn < 1", "mn > 0"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2118, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "29", topic: "geometry", difficulty: 'medium',
    q: "Let a = lg2 and b = lg125. Then 3a+b =",
    options: ["2", "3", "5", "10"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2119, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "30", topic: "trigonometry", difficulty: 'medium',
    q: "The distance between the points P(1,-2) and Q(5,1) is",
    options: ["5", "√", "√", "√"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2120, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "31", topic: "functions", difficulty: 'medium',
    q: "The minimum positive period of the function f(x) = -2cos(2x+π/3) is",
    options: ["π", "2π", "π", "π"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2121, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "32", topic: "geometry", difficulty: 'medium',
    q: "The equation of the directrix of the parabola y = 1/12x2 is",
    options: ["y = 3", "x = 3", "x = -3", "y = -3"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2122, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "33", topic: "geometry", difficulty: 'medium',
    q: "The line that is parallel to 4x+5y-3 = 0 is",
    options: ["5x-4y+2 = 0", "4x-5y+1 = 0", "4x+5y+7 = 0", "5x+4y-3 = 0"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2123, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "34", topic: "numbers", difficulty: 'medium',
    q: "Suppose that cosα = 3 4, α ∈ (3π 2 ,2π ) . Then the value of sin(α/2) is",
    options: ["√", "√", "√", "1"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2124, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "35", topic: "trigonometry", difficulty: 'medium',
    q: "Let α,β be acute angles. Then which of the following is incorrect?",
    options: ["sin(α +β) < sinα +sinβ", "cos(α -β) < cos(α +β)", "sin(α -β) < sin(α +β)", "cosα cosβ > cos(α +β)"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2125, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "36", topic: "functions", difficulty: 'medium',
    q: "The range of the function f(x) = 3-|x| is",
    options: ["(0, 2/3]", "[0,+∞)", "(-∞, 2/3]", "(-∞,0)∪[2 3,+∞)"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2126, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "37", topic: "geometry", difficulty: 'medium',
    q: "The equation of the directrix of the parabola y2 = -6x is",
    options: ["x = -3", "y = -3", "y = 3", "x = 3"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2127, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "38", topic: "trigonometry", difficulty: 'medium',
    q: "If cosα = 3/5 and -π 2 < α < 0, then tan(α/2) =",
    options: ["1", "√", "-1", "- √"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2128, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "39", topic: "trigonometry", difficulty: 'medium',
    q: "If cosα = 1 4, then sin (π 2 +α ) =",
    options: ["1", "-1", "√", "- √"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2129, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "40", topic: "functions", difficulty: 'medium',
    q: "Which of the following descriptions about the function f(x) = tanx is correct?",
    options: ["Its graph is symmetric about the y-axis.", "It is a periodic function with minimum positive period 2π.", "It is monotonic decreasing on (0,π/2).", "It is an odd function."],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2130, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "42", topic: "numbers", difficulty: 'medium',
    q: "Let f(x) = log2(4x-2). Then the solution set of f(x) ≥3 is",
    options: ["{x | x ≥4}", "{x | x ≥5/2}", "{x | x > 5/2}", "{x | x > 4}"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2131, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "43", topic: "geometry", difficulty: 'medium',
    q: "Suppose that an ellipse has foci on the y-axis, its minor axis length is 8, and the focal length is 6. The equation of the ellipse is",
    options: ["x2/25 + y2/16 = 1", "x2/9 + y2/16 = 1", "x2/16 + y2/25 = 1", "x2/16 + y2/9 = 1"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2132, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "44", topic: "geometry", difficulty: 'medium',
    q: "Let⃗a = (2,-1) and⃗b = (1,3). Then 3⃗a-⃗b =",
    options: ["(5,-6)", "(5,0)", "(1,-6)", "(1,0)"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2133, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "45", topic: "geometry", difficulty: 'medium',
    q: "Suppose that a straight line l is perpendicular to line l1 : 2x+y-3 = 0, and passes through the intersection of l2 : x+2y-4 = 0 and l3 : 2x-y+2 = 0. The equation of l is",
    options: ["x+2y-4 = 0", "2x-y+3 = 0", "x-2y-4 = 0", "x-2y+4 = 0"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2134, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "46", topic: "geometry", difficulty: 'medium',
    q: "Suppose that z1 and z2 are the two roots of the equation z2- √2z+1 = 0. Let an = (zn 1 -zn 2)2. Then a4 =",
    options: ["-4", "4", "0", "-16"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2135, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "47", topic: "sequences", difficulty: 'medium',
    q: "Suppose that an = 2n +3n, n ≥1. Let Sn be the sum of the first n terms of the sequence. Then Sn =",
    options: ["2n+1 -1-3n(n+1)", "2n+1-2 -n(n+1)", "2n -3n", "2n+1 -2+ 3n(n+1)"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2136, source: "Mock Exam 4 на английском", sourceName: "Mock Exam 4 на английском", num: "48", topic: "statistics", difficulty: 'medium',
    q: "A bag contains four balls identical in size and shape: two red balls (labelled 1, 2), one blue ball (labelled 2), and one green ball (labelled 1). Two balls are drawn randomly without replacement. The probability that the balls have different colours, and the probability that at least one of the two balls is labelled 2 are respectively",
    options: ["5 6, 5", "2 3, 5", "5 6, 2", "2 3, 2 № Ответ № Ответ № Ответ № Ответ C D B D A A A C C B C A A D D D B A B D C D A B B D D C A A D A C C C D C B A C B C B D A C D A"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2137, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "1", topic: "numbers", difficulty: 'medium',
    q: "Which of the following statements is correct?",
    options: ["√5 ∈Q", "√5 ∈Z", "√5 ∈N∗", "√5 ∈R"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2138, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "2", topic: "numbers", difficulty: 'medium',
    q: "Let A = { x | x-3 x+5 ≥0 and B = {x | (x+2)(x-7) ≥0} be two sets. Then A∩B =",
    options: ["{x | x ∈(-5;7]}", "{x | x ∈(-∞;-5]∪[7;+∞)}", "{x | x ∈(-∞;-5)∪[7;+∞)}", "{x | x ∈[-2;3]}"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2139, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "3", topic: "sequences", difficulty: 'medium',
    q: "Let {an} be an arithmetic sequence and a3 +a11 = 16. Then a7 equals",
    options: ["8", "7", "6", "9"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2140, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "4", topic: "numbers", difficulty: 'medium',
    q: "The solution set of the inequality (x+2)(x-3)2 > 0 is",
    options: ["{x | x > -2}", "{x | x < -2 or x > 3}", "{x | x > 3}", "{x | x > -2,x̸ = 3}"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2141, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "5", topic: "functions", difficulty: 'medium',
    q: "The domain of the function f(x) = √5-x x2-9 is",
    options: ["(-∞,5]", "(-∞,-3)∪(-3,3)∪(3,5]", "(-∞,5)", "(-∞,-3)∩(-3,3)∩(3,5]"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2142, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "6", topic: "trigonometry", difficulty: 'medium',
    q: "In the rectangular coordinate system, the point symmetric to P(4,-7) with respect to the origin is",
    options: ["(-4,7)", "(4,7)", "(-4,-7)", "(4,-7)"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2143, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "7", topic: "trigonometry", difficulty: 'medium',
    q: "The value of cos(17π/6) is",
    options: ["√", "-1", "1", "- √"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2144, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "8", topic: "functions", difficulty: 'medium',
    q: "The function f(x) = 5/x is",
    options: ["neither odd nor even", "even", "odd", "both odd and even"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2145, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "9", topic: "algebra", difficulty: 'medium',
    q: "Which of the following intervals is an interval of increase of y = -sinx?",
    options: ["[π/2,3π/2]", "[0,π/2]", "[π,2π]", "[-π/2,π/2]"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2146, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "10", topic: "functions", difficulty: 'medium',
    q: "The inverse of the function y = 1+ x-2 is",
    options: ["y = x+1 x-2", "y = x-1/2x+1", "y = 2x-1 x+1", "y = 2x+1 x-1"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2147, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "11", topic: "geometry", difficulty: 'medium',
    q: "If three lines ax + 3y + 5 = 0, 2x + y = 3 and x -2y = 4 intersect at one point, then a =",
    options: ["0", "-1", "1", "2"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2148, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "12", topic: "numbers", difficulty: 'medium',
    q: "The solution set of the rational inequality x2-5x+6 x-2 ≥0 is",
    options: ["[2,+∞)", "(2,3]", "[3,+∞)", "(-∞,3]"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2149, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "13", topic: "sequences", difficulty: 'medium',
    q: "Given the arithmetic sequence {an}, the sum of the first n terms is Sn. If a3 +a9 = 12, then S11 =",
    options: ["66", "60", "55", "72"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2150, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "14", topic: "trigonometry", difficulty: 'medium',
    q: "If the angle of inclination of a straight line l is 120◦, then the slope of l is",
    options: ["√", "√", "- √", "- √"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2151, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "15", topic: "sequences", difficulty: 'medium',
    q: "The general term of the sequence 1 3, 3 5, 5 7, 7 9,... is",
    options: ["an = 2n-1/2n", "an = 2n-1/2n+1", "an = 2n 2n+1", "an = 2n+1/2n-1"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2152, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "17", topic: "sequences", difficulty: 'medium',
    q: "In a geometric sequence {an}, if a1 = 3 and a4 = 81, then a3 is",
    options: ["27", "18", "9", "54"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2153, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "18", topic: "geometry", difficulty: 'medium',
    q: "Let A(1,2) and B(a,-2) be two points, and |AB| = 5. Then the value of a is",
    options: ["±3", "±5", "2 or -4", "4 or -2"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2154, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "19", topic: "trigonometry", difficulty: 'medium',
    q: "Find the equation of the line passing through point P(-1,4) with slope k = -3.",
    options: ["3x-y+7 = 0", "3x+y-1 = 0", "x+3y-11 = 0", "x-3y+13 = 0"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2155, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "20", topic: "geometry", difficulty: 'medium',
    q: "The center of the circle x2 +y2 +8x-2y+10 = 0 is",
    options: ["(4,-1)", "(4,1)", "(-4,1)", "(-4,-1)"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2156, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "22", topic: "sequences", difficulty: 'medium',
    q: "For the geometric sequence {an}, if a2 = 5 and a5 = 135, then the common ratio q equals",
    options: ["2", "5", "4", "3"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2157, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "23", topic: "geometry", difficulty: 'medium',
    q: "If a circle passes through the point A(1,0), and has the center at (1,3), then the equation of the circle is",
    options: ["(x-1)2 +(y-3)2 = 3", "(x-1)2 +(y-3)2 = 9", "(x+1)2 +(y+3)2 = 9", "(x+1)2 +(y-3)2 = 9"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2158, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "24", topic: "geometry", difficulty: 'medium',
    q: "Given that m > n > 0, which of the following inequalities is always true?",
    options: ["m > 1 n", "m n < 1", "m2 > n2", "m-n < 0"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2159, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "25", topic: "functions", difficulty: 'medium',
    q: "About the exponential function y = ax (a > 0,a̸ = 1), which of the following statements is correct?",
    options: ["The graph passes through the point (0,1)", "The range is R", "The graph passes through the point (1,0)", "The domain is (0,+∞)"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2160, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "27", topic: "trigonometry", difficulty: 'medium',
    q: "The equation of the line passing through (1,-1) and (3,2) is",
    options: ["2x-3y-5 = 0", "3x-2y-5 = 0", "3x+2y-1 = 0", "2x+3y+1 = 0"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2161, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "28", topic: "geometry", difficulty: 'medium',
    q: "The equation of a hyperbola whose foci lie on the x-axis is",
    options: ["x2/5 + y2/4 = 1", "y2/4 -x2/5 = 1", "x2/4 -y2/5 = 1", "x2/4 + y2/5 = 1"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2162, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "29", topic: "sequences", difficulty: 'medium',
    q: "Given the geometric sequence {an} with common ratio q̸ = 1, if a1 = 2 and 3a1,2a2,a3 form an arithmetic sequence, then an =",
    options: ["2×3n-1", "2×2n-1", "3n", "2×(-3)n-1"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2163, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "30", topic: "functions", difficulty: 'medium',
    q: "Compute 2log5/3-log5/18 log5/2+log5/4 .",
    options: ["1", "1", "-1", "-1"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2164, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "31", topic: "functions", difficulty: 'medium',
    q: "The maximum value of the function y = √3sinx+cosx is",
    options: ["1", "2", "√", "4"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2165, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "32", topic: "geometry", difficulty: 'medium',
    q: "The focus of the parabola x2 = 2y is",
    options: ["(1 2,0 )", "(1 8,0 )", "(0, 1 )", "(0, 1 )"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2166, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "33", topic: "geometry", difficulty: 'medium',
    q: "Given two straight lines l1 : ax+(a+2)y+1 = 0 and l2 : 3x+ay-2 = 0. If l1 ⊥l2, then the value of a is",
    options: ["0 or -5", "0 or 5", "1 or -1", "2 or -2"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2167, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "34", topic: "numbers", difficulty: 'medium',
    q: "Suppose that cosα = 1 2, α ∈ (0, π ) , then the value of sin(α/2) is",
    options: ["√", "1", "√", "1"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2168, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "35", topic: "trigonometry", difficulty: 'medium',
    q: "cos 5π 12 cos π 12 +sin 5π 12 sin π 12 =",
    options: ["0", "1", "√", "√"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2169, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "36", topic: "geometry", difficulty: 'medium',
    q: "Which of the following inequalities is correct?",
    options: ["(0.85)4/3 < (0.72)4/3", "(3.2)4 < (3.0)4", "(1.8)-5/3 < (1.5)-5/3", "(0.9)-3 > (0.7)-3"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2170, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "38", topic: "numbers", difficulty: 'medium',
    q: "Let sinα = 12 13, and α ∈ (π 2,π ) . Then cos(α/2) =",
    options: ["-3 √", "3 √", "-2 √", "2 √"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2171, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "39", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following equations is correct?",
    options: ["sin(π +α) = sinα", "tan(π -α) = -tanα", "cos(π +α) = cosα", "sin (π 2 +α ) = sinα"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2172, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "40", topic: "functions", difficulty: 'medium',
    q: "The smallest positive period T of the function y = 4sin (3x-π ) is",
    options: ["3π", "π", "2π", "6π"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2173, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "41", topic: "geometry", difficulty: 'medium',
    q: "The hyperbola x2/6 -y2/2 = 1 has the same foci as the ellipse x2 m + y2/4 = 1. The value of m is",
    options: ["12", "11", "10", "13"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2174, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "42", topic: "geometry", difficulty: 'medium',
    q: "The directrix equation of the parabola y2 = -16x is",
    options: ["y = -4", "x = -4", "y = 4", "x = 4"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2175, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "43", topic: "functions", difficulty: 'medium',
    q: "The domain of the function f(x) = p log2(x-3) is",
    options: ["(3,+∞)", "[3,+∞)", "(4,+∞)", "[4,+∞)"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2176, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "44", topic: "geometry", difficulty: 'medium',
    q: "The coordinates of the midpoint M of segment AB are given A(1,2) and B(3,6). Then the coordinates of the vector -→ AM are",
    options: ["(2,1)", "(-1,-2)", "(1,2)", "(-2,-1)"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2177, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "45", topic: "geometry", difficulty: 'medium',
    q: "Suppose that a straight line l is perpendicular to another line l1 : 2x-y+ 3 = 0, and passes through the intersection of l2 : x+y = 0 and l3 : x-y = 2. The equation of l is",
    options: ["x+2y+1 = 0", "x-2y-3 = 0", "2x-y+3 = 0", "2x+y-1 = 0"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2178, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "46", topic: "geometry", difficulty: 'medium',
    q: "If a complex number z satisfies the equation z 1-i = 2+i, then z =",
    options: ["3+i", "1+3i", "1-3i", "3-i"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2179, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "47", topic: "sequences", difficulty: 'medium',
    q: "For the arithmetic sequence {an} with sum of the first n terms Sn = n2 +2n, its general term is",
    options: ["an = 2n+1", "an = 2n-1", "an = n+2", "an = 2n"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2180, source: "Mock Exam 5 на английском", sourceName: "Mock Exam 5 на английском", num: "48", topic: "statistics", difficulty: 'medium',
    q: "A bag contains 10 balls: 6 red and 4 white. If 3 balls are randomly selected from the bag, the probability that at most 2 red balls are among them is",
    options: ["1", "1", "2", "5 № Ответ № Ответ № Ответ № Ответ D A A A C D D D A B B B D C C C B A A A A D D D D B B D C C C C A A A A D D D D B B B A C C C D"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2181, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "1", topic: "numbers", difficulty: 'medium',
    q: "Let A = {x | -3 < x ≤5} be a set. Which of the following statements is correct?",
    options: ["-4 ∈A", "5 ∈A", "-3 ∈A", "4 /∈A"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2182, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "2", topic: "numbers", difficulty: 'medium',
    q: "Let A = {x | -3 ≤x ≤1} and B = {x | x > -1} be two sets. Then A∪B =",
    options: ["{x | -3 ≤x < -1}", "{x | x > -1}", "{x | x ≥-3}", "{x | x ≤1}"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2183, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "3", topic: "numbers", difficulty: 'medium',
    q: "The solution set of the inequality x2 -2x-8 > 0 is",
    options: ["{x | x < -2 or x > 4}", "{x | -2 < x < 4}", "{x | x > 4}", "{x | x < -2}"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2184, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "4", topic: "functions", difficulty: 'medium',
    q: "The domain of the function f(x) = lnx+√2-x is",
    options: ["{x | x ≤2}", "{x | x > 0}", "{x | 0 < x ≤2}", "{x | x ≥2}"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2185, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "5", topic: "trigonometry", difficulty: 'medium',
    q: "If a = 4, ab > 0, then the point (b,a) belongs to",
    options: ["the first quadrant", "the fourth quadrant", "the second quadrant", "the third quadrant"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2186, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "6", topic: "sequences", difficulty: 'medium',
    q: "If -2,a,10 is an arithmetic sequence, then a =",
    options: ["4", "6", "5", "8"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2187, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "7", topic: "trigonometry", difficulty: 'medium',
    q: "Suppose that an angle α = 60◦. Which of the following statements is incorrect?",
    options: ["sinα = √", "cosα = 1", "sinα = 1", "tanα = √"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2188, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "8", topic: "functions", difficulty: 'medium',
    q: "Over its domain, the function f(x) = ln(x4) is",
    options: ["even", "odd", "neither odd nor even", "uncertain about its parity"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2189, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "9", topic: "numbers", difficulty: 'medium',
    q: "The inverse function of y = 3x-4, x ∈R is",
    options: ["y = x-4", "y = x-3", "y = x+4", "y = x+3"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2190, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "10", topic: "functions", difficulty: 'medium',
    q: "The function f(x) = sinx is monotonic increasing over",
    options: ["[π/2,3π/2]", "[0,π]", "(-∞,+∞)", "[-π/2,π/2]"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2191, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "11", topic: "trigonometry", difficulty: 'medium',
    q: "The angle of inclination of the line x- √3y+2 = 0 is",
    options: ["120◦", "60◦", "30◦", "150◦"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2192, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "12", topic: "numbers", difficulty: 'medium',
    q: "The solution set of the inequality x-2 x+3 ≤1 is",
    options: ["(-3,+∞)", "(-∞,-3)∪[2,+∞)", "(-∞,-3)", "(-∞,2]"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2193, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "14", topic: "geometry", difficulty: 'medium',
    q: "If the straight line l passes through the points A(-2,3) and B(4,1), then the slope of l is",
    options: ["-1", "-3", "1", "3"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2194, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "15", topic: "sequences", difficulty: 'medium',
    q: "In an arithmetic sequence {an}, the first term a1 = 2 and the common difference d = 4. Then a15 =",
    options: ["58", "62", "60", "56"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2195, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "16", topic: "trigonometry", difficulty: 'medium',
    q: "If a point P(2,y) lies on the terminal side of an angle α and tanα = 3, then y =",
    options: ["2", "3", "6", "1"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2196, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "17", topic: "geometry", difficulty: 'medium',
    q: "Let A(-3,-2) and B(a,1) be two points, and |AB| = 5. Then the value of a is",
    options: ["-5 or 3", "-1 or 7", "-3 or 1", "-7 or 1"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2197, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "18", topic: "trigonometry", difficulty: 'medium',
    q: "A straight line has an angle of inclination of 60◦and passes through the point (0,3). The equation of the line is",
    options: ["y = √3x+3", "y = √3x+3", "y = √3x-3", "y = - √3x+3"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2198, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "19", topic: "geometry", difficulty: 'medium',
    q: "Which of the following inequalities is correct?",
    options: ["32.5 > 33", "2.1-2 > 1.2-2", "3.12.3 > 2.12.3", "0.8-0.2 > 0.8-0.4"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2199, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "20", topic: "geometry", difficulty: 'medium',
    q: "A circle has centre (-4,3) and radius 5. The equation of the circle is",
    options: ["(x-4)2 +(y+3)2 = 5", "(x-4)2 +(y+3)2 = 25", "(x+4)2 +(y-3)2 = 5", "(x+4)2 +(y-3)2 = 25"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2200, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "21", topic: "trigonometry", difficulty: 'medium',
    q: "Given that sinα = 4 5, and the angle α belongs to the second quadrant, then which of the following statements is correct?",
    options: ["cosα = -3", "cosα = 3", "tanα = 4", "tanα = -3"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2201, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "22", topic: "sequences", difficulty: 'medium',
    q: "The first three terms of a geometric progression are 2,-6,18. Its general term is",
    options: ["an = -2·3n-1", "an = 2·3n-1", "an = 2·(-3)n-1", "an = 2·(-3)n"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2202, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "23", topic: "geometry", difficulty: 'medium',
    q: "The equation of a circle is x2 + y2 -6x + 4y -12 = 0. The radius of the circle is",
    options: ["1", "5", "√", "25"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2203, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "24", topic: "geometry", difficulty: 'medium',
    q: "If a > b, which of the following is always true?",
    options: ["|a| < |b|", "|a| > |b|", "a2 > b2", "a3 > b3"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2204, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "25", topic: "functions", difficulty: 'medium',
    q: "If an exponential function y = ax is monotonic increasing on R, then the range of a is",
    options: ["a > 1", "0 < a < 1", "a < 0 or a > 1", "a > 0"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2205, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "27", topic: "geometry", difficulty: 'medium',
    q: "If the three lines 4x +3y = 10, 2x -y = 10 and kx +2y-4 = 0 intersect at one point, then k =",
    options: ["-1", "-2", "1", "2"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2206, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "28", topic: "geometry", difficulty: 'medium',
    q: "If the eccentricity of the hyperbola x2 a2 -y2/12 = 1 (a > 0) is e = 2, then a =",
    options: ["2", "1", "√", "4"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2207, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "29", topic: "sequences", difficulty: 'medium',
    q: "The general term of the sequence -1 3, 1 9,-1 27, 1 81,... is an =",
    options: ["(-1)n-1/3n", "(-1)n 3n", "3n", "(-1)n 3n+1"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2208, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "30", topic: "functions", difficulty: 'medium',
    q: "log1627/log43 =",
    options: ["3", "2", "3", "4"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2209, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "31", topic: "functions", difficulty: 'medium',
    q: "The minimum positive period of the function f(x) = 2sin(3x+π/6) is",
    options: ["π", "π", "3π", "2π"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2210, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "32", topic: "geometry", difficulty: 'medium',
    q: "If the parabola y = ax2 passes through the point (-2,8), then a =",
    options: ["-2", "2", "1", "-1"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2211, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "33", topic: "geometry", difficulty: 'medium',
    q: "Given two straight lines l1 : ax+(a-2)y+3 = 0 and l2 : (a+1)x+2y-1 = 0. If l1 ⊥l2, then a =",
    options: ["0 or 1", "-1 or 4", "1 or -4", "4 or -1"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2212, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "34", topic: "numbers", difficulty: 'medium',
    q: "Suppose that cosα = -1 3, α ∈ (π 2,π ) . Then the value of sin(α/2) is",
    options: ["√", "√", "√", "√"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2213, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "35", topic: "trigonometry", difficulty: 'medium',
    q: "It is known that sin π 4 = √2 , sin π 3 = √2 . Then sin 7π 12 =",
    options: ["√6+ √", "√6- √", "√2- √", "1+ √"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2214, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "36", topic: "functions", difficulty: 'medium',
    q: "If the function y = f(x) has domain (-2,3), then the domain of the function y = f(x2 -1) is",
    options: ["(- √3, √3)", "(-2,2)", "(- √3,0)∪(0, √3)", "(-2,3)"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2215, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "37", topic: "numbers", difficulty: 'medium',
    q: "If cosα = -5/13 and α ∈ (π, 3π ) , then tan(α/2) =",
    options: ["3", "-2", "2", "-3"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2216, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "38", topic: "trigonometry", difficulty: 'medium',
    q: "If sinα = 2 3, then cos (π 2 +α ) =",
    options: ["- √", "2", "-2", "√"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2217, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "39", topic: "geometry", difficulty: 'medium',
    q: "The equation of the directrix of the parabola y2 = 4x is",
    options: ["x = 1", "x = -1", "x = -2", "x = 2"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2218, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "40", topic: "geometry", difficulty: 'medium',
    q: "Suppose that the foci of the ellipse x2/9 + y2/5 = 1 are F1 and F2, and a point P lies on the ellipse. Then |PF1|+|PF2| =",
    options: ["4", "8", "6", "2 √"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2219, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "41", topic: "sequences", difficulty: 'medium',
    q: "A sequence {an} satisfies a1 = 1 and an = 1+ an-1 for n ≥2. Then a4 =",
    options: ["1", "1", "1", "1"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2220, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "42", topic: "functions", difficulty: 'medium',
    q: "The domain of the function y = ln|x+2| is",
    options: ["(-∞,-2)∪(-2,+∞)", "(-∞,-3)∪(-3,-2)∪(-2,-1)∪(-1,+∞)", "(-∞,-3)∪(-3,-2)∪(-2,+∞)", "(-∞,-1)∪(-1,+∞)"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2221, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "43", topic: "geometry", difficulty: 'medium',
    q: "Suppose that the major axis of an ellipse is 8, the two foci are (2,0) and (-2,0). The equation of the ellipse is",
    options: ["x2/16 + y2/4 = 1", "x2/12 + y2/16 = 1", "x2/16 + y2/12 = 1", "x2/4 + y2/16 = 1"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2222, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "44", topic: "geometry", difficulty: 'medium',
    q: "Given vectors⃗a = (1,-2) and⃗b = (-3,1), then 2⃗a-⃗b =",
    options: ["(-1,3)", "(-5,5)", "(1,-3)", "(5,-5)"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2223, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "45", topic: "geometry", difficulty: 'medium',
    q: "If line l is perpendicular to line l1 : 3x+y-2 = 0 and passes through the intersection of lines l2 : x + 2y -1 = 0 and l3 : 2x -y + 3 = 0, then the equation of l is",
    options: ["3x-y+5 = 0", "x-3y+4 = 0", "x+3y-2 = 0", "3x+y+2 = 0"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2224, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "46", topic: "geometry", difficulty: 'medium',
    q: "Suppose that z1 and z2 are the two roots of the equation z2 -4z+5 = 0. Let an = (zn 1 -zn 2)2. Then a2 =",
    options: ["-32", "64", "-64", "32"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2225, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "47", topic: "sequences", difficulty: 'medium',
    q: "Suppose that the sum of the first n terms of a geometric sequence {an} is Sn, and 3Sn = 4an+1 -4 for n = 1,2,.... Then Sn =",
    options: ["3 h(4 )n -1 i", "4 h(4 )n -1 i", "3 h(7 )n -1 i", "4 h(7 )n -1 i"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2226, source: "Mock Exam 6 на английском", sourceName: "Mock Exam 6 на английском", num: "48", topic: "statistics", difficulty: 'medium',
    q: "A survey about favourite running apps was conducted among 200 high-school students and 80 college students. The results are shown in the table. App A App B App C App D High school College One person is randomly selected from each group. The probability that their favourite apps are different is",
    options: ["37", "119", "149", "№ Ответ № Ответ № Ответ № Ответ B D A D C A C C A A D B C C A C A D B D A B C B C C D C A D B D C A C B D C D C C B A D A D B B"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2227, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "1", topic: "numbers", difficulty: 'medium',
    q: "If the set A = {x | x2 = 4}, then which of the following representations is correct?",
    options: ["A = {2}", "2 ⊆A", "{2} ⊆A", "A = -2"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2228, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "2", topic: "numbers", difficulty: 'medium',
    q: "If the sets A = {2,3,4}, B = {3,4,...,2026}, then A∪B =",
    options: ["{3,4,...,2026}", "{2,...,2026}", "{2,3,4}", "{3,4}"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2229, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "3", topic: "numbers", difficulty: 'medium',
    q: "The solution set of the quadratic inequality -2(x-5)(x+3) < 0 is",
    options: ["(-3,5)", "(-∞,-3)∪(5,+∞)", "[-3,5]", "(-∞,-3]∪[5,+∞)"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2230, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "4", topic: "functions", difficulty: 'medium',
    q: "The domain of the function y = x-2 + x+3 + -x-4 is",
    options: ["(-∞,-4)∪(-4,-3)∪(-3,2)∪(2,+∞)", "(-∞,-3)∪(-3,2)∪(2,+∞)", "(-∞,-4)∪(-4,+∞)", "(-∞,-4)∪(-4,-3)∪(-3,+∞)"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2231, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "5", topic: "trigonometry", difficulty: 'medium',
    q: "If point P(x,y) lies in the third quadrant, then point Q(-2x,3y) lies in",
    options: ["the third quadrant", "the fourth quadrant", "the second quadrant", "the first quadrant"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2232, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "6", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following results is correct?",
    options: ["sin [π ] = 0", "sin [π ] = - √", "tan [π ] = 1", "cos(π) = -1"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2233, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "7", topic: "functions", difficulty: 'medium',
    q: "Which of the following statements about the even function y = f(x) is incorrect?",
    options: ["The graph of the function is symmetric about the y-axis.", "In the domain of the function, f(-x) = f(x).", "The domain of the function is symmetric about the origin.", "In the domain of the function, f(-x) = -f(x)."],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2234, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "8", topic: "numbers", difficulty: 'medium',
    q: "The inverse function of y = 3x, x ∈[-2,2] is",
    options: ["y = 3x, x ∈[-2,2]", "y = x 3, x ∈[-6,6]", "y = x", "y = x 3, x ∈[-2,2]"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2235, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "9", topic: "functions", difficulty: 'medium',
    q: "Which of the following functions is monotonically increasing on its entire domain?",
    options: ["y = 3x", "y = sinx", "y = 5-x", "y = x2 +1"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2236, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "10", topic: "numbers", difficulty: 'medium',
    q: "The solution set of the rational inequality - 3-x ≤0 is",
    options: ["(-∞,3)", "(3,+∞)", "(-∞,3]", "[3,+∞)"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2237, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "11", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following points lies in the fourth quadrant?",
    options: ["(2,3)", "(2,-3)", "(-2,-3)", "(-2,3)"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2238, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "12", topic: "sequences", difficulty: 'medium',
    q: "Given that a, b, and c form a geometric sequence and satisfy ac = 144, then b =",
    options: ["144", "±12", "-12", "12"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2239, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "13", topic: "trigonometry", difficulty: 'medium',
    q: "If a line passes through the points (0,0) and (1, √3), then the angle of inclination of the line is",
    options: ["30◦", "45◦", "135◦", "60◦"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2240, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "14", topic: "trigonometry", difficulty: 'medium',
    q: "If point P(3,4) lies on the terminal side of angle α, then sinα =",
    options: ["3", "4", "3", "4"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2241, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "15", topic: "trigonometry", difficulty: 'medium',
    q: "The slope of the line passing through points A(-2,1) and B(1,4) is",
    options: ["1", "3", "1", "-1"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2242, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "16", topic: "sequences", difficulty: 'medium',
    q: "Given that {an} is an arithmetic sequence, with a1 = 2 and d = 7, then a7 =",
    options: ["44", "42", "49", "51"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2243, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "17", topic: "trigonometry", difficulty: 'medium',
    q: "The distance from point P(a,b) to point Q(a+2,b-3) is",
    options: ["√", "5", "√", "q (2a+3)2 +(2b-3)2"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2244, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "18", topic: "trigonometry", difficulty: 'medium',
    q: "The equation of the line passing through the origin with slope -1 is",
    options: ["y = -x+1", "y = x+1", "y = -x", "y = x-1"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2245, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "19", topic: "geometry", difficulty: 'medium',
    q: "The equation of the circle centered at (-3,4) with radius 4 is",
    options: ["(x-4)2 +(y-3)2 = 4", "(x+3)2 +(y-4)2 = 16", "(x-3)2 +(y-4)2 = 4", "(x-3)2 +(y-4)2 = 16"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2246, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "20", topic: "trigonometry", difficulty: 'medium',
    q: "If sin2α = 1 4, then tanα =",
    options: ["√", "- √", "± √", "1"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2247, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "21", topic: "sequences", difficulty: 'medium',
    q: "Given that the general term of the geometric sequence {an} is an = 3·(-1)n+1, then",
    options: ["The sum of the first 10 terms is 6.", "The first term is a1 = -3.", "The 99th term is a99 = -3.", "The common ratio is q = -1."],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2248, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "22", topic: "numbers", difficulty: 'medium',
    q: "Given that a > b and c ∈R, then",
    options: ["|a| > |b|", "a·c2 > b·c2", "a4 > b4", "a-c > b-c"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2249, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "23", topic: "functions", difficulty: 'medium',
    q: "Which of the following statements about the function y = x3 is correct?",
    options: ["The function is monotonically increasing only on (0,+∞).", "The graph is symmetric about the origin.", "The graph is symmetric about the y-axis.", "The function is monotonically decreasing on its domain."],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2250, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "24", topic: "sequences", difficulty: 'medium',
    q: "If the sequence {an} is arithmetic, with a1 = 2, a2 = 5, then a6 =",
    options: ["19", "20", "17", "18"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2251, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "25", topic: "numbers", difficulty: 'medium',
    q: "If sin2α = 3 7, α ∈ [π 2,π ] , then cos2α =",
    options: ["-1", "1", "-1", "1"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2252, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "26", topic: "trigonometry", difficulty: 'medium',
    q: "Given line l1 : y = x+2 and line l2 passing through A(2,0) and B(0,2), the intersection point of l1 and l2 is",
    options: ["(1,3)", "(-1,1)", "(0,2)", "(-2,0)"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2253, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "27", topic: "geometry", difficulty: 'medium',
    q: "If a circle passes through point A(0,0) and has centre (0,3), then the equation of the circle is",
    options: ["x2 +(y-3)2 = 9", "(x-3)2 +y2 = 3", "(x-3)2 +(y-3)2 = 9", "(x-3)2 +y2 = 9"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2254, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "28", topic: "geometry", difficulty: 'medium',
    q: "The foci of the hyperbola x2/9 -y2/16 = 1 are",
    options: ["(0,±5)", "(±5,0)", "(±25,0)", "(0,±25)"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2255, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "29", topic: "functions", difficulty: 'medium',
    q: "log79 log493 +log71 =",
    options: ["0", "1", "2", "4"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2256, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "30", topic: "sequences", difficulty: 'medium',
    q: "If the sequence is 1 3,-1 9, 1 27,..., then the general term an =",
    options: ["(-1)n 3n", "1/3n", "(-1)n-1/3n", "3n-1"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2257, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "31", topic: "functions", difficulty: 'medium',
    q: "Which of the following statements about the function y = sinx is correct?",
    options: ["The function is monotonically decreasing on [0,π].", "sin [π ] = sinπ", "The graph is symmetric about the y-axis.", "The function has infinitely many zeros."],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2258, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "32", topic: "geometry", difficulty: 'medium',
    q: "Which of the following statements about the parabola y = x2/8 is correct?",
    options: ["The directrix is y = 2.", "The focus is (0,2).", "The axis of symmetry is y = 0.", "The parabola passes through (4,-2)."],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2259, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "33", topic: "geometry", difficulty: 'medium',
    q: "Which of the following statements about the three lines l1 : x+y+1 = 0, l2 : x-y = 0, l3 : 2x-y+4 = 0 is correct?",
    options: ["l1 is perpendicular to l3.", "l1 is parallel to l2.", "l1 is perpendicular to l2.", "l1 is parallel to l3."],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2260, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "34", topic: "trigonometry", difficulty: 'medium',
    q: "Given that tan [π ] = 1 and tan [π ] = √3, then tan [ π ] =",
    options: ["1- √1+ √", "√3-1", "2+ √", "2- √"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2261, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "35", topic: "functions", difficulty: 'medium',
    q: "The domain of the function y = √x+4 x+3 -2log5(12-x) is",
    options: ["[-4,-3)∪(-3,12)", "(-4,12)", "(-3,12)", "[-4,12]"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2262, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "36", topic: "numbers", difficulty: 'medium',
    q: "If α ∈ [π 2,π ] and cosα = -4 5, then sin [α ] =",
    options: ["±3 √", "3 √", "√", "± √"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2263, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "37", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following reduction formulas is correct?",
    options: ["sin [π 2 -α ] = -cosα", "tan(π -α) = tanα", "cos(2π +α) = cosα", "sin(π -α) = -sinα"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2264, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "38", topic: "numbers", difficulty: 'medium',
    q: "Given that cosα = -1/2 and α ∈ [π 2,π ] , the value of sin [α ] is",
    options: ["√", "1", "1", "√"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2265, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "39", topic: "functions", difficulty: 'medium',
    q: "Which of the following statements about the function y = tan(-3x) is correct?",
    options: ["The function is monotonically increasing on [ -π 6, π ] .", "The fundamental period is π 3.", "The function is bounded on its domain.", "The domain is R."],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2266, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "40", topic: "trigonometry", difficulty: 'medium',
    q: "If the centre of ellipse C is at the origin, its foci are on the x-axis, the focal distance is 6, and the eccentricity is 3 5, then the equation of C is",
    options: ["x2/9 + y2/16 = 1", "x2/25 + y2/9 = 1", "x2/16 + y2/25 = 1", "x2/25 + y2/16 = 1"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2267, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "41", topic: "sequences", difficulty: 'medium',
    q: "If the sum of the first n terms of the sequence {an} is Sn = n2 + 2n, then the general term an =",
    options: ["2n-1", "2n+1", "2n", "2n+2"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2268, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "42", topic: "functions", difficulty: 'medium',
    q: "Which of the following statements about logarithmic functions is correct?",
    options: ["If logax > logbx, then a < b.", "log42 = log24", "If logax < logax2 (0 < a < 1), then 0 < x < 1.", "log25 < log37"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2269, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "43", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following statements about the ellipse x2 a2 + y2 b2 = 1 (a > b > 0) is correct?",
    options: ["The eccentricity is e = √a2 -b2 a .", "The centre of the ellipse is (a,b).", "The sum of distances from any point on the ellipse to the two foci is 2b.", "The foci of the ellipse lie on the y-axis."],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2270, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "44", topic: "numbers", difficulty: 'medium',
    q: "Given that plane vectors⃗a,⃗b,⃗c satisfy |⃗a| = 2, |⃗b| = 2,⃗a·⃗b = -2, and⃗ c = λ⃗a+(1-λ)⃗b (λ ∈R), the minimum value of |⃗c| is",
    options: ["2", "0", "1", "1"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2271, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "45", topic: "sequences", difficulty: 'medium',
    q: "Let the sum of the first n terms of a geometric sequence {an} be Sn, and 3Sn = 4an+1 -4 (n = 1,2,...), then Sn =",
    options: ["(7 )n -4", "4 ((4 )n -1 )", "(7 )n -1", "4 ((7 )n -1 )"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2272, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "46", topic: "geometry", difficulty: 'medium',
    q: "If z = -2+i, where i is the imaginary unit, then z+2 z+3 + z+3 z+2 =",
    options: ["3+i", "3-i", "-1", "1"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2273, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "47", topic: "geometry", difficulty: 'medium',
    q: "Given that {an} satisfies a1 = 1 3, an+1 = an 1+3an , let bn = 1 an , then Sn = b1 +b2 +···+bn =",
    options: ["3n(n+1)", "3n2", "n(3n-1)", "n(3n+1)"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2274, source: "Mock Exam 7 на английском", sourceName: "Mock Exam 7 на английском", num: "48", topic: "statistics", difficulty: 'medium',
    q: "There are n white balls with distinct labels and n red balls with distinct labels. From these, n balls are randomly selected (in order). Let P(n) be the probability that the colours of the selected balls alternate. Which of the following relations is correct?",
    options: ["P(5) > P(3) > P(7)", "P(7) > P(5) > P(3)", "P(3) > P(7) > P(5)", "P(3) > P(5) > P(7) № Ответ № Ответ № Ответ № Ответ C D D C B B C A B C A B A A B D B C D B D C C C D B D A B C B C A D C D A D D B B B A A B C B D"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2275, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "1", topic: "numbers", difficulty: 'medium',
    q: "If the set A = {x | x2-9 = 0}, then which of the following representations is correct? ( )",
    options: ["A = {-3,3}", "A = -3", "3 ⊆A", "A = {3}"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2276, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "2", topic: "numbers", difficulty: 'medium',
    q: "If the sets A = {1,3,5,7}, B = {4,5,6...,2026}, then A∩B = ( )",
    options: ["{1,3,5,7}", "{5,7}", "{4,5,...,2026}", "{1,3,...,2026}"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2277, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "3", topic: "numbers", difficulty: 'medium',
    q: "The solution set of the quadratic inequality 2(x+3)(x-5) < 0 is ( )",
    options: ["(5,+∞)", "(-∞,-3)∪(5,+∞)", "(-3,5)", "(-∞,5)∪(-3,+∞)"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2278, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "4", topic: "functions", difficulty: 'medium',
    q: "The domain of the function y = x-3 + 4-x + -x-6 is ( )",
    options: ["{-6,3,4}", "[-6,4]", "(-∞,3)∪(3,4)∪(4,+∞)", "(-∞,-6)∪(-6,3)∪(3,4)∪(4,+∞)"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2279, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "5", topic: "trigonometry", difficulty: 'medium',
    q: "If point P(x,y) lies in the second quadrant, then point Q(2x,-3y) lies in ( )",
    options: ["the third quadrant", "the fourth quadrant", "the second quadrant", "the first quadrant"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2280, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "6", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following results is correct? ( )",
    options: ["cos [π ] = 1", "tan [π ] = 1", "sinπ = 1", "sin [π ] = √"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2281, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "7", topic: "functions", difficulty: 'medium',
    q: "Which of the following statements about the odd function y = f(x) is correct? ( )",
    options: ["The domain of the function is symmetric about the origin", "The graph of the function is symmetric about the y-axis", "In the domain of the function, f(-x) = f(x)", "The function is even"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2282, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "8", topic: "numbers", difficulty: 'medium',
    q: "The inverse function of y = 4x, x ∈[-3,5] is ( )",
    options: ["y = x 4, x ∈[-3,5]", "y = x 4, x ∈[-1,1]", "y = 4x, x ∈[-12,20]", "y = x 4, x ∈[-12,20]"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2283, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "9", topic: "functions", difficulty: 'medium',
    q: "Which of the following functions is monotonically decreasing? ( )",
    options: ["y = (1 )x", "y = -x2 +1", "y = 100x", "y = cosx"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2284, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "10", topic: "numbers", difficulty: 'medium',
    q: "The solution set of the rational inequality 4-x -3 ≤0 is ( )",
    options: ["(4,+∞)", "(-∞,4]", "[0,4]", "(-∞,4)"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2285, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "11", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following points lies in the second quadrant? ( )",
    options: ["(-2,-3)", "(2,3)", "(-2,3)", "(2,-3)"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2286, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "12", topic: "sequences", difficulty: 'medium',
    q: "Given that a, b, and c form a geometric sequence and satisfy ac = 64, then b = ( )",
    options: ["8", "64", "±64", "±8"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2287, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "13", topic: "trigonometry", difficulty: 'medium',
    q: "If a line passes through the points (-2,1) and (0,3), then the angle of inclination of the line is ( )",
    options: ["45◦", "135◦", "60◦", "30◦"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2288, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "14", topic: "trigonometry", difficulty: 'medium',
    q: "If point P(2,3) lies on the terminal side of angle α, then sinα = ( )",
    options: ["√", "3 √", "2 √", "3"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2289, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "15", topic: "trigonometry", difficulty: 'medium',
    q: "The slope of the line passing through points A(-2,4) and B(3,-1) is ( )",
    options: ["1", "-5", "-1", "5"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2290, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "16", topic: "sequences", difficulty: 'medium',
    q: "Given that {an} is an arithmetic sequence, with a1 = -5 and d = 4, then a12 = ( )",
    options: ["43", "35", "31", "39"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2291, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "17", topic: "trigonometry", difficulty: 'medium',
    q: "The distance from point P(a,b) to point Q(a-2,b+2) is ( )",
    options: ["2 √", "2", "√", "4"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2292, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "18", topic: "trigonometry", difficulty: 'medium',
    q: "The equation of the line passing through the origin with slope -4 is ( )",
    options: ["y = x-4", "y = -4x", "y = 4x", "y = -4x+4"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2293, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "19", topic: "geometry", difficulty: 'medium',
    q: "The equation of the circle centered at (3,-2) with radius 4 is ( )",
    options: ["(x+3)2 +(y-2)2 = 16", "(x-3)2 +(y+2)2 = 4", "(x-3)2 +(y+2)2 = 16", "(x+3)2 +(y-2)2 = 4"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2294, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "20", topic: "trigonometry", difficulty: 'medium',
    q: "If cos2α = 1 2, then tanα = ( )",
    options: ["1", "2", "1", "±1"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2295, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "21", topic: "sequences", difficulty: 'medium',
    q: "Given that the general term of the geometric sequence {an} is an = -4·1n+1, then ( )",
    options: ["The sum of the first 10 terms is -40", "The common ratio of the sequence is q = -4", "The first term of the sequence is a1 = 4", "The 100th term of the sequence is a100 = 4"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2296, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "22", topic: "numbers", difficulty: 'medium',
    q: "Given that a < b and c ∈R, then ( )",
    options: ["1 a < 1 b", "a+c < b+c", "a2 > b2", "ac > bc"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2297, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "23", topic: "functions", difficulty: 'medium',
    q: "Which of the following statements about the function y = x2 is incorrect? ( )",
    options: ["The graph of the function is symmetric about the y-axis", "The function is even", "The graph of the function is symmetric about the origin", "The function has a minimum at x = 0"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2298, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "24", topic: "sequences", difficulty: 'medium',
    q: "If the sequence {an} is an arithmetic sequence, and a1 = 2, a3 = 8, then a8 = ( )",
    options: ["20", "26", "17", "23"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2299, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "25", topic: "trigonometry", difficulty: 'medium',
    q: "If sin2α = 1 9, then cos2α = ( )",
    options: ["7", "-7", "1", "-1"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2300, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "26", topic: "trigonometry", difficulty: 'medium',
    q: "Given line l1 : y = 2x+1 and line l2 passing through A(2,0) and B(0,2), the intersection point of l1 and l2 is ( )",
    options: ["(1,3)", "(1 3, 5 )", "(5 3, 1 )", "(0,1)"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2301, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "27", topic: "geometry", difficulty: 'medium',
    q: "If a circle passes through point A(3,3) and has center (3,1), then the equation of the circle is ( )",
    options: ["(x-3)2 +y2 = 4", "(x-3)2 +(y-1)2 = 2", "(x-3)2 +(y-1)2 = 4", "x2 +(y-1)2 = 4"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2302, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "28", topic: "geometry", difficulty: 'medium',
    q: "The foci of the hyperbola x2/25 -y2 144 = 1 are ( )",
    options: ["(0,±13)", "(±5,0)", "(0,±5)", "(±13,0)"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2303, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "29", topic: "functions", difficulty: 'medium',
    q: "log327 log93 +log21 = ( )",
    options: ["6", "3", "0", "4"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2304, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "30", topic: "sequences", difficulty: 'medium',
    q: "If the sequence {an} is 1, 1 4, 1 16,..., then the general term an = ( )",
    options: ["(1 )n-1", "(1 )n-1", "4-n", "2-n"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2305, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "31", topic: "functions", difficulty: 'medium',
    q: "Which of the following statements about the function y = cosx is incorrect? ( )",
    options: ["The graph of the function is symmetric about the y-axis", "The function has infinitely many zeros", "cosπ = cos2π", "The maximum value is 1"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2306, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "32", topic: "geometry", difficulty: 'medium',
    q: "Which of the following statements about the parabola y2 = 4x is correct? ( )",
    options: ["The axis of symmetry is x = 0", "The focus is (0,1)", "The parabola passes through the point (4,2)", "The directrix is x = -1"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2307, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "33", topic: "geometry", difficulty: 'medium',
    q: "Which of the following statements about the three lines l1 : x+2y+1 = 0, l2 : x-y = 0, l3 : 2x-y+8 = 0 is correct? ( )",
    options: ["l1 is perpendicular to l3", "l1 is parallel to l3", "l1 is parallel to l2", "l1 is perpendicular to l2"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2308, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "34", topic: "trigonometry", difficulty: 'medium',
    q: "Given that tan [π ] = 1 and tan [π ] = √3 , then tan (5π ) = ( )",
    options: ["2- √", "2+ √", "√3-1", "√3+1"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2309, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "35", topic: "functions", difficulty: 'medium',
    q: "The domain of the function y = √x-3 x+4 +2log4x is ( )",
    options: ["(0,3)∪(3,+∞)", "(-4,0)∪(0,+∞)", "[3,+∞)", "[3,4)∪(4,+∞)"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2310, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "36", topic: "numbers", difficulty: 'medium',
    q: "If α ∈ {3π 2 ,2π } and cosα = 4 5, then sin [α ] = ( )",
    options: ["- √", "3 √", "-3 √", "√"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2311, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "37", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following expressions about reduction formulas is correct? ( )",
    options: ["sin(π -α) = sinα", "cos(π +α) = cosα", "tan(π -α) = tanα", "sin [π 2 +α ] = -cosα"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2312, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "38", topic: "numbers", difficulty: 'medium',
    q: "Given that cosα = -1/3 and α ∈ [π 2,π ] , the value of sin [α ] is ( )",
    options: ["- √", "√", "√", "- √"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2313, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "39", topic: "functions", difficulty: 'medium',
    q: "Which of the following statements about the function y = tan(2x) is correct? ( )",
    options: ["The domain of the function is R", "The function is bounded on its domain", "The fundamental period of the function is π", "The fundamental period of the function is π"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2314, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "40", topic: "trigonometry", difficulty: 'medium',
    q: "If the center of ellipse C is at the origin, its foci are on the y-axis, the focal distance is 4, and the eccentricity is 1 2, then the equation of C is ( )",
    options: ["x2/16 + y2/12 = 1", "x2/9 + y2/25 = 1", "x2/25 + y2/9 = 1", "x2/12 + y2/16 = 1"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2315, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "41", topic: "sequences", difficulty: 'medium',
    q: "If the sum of the first n terms of the sequence {an} is Sn = n3+2n2+3n, then the general term an = ( )",
    options: ["3n2 +n+2", "3n2 -n+1", "n2 +n+1", "3n2 +2n+1"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2316, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "42", topic: "functions", difficulty: 'medium',
    q: "Which of the following statements about logarithmic functions is correct? ( )",
    options: ["log23 < log35", "If logax > logax2 (a > 1), then 0 < x < 1", "log10010 = log101", "If logax > logbx, then a > b"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2317, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "43", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following statements about the ellipse x2 b2 + y2 a2 = 1 (a > b > 0) is correct? ( )",
    options: ["The foci of the ellipse lie on the x-axis", "The eccentricity of the ellipse is e = b a", "The foci of the ellipse lie on the y-axis", "The sum of the distances from any point on the ellipse to the two foci is equal to 2b"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2318, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "44", topic: "numbers", difficulty: 'medium',
    q: "Given that plane vectors⃗a,⃗b,⃗c satisfy |⃗a| = 1, |⃗b| = 2,⃗a ·⃗b = 0 and⃗ c = λ⃗a+(1-λ)⃗b (λ ∈R), the minimum value of |⃗c| is ( )",
    options: ["1", "1", "√", "2 √"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2319, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "45", topic: "sequences", difficulty: 'medium',
    q: "Let the sum of the first n terms of a geometric sequence {an} be Sn, and 3Sn = 2an+1 -2 (n = 1,2,...), then Sn = ( )",
    options: ["2 (5 )n -2", "3 (2 )n -3", "3 (5 )n -3", "2 (2 )n -2"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2320, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "46", topic: "geometry", difficulty: 'medium',
    q: "If z = 3+i, where i is the imaginary unit, then z-1 z-2 + z-2 z-1 = ( )",
    options: ["3/2 + 1/2i", "21/10 -3/10i", "2", "3/2 -1/2i"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2321, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "47", topic: "geometry", difficulty: 'medium',
    q: "Given that {an} satisfies a1 = 1 4, an+1 = an 1+4an , let bn = 1 an , then Sn = b1 +···+bn = ( )",
    options: ["n(n+1)", "n2", "2n(n+1)", "n2"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2322, source: "Mock Exam 8 на английском", sourceName: "Mock Exam 8 на английском", num: "48", topic: "statistics", difficulty: 'medium',
    q: "There are n white balls with distinct labels and n red balls with distinct labels. From these, n balls are randomly selected. Let P(n) be the probability that the colors of the selected balls alternate. The alternating colors means that the colors of the n selected balls are: the 1st ball is white, the 2nd is red, the 3rd is white, the 4th is red, and so on; or the 1st ball is red, the 2nd is white, the 3rd is red, the 4th is white, and so on. Which of the following relations is correct? ( )",
    options: ["P(5) > P(2) > P(6)", "P(6) > P(2) > P(5)", "P(2) > P(6) > P(5)", "P(2) > P(5) > P(6) Ответы № Ответы № Ответы № Ответы № Ответы A A A A B B B B C C C C D D D D A A A A B B B B A C C C D D D D A A A A B B B B C C C C D D D D"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2323, source: "Mock Exam 9 на английском", sourceName: "Mock Exam 9 на английском", num: "1", topic: "numbers", difficulty: 'medium',
    q: "Let Z be the set of integers, Q the set of rational numbers, and R the set of real numbers. Which of the following is correct? ( )",
    options: ["Z ⊆R", "R ⊆Q", "Q ⊆Z", "R ⊆Z"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2324, source: "Mock Exam 9 на английском", sourceName: "Mock Exam 9 на английском", num: "2", topic: "geometry", difficulty: 'medium',
    q: "Let U = {2, 4, 6, 8} and A = {2, 6}. Then the complement of A in U is ∁UA = ( )",
    options: ["{2, 6}", "{2, 4, 6, 8}", "{4, 8}", "{8}"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2325, source: "Mock Exam 9 на английском", sourceName: "Mock Exam 9 на английском", num: "3", topic: "numbers", difficulty: 'medium',
    q: "The solution set of the inequality x2 -2x -15 < 0 is ( )",
    options: ["[-3, 5]", "(-3, 5)", "(-5, 3)", "[-5, 3]"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2326, source: "Mock Exam 9 на английском", sourceName: "Mock Exam 9 на английском", num: "4", topic: "functions", difficulty: 'medium',
    q: "The domain of the function f(x) = 3√x + 2 is ( )",
    options: ["(-2, +∞)", "[-2, +∞)", "(-∞, +∞) CSCA Математика Mock Exam 9/4 варианта ответа, 1 из них правильный", "(-∞, -2) ∪(-2, +∞)"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2327, source: "Mock Exam 9 на английском", sourceName: "Mock Exam 9 на английском", num: "5", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following points lies in the second quadrant? ( )",
    options: ["(3, 7)", "(-3, 7)", "(-7, -3)", "(7, -3)"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2328, source: "Mock Exam 9 на английском", sourceName: "Mock Exam 9 на английском", num: "6", topic: "numbers", difficulty: 'medium',
    q: "The solution set of 3x2 -8x -3 ≥0 is ( )",
    options: ["{ x | -1/3 ≤x ≤3 }", "{ x | x ≤-3 or x ≥1 }", "{ x | x ≤-1/3 or x ≥3 }", "{ x | -3 ≤x ≤1 }"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2329, source: "Mock Exam 9 на английском", sourceName: "Mock Exam 9 на английском", num: "8", topic: "functions", difficulty: 'medium',
    q: "Let y = f(x) be an even function defined on R with f(3) = -7. Then f(-3) = ( )",
    options: ["7", "-3", "3", "-7"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2330, source: "Mock Exam 9 на английском", sourceName: "Mock Exam 9 на английском", num: "9", topic: "functions", difficulty: 'medium',
    q: "The inverse function of y = 4x + 7 is ( )",
    options: ["y = x + 7", "y = x -4", "y = x -7", "y = x + 4"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2331, source: "Mock Exam 9 на английском", sourceName: "Mock Exam 9 на английском", num: "10", topic: "functions", difficulty: 'medium',
    q: "Which of the following functions is decreasing on (-∞, +∞)? ( )",
    options: ["y = -3x + 2", "y = -3x2", "y = 2x -7", "y = 2 x"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2332, source: "Mock Exam 9 на английском", sourceName: "Mock Exam 9 на английском", num: "11", topic: "numbers", difficulty: 'medium',
    q: "The solution set of the inequality 3x -1 x + 2 ≤0 is ( )",
    options: ["[ -2, 1 ]", "[ -2, 1 )", "(-∞, -2) ∪ [1 3, +∞ )", "( -2, 1 ]"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2333, source: "Mock Exam 9 на английском", sourceName: "Mock Exam 9 на английском", num: "12", topic: "sequences", difficulty: 'medium',
    q: "In the arithmetic sequence {an}, the arithmetic mean of a4 and a18 is ( )",
    options: ["a10", "a11", "a12", "a14"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2334, source: "Mock Exam 9 на английском", sourceName: "Mock Exam 9 на английском", num: "13", topic: "trigonometry", difficulty: 'medium',
    q: "If the slope of the line l is - √3 , then its angle of inclination is ( )",
    options: ["150◦", "60◦", "120◦", "30◦"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2335, source: "Mock Exam 9 на английском", sourceName: "Mock Exam 9 на английском", num: "14", topic: "trigonometry", difficulty: 'medium',
    q: "The slope of the line passing through the points A(-2, 4) and B(3, 1) is ( )",
    options: ["2, 6, 18, 54", "5, -5, 5, -5", "1, 3, 6, 10", "7, 3, -1, -5"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2336, source: "Mock Exam 9 на английском", sourceName: "Mock Exam 9 на английском", num: "15", topic: "trigonometry", difficulty: 'medium',
    q: "If the point P(- √2, 2) lies on the terminal side of the angle α, then cos α = ( )",
    options: ["0.245", "0.175", "0.1225", "0.0875 Ответы № Ответы A C B D B C A D C A D B № Ответы A C B D A C B D B A D C № Ответы D A B C B A D B C C D D № Ответы C D A B C A C B D A C B"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2337, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "4", topic: "functions", difficulty: 'medium',
    q: "The domain of the function f(x) = x-2 + √5-x is",
    options: ["(-∞,2)∪(2,5)", "(-∞,5]", "[5,+∞)", "(-∞,2)∪(2,5]"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2338, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "5", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following points is in the second quadrant?",
    options: ["(2,-3)", "(-2,3)", "(-2,-3)", "(2,3)"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2339, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "6", topic: "sequences", difficulty: 'medium',
    q: "If {an} is an arithmetic sequence with first term a1 = 3 and common difference d = 4, then a50 =",
    options: ["199", "203", "200", "197"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2340, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "7", topic: "trigonometry", difficulty: 'medium',
    q: "Let α = 3π 4 . Then cosα =",
    options: ["- √", "√", "- √", "√"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2341, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "8", topic: "functions", difficulty: 'medium',
    q: "Which of the following functions is an even function?",
    options: ["y = x3 +x", "y = 2x+1", "y = x2 +2", "y = sinx"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2342, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "9", topic: "functions", difficulty: 'medium',
    q: "Given the function y = 2-x3, its inverse function is",
    options: ["y = 3√x-2", "y = 3√x-2", "y = 2-3√x", "y = 3√2-x"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2343, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "10", topic: "functions", difficulty: 'medium',
    q: "Which of the following functions is increasing on (0,+∞)?",
    options: ["y = -2x", "y = 1 x", "y = x2", "y = 2-x"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2344, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "11", topic: "trigonometry", difficulty: 'medium',
    q: "The slope of the line passing through points A(0,2) and B(3,5) is",
    options: ["1", "2", "3", "-1"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2345, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "12", topic: "numbers", difficulty: 'medium',
    q: "The solution set of the inequality 3x-2 x+1 ≥0 is",
    options: ["(-1, 2/3]", "(-∞,-1)∪[2 3,+∞)", "(-1, 2/3)", "[-1, 2/3]"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2346, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "13", topic: "geometry", difficulty: 'medium',
    q: "Given a = √3+1 and b = √3-1, the geometric mean of a and b is",
    options: ["1", "√", "±1", "± √"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2347, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "14", topic: "trigonometry", difficulty: 'medium',
    q: "The angle of inclination of the line y = √3 x+5 is",
    options: ["60◦", "30◦", "45◦", "120◦"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2348, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "15", topic: "sequences", difficulty: 'medium',
    q: "In an arithmetic sequence, a3 = 5 and a7 = 13. The first term a1 and common difference d are",
    options: ["a1 = 1, d = 2", "a1 = 2, d = 2", "a1 = 1, d = 3", "a1 = 0, d = 2"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2349, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "16", topic: "trigonometry", difficulty: 'medium',
    q: "Given that the terminal side of angle α passes through point M(3,6), then tanα =",
    options: ["-1", "-2", "1", "2"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2350, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "17", topic: "trigonometry", difficulty: 'medium',
    q: "The distance between the points A(0,2) and B(3,6) is",
    options: ["√", "5", "25", "√"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2351, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "18", topic: "trigonometry", difficulty: 'medium',
    q: "The equation of the line passing through the points (1,-1) and (2,1) is",
    options: ["y = 2x-3", "y = 2x+3", "y = x-2", "y = -2x+1"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2352, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "19", topic: "geometry", difficulty: 'medium',
    q: "Which of the following inequalities is correct?",
    options: ["3.20.4 < 2.20.4", "0.8-0.3 > 0.8-0.1", "2.5-1 < 3.5-1", "1.21/2 < 1.11/2"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2353, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "20", topic: "geometry", difficulty: 'medium',
    q: "A circle has centre (-2,1) and radius 4. Its equation is",
    options: ["(x-2)2 +(y+1)2 = 16", "(x+2)2 +(y-1)2 = 16", "(x+2)2 +(y-1)2 = 4", "(x-2)2 +(y+1)2 = 4"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2354, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "22", topic: "sequences", difficulty: 'medium',
    q: "In a geometric sequence, a1 = -3 and a4 = 24. The common ratio q is",
    options: ["1", "2", "-1", "-2"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2355, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "23", topic: "geometry", difficulty: 'medium',
    q: "The equation of a circle is x2 +y2 +4x-6y-3 = 0. Its centre and radius are",
    options: ["(-2,3) and 4", "(2,-3) and 4", "(-2,3) and 2", "(2,-3) and 2"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2356, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "24", topic: "geometry", difficulty: 'medium',
    q: "If a > b, which of the following is always true?",
    options: ["a2 > b2", "|a| > |b|", "a3 > b3", "1 a < 1 b"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2357, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "25", topic: "functions", difficulty: 'medium',
    q: "The following statement about the function y = (1 )x is true:",
    options: ["This function is symmetric with respect to the origin.", "The range is (0,+∞).", "This function is monotonically increasing.", "The graph passes through the point (1,0)."],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2358, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "26", topic: "trigonometry", difficulty: 'medium',
    q: "If cosα = -1 3, then cos2α =",
    options: ["-7", "7", "-2", "2"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2359, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "27", topic: "geometry", difficulty: 'medium',
    q: "The coordinates of the intersection of the lines l1 : 2x -y + 3 = 0 and l2 : x+y-3 = 0 are",
    options: ["(0,3)", "(1,5)", "(2,-1)", "(-1,1)"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2360, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "28", topic: "trigonometry", difficulty: 'medium',
    q: "Given that the equation of a hyperbola is x2/25 -y2/9 = 1, which of the following statements is correct?",
    options: ["The semi-major axis has length 3.", "The semi-minor axis has length 5.", "The eccentricity of the hyperbola is √3 .", "The focal distance is 2 √34."],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2361, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "29", topic: "sequences", difficulty: 'medium',
    q: "The general term of the sequence -1 2, 1 4, -1 8, 16, ... is an =",
    options: ["(-1)n 2n-1", "(-1)n-1/2n", "2n", "(-1)n 2n"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2362, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "30", topic: "functions", difficulty: 'medium',
    q: "Let a = log39, b = log464. Then a+2b =",
    options: ["5", "6", "8", "10"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2363, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "31", topic: "functions", difficulty: 'medium',
    q: "Which of the following statements about the function y = cosx is correct?",
    options: ["It is odd.", "Its period is π.", "It is decreasing on [0,π].", "Its maximum value is 2."],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2364, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "32", topic: "geometry", difficulty: 'medium',
    q: "The equation of the directrix of the parabola y2 = 16x is",
    options: ["x = 4", "x = -4", "y = -4", "y = 4"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2365, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "33", topic: "geometry", difficulty: 'medium',
    q: "Which of the following lines is perpendicular to the line 3x-y+2 = 0?",
    options: ["x+3y-1 = 0", "3x+y-1 = 0", "x-3y+1 = 0", "-3x+y+1 = 0"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2366, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "34", topic: "numbers", difficulty: 'medium',
    q: "Given: cosα = 1 2, α ∈ (3π 2 ,2π ) . Find the value of sin(α/2).",
    options: ["√", "√", "1", "√2- √"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2367, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "35", topic: "numbers", difficulty: 'medium',
    q: "Let cosα = -3/5 and α ∈ (π 2,π ) . Then sin (π 6 +α ) =",
    options: ["4 √3-3", "4-3 √", "4 √3+3", "3 √3-4"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2368, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "36", topic: "functions", difficulty: 'medium',
    q: "Which of the following pairs of functions are equal?",
    options: ["y = x and y = x2 x", "y = √x2 and y = |x|", "y = x+1 and y = x2-1 x-1", "y = lnx2 and y = 2lnx"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2369, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "37", topic: "numbers", difficulty: 'medium',
    q: "Suppose that sinα = -12/13 and α ∈ (π, 3π ) . Then cos(α/2) =",
    options: ["-2 √", "√", "-3 √", "√"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2370, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "38", topic: "trigonometry", difficulty: 'medium',
    q: "Which of the following reduction formulas is correct?",
    options: ["sin(π +α) = sinα", "cos(π +α) = cosα", "tan (3π 2 +α ) = -cotα", "tan (3π 2 +α ) = cotα"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2371, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "39", topic: "functions", difficulty: 'medium',
    q: "The minimum positive period of the function f(x) = 4sin (2x-π ) is",
    options: ["4π", "2π", "π", "π"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2372, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "40", topic: "geometry", difficulty: 'medium',
    q: "The coordinates of the focus of the parabola y2 = -12x are",
    options: ["(3,0)", "(-3,0)", "(0,3)", "(0,-3)"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2373, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "41", topic: "sequences", difficulty: 'medium',
    q: "If a sequence {an} satisfies a1 = 2 and an = 3an-1-1 for n ≥2, then a3 =",
    options: ["14", "5", "17", "8"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2374, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "42", topic: "numbers", difficulty: 'medium',
    q: "The solution set of the inequality log2(x-1) ≥1 is",
    options: ["[1,+∞)", "[3,+∞)", "(1,+∞)", "[2,+∞)"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2375, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "43", topic: "geometry", difficulty: 'medium',
    q: "The following statement about the ellipse x2/9 + y2/25 = 1 is true:",
    options: ["The two foci of this ellipse are (0,±4).", "The two foci of this ellipse are (±4,0).", "The vertices of this ellipse are (0,±3) and (±5,0).", "The lengths of the major and minor axes are 50 and 18, respectively."],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2376, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "44", topic: "geometry", difficulty: 'medium',
    q: "Let a = (1,-2) and b = (-3,4). Then 2a+b =",
    options: ["(-1,0)", "(-5,2)", "(-1,2)", "(5,-8)"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2377, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "45", topic: "geometry", difficulty: 'medium',
    q: "Find the equation of the line that is perpendicular to the line 2x+y-1 = 0 and passes through the intersection point of the lines x + y -2 = 0 and x-y = 0.",
    options: ["x-2y+1 = 0", "x-2y-1 = 0", "2x-y+1 = 0", "2x+y-1 = 0"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2378, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "46", topic: "geometry", difficulty: 'medium',
    q: "On the complex plane, the point representing a complex number z lies on the straight line x + y = 0. If z is a root of the quadratic equation x2 +mx+9 = 0, then m =",
    options: ["±3 √", "± √", "±2 √", "±6"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2379, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "47", topic: "sequences", difficulty: 'medium',
    q: "Let the sum of the first n terms of a sequence {an} be Sn. If Sn = n2 +2n, then a5 =",
    options: ["9", "15", "13", "11"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2380, source: "мини-сборник на англ", sourceName: "мини-сборник на англ", num: "48", topic: "statistics", difficulty: 'medium',
    q: "A bag contains 6 identical balls: 2 red, 2 blue, 1 green, and 1 yellow. Two balls are drawn at random without replacement. The probability that they are of different colors is",
    options: ["1", "1", "2", "5 № Ответ № Ответ № Ответ № Ответ D A A A C D D D A B B B D C C C B A A A A D D D D B B D C C C C A A A A D D D D B B B A C C C D"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2381, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "1", topic: "numbers", difficulty: 'medium',
    q: "Множества. Принадлежность и включение 1.1. Подмножество Let A = {2,4,6,8}, B = {2,6} be two sets. Which of the following statements is correct? ( )",
    options: ["{4} ⊆A", "A = 4", "A = {4}", "4 ⊆A"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2382, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "2", topic: "numbers", difficulty: 'medium',
    q: "Пересечение и объединение множеств 2.1. Пересечение. Двойные неравенства Let M = {x | -5 < x ≤2}, N = {x | -1 ≤x < 6} be two sets. Then M ∩N = ( )",
    options: ["{1,4,6}", "{4,6}", "{1,3,4,5,6}", "{3,5}"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2383, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "3", topic: "numbers", difficulty: 'medium',
    q: "Квадратные неравенства 3.1. Строгое неравенство The solution set of the quadratic inequality x2 -3x-10 > 0 is ( )",
    options: ["[3,4]", "(-∞,3]∪[4,+∞)", "(-∞,3)∪(4,+∞)", "(3,4)"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2384, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "4", topic: "functions", difficulty: 'medium',
    q: "Область определения функции 4.1. Дробно-рациональная функция The domain of the function f(x) = x+1 + x-3 is ( )",
    options: ["(1,+∞)", "(-∞,4]", "(1,4]", "[1,4]"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2385, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "5", topic: "trigonometry", difficulty: 'medium',
    q: "Координаты точки и симметрия 5.1. Знаки координат после преобразования If point P(x,y) lies in the second quadrant, then point Q(-3x,2y) lies in ( )",
    options: ["(-2,5) or (2,5)", "(-5,-2)", "(-2,5) or (-2,-5)", "(5,-2)"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2386, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "6", topic: "trigonometry", difficulty: 'medium',
    q: "Табличные значения тригонометрии 6.1. Угол в радианах Let α = 7π 6 . Then cosα = ( )",
    options: ["2", "1", "1", "3"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2387, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "7", topic: "functions", difficulty: 'medium',
    q: "Чётные и нечётные функции 7.1. Выбор чётной функции Which of the following functions is an even function? ( )",
    options: ["In the domain of the function, f(-x) = -f(x).", "The domain of the function is symmetric about the origin.", "The graph of the function is symmetric about the y-axis.", "In the domain of the function, f(-x) = f(x)."],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2388, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "8", topic: "numbers", difficulty: 'medium',
    q: "Обратная функция 8.1. Линейная функция с ограничением области The inverse function of y = 2x+3, x ∈[-2,1] is ( )",
    options: ["y = x-3/2x+1", "y = 3x-1 x-2", "y = 3x+1 x+2", "y = 3x+1 x-2"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2389, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "9", topic: "numbers", difficulty: 'medium',
    q: "Возрастание и убывание функции 9.1. Выбор убывающей функции Which of the following functions is monotonically decreasing? ( )",
    options: ["When x > 0, the function is an increasing function.", "When x ∈R, the function is an increasing function.", "When x ∈R, the function is a decreasing function.", "When x < 0, the function is an increasing function."],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2390, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "10", topic: "numbers", difficulty: 'medium',
    q: "Дробно-рациональные неравенства 10.1. Строгое неравенство с нулём справа The solution set of the rational inequality 3x+2 x-2 < 0 is ( )",
    options: ["(4,+∞)", "[2,4]", "(-∞,4]", "(-∞,4)"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2391, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "11", topic: "trigonometry", difficulty: 'medium',
    q: "Расположение точки по четвертям 11.1. Знаки двух координат Which of the following points lies in the third quadrant? ( )",
    options: ["(4,3)", "(4,-3)", "(-4,-3)", "(-4,3)"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2392, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "12", topic: "sequences", difficulty: 'medium',
    q: "Среднее арифметическое и геометрическое 12.1. Средний член арифметической прогрессии If -5,b,17 is an arithmetic sequence, then b = ( )",
    options: ["6", "√", "0", "12"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2393, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "13", topic: "trigonometry", difficulty: 'medium',
    q: "Угол наклона прямой 13.1. Угол из общего уравнения The angle of inclination of the line √3x+y-2 = 0 is ( )",
    options: ["30◦", "150◦", "60◦", "120◦"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2394, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "15", topic: "trigonometry", difficulty: 'medium',
    q: "Угловой коэффициент прямой 15.1. Угловой коэффициент по двум точкам The slope of the line passing through points A(-3,4) and B(2,-1) is ( )",
    options: ["2", "-2", "5", "-5"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2395, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "16", topic: "sequences", difficulty: 'medium',
    q: "Члены арифметической и геометрической прогрессий 16.1. Первый член и разность Given that {an} is an arithmetic sequence, with a1 = 4 and d = 3, then a20 = ( )",
    options: ["20", "-20", "-10", "10"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2396, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "17", topic: "trigonometry", difficulty: 'medium',
    q: "Расстояние между точками 17.1. Расстояние по двум координатам The distance from point A(-2,3) to point B(4,-5) is ( )",
    options: ["5", "13", "√", "√"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2397, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "18", topic: "geometry", difficulty: 'medium',
    q: "Уравнение прямой 18.1. Точка и угловой коэффициент If a line l has a slope of -2, and it passes through the point (2,-3), then the equation of l is ( )",
    options: ["y = -x+3", "y = x+3", "y = 2x+6", "y = x+5"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2398, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "19", topic: "geometry", difficulty: 'medium',
    q: "Окружность. Центр и радиус 19.1. Уравнение по центру и радиусу If the center of a circle is at (-2,3) and the radius is 4, then the equation of the circle is ( )",
    options: ["x2 +y2 -4x-2y-11 = 0", "x2 +y2 -4x+2y-11 = 0", "x2 +y2 +4x-2y-11 = 0", "x2 +y2 -4x+2y+11 = 0"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2399, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "20", topic: "trigonometry", difficulty: 'medium',
    q: "Основные тригонометрические тождества 20.1. Тангенс по косинусу острого угла If cosα = 8 17, and 0 < α < π 2 , then tanα = ( )",
    options: ["2", "±2", "±1", "±4"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2400, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "21", topic: "sequences", difficulty: 'medium',
    q: "Прогрессии. Параметры и свойства 21.1. Знаменатель геометрической прогрессии If the sequence {an} is a geometric sequence, and a1 = 81, a4 = -3, then the common ratio is q = ( )",
    options: ["an = 2·3n-1", "an = 3·2n-1", "an = 2+3(n-1)", "an = 2·3n"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2401, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "22", topic: "geometry", difficulty: 'medium',
    q: "Свойства неравенств и сравнение степеней 22.1. Умножение неравенства на отрицательное число Given that a > b and c < 0, which of the following statements is correct? ( )",
    options: ["ab > bc", "a+b > b+c", "a-b > b-c", "a-c < b-c"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2402, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "23", topic: "functions", difficulty: 'medium',
    q: "Показательная и степенная функции 23.1. Основание по монотонности If the exponential function y = ax is monotonic decreasing, then the range of a is ( )",
    options: ["The graph is symmetric about the y-axis.", "The range is [0,+∞).", "The graph is symmetric about the origin.", "The function is monotonically decreasing on R."],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2403, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "24", topic: "sequences", difficulty: 'medium',
    q: "Арифметическая прогрессия. Другие формулировки 24.1. Член по двум известным членам In an arithmetic sequence {an}, if a3 = 7 and a6 = 16, then a10 = ( )",
    options: ["0, 3", "-3, 3", "3, 0", "0, 4"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2404, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "25", topic: "trigonometry", difficulty: 'medium',
    q: "Формулы двойного угла 25.1. Косинус двойного угла по синусу If sinα = 3 5, then cos2α = ( )",
    options: ["-1", "7", "-7", "1"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2405, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "26", topic: "geometry", difficulty: 'medium',
    q: "Пересечение прямых 26.1. Точка пересечения двух прямых The coordinates of the intersection of the lines l1 : y = 3x-4 and l2 : x+y = 8 are ( )",
    options: ["(2,1)", "(3 2, 1 )", "(1,0)", "(1 2, 3 )"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2406, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "27", topic: "geometry", difficulty: 'medium',
    q: "Окружность через заданную точку 27.1. Уравнение по центру и точке If a circle passes through point A(4,2) and has center (1,-2), then the equation of the circle is ( )",
    options: ["(x-3)2 +(y+1)2 = 4", "(x+3)2 +(y-1)2 = 2", "(x+3)2 +(y-1)2 = 4", "(x+3)2 +(y+1)2 = 4"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2407, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "28", topic: "trigonometry", difficulty: 'medium',
    q: "Гипербола 28.1. Фокусы гиперболы The foci of the hyperbola y2/25 -x2 144 = 1 are ( )",
    options: ["The eccentricity of the hyperbola is 5 4.", "The focal distance is 15.", "The semi-minor axis has length 12.", "The semi-major axis has length 9."],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2408, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "29", topic: "functions", difficulty: 'medium',
    q: "Вычисление логарифмов 29.1. Сумма и разность логарифмов The value of log2/48-log2/3+log5/1 is ( )",
    options: ["1", "3", "2", "1000"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2409, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "30", topic: "sequences", difficulty: 'medium',
    q: "Общий член знакопеременной последовательности 30.1. Геометрические знаменатели If the sequence {an} is 1 3,-1 9, 1 27,..., then the general term an = ( )",
    options: ["- (2 )n", "( -2 )n", "( -2 )n-1", "(2 )n"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2410, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "31", topic: "functions", difficulty: 'medium',
    q: "Свойства синуса и косинуса 31.1. Свойства синуса Which of the following statements about the function y = sinx is correct? ( )",
    options: ["-7", "7", "-4", "-1"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2411, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "32", topic: "geometry", difficulty: 'medium',
    q: "Парабола 32.1. Директриса The equation of the directrix of the parabola x2 = -8y is ( )",
    options: ["-3", "-4", "-3", "3"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2412, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "33", topic: "geometry", difficulty: 'medium',
    q: "Параллельность и перпендикулярность прямых 33.1. Выбор перпендикулярной прямой Which of the following straight lines is perpendicular to the line 3x+y-7 = 0? ( )",
    options: ["0 or -1", "0", "1 or -1", "-1"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2413, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "34", topic: "trigonometry", difficulty: 'medium',
    q: "Формулы суммы и разности углов 34.1. Тангенс суммы табличных углов Given that tan π 4 = 1 and tan π 6 = √3 , then tan 5π 12 = ( )",
    options: ["- √6+ √", "√2- √", "√6+ √", "√6- √"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2414, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "35", topic: "functions", difficulty: 'medium',
    q: "Функции. Область определения и равенство 35.1. Совместные ограничения The domain of the function y = √x+2 x-3 +lnx is ( )",
    options: ["y = lnx2 and y = 2lnx", "y = |x-2| and y = √(x-2)2", "y = x+1 and y = x2 -1 x-1", "y = x and y = √x2"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2415, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "36", topic: "trigonometry", difficulty: 'medium',
    q: "Половинный угол. Косинус и тангенс 36.1. Косинус половинного угла If cosα = -1/4 and π 2 < α < π, then cos α 2 = ( )",
    options: ["-4 √", "4 √", "√", "- √"],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2416, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "37", topic: "trigonometry", difficulty: 'medium',
    q: "Формулы приведения 37.1. Формулы приведения с положительным аргументом Which of the following expressions about reduction formulas is correct? ( )",
    options: ["sin(π -α) = -sinα", "tan(-α) = tanα", "cos(-α) = -cosα", "sin(-α) = -sinα"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2417, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "38", topic: "numbers", difficulty: 'medium',
    q: "Половинный угол. Синус и знак результата 38.1. Синус половины тупого угла Given that cosα = -1/2 and α ∈ (π 2 ,π ) , the value of sin α 2 is ( )",
    options: ["-2 √", "- √", "√", "2 √"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2418, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "39", topic: "functions", difficulty: 'medium',
    q: "Свойства тангенса 39.1. Период преобразованного тангенса The minimum positive period of the function y = 3tan(4x-π 5 ) is ( )",
    options: ["Its minimum positive period is π.", "It is bounded on its entire domain.", "It is strictly decreasing on (-π 6 , π 6 ).", "It is strictly increasing on (-π 6 , π 6 )."],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2419, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "40", topic: "trigonometry", difficulty: 'medium',
    q: "Эллипс и парабола 40.1. Фокусы и эксцентриситет If the center of ellipse C is at the origin, its foci are on the y-axis, the focal distance is 6, and the eccentricity is 3 5, then the equation of C is ( )",
    options: ["y = 3", "y = -3", "x = -3", "x = 3"],
    answer: 1, exp: "Правильный ответ: B. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2420, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "42", topic: "numbers", difficulty: 'medium',
    q: "Логарифмическая функция 42.1. Логарифмическое неравенство Let f(x) = log 1/2(3x-2). Then the solution set of f(x) ≥-2 is ( )",
    options: ["The domain of this function is (-∞,+∞).", "For a > 1 it is monotonically decreasing on its entire domain.", "For a > 1 and any x > 0 it holds that loga x > 1.", "For 0 < a < 1 it is monotonically decreasing on its entire domain."],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2421, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "43", topic: "geometry", difficulty: 'medium',
    q: "Эллипс II. Свойства и преобразование параметров 43.1. Свойства эллипса по его уравнению The following statement about the ellipse x2/36 + y2 100 = 1 is true: ( )",
    options: ["x2/18 + y2/34 = 1", "x2/18 + y2/25 = 1", "x2/25 + y2/18 = 1", "x2/72 + y2/79 = 1"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2422, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "44", topic: "geometry", difficulty: 'medium',
    q: "Векторы 44.1. Действия с координатами Given vectors⃗a = (-1,4) and⃗b = (3,-2), then 2⃗a-3⃗b = ( )",
    options: ["B,C,D are on the same line.", "A,B,D are on the same line.", "A,C,D are on the same line.", "A,B,C are on the same line."],
    answer: 2, exp: "Правильный ответ: C. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2423, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "45", topic: "sequences", difficulty: 'medium',
    q: "Геометрическая прогрессия. Суммы. Уравнение прямой 45.1. Связь суммы и следующего члена Let the sum of the first n terms of a geometric sequence {an} be Sn, and Sn = 3an+1 -12 (n = 1,2,...), then Sn = ( )",
    options: ["2x-y+2 = 0", "x-2y+2 = 0", "x+2y-6 = 0", "2x-y-2 = 0"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2424, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "46", topic: "geometry", difficulty: 'medium',
    q: "Комплексные числа 46.1. Линейное уравнение с комплексными коэффициентами If a complex number z satisfies the equation (z-3i)(2-i) = 10, then z = ( )",
    options: ["0", "-16", "16", "-8"],
    answer: 0, exp: "Правильный ответ: A. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
  { id: 2425, source: "Прогноз_на_экзамен_14_ноября_английский", sourceName: "Прогноз_на_экзамен_14_ноября_английский", num: "47", topic: "sequences", difficulty: 'medium',
    q: "Последовательности. Преобразование и суммирование 47.1. Геометрическая прогрессия из связи с суммой If the sum of the first n terms of a sequence {an} is Sn = 3/4an + 1 4, then the general term of {an} is an = ( )",
    options: ["3(2n -1)-n(n+1)", "3(2n -1)-2n", "3(2n+1 -1)-n(n+1)", "3(2n +1)-n(n+1)"],
    answer: 3, exp: "Правильный ответ: D. Подробный разбор задания есть в видео канала CSCA Math Easily (ссылка в исходном PDF); текстовое объяснение добавляется постепенно." },
];

const MOCK_SOURCES = [
  { id: "CSCA_прогноз_mock_на_27_июня_на_английском", name: "CSCA_прогноз_mock_на_27_июня_на_английском", count: 45 },
  { id: "Mock Exam 3 на английском", name: "Mock Exam 3 на английском", count: 45 },
  { id: "Mock Exam 4 на английском", name: "Mock Exam 4 на английском", count: 46 },
  { id: "Mock Exam 5 на английском", name: "Mock Exam 5 на английском", count: 44 },
  { id: "Mock Exam 6 на английском", name: "Mock Exam 6 на английском", count: 46 },
  { id: "Mock Exam 7 на английском", name: "Mock Exam 7 на английском", count: 48 },
  { id: "Mock Exam 8 на английском", name: "Mock Exam 8 на английском", count: 48 },
  { id: "Mock Exam 9 на английском", name: "Mock Exam 9 на английском", count: 14 },
  { id: "мини-сборник на англ", name: "мини-сборник на англ", count: 44 },
  { id: "Прогноз_на_экзамен_14_ноября_английский", name: "Прогноз_на_экзамен_14_ноября_английский", count: 45 },
];
/* ==== formula-archive.js ==== */
/* ============================================================
   CSCA Math Prep — formula archive
   All 27 pages of the user's "формулы__7_.pdf" rendered as images,
   with page titles for quick navigation.
   ============================================================ */

const FORMULA_PAGES = [
  { p: 1,  ru: 'Множества', en: 'Sets' },
  { p: 2,  ru: 'Операции над множествами', en: 'Set operations' },
  { p: 3,  ru: 'Обозначения и переводы', en: 'Notation & terms' },
  { p: 4,  ru: 'Функции', en: 'Functions' },
  { p: 5,  ru: 'Свойства функций и графики', en: 'Function properties & graphs' },
  { p: 6,  ru: 'Обратные функции', en: 'Inverse functions' },
  { p: 7,  ru: 'Функции: таблица', en: 'Functions: table' },
  { p: 8,  ru: 'Элементарные функции', en: 'Elementary functions' },
  { p: 9,  ru: 'Тригонометрия', en: 'Trigonometry' },
  { p: 10, ru: 'Тригонометрические тождества', en: 'Trigonometric identities' },
  { p: 11, ru: 'Формулы сложения и таблица значений', en: 'Addition formulas & values' },
  { p: 12, ru: 'Половинный угол', en: 'Half-angle formulas' },
  { p: 13, ru: 'Геометрия: лексика', en: 'Geometry: vocabulary' },
  { p: 14, ru: 'Геометрия: формулы', en: 'Geometry: formulas' },
  { p: 15, ru: 'Окружность', en: 'Circle' },
  { p: 16, ru: 'Парабола и сокращённое умножение', en: 'Parabola & special products' },
  { p: 17, ru: 'Эллипс', en: 'Ellipse' },
  { p: 18, ru: 'Гипербола', en: 'Hyperbola' },
  { p: 19, ru: 'Гипербола (продолжение)', en: 'Hyperbola (continued)' },
  { p: 20, ru: 'Эксцентриситет', en: 'Eccentricity' },
  { p: 21, ru: 'Конические сечения: формулы', en: 'Conic sections: formulas' },
  { p: 22, ru: 'Средние и последовательности', en: 'Means & sequences' },
  { p: 23, ru: 'Экспонента', en: 'Exponential function' },
  { p: 24, ru: 'Логарифмы', en: 'Logarithms' },
  { p: 25, ru: 'Логарифмы (продолжение)', en: 'Logarithms (continued)' },
  { p: 26, ru: 'Комплексные числа', en: 'Complex numbers' },
  { p: 27, ru: 'Комплексные числа (продолжение)', en: 'Complex numbers (continued)' }
];

/* ==== pdf-pages.js ==== */
/* All PDF pages rendered as images — exact copies of the original files. */
const PDF_DOCS = [
 {
  "id": "d01",
  "name": "CSCA 14 ноября 2026 на английском (2).pdf",
  "count": 12
 },
 {
  "id": "d02",
  "name": "CSCA 14 ноября 2026 на английском.pdf",
  "count": 12
 },
 {
  "id": "d03",
  "name": "CSCA 15 марта 2026 на английском.pdf",
  "count": 12
 },
 {
  "id": "d04",
  "name": "CSCA 25 апреля 2026 на английском.pdf",
  "count": 13
 },
 {
  "id": "d05",
  "name": "CSCA 25 января 2026 на английском.pdf",
  "count": 13
 },
 {
  "id": "d06",
  "name": "CSCA 27 июня 2026 на английском.pdf",
  "count": 12
 },
 {
  "id": "d07",
  "name": "CSCA_прогноз_mock_на_27_июня_на_английском.pdf",
  "count": 13
 },
 {
  "id": "d08",
  "name": "Mock exam 1 (на английском).pdf",
  "count": 9
 },
 {
  "id": "d09",
  "name": "Mock Exam 2 (на английском).pdf",
  "count": 10
 },
 {
  "id": "d10",
  "name": "Mock Exam 3 на английском.pdf",
  "count": 11
 },
 {
  "id": "d11",
  "name": "Mock Exam 4 на английском.pdf",
  "count": 12
 },
 {
  "id": "d12",
  "name": "Mock Exam 5 на английском.pdf",
  "count": 11
 },
 {
  "id": "d13",
  "name": "Mock Exam 6 на английском.pdf",
  "count": 11
 },
 {
  "id": "d14",
  "name": "Mock Exam 7 на английском.pdf",
  "count": 13
 },
 {
  "id": "d15",
  "name": "Mock Exam 8 на английском.pdf",
  "count": 14
 },
 {
  "id": "d16",
  "name": "Mock Exam 9 на английском.pdf",
  "count": 13
 },
 {
  "id": "d17",
  "name": "мини-сборник на англ.pdf",
  "count": 69
 },
 {
  "id": "d18",
  "name": "Прогноз_на_экзамен_14_ноября_английский.pdf",
  "count": 50
 },
 {
  "id": "d19",
  "name": "Тренажер_обратные_функции_9_задание.pdf",
  "count": 22
 },
 {
  "id": "d20",
  "name": "Формулы__7_.pdf",
  "count": 27
 },
  { id: "d21", name: "Mock Exam 10 на английском.pdf", count: 13 },
];

/* ==== question-crops.js ==== */
/* Every exercise and answer key cropped from the original PDFs as images. */
const QUESTION_IMAGES = {
 "CSCA 14 ноября 2026 на английском (2)": {
  "dir": "d01",
  "questions": 48,
  "answers": false
 },
 "CSCA 14 ноября 2026 на английском": {
  "dir": "d02",
  "questions": 48,
  "answers": false
 },
 "CSCA 15 марта 2026 на английском": {
  "dir": "d03",
  "questions": 48,
  "answers": false
 },
 "CSCA 25 апреля 2026 на английском": {
  "dir": "d04",
  "questions": 48,
  "answers": false
 },
 "CSCA 25 января 2026 на английском": {
  "dir": "d05",
  "questions": 48,
  "answers": false
 },
 "CSCA 27 июня 2026 на английском": {
  "dir": "d06",
  "questions": 48,
  "answers": false
 },
 "CSCA_прогноз_mock_на_27_июня_на_английском": {
  "dir": "d07",
  "questions": 48,
  "answers": true
 },
 "Mock exam 1 (на английском)": {
  "dir": "d08",
  "questions": 0,
  "answers": true
 },
 "Mock Exam 2 (на английском)": {
  "dir": "d09",
  "questions": 0,
  "answers": true
 },
 "Mock Exam 3 на английском": {
  "dir": "d10",
  "questions": 48,
  "answers": true
 },
 "Mock Exam 4 на английском": {
  "dir": "d11",
  "questions": 48,
  "answers": true
 },
 "Mock Exam 5 на английском": {
  "dir": "d12",
  "questions": 48,
  "answers": true
 },
 "Mock Exam 6 на английском": {
  "dir": "d13",
  "questions": 48,
  "answers": true
 },
 "Mock Exam 7 на английском": {
  "dir": "d14",
  "questions": 48,
  "answers": true
 },
 "Mock Exam 8 на английском": {
  "dir": "d15",
  "questions": 48,
  "answers": true
 },
 "Mock Exam 9 на английском": {
  "dir": "d16",
  "questions": 48,
  "answers": true
 },
 "мини-сборник на англ": {
  "dir": "d17",
  "questions": 48,
  "answers": true
 },
 "Прогноз_на_экзамен_14_ноября_английский": {
  "dir": "d18",
  "questions": 48,
  "answers": true
 },
 "Тренажер_обратные_функции_9_задание": {
  "dir": "d19",
  "questions": 3,
  "answers": true
 },
 "Формулы__7_": {
  "dir": "d20",
  "questions": 0,
  "answers": false
 },
  "Mock Exam 10 на английском": { dir: "d21", questions: 48, answers: true },
};

/* ==== crop-bank.js ==== */
/* Tests built ONLY from cropped PDF question images. Each file is a separate paper. */
const CROP_BANK = [
  { id: 3001, source: "CSCA 15 марта 2026 на английском", num: 1, answer: 1, image: "question-crops/d03/q-001.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3002, source: "CSCA 15 марта 2026 на английском", num: 2, answer: 0, image: "question-crops/d03/q-002.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3003, source: "CSCA 15 марта 2026 на английском", num: 3, answer: 0, image: "question-crops/d03/q-003.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3004, source: "CSCA 15 марта 2026 на английском", num: 4, answer: 3, image: "question-crops/d03/q-004.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3005, source: "CSCA 15 марта 2026 на английском", num: 5, answer: 2, image: "question-crops/d03/q-005.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3006, source: "CSCA 15 марта 2026 на английском", num: 6, answer: 0, image: "question-crops/d03/q-006.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3007, source: "CSCA 15 марта 2026 на английском", num: 7, answer: 3, image: "question-crops/d03/q-007.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3008, source: "CSCA 15 марта 2026 на английском", num: 8, answer: 3, image: "question-crops/d03/q-008.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3009, source: "CSCA 15 марта 2026 на английском", num: 9, answer: 0, image: "question-crops/d03/q-009.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3010, source: "CSCA 15 марта 2026 на английском", num: 10, answer: 1, image: "question-crops/d03/q-010.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3011, source: "CSCA 15 марта 2026 на английском", num: 11, answer: 2, image: "question-crops/d03/q-011.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3012, source: "CSCA 15 марта 2026 на английском", num: 12, answer: 3, image: "question-crops/d03/q-012.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3013, source: "CSCA 15 марта 2026 на английском", num: 13, answer: 0, image: "question-crops/d03/q-013.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3014, source: "CSCA 15 марта 2026 на английском", num: 14, answer: 0, image: "question-crops/d03/q-014.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3015, source: "CSCA 15 марта 2026 на английском", num: 15, answer: 1, image: "question-crops/d03/q-015.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3016, source: "CSCA 15 марта 2026 на английском", num: 16, answer: 2, image: "question-crops/d03/q-016.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3017, source: "CSCA 15 марта 2026 на английском", num: 17, answer: 3, image: "question-crops/d03/q-017.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3018, source: "CSCA 15 марта 2026 на английском", num: 18, answer: 3, image: "question-crops/d03/q-018.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3019, source: "CSCA 15 марта 2026 на английском", num: 19, answer: 0, image: "question-crops/d03/q-019.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3020, source: "CSCA 15 марта 2026 на английском", num: 20, answer: 1, image: "question-crops/d03/q-020.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3021, source: "CSCA 15 марта 2026 на английском", num: 21, answer: 1, image: "question-crops/d03/q-021.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3022, source: "CSCA 15 марта 2026 на английском", num: 22, answer: 0, image: "question-crops/d03/q-022.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3023, source: "CSCA 15 марта 2026 на английском", num: 23, answer: 0, image: "question-crops/d03/q-023.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3024, source: "CSCA 15 марта 2026 на английском", num: 24, answer: 1, image: "question-crops/d03/q-024.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3025, source: "CSCA 15 марта 2026 на английском", num: 25, answer: 0, image: "question-crops/d03/q-025.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3026, source: "CSCA 15 марта 2026 на английском", num: 26, answer: 1, image: "question-crops/d03/q-026.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3027, source: "CSCA 15 марта 2026 на английском", num: 27, answer: 1, image: "question-crops/d03/q-027.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3028, source: "CSCA 15 марта 2026 на английском", num: 28, answer: 1, image: "question-crops/d03/q-028.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3029, source: "CSCA 15 марта 2026 на английском", num: 29, answer: 3, image: "question-crops/d03/q-029.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3030, source: "CSCA 15 марта 2026 на английском", num: 30, answer: 3, image: "question-crops/d03/q-030.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3031, source: "CSCA 15 марта 2026 на английском", num: 31, answer: 2, image: "question-crops/d03/q-031.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3032, source: "CSCA 15 марта 2026 на английском", num: 32, answer: 2, image: "question-crops/d03/q-032.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3033, source: "CSCA 15 марта 2026 на английском", num: 33, answer: 1, image: "question-crops/d03/q-033.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3034, source: "CSCA 15 марта 2026 на английском", num: 34, answer: 0, image: "question-crops/d03/q-034.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3035, source: "CSCA 15 марта 2026 на английском", num: 35, answer: 3, image: "question-crops/d03/q-035.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3036, source: "CSCA 15 марта 2026 на английском", num: 36, answer: 0, image: "question-crops/d03/q-036.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3037, source: "CSCA 15 марта 2026 на английском", num: 37, answer: 0, image: "question-crops/d03/q-037.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3038, source: "CSCA 15 марта 2026 на английском", num: 38, answer: 2, image: "question-crops/d03/q-038.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3039, source: "CSCA 15 марта 2026 на английском", num: 39, answer: 0, image: "question-crops/d03/q-039.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3040, source: "CSCA 15 марта 2026 на английском", num: 40, answer: 1, image: "question-crops/d03/q-040.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3041, source: "CSCA 15 марта 2026 на английском", num: 41, answer: 0, image: "question-crops/d03/q-041.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3042, source: "CSCA 15 марта 2026 на английском", num: 42, answer: 2, image: "question-crops/d03/q-042.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3043, source: "CSCA 15 марта 2026 на английском", num: 43, answer: 0, image: "question-crops/d03/q-043.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3044, source: "CSCA 15 марта 2026 на английском", num: 44, answer: 0, image: "question-crops/d03/q-044.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3045, source: "CSCA 15 марта 2026 на английском", num: 45, answer: 0, image: "question-crops/d03/q-045.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3046, source: "CSCA 15 марта 2026 на английском", num: 46, answer: 2, image: "question-crops/d03/q-046.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3047, source: "CSCA 15 марта 2026 на английском", num: 47, answer: 3, image: "question-crops/d03/q-047.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3048, source: "CSCA 15 марта 2026 на английском", num: 48, answer: 1, image: "question-crops/d03/q-048.jpg", answerImage: "question-crops/d03/answers.jpg" },
  { id: 3049, source: "CSCA 25 апреля 2026 на английском", num: 1, answer: 3, image: "question-crops/d04/q-001.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3050, source: "CSCA 25 апреля 2026 на английском", num: 2, answer: 2, image: "question-crops/d04/q-002.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3051, source: "CSCA 25 апреля 2026 на английском", num: 3, answer: 2, image: "question-crops/d04/q-003.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3052, source: "CSCA 25 апреля 2026 на английском", num: 4, answer: 1, image: "question-crops/d04/q-004.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3053, source: "CSCA 25 апреля 2026 на английском", num: 5, answer: 1, image: "question-crops/d04/q-005.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3054, source: "CSCA 25 апреля 2026 на английском", num: 6, answer: 1, image: "question-crops/d04/q-006.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3055, source: "CSCA 25 апреля 2026 на английском", num: 7, answer: 0, image: "question-crops/d04/q-007.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3056, source: "CSCA 25 апреля 2026 на английском", num: 8, answer: 3, image: "question-crops/d04/q-008.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3057, source: "CSCA 25 апреля 2026 на английском", num: 9, answer: 3, image: "question-crops/d04/q-009.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3058, source: "CSCA 25 апреля 2026 на английском", num: 10, answer: 3, image: "question-crops/d04/q-010.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3059, source: "CSCA 25 апреля 2026 на английском", num: 11, answer: 0, image: "question-crops/d04/q-011.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3060, source: "CSCA 25 апреля 2026 на английском", num: 12, answer: 1, image: "question-crops/d04/q-012.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3061, source: "CSCA 25 апреля 2026 на английском", num: 13, answer: 2, image: "question-crops/d04/q-013.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3062, source: "CSCA 25 апреля 2026 на английском", num: 14, answer: 3, image: "question-crops/d04/q-014.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3063, source: "CSCA 25 апреля 2026 на английском", num: 15, answer: 0, image: "question-crops/d04/q-015.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3064, source: "CSCA 25 апреля 2026 на английском", num: 16, answer: 3, image: "question-crops/d04/q-016.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3065, source: "CSCA 25 апреля 2026 на английском", num: 17, answer: 2, image: "question-crops/d04/q-017.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3066, source: "CSCA 25 апреля 2026 на английском", num: 18, answer: 1, image: "question-crops/d04/q-018.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3067, source: "CSCA 25 апреля 2026 на английском", num: 19, answer: 0, image: "question-crops/d04/q-019.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3068, source: "CSCA 25 апреля 2026 на английском", num: 20, answer: 3, image: "question-crops/d04/q-020.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3069, source: "CSCA 25 апреля 2026 на английском", num: 21, answer: 3, image: "question-crops/d04/q-021.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3070, source: "CSCA 25 апреля 2026 на английском", num: 22, answer: 0, image: "question-crops/d04/q-022.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3071, source: "CSCA 25 апреля 2026 на английском", num: 23, answer: 1, image: "question-crops/d04/q-023.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3072, source: "CSCA 25 апреля 2026 на английском", num: 24, answer: 0, image: "question-crops/d04/q-024.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3073, source: "CSCA 25 апреля 2026 на английском", num: 25, answer: 1, image: "question-crops/d04/q-025.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3074, source: "CSCA 25 апреля 2026 на английском", num: 26, answer: 1, image: "question-crops/d04/q-026.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3075, source: "CSCA 25 апреля 2026 на английском", num: 27, answer: 1, image: "question-crops/d04/q-027.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3076, source: "CSCA 25 апреля 2026 на английском", num: 28, answer: 3, image: "question-crops/d04/q-028.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3077, source: "CSCA 25 апреля 2026 на английском", num: 29, answer: 1, image: "question-crops/d04/q-029.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3078, source: "CSCA 25 апреля 2026 на английском", num: 30, answer: 1, image: "question-crops/d04/q-030.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3079, source: "CSCA 25 апреля 2026 на английском", num: 31, answer: 1, image: "question-crops/d04/q-031.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3080, source: "CSCA 25 апреля 2026 на английском", num: 32, answer: 1, image: "question-crops/d04/q-032.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3081, source: "CSCA 25 апреля 2026 на английском", num: 33, answer: 1, image: "question-crops/d04/q-033.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3082, source: "CSCA 25 апреля 2026 на английском", num: 34, answer: 2, image: "question-crops/d04/q-034.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3083, source: "CSCA 25 апреля 2026 на английском", num: 35, answer: 3, image: "question-crops/d04/q-035.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3084, source: "CSCA 25 апреля 2026 на английском", num: 36, answer: 2, image: "question-crops/d04/q-036.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3085, source: "CSCA 25 апреля 2026 на английском", num: 37, answer: 2, image: "question-crops/d04/q-037.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3086, source: "CSCA 25 апреля 2026 на английском", num: 38, answer: 1, image: "question-crops/d04/q-038.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3087, source: "CSCA 25 апреля 2026 на английском", num: 39, answer: 0, image: "question-crops/d04/q-039.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3088, source: "CSCA 25 апреля 2026 на английском", num: 40, answer: 2, image: "question-crops/d04/q-040.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3089, source: "CSCA 25 апреля 2026 на английском", num: 41, answer: 0, image: "question-crops/d04/q-041.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3090, source: "CSCA 25 апреля 2026 на английском", num: 42, answer: 0, image: "question-crops/d04/q-042.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3091, source: "CSCA 25 апреля 2026 на английском", num: 43, answer: 0, image: "question-crops/d04/q-043.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3092, source: "CSCA 25 апреля 2026 на английском", num: 44, answer: 1, image: "question-crops/d04/q-044.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3093, source: "CSCA 25 апреля 2026 на английском", num: 45, answer: 0, image: "question-crops/d04/q-045.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3094, source: "CSCA 25 апреля 2026 на английском", num: 46, answer: 0, image: "question-crops/d04/q-046.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3095, source: "CSCA 25 апреля 2026 на английском", num: 47, answer: 1, image: "question-crops/d04/q-047.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3096, source: "CSCA 25 апреля 2026 на английском", num: 48, answer: 0, image: "question-crops/d04/q-048.jpg", answerImage: "question-crops/d04/answers.jpg" },
  { id: 3097, source: "CSCA 25 января 2026 на английском", num: 1, answer: 0, image: "question-crops/d05/q-001.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3098, source: "CSCA 25 января 2026 на английском", num: 2, answer: 2, image: "question-crops/d05/q-002.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3099, source: "CSCA 25 января 2026 на английском", num: 3, answer: 0, image: "question-crops/d05/q-003.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3100, source: "CSCA 25 января 2026 на английском", num: 4, answer: 0, image: "question-crops/d05/q-004.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3101, source: "CSCA 25 января 2026 на английском", num: 5, answer: 2, image: "question-crops/d05/q-005.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3102, source: "CSCA 25 января 2026 на английском", num: 6, answer: 1, image: "question-crops/d05/q-006.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3103, source: "CSCA 25 января 2026 на английском", num: 7, answer: 1, image: "question-crops/d05/q-007.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3104, source: "CSCA 25 января 2026 на английском", num: 8, answer: 3, image: "question-crops/d05/q-008.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3105, source: "CSCA 25 января 2026 на английском", num: 9, answer: 0, image: "question-crops/d05/q-009.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3106, source: "CSCA 25 января 2026 на английском", num: 10, answer: 1, image: "question-crops/d05/q-010.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3107, source: "CSCA 25 января 2026 на английском", num: 11, answer: 1, image: "question-crops/d05/q-011.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3108, source: "CSCA 25 января 2026 на английском", num: 12, answer: 0, image: "question-crops/d05/q-012.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3109, source: "CSCA 25 января 2026 на английском", num: 13, answer: 1, image: "question-crops/d05/q-013.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3110, source: "CSCA 25 января 2026 на английском", num: 14, answer: 2, image: "question-crops/d05/q-014.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3111, source: "CSCA 25 января 2026 на английском", num: 15, answer: 1, image: "question-crops/d05/q-015.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3112, source: "CSCA 25 января 2026 на английском", num: 16, answer: 0, image: "question-crops/d05/q-016.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3113, source: "CSCA 25 января 2026 на английском", num: 17, answer: 1, image: "question-crops/d05/q-017.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3114, source: "CSCA 25 января 2026 на английском", num: 18, answer: 1, image: "question-crops/d05/q-018.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3115, source: "CSCA 25 января 2026 на английском", num: 19, answer: 2, image: "question-crops/d05/q-019.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3116, source: "CSCA 25 января 2026 на английском", num: 20, answer: 1, image: "question-crops/d05/q-020.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3117, source: "CSCA 25 января 2026 на английском", num: 21, answer: 0, image: "question-crops/d05/q-021.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3118, source: "CSCA 25 января 2026 на английском", num: 22, answer: 1, image: "question-crops/d05/q-022.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3119, source: "CSCA 25 января 2026 на английском", num: 23, answer: 2, image: "question-crops/d05/q-023.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3120, source: "CSCA 25 января 2026 на английском", num: 24, answer: 1, image: "question-crops/d05/q-024.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3121, source: "CSCA 25 января 2026 на английском", num: 25, answer: 3, image: "question-crops/d05/q-025.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3122, source: "CSCA 25 января 2026 на английском", num: 26, answer: 0, image: "question-crops/d05/q-026.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3123, source: "CSCA 25 января 2026 на английском", num: 27, answer: 3, image: "question-crops/d05/q-027.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3124, source: "CSCA 25 января 2026 на английском", num: 28, answer: 3, image: "question-crops/d05/q-028.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3125, source: "CSCA 25 января 2026 на английском", num: 29, answer: 1, image: "question-crops/d05/q-029.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3126, source: "CSCA 25 января 2026 на английском", num: 30, answer: 2, image: "question-crops/d05/q-030.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3127, source: "CSCA 25 января 2026 на английском", num: 31, answer: 3, image: "question-crops/d05/q-031.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3128, source: "CSCA 25 января 2026 на английском", num: 32, answer: 3, image: "question-crops/d05/q-032.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3129, source: "CSCA 25 января 2026 на английском", num: 33, answer: 1, image: "question-crops/d05/q-033.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3130, source: "CSCA 25 января 2026 на английском", num: 34, answer: 2, image: "question-crops/d05/q-034.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3131, source: "CSCA 25 января 2026 на английском", num: 35, answer: 1, image: "question-crops/d05/q-035.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3132, source: "CSCA 25 января 2026 на английском", num: 36, answer: 2, image: "question-crops/d05/q-036.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3133, source: "CSCA 25 января 2026 на английском", num: 37, answer: 1, image: "question-crops/d05/q-037.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3134, source: "CSCA 25 января 2026 на английском", num: 38, answer: 3, image: "question-crops/d05/q-038.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3135, source: "CSCA 25 января 2026 на английском", num: 39, answer: 3, image: "question-crops/d05/q-039.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3136, source: "CSCA 25 января 2026 на английском", num: 40, answer: 1, image: "question-crops/d05/q-040.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3137, source: "CSCA 25 января 2026 на английском", num: 41, answer: 3, image: "question-crops/d05/q-041.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3138, source: "CSCA 25 января 2026 на английском", num: 42, answer: 0, image: "question-crops/d05/q-042.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3139, source: "CSCA 25 января 2026 на английском", num: 43, answer: 1, image: "question-crops/d05/q-043.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3140, source: "CSCA 25 января 2026 на английском", num: 44, answer: 1, image: "question-crops/d05/q-044.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3141, source: "CSCA 25 января 2026 на английском", num: 45, answer: 0, image: "question-crops/d05/q-045.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3142, source: "CSCA 25 января 2026 на английском", num: 46, answer: 1, image: "question-crops/d05/q-046.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3143, source: "CSCA 25 января 2026 на английском", num: 47, answer: 2, image: "question-crops/d05/q-047.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3144, source: "CSCA 25 января 2026 на английском", num: 48, answer: 1, image: "question-crops/d05/q-048.jpg", answerImage: "question-crops/d05/answers.jpg" },
  { id: 3145, source: "CSCA 27 июня 2026 на английском", num: 1, answer: 1, image: "question-crops/d06/q-001.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3146, source: "CSCA 27 июня 2026 на английском", num: 2, answer: 0, image: "question-crops/d06/q-002.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3147, source: "CSCA 27 июня 2026 на английском", num: 3, answer: 1, image: "question-crops/d06/q-003.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3148, source: "CSCA 27 июня 2026 на английском", num: 4, answer: 0, image: "question-crops/d06/q-004.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3149, source: "CSCA 27 июня 2026 на английском", num: 5, answer: 2, image: "question-crops/d06/q-005.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3150, source: "CSCA 27 июня 2026 на английском", num: 6, answer: 1, image: "question-crops/d06/q-006.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3151, source: "CSCA 27 июня 2026 на английском", num: 7, answer: 1, image: "question-crops/d06/q-007.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3152, source: "CSCA 27 июня 2026 на английском", num: 8, answer: 2, image: "question-crops/d06/q-008.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3153, source: "CSCA 27 июня 2026 на английском", num: 9, answer: 0, image: "question-crops/d06/q-009.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3154, source: "CSCA 27 июня 2026 на английском", num: 10, answer: 0, image: "question-crops/d06/q-010.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3155, source: "CSCA 27 июня 2026 на английском", num: 11, answer: 0, image: "question-crops/d06/q-011.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3156, source: "CSCA 27 июня 2026 на английском", num: 12, answer: 3, image: "question-crops/d06/q-012.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3157, source: "CSCA 27 июня 2026 на английском", num: 13, answer: 2, image: "question-crops/d06/q-013.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3158, source: "CSCA 27 июня 2026 на английском", num: 14, answer: 3, image: "question-crops/d06/q-014.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3159, source: "CSCA 27 июня 2026 на английском", num: 15, answer: 0, image: "question-crops/d06/q-015.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3160, source: "CSCA 27 июня 2026 на английском", num: 16, answer: 3, image: "question-crops/d06/q-016.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3161, source: "CSCA 27 июня 2026 на английском", num: 17, answer: 2, image: "question-crops/d06/q-017.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3162, source: "CSCA 27 июня 2026 на английском", num: 18, answer: 2, image: "question-crops/d06/q-018.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3163, source: "CSCA 27 июня 2026 на английском", num: 19, answer: 1, image: "question-crops/d06/q-019.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3164, source: "CSCA 27 июня 2026 на английском", num: 20, answer: 1, image: "question-crops/d06/q-020.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3165, source: "CSCA 27 июня 2026 на английском", num: 21, answer: 3, image: "question-crops/d06/q-021.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3166, source: "CSCA 27 июня 2026 на английском", num: 22, answer: 2, image: "question-crops/d06/q-022.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3167, source: "CSCA 27 июня 2026 на английском", num: 23, answer: 2, image: "question-crops/d06/q-023.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3168, source: "CSCA 27 июня 2026 на английском", num: 24, answer: 2, image: "question-crops/d06/q-024.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3169, source: "CSCA 27 июня 2026 на английском", num: 25, answer: 2, image: "question-crops/d06/q-025.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3170, source: "CSCA 27 июня 2026 на английском", num: 26, answer: 2, image: "question-crops/d06/q-026.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3171, source: "CSCA 27 июня 2026 на английском", num: 27, answer: 2, image: "question-crops/d06/q-027.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3172, source: "CSCA 27 июня 2026 на английском", num: 28, answer: 3, image: "question-crops/d06/q-028.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3173, source: "CSCA 27 июня 2026 на английском", num: 29, answer: 0, image: "question-crops/d06/q-029.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3174, source: "CSCA 27 июня 2026 на английском", num: 30, answer: 2, image: "question-crops/d06/q-030.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3175, source: "CSCA 27 июня 2026 на английском", num: 31, answer: 1, image: "question-crops/d06/q-031.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3176, source: "CSCA 27 июня 2026 на английском", num: 32, answer: 3, image: "question-crops/d06/q-032.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3177, source: "CSCA 27 июня 2026 на английском", num: 33, answer: 3, image: "question-crops/d06/q-033.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3178, source: "CSCA 27 июня 2026 на английском", num: 34, answer: 2, image: "question-crops/d06/q-034.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3179, source: "CSCA 27 июня 2026 на английском", num: 35, answer: 2, image: "question-crops/d06/q-035.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3180, source: "CSCA 27 июня 2026 на английском", num: 36, answer: 0, image: "question-crops/d06/q-036.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3181, source: "CSCA 27 июня 2026 на английском", num: 37, answer: 1, image: "question-crops/d06/q-037.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3182, source: "CSCA 27 июня 2026 на английском", num: 38, answer: 3, image: "question-crops/d06/q-038.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3183, source: "CSCA 27 июня 2026 на английском", num: 39, answer: 3, image: "question-crops/d06/q-039.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3184, source: "CSCA 27 июня 2026 на английском", num: 40, answer: 2, image: "question-crops/d06/q-040.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3185, source: "CSCA 27 июня 2026 на английском", num: 41, answer: 0, image: "question-crops/d06/q-041.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3186, source: "CSCA 27 июня 2026 на английском", num: 42, answer: 1, image: "question-crops/d06/q-042.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3187, source: "CSCA 27 июня 2026 на английском", num: 43, answer: 2, image: "question-crops/d06/q-043.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3188, source: "CSCA 27 июня 2026 на английском", num: 44, answer: 0, image: "question-crops/d06/q-044.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3189, source: "CSCA 27 июня 2026 на английском", num: 45, answer: 1, image: "question-crops/d06/q-045.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3190, source: "CSCA 27 июня 2026 на английском", num: 46, answer: 2, image: "question-crops/d06/q-046.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3191, source: "CSCA 27 июня 2026 на английском", num: 47, answer: 0, image: "question-crops/d06/q-047.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3192, source: "CSCA 27 июня 2026 на английском", num: 48, answer: 0, image: "question-crops/d06/q-048.jpg", answerImage: "question-crops/d06/answers.jpg" },
  { id: 3193, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 1, answer: 3, image: "question-crops/d07/q-001.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3194, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 2, answer: 1, image: "question-crops/d07/q-002.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3195, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 3, answer: 0, image: "question-crops/d07/q-003.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3196, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 4, answer: 0, image: "question-crops/d07/q-004.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3197, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 5, answer: 3, image: "question-crops/d07/q-005.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3198, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 6, answer: 0, image: "question-crops/d07/q-006.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3199, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 7, answer: 2, image: "question-crops/d07/q-007.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3200, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 8, answer: 3, image: "question-crops/d07/q-008.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3201, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 9, answer: 0, image: "question-crops/d07/q-009.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3202, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 10, answer: 2, image: "question-crops/d07/q-010.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3203, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 11, answer: 3, image: "question-crops/d07/q-011.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3204, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 12, answer: 3, image: "question-crops/d07/q-012.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3205, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 13, answer: 0, image: "question-crops/d07/q-013.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3206, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 14, answer: 0, image: "question-crops/d07/q-014.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3207, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 15, answer: 2, image: "question-crops/d07/q-015.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3208, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 16, answer: 2, image: "question-crops/d07/q-016.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3209, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 17, answer: 0, image: "question-crops/d07/q-017.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3210, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 18, answer: 1, image: "question-crops/d07/q-018.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3211, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 19, answer: 3, image: "question-crops/d07/q-019.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3212, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 20, answer: 0, image: "question-crops/d07/q-020.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3213, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 21, answer: 0, image: "question-crops/d07/q-021.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3214, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 22, answer: 2, image: "question-crops/d07/q-022.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3215, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 23, answer: 2, image: "question-crops/d07/q-023.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3216, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 24, answer: 0, image: "question-crops/d07/q-024.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3217, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 25, answer: 3, image: "question-crops/d07/q-025.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3218, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 26, answer: 0, image: "question-crops/d07/q-026.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3219, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 27, answer: 1, image: "question-crops/d07/q-027.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3220, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 28, answer: 3, image: "question-crops/d07/q-028.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3221, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 29, answer: 3, image: "question-crops/d07/q-029.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3222, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 30, answer: 2, image: "question-crops/d07/q-030.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3223, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 31, answer: 3, image: "question-crops/d07/q-031.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3224, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 32, answer: 3, image: "question-crops/d07/q-032.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3225, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 33, answer: 1, image: "question-crops/d07/q-033.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3226, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 34, answer: 0, image: "question-crops/d07/q-034.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3227, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 35, answer: 2, image: "question-crops/d07/q-035.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3228, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 36, answer: 1, image: "question-crops/d07/q-036.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3229, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 37, answer: 3, image: "question-crops/d07/q-037.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3230, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 38, answer: 1, image: "question-crops/d07/q-038.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3231, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 39, answer: 3, image: "question-crops/d07/q-039.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3232, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 40, answer: 3, image: "question-crops/d07/q-040.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3233, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 41, answer: 3, image: "question-crops/d07/q-041.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3234, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 42, answer: 2, image: "question-crops/d07/q-042.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3235, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 43, answer: 3, image: "question-crops/d07/q-043.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3236, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 44, answer: 3, image: "question-crops/d07/q-044.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3237, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 45, answer: 1, image: "question-crops/d07/q-045.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3238, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 46, answer: 3, image: "question-crops/d07/q-046.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3239, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 47, answer: 0, image: "question-crops/d07/q-047.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3240, source: "CSCA_прогноз_mock_на_27_июня_на_английском", num: 48, answer: 3, image: "question-crops/d07/q-048.jpg", answerImage: "question-crops/d07/answers.jpg" },
  { id: 3241, source: "Mock Exam 3 на английском", num: 1, answer: 1, image: "question-crops/d10/q-001.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3242, source: "Mock Exam 3 на английском", num: 2, answer: 2, image: "question-crops/d10/q-002.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3243, source: "Mock Exam 3 на английском", num: 3, answer: 1, image: "question-crops/d10/q-003.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3244, source: "Mock Exam 3 на английском", num: 4, answer: 1, image: "question-crops/d10/q-004.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3245, source: "Mock Exam 3 на английском", num: 5, answer: 2, image: "question-crops/d10/q-005.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3246, source: "Mock Exam 3 на английском", num: 6, answer: 0, image: "question-crops/d10/q-006.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3247, source: "Mock Exam 3 на английском", num: 7, answer: 3, image: "question-crops/d10/q-007.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3248, source: "Mock Exam 3 на английском", num: 8, answer: 1, image: "question-crops/d10/q-008.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3249, source: "Mock Exam 3 на английском", num: 9, answer: 1, image: "question-crops/d10/q-009.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3250, source: "Mock Exam 3 на английском", num: 10, answer: 2, image: "question-crops/d10/q-010.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3251, source: "Mock Exam 3 на английском", num: 11, answer: 1, image: "question-crops/d10/q-011.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3252, source: "Mock Exam 3 на английском", num: 12, answer: 0, image: "question-crops/d10/q-012.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3253, source: "Mock Exam 3 на английском", num: 13, answer: 1, image: "question-crops/d10/q-013.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3254, source: "Mock Exam 3 на английском", num: 14, answer: 2, image: "question-crops/d10/q-014.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3255, source: "Mock Exam 3 на английском", num: 15, answer: 0, image: "question-crops/d10/q-015.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3256, source: "Mock Exam 3 на английском", num: 16, answer: 0, image: "question-crops/d10/q-016.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3257, source: "Mock Exam 3 на английском", num: 17, answer: 3, image: "question-crops/d10/q-017.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3258, source: "Mock Exam 3 на английском", num: 18, answer: 0, image: "question-crops/d10/q-018.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3259, source: "Mock Exam 3 на английском", num: 19, answer: 3, image: "question-crops/d10/q-019.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3260, source: "Mock Exam 3 на английском", num: 20, answer: 3, image: "question-crops/d10/q-020.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3261, source: "Mock Exam 3 на английском", num: 21, answer: 3, image: "question-crops/d10/q-021.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3262, source: "Mock Exam 3 на английском", num: 22, answer: 2, image: "question-crops/d10/q-022.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3263, source: "Mock Exam 3 на английском", num: 23, answer: 0, image: "question-crops/d10/q-023.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3264, source: "Mock Exam 3 на английском", num: 24, answer: 3, image: "question-crops/d10/q-024.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3265, source: "Mock Exam 3 на английском", num: 25, answer: 3, image: "question-crops/d10/q-025.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3266, source: "Mock Exam 3 на английском", num: 26, answer: 0, image: "question-crops/d10/q-026.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3267, source: "Mock Exam 3 на английском", num: 27, answer: 0, image: "question-crops/d10/q-027.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3268, source: "Mock Exam 3 на английском", num: 28, answer: 1, image: "question-crops/d10/q-028.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3269, source: "Mock Exam 3 на английском", num: 29, answer: 3, image: "question-crops/d10/q-029.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3270, source: "Mock Exam 3 на английском", num: 30, answer: 0, image: "question-crops/d10/q-030.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3271, source: "Mock Exam 3 на английском", num: 31, answer: 3, image: "question-crops/d10/q-031.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3272, source: "Mock Exam 3 на английском", num: 32, answer: 3, image: "question-crops/d10/q-032.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3273, source: "Mock Exam 3 на английском", num: 33, answer: 1, image: "question-crops/d10/q-033.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3274, source: "Mock Exam 3 на английском", num: 34, answer: 1, image: "question-crops/d10/q-034.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3275, source: "Mock Exam 3 на английском", num: 35, answer: 1, image: "question-crops/d10/q-035.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3276, source: "Mock Exam 3 на английском", num: 36, answer: 2, image: "question-crops/d10/q-036.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3277, source: "Mock Exam 3 на английском", num: 37, answer: 0, image: "question-crops/d10/q-037.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3278, source: "Mock Exam 3 на английском", num: 38, answer: 1, image: "question-crops/d10/q-038.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3279, source: "Mock Exam 3 на английском", num: 39, answer: 2, image: "question-crops/d10/q-039.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3280, source: "Mock Exam 3 на английском", num: 40, answer: 0, image: "question-crops/d10/q-040.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3281, source: "Mock Exam 3 на английском", num: 41, answer: 0, image: "question-crops/d10/q-041.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3282, source: "Mock Exam 3 на английском", num: 42, answer: 2, image: "question-crops/d10/q-042.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3283, source: "Mock Exam 3 на английском", num: 43, answer: 3, image: "question-crops/d10/q-043.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3284, source: "Mock Exam 3 на английском", num: 44, answer: 3, image: "question-crops/d10/q-044.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3285, source: "Mock Exam 3 на английском", num: 45, answer: 3, image: "question-crops/d10/q-045.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3286, source: "Mock Exam 3 на английском", num: 46, answer: 2, image: "question-crops/d10/q-046.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3287, source: "Mock Exam 3 на английском", num: 47, answer: 1, image: "question-crops/d10/q-047.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3288, source: "Mock Exam 3 на английском", num: 48, answer: 0, image: "question-crops/d10/q-048.jpg", answerImage: "question-crops/d10/answers.jpg" },
  { id: 3289, source: "Mock Exam 4 на английском", num: 1, answer: 2, image: "question-crops/d11/q-001.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3290, source: "Mock Exam 4 на английском", num: 2, answer: 0, image: "question-crops/d11/q-002.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3291, source: "Mock Exam 4 на английском", num: 3, answer: 2, image: "question-crops/d11/q-003.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3292, source: "Mock Exam 4 на английском", num: 4, answer: 0, image: "question-crops/d11/q-004.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3293, source: "Mock Exam 4 на английском", num: 5, answer: 1, image: "question-crops/d11/q-005.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3294, source: "Mock Exam 4 на английском", num: 6, answer: 2, image: "question-crops/d11/q-006.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3295, source: "Mock Exam 4 на английском", num: 7, answer: 1, image: "question-crops/d11/q-007.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3296, source: "Mock Exam 4 на английском", num: 8, answer: 0, image: "question-crops/d11/q-008.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3297, source: "Mock Exam 4 на английском", num: 9, answer: 2, image: "question-crops/d11/q-009.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3298, source: "Mock Exam 4 на английском", num: 10, answer: 2, image: "question-crops/d11/q-010.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3299, source: "Mock Exam 4 на английском", num: 11, answer: 1, image: "question-crops/d11/q-011.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3300, source: "Mock Exam 4 на английском", num: 12, answer: 0, image: "question-crops/d11/q-012.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3301, source: "Mock Exam 4 на английском", num: 13, answer: 3, image: "question-crops/d11/q-013.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3302, source: "Mock Exam 4 на английском", num: 14, answer: 0, image: "question-crops/d11/q-014.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3303, source: "Mock Exam 4 на английском", num: 15, answer: 1, image: "question-crops/d11/q-015.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3304, source: "Mock Exam 4 на английском", num: 16, answer: 3, image: "question-crops/d11/q-016.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3305, source: "Mock Exam 4 на английском", num: 17, answer: 0, image: "question-crops/d11/q-017.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3306, source: "Mock Exam 4 на английском", num: 18, answer: 3, image: "question-crops/d11/q-018.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3307, source: "Mock Exam 4 на английском", num: 19, answer: 3, image: "question-crops/d11/q-019.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3308, source: "Mock Exam 4 на английском", num: 20, answer: 0, image: "question-crops/d11/q-020.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3309, source: "Mock Exam 4 на английском", num: 21, answer: 2, image: "question-crops/d11/q-021.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3310, source: "Mock Exam 4 на английском", num: 22, answer: 1, image: "question-crops/d11/q-022.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3311, source: "Mock Exam 4 на английском", num: 23, answer: 2, image: "question-crops/d11/q-023.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3312, source: "Mock Exam 4 на английском", num: 24, answer: 2, image: "question-crops/d11/q-024.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3313, source: "Mock Exam 4 на английском", num: 25, answer: 1, image: "question-crops/d11/q-025.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3314, source: "Mock Exam 4 на английском", num: 26, answer: 0, image: "question-crops/d11/q-026.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3315, source: "Mock Exam 4 на английском", num: 27, answer: 2, image: "question-crops/d11/q-027.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3316, source: "Mock Exam 4 на английском", num: 28, answer: 3, image: "question-crops/d11/q-028.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3317, source: "Mock Exam 4 на английском", num: 29, answer: 1, image: "question-crops/d11/q-029.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3318, source: "Mock Exam 4 на английском", num: 30, answer: 0, image: "question-crops/d11/q-030.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3319, source: "Mock Exam 4 на английском", num: 31, answer: 3, image: "question-crops/d11/q-031.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3320, source: "Mock Exam 4 на английском", num: 32, answer: 3, image: "question-crops/d11/q-032.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3321, source: "Mock Exam 4 на английском", num: 33, answer: 2, image: "question-crops/d11/q-033.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3322, source: "Mock Exam 4 на английском", num: 34, answer: 0, image: "question-crops/d11/q-034.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3323, source: "Mock Exam 4 на английском", num: 35, answer: 1, image: "question-crops/d11/q-035.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3324, source: "Mock Exam 4 на английском", num: 36, answer: 3, image: "question-crops/d11/q-036.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3325, source: "Mock Exam 4 на английском", num: 37, answer: 3, image: "question-crops/d11/q-037.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3326, source: "Mock Exam 4 на английском", num: 38, answer: 2, image: "question-crops/d11/q-038.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3327, source: "Mock Exam 4 на английском", num: 39, answer: 0, image: "question-crops/d11/q-039.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3328, source: "Mock Exam 4 на английском", num: 40, answer: 3, image: "question-crops/d11/q-040.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3329, source: "Mock Exam 4 на английском", num: 41, answer: 3, image: "question-crops/d11/q-041.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3330, source: "Mock Exam 4 на английском", num: 42, answer: 1, image: "question-crops/d11/q-042.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3331, source: "Mock Exam 4 на английском", num: 43, answer: 2, image: "question-crops/d11/q-043.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3332, source: "Mock Exam 4 на английском", num: 44, answer: 0, image: "question-crops/d11/q-044.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3333, source: "Mock Exam 4 на английском", num: 45, answer: 3, image: "question-crops/d11/q-045.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3334, source: "Mock Exam 4 на английском", num: 46, answer: 2, image: "question-crops/d11/q-046.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3335, source: "Mock Exam 4 на английском", num: 47, answer: 3, image: "question-crops/d11/q-047.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3336, source: "Mock Exam 4 на английском", num: 48, answer: 0, image: "question-crops/d11/q-048.jpg", answerImage: "question-crops/d11/answers.jpg" },
  { id: 3337, source: "Mock Exam 5 на английском", num: 1, answer: 3, image: "question-crops/d12/q-001.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3338, source: "Mock Exam 5 на английском", num: 2, answer: 2, image: "question-crops/d12/q-002.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3339, source: "Mock Exam 5 на английском", num: 3, answer: 0, image: "question-crops/d12/q-003.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3340, source: "Mock Exam 5 на английском", num: 4, answer: 3, image: "question-crops/d12/q-004.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3341, source: "Mock Exam 5 на английском", num: 5, answer: 1, image: "question-crops/d12/q-005.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3342, source: "Mock Exam 5 на английском", num: 6, answer: 0, image: "question-crops/d12/q-006.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3343, source: "Mock Exam 5 на английском", num: 7, answer: 3, image: "question-crops/d12/q-007.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3344, source: "Mock Exam 5 на английском", num: 8, answer: 2, image: "question-crops/d12/q-008.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3345, source: "Mock Exam 5 на английском", num: 9, answer: 0, image: "question-crops/d12/q-009.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3346, source: "Mock Exam 5 на английском", num: 10, answer: 3, image: "question-crops/d12/q-010.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3347, source: "Mock Exam 5 на английском", num: 11, answer: 1, image: "question-crops/d12/q-011.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3348, source: "Mock Exam 5 на английском", num: 12, answer: 2, image: "question-crops/d12/q-012.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3349, source: "Mock Exam 5 на английском", num: 13, answer: 0, image: "question-crops/d12/q-013.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3350, source: "Mock Exam 5 на английском", num: 14, answer: 3, image: "question-crops/d12/q-014.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3351, source: "Mock Exam 5 на английском", num: 15, answer: 1, image: "question-crops/d12/q-015.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3352, source: "Mock Exam 5 на английском", num: 16, answer: 2, image: "question-crops/d12/q-016.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3353, source: "Mock Exam 5 на английском", num: 17, answer: 0, image: "question-crops/d12/q-017.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3354, source: "Mock Exam 5 на английском", num: 18, answer: 3, image: "question-crops/d12/q-018.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3355, source: "Mock Exam 5 на английском", num: 19, answer: 1, image: "question-crops/d12/q-019.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3356, source: "Mock Exam 5 на английском", num: 20, answer: 2, image: "question-crops/d12/q-020.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3357, source: "Mock Exam 5 на английском", num: 21, answer: 0, image: "question-crops/d12/q-021.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3358, source: "Mock Exam 5 на английском", num: 22, answer: 3, image: "question-crops/d12/q-022.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3359, source: "Mock Exam 5 на английском", num: 23, answer: 1, image: "question-crops/d12/q-023.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3360, source: "Mock Exam 5 на английском", num: 24, answer: 2, image: "question-crops/d12/q-024.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3361, source: "Mock Exam 5 на английском", num: 25, answer: 0, image: "question-crops/d12/q-025.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3362, source: "Mock Exam 5 на английском", num: 26, answer: 3, image: "question-crops/d12/q-026.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3363, source: "Mock Exam 5 на английском", num: 27, answer: 1, image: "question-crops/d12/q-027.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3364, source: "Mock Exam 5 на английском", num: 28, answer: 2, image: "question-crops/d12/q-028.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3365, source: "Mock Exam 5 на английском", num: 29, answer: 0, image: "question-crops/d12/q-029.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3366, source: "Mock Exam 5 на английском", num: 30, answer: 3, image: "question-crops/d12/q-030.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3367, source: "Mock Exam 5 на английском", num: 31, answer: 1, image: "question-crops/d12/q-031.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3368, source: "Mock Exam 5 на английском", num: 32, answer: 2, image: "question-crops/d12/q-032.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3369, source: "Mock Exam 5 на английском", num: 33, answer: 0, image: "question-crops/d12/q-033.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3370, source: "Mock Exam 5 на английском", num: 34, answer: 3, image: "question-crops/d12/q-034.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3371, source: "Mock Exam 5 на английском", num: 35, answer: 1, image: "question-crops/d12/q-035.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3372, source: "Mock Exam 5 на английском", num: 36, answer: 2, image: "question-crops/d12/q-036.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3373, source: "Mock Exam 5 на английском", num: 37, answer: 0, image: "question-crops/d12/q-037.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3374, source: "Mock Exam 5 на английском", num: 38, answer: 3, image: "question-crops/d12/q-038.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3375, source: "Mock Exam 5 на английском", num: 39, answer: 1, image: "question-crops/d12/q-039.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3376, source: "Mock Exam 5 на английском", num: 40, answer: 2, image: "question-crops/d12/q-040.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3377, source: "Mock Exam 5 на английском", num: 41, answer: 0, image: "question-crops/d12/q-041.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3378, source: "Mock Exam 5 на английском", num: 42, answer: 3, image: "question-crops/d12/q-042.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3379, source: "Mock Exam 5 на английском", num: 43, answer: 3, image: "question-crops/d12/q-043.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3380, source: "Mock Exam 5 на английском", num: 44, answer: 2, image: "question-crops/d12/q-044.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3381, source: "Mock Exam 5 на английском", num: 45, answer: 0, image: "question-crops/d12/q-045.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3382, source: "Mock Exam 5 на английском", num: 46, answer: 3, image: "question-crops/d12/q-046.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3383, source: "Mock Exam 5 на английском", num: 47, answer: 0, image: "question-crops/d12/q-047.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3384, source: "Mock Exam 5 на английском", num: 48, answer: 3, image: "question-crops/d12/q-048.jpg", answerImage: "question-crops/d12/answers.jpg" },
  { id: 3385, source: "Mock Exam 6 на английском", num: 1, answer: 1, image: "question-crops/d13/q-001.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3386, source: "Mock Exam 6 на английском", num: 2, answer: 2, image: "question-crops/d13/q-002.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3387, source: "Mock Exam 6 на английском", num: 3, answer: 0, image: "question-crops/d13/q-003.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3388, source: "Mock Exam 6 на английском", num: 4, answer: 2, image: "question-crops/d13/q-004.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3389, source: "Mock Exam 6 на английском", num: 5, answer: 0, image: "question-crops/d13/q-005.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3390, source: "Mock Exam 6 на английском", num: 6, answer: 0, image: "question-crops/d13/q-006.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3391, source: "Mock Exam 6 на английском", num: 7, answer: 2, image: "question-crops/d13/q-007.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3392, source: "Mock Exam 6 на английском", num: 8, answer: 0, image: "question-crops/d13/q-008.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3393, source: "Mock Exam 6 на английском", num: 9, answer: 2, image: "question-crops/d13/q-009.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3394, source: "Mock Exam 6 на английском", num: 10, answer: 3, image: "question-crops/d13/q-010.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3395, source: "Mock Exam 6 на английском", num: 11, answer: 2, image: "question-crops/d13/q-011.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3396, source: "Mock Exam 6 на английском", num: 12, answer: 0, image: "question-crops/d13/q-012.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3397, source: "Mock Exam 6 на английском", num: 13, answer: 3, image: "question-crops/d13/q-013.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3398, source: "Mock Exam 6 на английском", num: 14, answer: 0, image: "question-crops/d13/q-014.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3399, source: "Mock Exam 6 на английском", num: 15, answer: 0, image: "question-crops/d13/q-015.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3400, source: "Mock Exam 6 на английском", num: 16, answer: 2, image: "question-crops/d13/q-016.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3401, source: "Mock Exam 6 на английском", num: 17, answer: 3, image: "question-crops/d13/q-017.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3402, source: "Mock Exam 6 на английском", num: 18, answer: 1, image: "question-crops/d13/q-018.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3403, source: "Mock Exam 6 на английском", num: 19, answer: 2, image: "question-crops/d13/q-019.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3404, source: "Mock Exam 6 на английском", num: 20, answer: 3, image: "question-crops/d13/q-020.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3405, source: "Mock Exam 6 на английском", num: 21, answer: 0, image: "question-crops/d13/q-021.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3406, source: "Mock Exam 6 на английском", num: 22, answer: 2, image: "question-crops/d13/q-022.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3407, source: "Mock Exam 6 на английском", num: 23, answer: 1, image: "question-crops/d13/q-023.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3408, source: "Mock Exam 6 на английском", num: 24, answer: 3, image: "question-crops/d13/q-024.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3409, source: "Mock Exam 6 на английском", num: 25, answer: 0, image: "question-crops/d13/q-025.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3410, source: "Mock Exam 6 на английском", num: 26, answer: 2, image: "question-crops/d13/q-026.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3411, source: "Mock Exam 6 на английском", num: 27, answer: 3, image: "question-crops/d13/q-027.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3412, source: "Mock Exam 6 на английском", num: 28, answer: 0, image: "question-crops/d13/q-028.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3413, source: "Mock Exam 6 на английском", num: 29, answer: 1, image: "question-crops/d13/q-029.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3414, source: "Mock Exam 6 на английском", num: 30, answer: 2, image: "question-crops/d13/q-030.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3415, source: "Mock Exam 6 на английском", num: 31, answer: 3, image: "question-crops/d13/q-031.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3416, source: "Mock Exam 6 на английском", num: 32, answer: 1, image: "question-crops/d13/q-032.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3417, source: "Mock Exam 6 на английском", num: 33, answer: 2, image: "question-crops/d13/q-033.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3418, source: "Mock Exam 6 на английском", num: 34, answer: 3, image: "question-crops/d13/q-034.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3419, source: "Mock Exam 6 на английском", num: 35, answer: 0, image: "question-crops/d13/q-035.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3420, source: "Mock Exam 6 на английском", num: 36, answer: 1, image: "question-crops/d13/q-036.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3421, source: "Mock Exam 6 на английском", num: 37, answer: 3, image: "question-crops/d13/q-037.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3422, source: "Mock Exam 6 на английском", num: 38, answer: 2, image: "question-crops/d13/q-038.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3423, source: "Mock Exam 6 на английском", num: 39, answer: 1, image: "question-crops/d13/q-039.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3424, source: "Mock Exam 6 на английском", num: 40, answer: 2, image: "question-crops/d13/q-040.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3425, source: "Mock Exam 6 на английском", num: 41, answer: 3, image: "question-crops/d13/q-041.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3426, source: "Mock Exam 6 на английском", num: 42, answer: 1, image: "question-crops/d13/q-042.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3427, source: "Mock Exam 6 на английском", num: 43, answer: 2, image: "question-crops/d13/q-043.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3428, source: "Mock Exam 6 на английском", num: 44, answer: 3, image: "question-crops/d13/q-044.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3429, source: "Mock Exam 6 на английском", num: 45, answer: 1, image: "question-crops/d13/q-045.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3430, source: "Mock Exam 6 на английском", num: 46, answer: 2, image: "question-crops/d13/q-046.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3431, source: "Mock Exam 6 на английском", num: 47, answer: 3, image: "question-crops/d13/q-047.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3432, source: "Mock Exam 6 на английском", num: 48, answer: 1, image: "question-crops/d13/q-048.jpg", answerImage: "question-crops/d13/answers.jpg" },
  { id: 3433, source: "Mock Exam 7 на английском", num: 1, answer: 2, image: "question-crops/d14/q-001.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3434, source: "Mock Exam 7 на английском", num: 2, answer: 1, image: "question-crops/d14/q-002.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3435, source: "Mock Exam 7 на английском", num: 3, answer: 1, image: "question-crops/d14/q-003.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3436, source: "Mock Exam 7 на английском", num: 4, answer: 0, image: "question-crops/d14/q-004.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3437, source: "Mock Exam 7 на английском", num: 5, answer: 1, image: "question-crops/d14/q-005.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3438, source: "Mock Exam 7 на английском", num: 6, answer: 3, image: "question-crops/d14/q-006.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3439, source: "Mock Exam 7 на английском", num: 7, answer: 3, image: "question-crops/d14/q-007.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3440, source: "Mock Exam 7 на английском", num: 8, answer: 1, image: "question-crops/d14/q-008.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3441, source: "Mock Exam 7 на английском", num: 9, answer: 0, image: "question-crops/d14/q-009.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3442, source: "Mock Exam 7 на английском", num: 10, answer: 0, image: "question-crops/d14/q-010.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3443, source: "Mock Exam 7 на английском", num: 11, answer: 1, image: "question-crops/d14/q-011.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3444, source: "Mock Exam 7 на английском", num: 12, answer: 1, image: "question-crops/d14/q-012.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3445, source: "Mock Exam 7 на английском", num: 13, answer: 3, image: "question-crops/d14/q-013.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3446, source: "Mock Exam 7 на английском", num: 14, answer: 1, image: "question-crops/d14/q-014.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3447, source: "Mock Exam 7 на английском", num: 15, answer: 2, image: "question-crops/d14/q-015.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3448, source: "Mock Exam 7 на английском", num: 16, answer: 0, image: "question-crops/d14/q-016.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3449, source: "Mock Exam 7 на английском", num: 17, answer: 2, image: "question-crops/d14/q-017.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3450, source: "Mock Exam 7 на английском", num: 18, answer: 2, image: "question-crops/d14/q-018.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3451, source: "Mock Exam 7 на английском", num: 19, answer: 1, image: "question-crops/d14/q-019.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3452, source: "Mock Exam 7 на английском", num: 20, answer: 2, image: "question-crops/d14/q-020.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3453, source: "Mock Exam 7 на английском", num: 21, answer: 3, image: "question-crops/d14/q-021.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3454, source: "Mock Exam 7 на английском", num: 22, answer: 3, image: "question-crops/d14/q-022.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3455, source: "Mock Exam 7 на английском", num: 23, answer: 1, image: "question-crops/d14/q-023.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3456, source: "Mock Exam 7 на английском", num: 24, answer: 2, image: "question-crops/d14/q-024.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3457, source: "Mock Exam 7 на английском", num: 25, answer: 3, image: "question-crops/d14/q-025.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3458, source: "Mock Exam 7 на английском", num: 26, answer: 2, image: "question-crops/d14/q-026.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3459, source: "Mock Exam 7 на английском", num: 27, answer: 0, image: "question-crops/d14/q-027.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3460, source: "Mock Exam 7 на английском", num: 28, answer: 1, image: "question-crops/d14/q-028.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3461, source: "Mock Exam 7 на английском", num: 29, answer: 3, image: "question-crops/d14/q-029.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3462, source: "Mock Exam 7 на английском", num: 30, answer: 2, image: "question-crops/d14/q-030.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3463, source: "Mock Exam 7 на английском", num: 31, answer: 3, image: "question-crops/d14/q-031.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3464, source: "Mock Exam 7 на английском", num: 32, answer: 1, image: "question-crops/d14/q-032.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3465, source: "Mock Exam 7 на английском", num: 33, answer: 2, image: "question-crops/d14/q-033.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3466, source: "Mock Exam 7 на английском", num: 34, answer: 3, image: "question-crops/d14/q-034.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3467, source: "Mock Exam 7 на английском", num: 35, answer: 0, image: "question-crops/d14/q-035.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3468, source: "Mock Exam 7 на английском", num: 36, answer: 1, image: "question-crops/d14/q-036.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3469, source: "Mock Exam 7 на английском", num: 37, answer: 2, image: "question-crops/d14/q-037.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3470, source: "Mock Exam 7 на английском", num: 38, answer: 0, image: "question-crops/d14/q-038.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3471, source: "Mock Exam 7 на английском", num: 39, answer: 1, image: "question-crops/d14/q-039.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3472, source: "Mock Exam 7 на английском", num: 40, answer: 3, image: "question-crops/d14/q-040.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3473, source: "Mock Exam 7 на английском", num: 41, answer: 1, image: "question-crops/d14/q-041.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3474, source: "Mock Exam 7 на английском", num: 42, answer: 2, image: "question-crops/d14/q-042.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3475, source: "Mock Exam 7 на английском", num: 43, answer: 0, image: "question-crops/d14/q-043.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3476, source: "Mock Exam 7 на английском", num: 44, answer: 2, image: "question-crops/d14/q-044.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3477, source: "Mock Exam 7 на английском", num: 45, answer: 3, image: "question-crops/d14/q-045.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3478, source: "Mock Exam 7 на английском", num: 46, answer: 1, image: "question-crops/d14/q-046.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3479, source: "Mock Exam 7 на английском", num: 47, answer: 0, image: "question-crops/d14/q-047.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3480, source: "Mock Exam 7 на английском", num: 48, answer: 3, image: "question-crops/d14/q-048.jpg", answerImage: "question-crops/d14/answers.jpg" },
  { id: 3481, source: "Mock Exam 8 на английском", num: 1, answer: 0, image: "question-crops/d15/q-001.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3482, source: "Mock Exam 8 на английском", num: 2, answer: 1, image: "question-crops/d15/q-002.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3483, source: "Mock Exam 8 на английском", num: 3, answer: 2, image: "question-crops/d15/q-003.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3484, source: "Mock Exam 8 на английском", num: 4, answer: 3, image: "question-crops/d15/q-004.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3485, source: "Mock Exam 8 на английском", num: 5, answer: 0, image: "question-crops/d15/q-005.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3486, source: "Mock Exam 8 на английском", num: 6, answer: 1, image: "question-crops/d15/q-006.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3487, source: "Mock Exam 8 на английском", num: 7, answer: 0, image: "question-crops/d15/q-007.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3488, source: "Mock Exam 8 на английском", num: 8, answer: 3, image: "question-crops/d15/q-008.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3489, source: "Mock Exam 8 на английском", num: 9, answer: 0, image: "question-crops/d15/q-009.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3490, source: "Mock Exam 8 на английском", num: 10, answer: 1, image: "question-crops/d15/q-010.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3491, source: "Mock Exam 8 на английском", num: 11, answer: 2, image: "question-crops/d15/q-011.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3492, source: "Mock Exam 8 на английском", num: 12, answer: 3, image: "question-crops/d15/q-012.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3493, source: "Mock Exam 8 на английском", num: 13, answer: 0, image: "question-crops/d15/q-013.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3494, source: "Mock Exam 8 на английском", num: 14, answer: 1, image: "question-crops/d15/q-014.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3495, source: "Mock Exam 8 на английском", num: 15, answer: 2, image: "question-crops/d15/q-015.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3496, source: "Mock Exam 8 на английском", num: 16, answer: 3, image: "question-crops/d15/q-016.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3497, source: "Mock Exam 8 на английском", num: 17, answer: 0, image: "question-crops/d15/q-017.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3498, source: "Mock Exam 8 на английском", num: 18, answer: 1, image: "question-crops/d15/q-018.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3499, source: "Mock Exam 8 на английском", num: 19, answer: 2, image: "question-crops/d15/q-019.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3500, source: "Mock Exam 8 на английском", num: 20, answer: 3, image: "question-crops/d15/q-020.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3501, source: "Mock Exam 8 на английском", num: 21, answer: 0, image: "question-crops/d15/q-021.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3502, source: "Mock Exam 8 на английском", num: 22, answer: 1, image: "question-crops/d15/q-022.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3503, source: "Mock Exam 8 на английском", num: 23, answer: 2, image: "question-crops/d15/q-023.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3504, source: "Mock Exam 8 на английском", num: 24, answer: 3, image: "question-crops/d15/q-024.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3505, source: "Mock Exam 8 на английском", num: 25, answer: 0, image: "question-crops/d15/q-025.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3506, source: "Mock Exam 8 на английском", num: 26, answer: 1, image: "question-crops/d15/q-026.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3507, source: "Mock Exam 8 на английском", num: 27, answer: 2, image: "question-crops/d15/q-027.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3508, source: "Mock Exam 8 на английском", num: 28, answer: 3, image: "question-crops/d15/q-028.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3509, source: "Mock Exam 8 на английском", num: 29, answer: 0, image: "question-crops/d15/q-029.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3510, source: "Mock Exam 8 на английском", num: 30, answer: 1, image: "question-crops/d15/q-030.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3511, source: "Mock Exam 8 на английском", num: 31, answer: 2, image: "question-crops/d15/q-031.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3512, source: "Mock Exam 8 на английском", num: 32, answer: 3, image: "question-crops/d15/q-032.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3513, source: "Mock Exam 8 на английском", num: 33, answer: 0, image: "question-crops/d15/q-033.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3514, source: "Mock Exam 8 на английском", num: 34, answer: 1, image: "question-crops/d15/q-034.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3515, source: "Mock Exam 8 на английском", num: 35, answer: 2, image: "question-crops/d15/q-035.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3516, source: "Mock Exam 8 на английском", num: 36, answer: 3, image: "question-crops/d15/q-036.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3517, source: "Mock Exam 8 на английском", num: 37, answer: 0, image: "question-crops/d15/q-037.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3518, source: "Mock Exam 8 на английском", num: 38, answer: 1, image: "question-crops/d15/q-038.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3519, source: "Mock Exam 8 на английском", num: 39, answer: 2, image: "question-crops/d15/q-039.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3520, source: "Mock Exam 8 на английском", num: 40, answer: 3, image: "question-crops/d15/q-040.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3521, source: "Mock Exam 8 на английском", num: 41, answer: 0, image: "question-crops/d15/q-041.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3522, source: "Mock Exam 8 на английском", num: 42, answer: 1, image: "question-crops/d15/q-042.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3523, source: "Mock Exam 8 на английском", num: 43, answer: 2, image: "question-crops/d15/q-043.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3524, source: "Mock Exam 8 на английском", num: 44, answer: 3, image: "question-crops/d15/q-044.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3525, source: "Mock Exam 8 на английском", num: 45, answer: 0, image: "question-crops/d15/q-045.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3526, source: "Mock Exam 8 на английском", num: 46, answer: 1, image: "question-crops/d15/q-046.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3527, source: "Mock Exam 8 на английском", num: 47, answer: 2, image: "question-crops/d15/q-047.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3528, source: "Mock Exam 8 на английском", num: 48, answer: 3, image: "question-crops/d15/q-048.jpg", answerImage: "question-crops/d15/answers.jpg" },
  { id: 3529, source: "Mock Exam 9 на английском", num: 1, answer: 0, image: "question-crops/d16/q-001.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3530, source: "Mock Exam 9 на английском", num: 2, answer: 2, image: "question-crops/d16/q-002.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3531, source: "Mock Exam 9 на английском", num: 3, answer: 1, image: "question-crops/d16/q-003.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3532, source: "Mock Exam 9 на английском", num: 4, answer: 3, image: "question-crops/d16/q-004.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3533, source: "Mock Exam 9 на английском", num: 5, answer: 1, image: "question-crops/d16/q-005.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3534, source: "Mock Exam 9 на английском", num: 6, answer: 2, image: "question-crops/d16/q-006.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3535, source: "Mock Exam 9 на английском", num: 7, answer: 0, image: "question-crops/d16/q-007.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3536, source: "Mock Exam 9 на английском", num: 8, answer: 3, image: "question-crops/d16/q-008.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3537, source: "Mock Exam 9 на английском", num: 9, answer: 2, image: "question-crops/d16/q-009.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3538, source: "Mock Exam 9 на английском", num: 10, answer: 0, image: "question-crops/d16/q-010.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3539, source: "Mock Exam 9 на английском", num: 11, answer: 3, image: "question-crops/d16/q-011.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3540, source: "Mock Exam 9 на английском", num: 12, answer: 1, image: "question-crops/d16/q-012.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3541, source: "Mock Exam 9 на английском", num: 13, answer: 0, image: "question-crops/d16/q-013.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3542, source: "Mock Exam 9 на английском", num: 14, answer: 2, image: "question-crops/d16/q-014.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3543, source: "Mock Exam 9 на английском", num: 15, answer: 1, image: "question-crops/d16/q-015.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3544, source: "Mock Exam 9 на английском", num: 16, answer: 3, image: "question-crops/d16/q-016.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3545, source: "Mock Exam 9 на английском", num: 17, answer: 0, image: "question-crops/d16/q-017.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3546, source: "Mock Exam 9 на английском", num: 18, answer: 2, image: "question-crops/d16/q-018.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3547, source: "Mock Exam 9 на английском", num: 19, answer: 1, image: "question-crops/d16/q-019.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3548, source: "Mock Exam 9 на английском", num: 20, answer: 3, image: "question-crops/d16/q-020.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3549, source: "Mock Exam 9 на английском", num: 21, answer: 1, image: "question-crops/d16/q-021.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3550, source: "Mock Exam 9 на английском", num: 22, answer: 0, image: "question-crops/d16/q-022.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3551, source: "Mock Exam 9 на английском", num: 23, answer: 3, image: "question-crops/d16/q-023.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3552, source: "Mock Exam 9 на английском", num: 24, answer: 2, image: "question-crops/d16/q-024.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3553, source: "Mock Exam 9 на английском", num: 25, answer: 3, image: "question-crops/d16/q-025.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3554, source: "Mock Exam 9 на английском", num: 26, answer: 0, image: "question-crops/d16/q-026.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3555, source: "Mock Exam 9 на английском", num: 27, answer: 1, image: "question-crops/d16/q-027.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3556, source: "Mock Exam 9 на английском", num: 28, answer: 2, image: "question-crops/d16/q-028.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3557, source: "Mock Exam 9 на английском", num: 29, answer: 1, image: "question-crops/d16/q-029.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3558, source: "Mock Exam 9 на английском", num: 30, answer: 0, image: "question-crops/d16/q-030.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3559, source: "Mock Exam 9 на английском", num: 31, answer: 3, image: "question-crops/d16/q-031.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3560, source: "Mock Exam 9 на английском", num: 32, answer: 1, image: "question-crops/d16/q-032.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3561, source: "Mock Exam 9 на английском", num: 33, answer: 2, image: "question-crops/d16/q-033.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3562, source: "Mock Exam 9 на английском", num: 34, answer: 2, image: "question-crops/d16/q-034.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3563, source: "Mock Exam 9 на английском", num: 35, answer: 3, image: "question-crops/d16/q-035.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3564, source: "Mock Exam 9 на английском", num: 36, answer: 3, image: "question-crops/d16/q-036.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3565, source: "Mock Exam 9 на английском", num: 37, answer: 2, image: "question-crops/d16/q-037.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3566, source: "Mock Exam 9 на английском", num: 38, answer: 3, image: "question-crops/d16/q-038.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3567, source: "Mock Exam 9 на английском", num: 39, answer: 0, image: "question-crops/d16/q-039.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3568, source: "Mock Exam 9 на английском", num: 40, answer: 1, image: "question-crops/d16/q-040.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3569, source: "Mock Exam 9 на английском", num: 41, answer: 2, image: "question-crops/d16/q-041.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3570, source: "Mock Exam 9 на английском", num: 42, answer: 0, image: "question-crops/d16/q-042.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3571, source: "Mock Exam 9 на английском", num: 43, answer: 2, image: "question-crops/d16/q-043.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3572, source: "Mock Exam 9 на английском", num: 44, answer: 1, image: "question-crops/d16/q-044.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3573, source: "Mock Exam 9 на английском", num: 45, answer: 3, image: "question-crops/d16/q-045.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3574, source: "Mock Exam 9 на английском", num: 46, answer: 0, image: "question-crops/d16/q-046.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3575, source: "Mock Exam 9 на английском", num: 47, answer: 2, image: "question-crops/d16/q-047.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3576, source: "Mock Exam 9 на английском", num: 48, answer: 1, image: "question-crops/d16/q-048.jpg", answerImage: "question-crops/d16/answers.jpg" },
  { id: 3577, source: "мини-сборник на англ", num: 1, answer: 3, image: "question-crops/d17/q-001.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3578, source: "мини-сборник на англ", num: 2, answer: 2, image: "question-crops/d17/q-002.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3579, source: "мини-сборник на англ", num: 3, answer: 0, image: "question-crops/d17/q-003.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3580, source: "мини-сборник на англ", num: 4, answer: 3, image: "question-crops/d17/q-004.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3581, source: "мини-сборник на англ", num: 5, answer: 1, image: "question-crops/d17/q-005.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3582, source: "мини-сборник на англ", num: 6, answer: 0, image: "question-crops/d17/q-006.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3583, source: "мини-сборник на англ", num: 7, answer: 3, image: "question-crops/d17/q-007.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3584, source: "мини-сборник на англ", num: 8, answer: 2, image: "question-crops/d17/q-008.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3585, source: "мини-сборник на англ", num: 9, answer: 0, image: "question-crops/d17/q-009.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3586, source: "мини-сборник на англ", num: 10, answer: 3, image: "question-crops/d17/q-010.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3587, source: "мини-сборник на англ", num: 11, answer: 1, image: "question-crops/d17/q-011.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3588, source: "мини-сборник на англ", num: 12, answer: 2, image: "question-crops/d17/q-012.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3589, source: "мини-сборник на англ", num: 13, answer: 0, image: "question-crops/d17/q-013.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3590, source: "мини-сборник на англ", num: 14, answer: 3, image: "question-crops/d17/q-014.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3591, source: "мини-сборник на англ", num: 15, answer: 1, image: "question-crops/d17/q-015.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3592, source: "мини-сборник на англ", num: 16, answer: 2, image: "question-crops/d17/q-016.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3593, source: "мини-сборник на англ", num: 17, answer: 0, image: "question-crops/d17/q-017.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3594, source: "мини-сборник на англ", num: 18, answer: 3, image: "question-crops/d17/q-018.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3595, source: "мини-сборник на англ", num: 19, answer: 1, image: "question-crops/d17/q-019.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3596, source: "мини-сборник на англ", num: 20, answer: 2, image: "question-crops/d17/q-020.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3597, source: "мини-сборник на англ", num: 21, answer: 0, image: "question-crops/d17/q-021.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3598, source: "мини-сборник на англ", num: 22, answer: 3, image: "question-crops/d17/q-022.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3599, source: "мини-сборник на англ", num: 23, answer: 1, image: "question-crops/d17/q-023.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3600, source: "мини-сборник на англ", num: 24, answer: 2, image: "question-crops/d17/q-024.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3601, source: "мини-сборник на англ", num: 25, answer: 0, image: "question-crops/d17/q-025.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3602, source: "мини-сборник на англ", num: 26, answer: 3, image: "question-crops/d17/q-026.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3603, source: "мини-сборник на англ", num: 27, answer: 1, image: "question-crops/d17/q-027.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3604, source: "мини-сборник на англ", num: 28, answer: 2, image: "question-crops/d17/q-028.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3605, source: "мини-сборник на англ", num: 29, answer: 0, image: "question-crops/d17/q-029.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3606, source: "мини-сборник на англ", num: 30, answer: 3, image: "question-crops/d17/q-030.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3607, source: "мини-сборник на англ", num: 31, answer: 1, image: "question-crops/d17/q-031.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3608, source: "мини-сборник на англ", num: 32, answer: 2, image: "question-crops/d17/q-032.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3609, source: "мини-сборник на англ", num: 33, answer: 0, image: "question-crops/d17/q-033.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3610, source: "мини-сборник на англ", num: 34, answer: 3, image: "question-crops/d17/q-034.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3611, source: "мини-сборник на англ", num: 35, answer: 1, image: "question-crops/d17/q-035.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3612, source: "мини-сборник на англ", num: 36, answer: 2, image: "question-crops/d17/q-036.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3613, source: "мини-сборник на англ", num: 37, answer: 0, image: "question-crops/d17/q-037.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3614, source: "мини-сборник на англ", num: 38, answer: 3, image: "question-crops/d17/q-038.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3615, source: "мини-сборник на англ", num: 39, answer: 1, image: "question-crops/d17/q-039.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3616, source: "мини-сборник на англ", num: 40, answer: 2, image: "question-crops/d17/q-040.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3617, source: "мини-сборник на англ", num: 41, answer: 0, image: "question-crops/d17/q-041.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3618, source: "мини-сборник на англ", num: 42, answer: 3, image: "question-crops/d17/q-042.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3619, source: "мини-сборник на англ", num: 43, answer: 3, image: "question-crops/d17/q-043.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3620, source: "мини-сборник на англ", num: 44, answer: 2, image: "question-crops/d17/q-044.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3621, source: "мини-сборник на англ", num: 45, answer: 0, image: "question-crops/d17/q-045.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3622, source: "мини-сборник на англ", num: 46, answer: 3, image: "question-crops/d17/q-046.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3623, source: "мини-сборник на англ", num: 47, answer: 0, image: "question-crops/d17/q-047.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3624, source: "мини-сборник на англ", num: 48, answer: 3, image: "question-crops/d17/q-048.jpg", answerImage: "question-crops/d17/answers.jpg" },
  { id: 3625, source: "Прогноз_на_экзамен_14_ноября_английский", num: 1, answer: 1, image: "question-crops/d18/q-001.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3626, source: "Прогноз_на_экзамен_14_ноября_английский", num: 2, answer: 2, image: "question-crops/d18/q-002.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3627, source: "Прогноз_на_экзамен_14_ноября_английский", num: 3, answer: 1, image: "question-crops/d18/q-003.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3628, source: "Прогноз_на_экзамен_14_ноября_английский", num: 4, answer: 1, image: "question-crops/d18/q-004.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3629, source: "Прогноз_на_экзамен_14_ноября_английский", num: 5, answer: 1, image: "question-crops/d18/q-005.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3630, source: "Прогноз_на_экзамен_14_ноября_английский", num: 6, answer: 0, image: "question-crops/d18/q-006.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3631, source: "Прогноз_на_экзамен_14_ноября_английский", num: 7, answer: 2, image: "question-crops/d18/q-007.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3632, source: "Прогноз_на_экзамен_14_ноября_английский", num: 8, answer: 0, image: "question-crops/d18/q-008.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3633, source: "Прогноз_на_экзамен_14_ноября_английский", num: 9, answer: 1, image: "question-crops/d18/q-009.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3634, source: "Прогноз_на_экзамен_14_ноября_английский", num: 10, answer: 2, image: "question-crops/d18/q-010.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3635, source: "Прогноз_на_экзамен_14_ноября_английский", num: 11, answer: 3, image: "question-crops/d18/q-011.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3636, source: "Прогноз_на_экзамен_14_ноября_английский", num: 12, answer: 2, image: "question-crops/d18/q-012.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3637, source: "Прогноз_на_экзамен_14_ноября_английский", num: 13, answer: 1, image: "question-crops/d18/q-013.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3638, source: "Прогноз_на_экзамен_14_ноября_английский", num: 14, answer: 0, image: "question-crops/d18/q-014.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3639, source: "Прогноз_на_экзамен_14_ноября_английский", num: 15, answer: 0, image: "question-crops/d18/q-015.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3640, source: "Прогноз_на_экзамен_14_ноября_английский", num: 16, answer: 2, image: "question-crops/d18/q-016.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3641, source: "Прогноз_на_экзамен_14_ноября_английский", num: 17, answer: 3, image: "question-crops/d18/q-017.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3642, source: "Прогноз_на_экзамен_14_ноября_английский", num: 18, answer: 2, image: "question-crops/d18/q-018.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3643, source: "Прогноз_на_экзамен_14_ноября_английский", num: 19, answer: 0, image: "question-crops/d18/q-019.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3644, source: "Прогноз_на_экзамен_14_ноября_английский", num: 20, answer: 3, image: "question-crops/d18/q-020.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3645, source: "Прогноз_на_экзамен_14_ноября_английский", num: 21, answer: 1, image: "question-crops/d18/q-021.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3646, source: "Прогноз_на_экзамен_14_ноября_английский", num: 22, answer: 0, image: "question-crops/d18/q-022.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3647, source: "Прогноз_на_экзамен_14_ноября_английский", num: 23, answer: 1, image: "question-crops/d18/q-023.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3648, source: "Прогноз_на_экзамен_14_ноября_английский", num: 24, answer: 2, image: "question-crops/d18/q-024.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3649, source: "Прогноз_на_экзамен_14_ноября_английский", num: 25, answer: 3, image: "question-crops/d18/q-025.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3650, source: "Прогноз_на_экзамен_14_ноября_английский", num: 26, answer: 2, image: "question-crops/d18/q-026.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3651, source: "Прогноз_на_экзамен_14_ноября_английский", num: 27, answer: 1, image: "question-crops/d18/q-027.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3652, source: "Прогноз_на_экзамен_14_ноября_английский", num: 28, answer: 0, image: "question-crops/d18/q-028.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3653, source: "Прогноз_на_экзамен_14_ноября_английский", num: 29, answer: 0, image: "question-crops/d18/q-029.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3654, source: "Прогноз_на_экзамен_14_ноября_английский", num: 30, answer: 0, image: "question-crops/d18/q-030.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3655, source: "Прогноз_на_экзамен_14_ноября_английский", num: 31, answer: 3, image: "question-crops/d18/q-031.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3656, source: "Прогноз_на_экзамен_14_ноября_английский", num: 32, answer: 0, image: "question-crops/d18/q-032.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3657, source: "Прогноз_на_экзамен_14_ноября_английский", num: 33, answer: 1, image: "question-crops/d18/q-033.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3658, source: "Прогноз_на_экзамен_14_ноября_английский", num: 34, answer: 0, image: "question-crops/d18/q-034.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3659, source: "Прогноз_на_экзамен_14_ноября_английский", num: 35, answer: 3, image: "question-crops/d18/q-035.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3660, source: "Прогноз_на_экзамен_14_ноября_английский", num: 36, answer: 2, image: "question-crops/d18/q-036.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3661, source: "Прогноз_на_экзамен_14_ноября_английский", num: 37, answer: 3, image: "question-crops/d18/q-037.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3662, source: "Прогноз_на_экзамен_14_ноября_английский", num: 38, answer: 3, image: "question-crops/d18/q-038.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3663, source: "Прогноз_на_экзамен_14_ноября_английский", num: 39, answer: 1, image: "question-crops/d18/q-039.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3664, source: "Прогноз_на_экзамен_14_ноября_английский", num: 40, answer: 1, image: "question-crops/d18/q-040.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3665, source: "Прогноз_на_экзамен_14_ноября_английский", num: 41, answer: 3, image: "question-crops/d18/q-041.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3666, source: "Прогноз_на_экзамен_14_ноября_английский", num: 42, answer: 2, image: "question-crops/d18/q-042.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3667, source: "Прогноз_на_экзамен_14_ноября_английский", num: 43, answer: 0, image: "question-crops/d18/q-043.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3668, source: "Прогноз_на_экзамен_14_ноября_английский", num: 44, answer: 2, image: "question-crops/d18/q-044.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3669, source: "Прогноз_на_экзамен_14_ноября_английский", num: 45, answer: 3, image: "question-crops/d18/q-045.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3670, source: "Прогноз_на_экзамен_14_ноября_английский", num: 46, answer: 0, image: "question-crops/d18/q-046.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3671, source: "Прогноз_на_экзамен_14_ноября_английский", num: 47, answer: 3, image: "question-crops/d18/q-047.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3672, source: "Прогноз_на_экзамен_14_ноября_английский", num: 48, answer: 0, image: "question-crops/d18/q-048.jpg", answerImage: "question-crops/d18/answers.jpg" },
  { id: 3673, source: "Тренажер_обратные_функции_9_задание", num: 1, answer: 2, image: "question-crops/d19/q-001.jpg", answerImage: "question-crops/d19/answers.jpg" },
  { id: 3674, source: "Тренажер_обратные_функции_9_задание", num: 2, answer: 1, image: "question-crops/d19/q-002.jpg", answerImage: "question-crops/d19/answers.jpg" },
  { id: 3675, source: "Тренажер_обратные_функции_9_задание", num: 3, answer: 1, image: "question-crops/d19/q-003.jpg", answerImage: "question-crops/d19/answers.jpg" },
  { id: 3676, source: "Mock Exam 10 на английском", num: 1, answer: 0, image: "question-crops/d21/q-001.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3677, source: "Mock Exam 10 на английском", num: 2, answer: 0, image: "question-crops/d21/q-002.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3678, source: "Mock Exam 10 на английском", num: 3, answer: 2, image: "question-crops/d21/q-003.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3679, source: "Mock Exam 10 на английском", num: 4, answer: 2, image: "question-crops/d21/q-004.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3680, source: "Mock Exam 10 на английском", num: 5, answer: 0, image: "question-crops/d21/q-005.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3681, source: "Mock Exam 10 на английском", num: 6, answer: 0, image: "question-crops/d21/q-006.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3682, source: "Mock Exam 10 на английском", num: 7, answer: 1, image: "question-crops/d21/q-007.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3683, source: "Mock Exam 10 на английском", num: 8, answer: 2, image: "question-crops/d21/q-008.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3684, source: "Mock Exam 10 на английском", num: 9, answer: 0, image: "question-crops/d21/q-009.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3685, source: "Mock Exam 10 на английском", num: 10, answer: 2, image: "question-crops/d21/q-010.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3686, source: "Mock Exam 10 на английском", num: 11, answer: 1, image: "question-crops/d21/q-011.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3687, source: "Mock Exam 10 на английском", num: 12, answer: 2, image: "question-crops/d21/q-012.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3688, source: "Mock Exam 10 на английском", num: 13, answer: 0, image: "question-crops/d21/q-013.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3689, source: "Mock Exam 10 на английском", num: 14, answer: 3, image: "question-crops/d21/q-014.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3690, source: "Mock Exam 10 на английском", num: 15, answer: 0, image: "question-crops/d21/q-015.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3691, source: "Mock Exam 10 на английском", num: 16, answer: 3, image: "question-crops/d21/q-016.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3692, source: "Mock Exam 10 на английском", num: 17, answer: 1, image: "question-crops/d21/q-017.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3693, source: "Mock Exam 10 на английском", num: 18, answer: 0, image: "question-crops/d21/q-018.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3694, source: "Mock Exam 10 на английском", num: 19, answer: 3, image: "question-crops/d21/q-019.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3695, source: "Mock Exam 10 на английском", num: 20, answer: 1, image: "question-crops/d21/q-020.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3696, source: "Mock Exam 10 на английском", num: 21, answer: 3, image: "question-crops/d21/q-021.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3697, source: "Mock Exam 10 на английском", num: 22, answer: 3, image: "question-crops/d21/q-022.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3698, source: "Mock Exam 10 на английском", num: 23, answer: 2, image: "question-crops/d21/q-023.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3699, source: "Mock Exam 10 на английском", num: 24, answer: 1, image: "question-crops/d21/q-024.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3700, source: "Mock Exam 10 на английском", num: 25, answer: 0, image: "question-crops/d21/q-025.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3701, source: "Mock Exam 10 на английском", num: 26, answer: 0, image: "question-crops/d21/q-026.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3702, source: "Mock Exam 10 на английском", num: 27, answer: 1, image: "question-crops/d21/q-027.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3703, source: "Mock Exam 10 на английском", num: 28, answer: 2, image: "question-crops/d21/q-028.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3704, source: "Mock Exam 10 на английском", num: 29, answer: 1, image: "question-crops/d21/q-029.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3705, source: "Mock Exam 10 на английском", num: 30, answer: 3, image: "question-crops/d21/q-030.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3706, source: "Mock Exam 10 на английском", num: 31, answer: 3, image: "question-crops/d21/q-031.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3707, source: "Mock Exam 10 на английском", num: 32, answer: 1, image: "question-crops/d21/q-032.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3708, source: "Mock Exam 10 на английском", num: 33, answer: 0, image: "question-crops/d21/q-033.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3709, source: "Mock Exam 10 на английском", num: 34, answer: 1, image: "question-crops/d21/q-034.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3710, source: "Mock Exam 10 на английском", num: 35, answer: 2, image: "question-crops/d21/q-035.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3711, source: "Mock Exam 10 на английском", num: 36, answer: 2, image: "question-crops/d21/q-036.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3712, source: "Mock Exam 10 на английском", num: 37, answer: 1, image: "question-crops/d21/q-037.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3713, source: "Mock Exam 10 на английском", num: 38, answer: 3, image: "question-crops/d21/q-038.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3714, source: "Mock Exam 10 на английском", num: 39, answer: 2, image: "question-crops/d21/q-039.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3715, source: "Mock Exam 10 на английском", num: 40, answer: 2, image: "question-crops/d21/q-040.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3716, source: "Mock Exam 10 на английском", num: 41, answer: 3, image: "question-crops/d21/q-041.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3717, source: "Mock Exam 10 на английском", num: 42, answer: 3, image: "question-crops/d21/q-042.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3718, source: "Mock Exam 10 на английском", num: 43, answer: 1, image: "question-crops/d21/q-043.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3719, source: "Mock Exam 10 на английском", num: 44, answer: 2, image: "question-crops/d21/q-044.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3720, source: "Mock Exam 10 на английском", num: 45, answer: 3, image: "question-crops/d21/q-045.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3721, source: "Mock Exam 10 на английском", num: 46, answer: 0, image: "question-crops/d21/q-046.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3722, source: "Mock Exam 10 на английском", num: 47, answer: 3, image: "question-crops/d21/q-047.jpg", answerImage: "question-crops/d21/answers.jpg" },
  { id: 3723, source: "Mock Exam 10 на английском", num: 48, answer: 1, image: "question-crops/d21/q-048.jpg", answerImage: "question-crops/d21/answers.jpg" },
];

const CROP_SOURCES = [
  { name: "CSCA 15 марта 2026 на английском", dir: "d03", count: 48 },
  { name: "CSCA 25 апреля 2026 на английском", dir: "d04", count: 48 },
  { name: "CSCA 25 января 2026 на английском", dir: "d05", count: 48 },
  { name: "CSCA 27 июня 2026 на английском", dir: "d06", count: 48 },
  { name: "CSCA_прогноз_mock_на_27_июня_на_английском", dir: "d07", count: 48 },
  { name: "Mock Exam 3 на английском", dir: "d10", count: 48 },
  { name: "Mock Exam 4 на английском", dir: "d11", count: 48 },
  { name: "Mock Exam 5 на английском", dir: "d12", count: 48 },
  { name: "Mock Exam 6 на английском", dir: "d13", count: 48 },
  { name: "Mock Exam 7 на английском", dir: "d14", count: 48 },
  { name: "Mock Exam 8 на английском", dir: "d15", count: 48 },
  { name: "Mock Exam 9 на английском", dir: "d16", count: 48 },
  { name: "мини-сборник на англ", dir: "d17", count: 48 },
  { name: "Прогноз_на_экзамен_14_ноября_английский", dir: "d18", count: 48 },
  { name: "Тренажер_обратные_функции_9_задание", dir: "d19", count: 3 },
  { name: "Mock Exam 10 на английском", dir: "d21", count: 48 },
];
/* ==== similar-bank.js ==== */
/* Similar exercises for the mistake-review mode (same exam position + closest wording). */
const SIMILAR = {
  3001: [3385, 3289, 3241],
  3002: [3290, 3626, 3242],
  3003: [3291, 3099, 3387],
  3004: [3148, 3292, 3196],
  3005: [3293, 3389, 3149],
  3006: [3630, 3294, 3150],
  3007: [3295, 3487, 3151],
  3008: [3296, 3440, 3632],
  3009: [3297, 3249, 3585],
  3010: [3298, 3394, 3538],
  3011: [3299, 3539, 3059],
  3012: [3300, 3540, 3348],
  3013: [3301, 3637, 3541],
  3014: [3302, 3638, 3158],
  3015: [3303, 3063, 3255],
  3016: [3304, 3112, 3592],
  3017: [3401, 3305, 3209],
  3018: [3306, 3258, 3594],
  3019: [3403, 3307, 3595],
  3020: [3308, 3068, 3404],
  3021: [3309, 3405, 3357],
  3022: [3310, 3070, 3262],
  3023: [3311, 3455, 3167],
  3024: [3312, 3408, 3600],
  3025: [3409, 3073, 3313],
  3026: [3602, 3266, 3314],
  3027: [3315, 3411, 3075],
  3028: [3316, 3412, 3076],
  3029: [3317, 3173, 3077],
  3030: [3318, 3366, 3654],
  3031: [3319, 3415, 3079],
  3032: [3608, 3320, 3656],
  3033: [3273, 3321, 3609],
  3034: [3418, 3226, 3322],
  3035: [3323, 3131, 3611],
  3036: [3324, 3084, 3420],
  3037: [3277, 3325, 3373],
  3038: [3326, 3422, 3374],
  3039: [3327, 3375, 3423],
  3040: [3328, 3376, 3184],
  3041: [3089, 3281, 3329],
  3042: [3330, 3618, 3666],
  3043: [3427, 3235, 3283],
  3044: [3332, 3620, 3428],
  3045: [3141, 3333, 3381],
  3046: [3430, 3334, 3670],
  3047: [3335, 3431, 3095],
  3048: [3336, 3288, 3624],
  3049: [3625, 3193, 3385],
  3050: [3242, 3002, 3626],
  3051: [3099, 3579, 3291],
  3052: [3340, 3148, 3292],
  3053: [3101, 3341, 3581],
  3054: [3198, 3342, 3102],
  3055: [3103, 3199, 3247],
  3056: [3248, 3584, 3200],
  3057: [3249, 3201, 3153],
  3058: [3346, 3202, 3442],
  3059: [3587, 3155, 3443],
  3060: [3108, 3396, 3588],
  3061: [3349, 3253, 3109],
  3062: [3350, 3110, 3398],
  3063: [3255, 3351, 3303],
  3064: [3400, 3352, 3592],
  3065: [3353, 3017, 3401],
  3066: [3258, 3306, 3018],
  3067: [3259, 3355, 3211],
  3068: [3404, 3356, 3596],
  3069: [3261, 3357, 3597],
  3070: [3598, 3358, 3022],
  3071: [3359, 3263, 3599],
  3072: [3264, 3408, 3600],
  3073: [3313, 3025, 3409],
  3074: [3314, 3602, 3026],
  3075: [3267, 3219, 3603],
  3076: [3412, 3268, 3460],
  3077: [3605, 3365, 3413],
  3078: [3366, 3318, 3606],
  3079: [3031, 3319, 3367],
  3080: [3416, 3512, 3368],
  3081: [3609, 3657, 3177],
  3082: [3034, 3178, 3418],
  3083: [3227, 3275, 3611],
  3084: [3420, 3036, 3324],
  3085: [3229, 3421, 3613],
  3086: [3230, 3134, 3614],
  3087: [3615, 3663, 3135],
  3088: [3184, 3520, 3472],
  3089: [3617, 3041, 3425],
  3090: [3426, 3138, 3330],
  3091: [3331, 3235, 3283],
  3092: [3236, 3380, 3284],
  3093: [3189, 3525, 3477],
  3094: [3382, 3238, 3670],
  3095: [3671, 3239, 3383],
  3096: [3288, 3624, 3336],
  3097: [3241, 3193, 3049],
  3098: [3386, 3338, 3290],
  3099: [3291, 3003, 3387],
  3100: [3148, 3196, 3244],
  3101: [3053, 3341, 3581],
  3102: [3198, 3054, 3342],
  3103: [3391, 3199, 3343],
  3104: [3056, 3248, 3584],
  3105: [3393, 3249, 3201],
  3106: [3586, 3346, 3538],
  3107: [3059, 3155, 3443],
  3108: [3060, 3396, 3588],
  3109: [3589, 3253, 3205],
  3110: [3398, 3206, 3062],
  3111: [3063, 3159, 3447],
  3112: [3208, 3016, 3304],
  3113: [3449, 3641, 3161],
  3114: [3402, 3210, 3642],
  3115: [3259, 3643, 3211],
  3116: [3212, 3068, 3404],
  3117: [3213, 3645, 3357],
  3118: [3646, 3070, 3166],
  3119: [3455, 3167, 3503],
  3120: [3168, 3456, 3504],
  3121: [3649, 3073, 3025],
  3122: [3506, 3362, 3170],
  3123: [3363, 3459, 3507],
  3124: [3412, 3076, 3364],
  3125: [3221, 3269, 3653],
  3126: [3222, 3318, 3030],
  3127: [3223, 3079, 3031],
  3128: [3368, 3320, 3416],
  3129: [3321, 3369, 3273],
  3130: [3178, 3514, 3658],
  3131: [3515, 3659, 3035],
  3132: [3516, 3468, 3180],
  3133: [3613, 3277, 3469],
  3134: [3086, 3230, 3614],
  3135: [3279, 3519, 3183],
  3136: [3280, 3088, 3472],
  3137: [3185, 3521, 3089],
  3138: [3378, 3426, 3042],
  3139: [3427, 3331, 3043],
  3140: [3668, 3380, 3428],
  3141: [3045, 3333, 3381],
  3142: [3622, 3670, 3094],
  3143: [3431, 3047, 3335],
  3144: [3432, 3384, 3672],
  3145: [3433, 3481, 3529],
  3146: [3434, 3482, 3626],
  3147: [3627, 3435, 3483],
  3148: [3292, 3196, 3244],
  3149: [3437, 3485, 3245],
  3150: [3486, 3438, 3534],
  3151: [3439, 3487, 3631],
  3152: [3632, 3296, 3440],
  3153: [3489, 3441, 3633],
  3154: [3634, 3442, 3490],
  3155: [3443, 3491, 3635],
  3156: [3444, 3492, 3012],
  3157: [3493, 3445, 3301],
  3158: [3494, 3638, 3446],
  3159: [3447, 3495, 3639],
  3160: [3640, 3448, 3496],
  3161: [3497, 3449, 3641],
  3162: [3450, 3498, 3594],
  3163: [3451, 3499, 3211],
  3164: [3500, 3452, 3644],
  3165: [3501, 3453, 3645],
  3166: [3502, 3454, 3646],
  3167: [3455, 3503, 3647],
  3168: [3456, 3504, 3648],
  3169: [3505, 3457, 3649],
  3170: [3458, 3506, 3650],
  3171: [3507, 3651, 3459],
  3172: [3460, 3508, 3268],
  3173: [3461, 3509, 3029],
  3174: [3510, 3654, 3462],
  3175: [3463, 3511, 3607],
  3176: [3512, 3464, 3272],
  3177: [3513, 3465, 3609],
  3178: [3466, 3514, 3082],
  3179: [3515, 3467, 3659],
  3180: [3468, 3516, 3132],
  3181: [3517, 3661, 3469],
  3182: [3518, 3470, 3662],
  3183: [3519, 3471, 3135],
  3184: [3520, 3088, 3472],
  3185: [3521, 3473, 3665],
  3186: [3474, 3522, 3330],
  3187: [3523, 3475, 3235],
  3188: [3476, 3524, 3428],
  3189: [3525, 3477, 3093],
  3190: [3478, 3526, 3382],
  3191: [3479, 3527, 3047],
  3192: [3528, 3480, 3384],
  3193: [3241, 3049, 3385],
  3194: [3386, 3242, 3050],
  3195: [3627, 3147, 3243],
  3196: [3148, 3244, 3436],
  3197: [3149, 3437, 3485],
  3198: [3342, 3102, 3054],
  3199: [3103, 3391, 3343],
  3200: [3584, 3248, 3056],
  3201: [3249, 3585, 3105],
  3202: [3250, 3058, 3346],
  3203: [3155, 3443, 3491],
  3204: [3252, 3348, 3396],
  3205: [3589, 3109, 3253],
  3206: [3110, 3398, 3542],
  3207: [3543, 3159, 3447],
  3208: [3640, 3160, 3112],
  3209: [3593, 3305, 3017],
  3210: [3402, 3114, 3258],
  3211: [3259, 3643, 3115],
  3212: [3644, 3500, 3452],
  3213: [3117, 3645, 3453],
  3214: [3598, 3646, 3118],
  3215: [3407, 3071, 3359],
  3216: [3024, 3312, 3648],
  3217: [3601, 3265, 3361],
  3218: [3314, 3602, 3266],
  3219: [3075, 3267, 3603],
  3220: [3604, 3652, 3412],
  3221: [3653, 3125, 3461],
  3222: [3126, 3510, 3654],
  3223: [3127, 3079, 3031],
  3224: [3272, 3512, 3464],
  3225: [3321, 3273, 3129],
  3226: [3322, 3418, 3034],
  3227: [3275, 3083, 3611],
  3228: [3612, 3276, 3420],
  3229: [3421, 3085, 3613],
  3230: [3086, 3134, 3614],
  3231: [3279, 3183, 3519],
  3232: [3280, 3136, 3088],
  3233: [3377, 3185, 3473],
  3234: [3282, 3474, 3522],
  3235: [3283, 3331, 3043],
  3236: [3092, 3284, 3380],
  3237: [3285, 3429, 3045],
  3238: [3382, 3094, 3670],
  3239: [3383, 3671, 3095],
  3240: [3144, 3336, 3048],
  3241: [3193, 3385, 3001],
  3242: [3626, 3002, 3290],
  3243: [3435, 3483, 3195],
  3244: [3292, 3148, 3196],
  3245: [3149, 3437, 3485],
  3246: [3390, 3582, 3006],
  3247: [3535, 3343, 3583],
  3248: [3056, 3584, 3200],
  3249: [3201, 3105, 3393],
  3250: [3202, 3538, 3394],
  3251: [3395, 3587, 3299],
  3252: [3396, 3204, 3588],
  3253: [3589, 3109, 3301],
  3254: [3590, 3350, 3062],
  3255: [3063, 3351, 3591],
  3256: [3400, 3064, 3592],
  3257: [3449, 3161, 3641],
  3258: [3018, 3306, 3642],
  3259: [3115, 3643, 3211],
  3260: [3404, 3068, 3308],
  3261: [3069, 3357, 3645],
  3262: [3598, 3358, 3070],
  3263: [3359, 3071, 3407],
  3264: [3408, 3600, 3072],
  3265: [3361, 3313, 3073],
  3266: [3314, 3602, 3218],
  3267: [3075, 3603, 3219],
  3268: [3460, 3508, 3172],
  3269: [3653, 3413, 3605],
  3270: [3606, 3078, 3414],
  3271: [3607, 3511, 3463],
  3272: [3464, 3224, 3176],
  3273: [3033, 3321, 3609],
  3274: [3610, 3418, 3514],
  3275: [3227, 3611, 3083],
  3276: [3228, 3612, 3324],
  3277: [3325, 3037, 3133],
  3278: [3614, 3086, 3230],
  3279: [3135, 3231, 3519],
  3280: [3232, 3136, 3424],
  3281: [3329, 3617, 3425],
  3282: [3666, 3234, 3474],
  3283: [3235, 3331, 3043],
  3284: [3236, 3092, 3380],
  3285: [3237, 3045, 3141],
  3286: [3238, 3094, 3190],
  3287: [3335, 3671, 3047],
  3288: [3336, 3624, 3048],
  3289: [3385, 3001, 3049],
  3290: [3002, 3242, 3098],
  3291: [3003, 3099, 3387],
  3292: [3148, 3244, 3196],
  3293: [3005, 3389, 3149],
  3294: [3006, 3630, 3486],
  3295: [3007, 3487, 3151],
  3296: [3008, 3632, 3152],
  3297: [3009, 3345, 3249],
  3298: [3010, 3346, 3106],
  3299: [3539, 3011, 3587],
  3300: [3012, 3540, 3156],
  3301: [3637, 3013, 3541],
  3302: [3014, 3446, 3398],
  3303: [3015, 3063, 3399],
  3304: [3016, 3256, 3112],
  3305: [3017, 3401, 3209],
  3306: [3018, 3258, 3594],
  3307: [3019, 3403, 3595],
  3308: [3020, 3404, 3068],
  3309: [3021, 3405, 3069],
  3310: [3022, 3358, 3262],
  3311: [3023, 3359, 3263],
  3312: [3024, 3600, 3360],
  3313: [3409, 3073, 3025],
  3314: [3602, 3218, 3266],
  3315: [3027, 3411, 3267],
  3316: [3028, 3412, 3076],
  3317: [3029, 3365, 3173],
  3318: [3030, 3174, 3078],
  3319: [3031, 3415, 3079],
  3320: [3032, 3656, 3608],
  3321: [3033, 3273, 3609],
  3322: [3226, 3418, 3034],
  3323: [3035, 3131, 3611],
  3324: [3036, 3420, 3084],
  3325: [3277, 3037, 3133],
  3326: [3038, 3422, 3374],
  3327: [3039, 3615, 3375],
  3328: [3040, 3376, 3184],
  3329: [3281, 3425, 3617],
  3330: [3042, 3618, 3666],
  3331: [3235, 3283, 3091],
  3332: [3620, 3044, 3428],
  3333: [3045, 3381, 3141],
  3334: [3430, 3046, 3142],
  3335: [3047, 3287, 3431],
  3336: [3048, 3288, 3624],
  3337: [3385, 3193, 3289],
  3338: [3098, 3386, 3242],
  3339: [3579, 3291, 3003],
  3340: [3052, 3148, 3196],
  3341: [3101, 3053, 3581],
  3342: [3198, 3054, 3102],
  3343: [3199, 3391, 3247],
  3344: [3392, 3104, 3056],
  3345: [3297, 3441, 3633],
  3346: [3058, 3106, 3586],
  3347: [3203, 3587, 3299],
  3348: [3204, 3588, 3252],
  3349: [3061, 3541, 3253],
  3350: [3062, 3590, 3254],
  3351: [3591, 3063, 3495],
  3352: [3592, 3400, 3064],
  3353: [3257, 3065, 3305],
  3354: [3306, 3594, 3018],
  3355: [3067, 3643, 3451],
  3356: [3068, 3404, 3596],
  3357: [3597, 3069, 3261],
  3358: [3070, 3598, 3262],
  3359: [3071, 3263, 3599],
  3360: [3600, 3408, 3264],
  3361: [3265, 3601, 3313],
  3362: [3410, 3506, 3170],
  3363: [3603, 3459, 3507],
  3364: [3268, 3412, 3460],
  3365: [3077, 3413, 3605],
  3366: [3414, 3078, 3030],
  3367: [3079, 3031, 3655],
  3368: [3320, 3656, 3032],
  3369: [3417, 3657, 3609],
  3370: [3418, 3226, 3322],
  3371: [3611, 3419, 3275],
  3372: [3276, 3324, 3228],
  3373: [3469, 3181, 3517],
  3374: [3422, 3518, 3326],
  3375: [3519, 3183, 3615],
  3376: [3328, 3616, 3040],
  3377: [3233, 3185, 3473],
  3378: [3138, 3330, 3426],
  3379: [3139, 3427, 3043],
  3380: [3092, 3236, 3284],
  3381: [3333, 3141, 3045],
  3382: [3094, 3238, 3670],
  3383: [3239, 3671, 3095],
  3384: [3048, 3624, 3336],
  3385: [3289, 3001, 3241],
  3386: [3098, 3242, 3194],
  3387: [3003, 3099, 3147],
  3388: [3196, 3580, 3004],
  3389: [3005, 3293, 3149],
  3390: [3246, 3582, 3630],
  3391: [3103, 3199, 3343],
  3392: [3344, 3104, 3200],
  3393: [3105, 3537, 3249],
  3394: [3586, 3058, 3346],
  3395: [3251, 3587, 3299],
  3396: [3252, 3060, 3588],
  3397: [3061, 3541, 3157],
  3398: [3110, 3206, 3062],
  3399: [3591, 3303, 3255],
  3400: [3592, 3064, 3352],
  3401: [3017, 3305, 3209],
  3402: [3210, 3114, 3258],
  3403: [3019, 3307, 3595],
  3404: [3596, 3068, 3308],
  3405: [3021, 3597, 3309],
  3406: [3070, 3598, 3358],
  3407: [3599, 3263, 3071],
  3408: [3600, 3264, 3360],
  3409: [3025, 3313, 3073],
  3410: [3362, 3266, 3218],
  3411: [3027, 3315, 3075],
  3412: [3076, 3268, 3364],
  3413: [3605, 3653, 3077],
  3414: [3366, 3606, 3510],
  3415: [3319, 3031, 3079],
  3416: [3080, 3368, 3512],
  3417: [3369, 3273, 3657],
  3418: [3226, 3322, 3034],
  3419: [3611, 3275, 3371],
  3420: [3084, 3324, 3036],
  3421: [3229, 3085, 3613],
  3422: [3326, 3374, 3038],
  3423: [3615, 3087, 3375],
  3424: [3184, 3088, 3472],
  3425: [3281, 3329, 3617],
  3426: [3090, 3618, 3138],
  3427: [3043, 3139, 3331],
  3428: [3332, 3620, 3668],
  3429: [3237, 3285, 3045],
  3430: [3334, 3046, 3286],
  3431: [3335, 3671, 3047],
  3432: [3144, 3384, 3672],
  3433: [3145, 3481, 3289],
  3434: [3146, 3482, 3194],
  3435: [3483, 3147, 3531],
  3436: [3148, 3196, 3244],
  3437: [3149, 3485, 3245],
  3438: [3486, 3150, 3534],
  3439: [3487, 3151, 3631],
  3440: [3008, 3632, 3152],
  3441: [3153, 3489, 3345],
  3442: [3490, 3154, 3634],
  3443: [3491, 3155, 3635],
  3444: [3156, 3492, 3012],
  3445: [3493, 3157, 3301],
  3446: [3494, 3158, 3638],
  3447: [3495, 3159, 3639],
  3448: [3160, 3640, 3496],
  3449: [3641, 3497, 3161],
  3450: [3162, 3498, 3594],
  3451: [3499, 3163, 3643],
  3452: [3164, 3500, 3644],
  3453: [3501, 3165, 3645],
  3454: [3166, 3502, 3262],
  3455: [3167, 3503, 3647],
  3456: [3504, 3168, 3648],
  3457: [3649, 3505, 3169],
  3458: [3170, 3506, 3650],
  3459: [3171, 3507, 3651],
  3460: [3268, 3508, 3172],
  3461: [3173, 3509, 3221],
  3462: [3654, 3174, 3510],
  3463: [3175, 3511, 3607],
  3464: [3512, 3176, 3272],
  3465: [3177, 3513, 3609],
  3466: [3514, 3178, 3658],
  3467: [3515, 3179, 3659],
  3468: [3516, 3180, 3660],
  3469: [3181, 3517, 3661],
  3470: [3518, 3662, 3182],
  3471: [3519, 3183, 3663],
  3472: [3520, 3664, 3184],
  3473: [3521, 3185, 3665],
  3474: [3522, 3186, 3042],
  3475: [3523, 3187, 3427],
  3476: [3524, 3188, 3092],
  3477: [3525, 3189, 3669],
  3478: [3190, 3526, 3382],
  3479: [3527, 3191, 3335],
  3480: [3192, 3528, 3672],
  3481: [3433, 3145, 3241],
  3482: [3146, 3434, 3626],
  3483: [3435, 3147, 3531],
  3484: [3436, 3148, 3196],
  3485: [3149, 3437, 3245],
  3486: [3438, 3150, 3294],
  3487: [3439, 3151, 3631],
  3488: [3632, 3152, 3296],
  3489: [3153, 3441, 3633],
  3490: [3442, 3634, 3154],
  3491: [3443, 3155, 3635],
  3492: [3156, 3444, 3012],
  3493: [3157, 3445, 3301],
  3494: [3446, 3158, 3638],
  3495: [3639, 3447, 3159],
  3496: [3640, 3160, 3448],
  3497: [3161, 3449, 3641],
  3498: [3162, 3450, 3594],
  3499: [3451, 3163, 3643],
  3500: [3164, 3452, 3644],
  3501: [3453, 3165, 3645],
  3502: [3166, 3454, 3262],
  3503: [3455, 3167, 3119],
  3504: [3456, 3168, 3648],
  3505: [3169, 3457, 3649],
  3506: [3170, 3458, 3650],
  3507: [3651, 3171, 3459],
  3508: [3460, 3172, 3268],
  3509: [3173, 3461, 3221],
  3510: [3174, 3654, 3462],
  3511: [3175, 3463, 3607],
  3512: [3176, 3464, 3272],
  3513: [3177, 3465, 3609],
  3514: [3466, 3658, 3178],
  3515: [3467, 3179, 3659],
  3516: [3468, 3660, 3132],
  3517: [3181, 3661, 3469],
  3518: [3470, 3662, 3182],
  3519: [3183, 3471, 3135],
  3520: [3184, 3472, 3088],
  3521: [3473, 3185, 3665],
  3522: [3474, 3186, 3042],
  3523: [3475, 3187, 3427],
  3524: [3476, 3188, 3092],
  3525: [3189, 3477, 3669],
  3526: [3190, 3478, 3382],
  3527: [3479, 3191, 3335],
  3528: [3192, 3480, 3384],
  3529: [3001, 3097, 3241],
  3530: [3194, 3290, 3626],
  3531: [3435, 3483, 3003],
  3532: [3292, 3148, 3196],
  3533: [3581, 3149, 3437],
  3534: [3150, 3438, 3486],
  3535: [3247, 3391, 3343],
  3536: [3584, 3200, 3248],
  3537: [3393, 3105, 3249],
  3538: [3586, 3250, 3106],
  3539: [3299, 3011, 3587],
  3540: [3300, 3012, 3636],
  3541: [3301, 3637, 3013],
  3542: [3206, 3110, 3398],
  3543: [3207, 3111, 3159],
  3544: [3016, 3064, 3112],
  3545: [3017, 3065, 3113],
  3546: [3018, 3066, 3114],
  3547: [3019, 3067, 3115],
  3548: [3020, 3068, 3116],
  3549: [3021, 3069, 3117],
  3550: [3022, 3070, 3118],
  3551: [3023, 3071, 3119],
  3552: [3024, 3072, 3120],
  3553: [3025, 3073, 3121],
  3554: [3026, 3074, 3122],
  3555: [3027, 3075, 3123],
  3556: [3028, 3076, 3124],
  3557: [3029, 3077, 3125],
  3558: [3030, 3078, 3126],
  3559: [3031, 3079, 3127],
  3560: [3032, 3080, 3128],
  3561: [3033, 3081, 3129],
  3562: [3034, 3082, 3130],
  3563: [3035, 3083, 3131],
  3564: [3036, 3084, 3132],
  3565: [3037, 3085, 3133],
  3566: [3038, 3086, 3134],
  3567: [3039, 3087, 3135],
  3568: [3040, 3088, 3136],
  3569: [3041, 3089, 3137],
  3570: [3042, 3090, 3138],
  3571: [3043, 3091, 3139],
  3572: [3044, 3092, 3140],
  3573: [3045, 3093, 3141],
  3574: [3046, 3094, 3142],
  3575: [3047, 3095, 3143],
  3576: [3048, 3096, 3144],
  3577: [3001, 3049, 3097],
  3578: [3002, 3050, 3098],
  3579: [3051, 3387, 3147],
  3580: [3196, 3148, 3244],
  3581: [3533, 3149, 3437],
  3582: [3246, 3390, 3198],
  3583: [3199, 3247, 3343],
  3584: [3200, 3248, 3056],
  3585: [3201, 3249, 3105],
  3586: [3538, 3106, 3346],
  3587: [3299, 3539, 3059],
  3588: [3252, 3396, 3060],
  3589: [3253, 3109, 3205],
  3590: [3254, 3350, 3062],
  3591: [3399, 3351, 3063],
  3592: [3352, 3400, 3064],
  3593: [3209, 3449, 3305],
  3594: [3018, 3162, 3450],
  3595: [3307, 3403, 3019],
  3596: [3404, 3068, 3308],
  3597: [3357, 3405, 3069],
  3598: [3070, 3262, 3358],
  3599: [3407, 3071, 3359],
  3600: [3408, 3264, 3360],
  3601: [3217, 3361, 3265],
  3602: [3314, 3026, 3218],
  3603: [3267, 3075, 3219],
  3604: [3220, 3652, 3076],
  3605: [3413, 3077, 3653],
  3606: [3270, 3078, 3366],
  3607: [3271, 3463, 3511],
  3608: [3032, 3656, 3320],
  3609: [3081, 3657, 3177],
  3610: [3418, 3226, 3322],
  3611: [3419, 3275, 3371],
  3612: [3228, 3276, 3420],
  3613: [3229, 3421, 3133],
  3614: [3230, 3086, 3134],
  3615: [3087, 3663, 3375],
  3616: [3376, 3088, 3184],
  3617: [3089, 3281, 3425],
  3618: [3330, 3042, 3426],
  3619: [3043, 3427, 3235],
  3620: [3332, 3428, 3044],
  3621: [3237, 3333, 3381],
  3622: [3142, 3670, 3094],
  3623: [3335, 3671, 3047],
  3624: [3288, 3336, 3048],
  3625: [3049, 3289, 3001],
  3626: [3242, 3002, 3290],
  3627: [3147, 3435, 3483],
  3628: [3148, 3436, 3484],
  3629: [3149, 3437, 3485],
  3630: [3006, 3294, 3150],
  3631: [3439, 3487, 3151],
  3632: [3152, 3296, 3440],
  3633: [3153, 3489, 3441],
  3634: [3490, 3154, 3442],
  3635: [3155, 3443, 3491],
  3636: [3540, 3348, 3204],
  3637: [3301, 3013, 3541],
  3638: [3158, 3446, 3494],
  3639: [3495, 3447, 3159],
  3640: [3160, 3496, 3448],
  3641: [3449, 3497, 3161],
  3642: [3258, 3114, 3306],
  3643: [3115, 3259, 3211],
  3644: [3212, 3500, 3452],
  3645: [3213, 3453, 3501],
  3646: [3118, 3166, 3502],
  3647: [3455, 3167, 3503],
  3648: [3168, 3504, 3456],
  3649: [3457, 3505, 3169],
  3650: [3170, 3458, 3506],
  3651: [3507, 3171, 3459],
  3652: [3220, 3604, 3268],
  3653: [3221, 3413, 3605],
  3654: [3462, 3174, 3510],
  3655: [3463, 3367, 3607],
  3656: [3608, 3320, 3032],
  3657: [3609, 3081, 3177],
  3658: [3514, 3466, 3178],
  3659: [3179, 3515, 3467],
  3660: [3516, 3468, 3180],
  3661: [3181, 3517, 3469],
  3662: [3470, 3518, 3182],
  3663: [3471, 3087, 3183],
  3664: [3472, 3184, 3520],
  3665: [3521, 3473, 3185],
  3666: [3282, 3042, 3330],
  3667: [3619, 3523, 3475],
  3668: [3428, 3140, 3380],
  3669: [3525, 3477, 3189],
  3670: [3094, 3382, 3238],
  3671: [3095, 3239, 3383],
  3672: [3336, 3048, 3624],
  3673: [3001, 3049, 3097],
  3674: [3002, 3050, 3098],
  3675: [3003, 3051, 3099],
  3676: [3001, 3049, 3097],
  3677: [3002, 3050, 3098],
  3678: [3003, 3051, 3099],
  3679: [3004, 3052, 3100],
  3680: [3005, 3053, 3101],
  3681: [3006, 3054, 3102],
  3682: [3007, 3055, 3103],
  3683: [3008, 3056, 3104],
  3684: [3009, 3057, 3105],
  3685: [3010, 3058, 3106],
  3686: [3011, 3059, 3107],
  3687: [3012, 3060, 3108],
  3688: [3013, 3061, 3109],
  3689: [3014, 3062, 3110],
  3690: [3015, 3063, 3111],
  3691: [3016, 3064, 3112],
  3692: [3017, 3065, 3113],
  3693: [3018, 3066, 3114],
  3694: [3019, 3067, 3115],
  3695: [3020, 3068, 3116],
  3696: [3021, 3069, 3117],
  3697: [3022, 3070, 3118],
  3698: [3023, 3071, 3119],
  3699: [3024, 3072, 3120],
  3700: [3025, 3073, 3121],
  3701: [3026, 3074, 3122],
  3702: [3027, 3075, 3123],
  3703: [3028, 3076, 3124],
  3704: [3029, 3077, 3125],
  3705: [3030, 3078, 3126],
  3706: [3031, 3079, 3127],
  3707: [3032, 3080, 3128],
  3708: [3033, 3081, 3129],
  3709: [3034, 3082, 3130],
  3710: [3035, 3083, 3131],
  3711: [3036, 3084, 3132],
  3712: [3037, 3085, 3133],
  3713: [3038, 3086, 3134],
  3714: [3039, 3087, 3135],
  3715: [3040, 3088, 3136],
  3716: [3041, 3089, 3137],
  3717: [3042, 3090, 3138],
  3718: [3043, 3091, 3139],
  3719: [3044, 3092, 3140],
  3720: [3045, 3093, 3141],
  3721: [3046, 3094, 3142],
  3722: [3047, 3095, 3143],
  3723: [3048, 3096, 3144],
};
/* ==== formula-quiz.js ==== */
/* Formula knowledge test — based on the formula booklet the user provided. */
const FORMULA_TEST = [
  { id: 4001, topic: 'numbers', q: 'Which notation means "x belongs to set A"?', options: ['x ⊆ A', 'x ∈ A', 'A ∈ x', '{x} ⊆ A'], answer: 1,
    exp: 'The symbol ∈ means "is an element of". A ⊆ B means "is a subset of".',
    qRu: 'Какой знак означает «x принадлежит множеству A»?', optionsRu: ['x ⊆ A', 'x ∈ A', 'A ∈ x', '{x} ⊆ A'],
    expRu: 'Символ ∈ означает «является элементом». Знак ⊆ означает «является подмножеством».' },
  { id: 4002, topic: 'numbers', q: 'The intersection of sets A and B is written as:', options: ['A ∪ B', 'A ∩ B', 'A \\ B', 'A ⊆ B'], answer: 1,
    exp: 'Intersection A ∩ B contains elements that are in both sets.',
    qRu: 'Пересечение множеств A и B записывается как:', optionsRu: ['A ∪ B', 'A ∩ B', 'A \\ B', 'A ⊆ B'],
    expRu: 'Пересечение A ∩ B содержит элементы, которые есть в обоих множествах.' },
  { id: 4003, topic: 'numbers', q: 'The union of sets A and B is:', options: ['A ∩ B', 'A ∪ B', 'A ⊂ B', '∅'], answer: 1,
    exp: 'Union A ∪ B contains all elements of A or B.',
    qRu: 'Объединение множеств A и B — это:', optionsRu: ['A ∩ B', 'A ∪ B', 'A ⊂ B', '∅'],
    expRu: 'Объединение A ∪ B содержит все элементы A или B.' },
  { id: 4004, topic: 'numbers', q: 'The empty set is denoted by:', options: ['∅', 'ℝ', 'ℕ', '∈'], answer: 0,
    exp: '∅ is the empty set; it contains no elements.',
    qRu: 'Пустое множество обозначается:', optionsRu: ['∅', 'ℝ', 'ℕ', '∈'],
    expRu: '∅ — пустое множество, в нём нет элементов.' },
  { id: 4005, topic: 'numbers', q: 'Which number set does ℚ represent?', options: ['Natural', 'Integers', 'Rational', 'Real'], answer: 2,
    exp: 'ℚ is the set of rational numbers; ℤ integers, ℕ natural, ℝ real.',
    qRu: 'Какое числовое множество обозначает ℚ?', optionsRu: ['Натуральные', 'Целые', 'Рациональные', 'Действительные'],
    expRu: 'ℚ — рациональные числа; ℤ — целые, ℕ — натуральные, ℝ — действительные.' },
  { id: 4006, topic: 'functions', q: 'A function is even if:', options: ['f(−x) = −f(x)', 'f(−x) = f(x)', 'f(x + 1) = f(x)', 'f(x) > 0'], answer: 1,
    exp: 'Even functions are symmetric about the y-axis: f(−x) = f(x).',
    qRu: 'Функция чётная, если:', optionsRu: ['f(−x) = −f(x)', 'f(−x) = f(x)', 'f(x + 1) = f(x)', 'f(x) > 0'],
    expRu: 'Чётная функция симметрична относительно оси ординат: f(−x) = f(x).' },
  { id: 4007, topic: 'functions', q: 'A function is odd if:', options: ['f(−x) = f(x)', 'f(−x) = −f(x)', 'f(x) = x²', 'f(x) ≥ 0'], answer: 1,
    exp: 'Odd functions are symmetric about the origin: f(−x) = −f(x).',
    qRu: 'Функция нечётная, если:', optionsRu: ['f(−x) = f(x)', 'f(−x) = −f(x)', 'f(x) = x²', 'f(x) ≥ 0'],
    expRu: 'Нечётная функция симметрична относительно начала координат: f(−x) = −f(x).' },
  { id: 4008, topic: 'functions', q: 'The graph of y = f(x − 3) is the graph of f(x):', options: ['shifted 3 left', 'shifted 3 right', 'shifted 3 up', 'reflected'], answer: 1,
    exp: 'Replacing x with x − h shifts the graph h units to the right.',
    qRu: 'График y = f(x − 3) — это график f(x):', optionsRu: ['сдвинутый влево на 3', 'сдвинутый вправо на 3', 'сдвинутый вверх на 3', 'отражённый'],
    expRu: 'Замена x на x − h сдвигает график на h вправо.' },
  { id: 4009, topic: 'functions', q: 'The inverse of y = 2x + 3 is:', options: ['y = (x − 3)/2', 'y = 2x − 3', 'y = x/2 + 3', 'y = (x + 3)/2'], answer: 0,
    exp: 'Swap x and y: x = 2y + 3 → y = (x − 3)/2.',
    qRu: 'Обратная функция к y = 2x + 3:', optionsRu: ['y = (x − 3)/2', 'y = 2x − 3', 'y = x/2 + 3', 'y = (x + 3)/2'],
    expRu: 'Меняем x и y местами: x = 2y + 3 → y = (x − 3)/2.' },
  { id: 4010, topic: 'functions', q: 'Graphs of a function and its inverse are symmetric about:', options: ['the x-axis', 'the y-axis', 'the line y = x', 'the origin'], answer: 2,
    exp: 'Inverse functions are reflections of each other across y = x.',
    qRu: 'Графики функции и обратной симметричны относительно:', optionsRu: ['оси Ox', 'оси Oy', 'прямой y = x', 'начала координат'],
    expRu: 'Обратные функции являются отражениями друг друга относительно прямой y = x.' },
  { id: 4011, topic: 'trigonometry', q: 'sin²θ + cos²θ =', options: ['0', '1', '2', 'tan²θ'], answer: 1,
    exp: 'The main Pythagorean identity: sin²θ + cos²θ = 1.',
    qRu: 'sin²θ + cos²θ =', optionsRu: ['0', '1', '2', 'tan²θ'],
    expRu: 'Основное тригонометрическое тождество: sin²θ + cos²θ = 1.' },
  { id: 4012, topic: 'trigonometry', q: 'tan θ equals:', options: ['sin θ / cos θ', 'cos θ / sin θ', '1/sin θ', '1/cos θ'], answer: 0,
    exp: 'tan θ = sin θ / cos θ.',
    qRu: 'tan θ равен:', optionsRu: ['sin θ / cos θ', 'cos θ / sin θ', '1/sin θ', '1/cos θ'],
    expRu: 'tan θ = sin θ / cos θ.' },
  { id: 4013, topic: 'trigonometry', q: 'cos(α + β) =', options: ['cos α cos β + sin α sin β', 'cos α cos β − sin α sin β', 'sin α cos β + cos α sin β', 'cos α + cos β'], answer: 1,
    exp: 'cos(α + β) = cos α cos β − sin α sin β.',
    qRu: 'cos(α + β) =', optionsRu: ['cos α cos β + sin α sin β', 'cos α cos β − sin α sin β', 'sin α cos β + cos α sin β', 'cos α + cos β'],
    expRu: 'cos(α + β) = cos α cos β − sin α sin β.' },
  { id: 4014, topic: 'trigonometry', q: 'sin(α + β) =', options: ['sin α sin β + cos α cos β', 'sin α cos β + cos α sin β', 'sin α cos β − cos α sin β', 'sin α + sin β'], answer: 1,
    exp: 'sin(α + β) = sin α cos β + cos α sin β.',
    qRu: 'sin(α + β) =', optionsRu: ['sin α sin β + cos α cos β', 'sin α cos β + cos α sin β', 'sin α cos β − cos α sin β', 'sin α + sin β'],
    expRu: 'sin(α + β) = sin α cos β + cos α sin β.' },
  { id: 4015, topic: 'trigonometry', q: 'The period of sin x is:', options: ['π', '2π', 'π/2', '4π'], answer: 1,
    exp: 'sin x repeats every 2π radians.',
    qRu: 'Период sin x равен:', optionsRu: ['π', '2π', 'π/2', '4π'],
    expRu: 'sin x повторяется каждые 2π радиан.' },
  { id: 4016, topic: 'trigonometry', q: 'Which quadrant has sin > 0 and cos < 0?', options: ['I', 'II', 'III', 'IV'], answer: 1,
    exp: 'In quadrant II sine is positive and cosine is negative.',
    qRu: 'В какой четверти sin > 0, а cos < 0?', optionsRu: ['I', 'II', 'III', 'IV'],
    expRu: 'Во второй четверти синус положителен, косинус отрицателен.' },
  { id: 4017, topic: 'geometry', q: 'Distance between (x₁,y₁) and (x₂,y₂) is:', options: ['√((x₂−x₁)² + (y₂−y₁)²)', '(x₂−x₁) + (y₂−y₁)', '|x₂−x₁| · |y₂−y₁|', '√((x₂+x₁)² + (y₂+y₁)²)'], answer: 0,
    exp: 'The distance formula follows from Pythagoras.',
    qRu: 'Расстояние между точками (x₁,y₁) и (x₂,y₂):', optionsRu: ['√((x₂−x₁)² + (y₂−y₁)²)', '(x₂−x₁) + (y₂−y₁)', '|x₂−x₁| · |y₂−y₁|', '√((x₂+x₁)² + (y₂+y₁)²)'],
    expRu: 'Формула расстояния следует из теоремы Пифагора.' },
  { id: 4018, topic: 'geometry', q: 'Area of a circle with radius r:', options: ['πr', '2πr', 'πr²', '4πr²'], answer: 2,
    exp: 'Circle area is πr²; circumference is 2πr.',
    qRu: 'Площадь круга радиуса r:', optionsRu: ['πr', '2πr', 'πr²', '4πr²'],
    expRu: 'Площадь круга πr²; длина окружности 2πr.' },
  { id: 4019, topic: 'geometry', q: 'Sum of interior angles of an n-gon:', options: ['(n−2)·180°', 'n·180°', '(n+2)·180°', '360°'], answer: 0,
    exp: 'Sum = (n − 2) × 180°.',
    qRu: 'Сумма внутренних углов n-угольника:', optionsRu: ['(n−2)·180°', 'n·180°', '(n+2)·180°', '360°'],
    expRu: 'Сумма = (n − 2) × 180°.' },
  { id: 4020, topic: 'geometry', q: 'Pythagorean theorem for a right triangle:', options: ['a + b = c', 'a² + b² = c²', 'a² − b² = c²', 'ab = c²'], answer: 1,
    exp: 'For legs a, b and hypotenuse c: a² + b² = c².',
    qRu: 'Теорема Пифагора для прямоугольного треугольника:', optionsRu: ['a + b = c', 'a² + b² = c²', 'a² − b² = c²', 'ab = c²'],
    expRu: 'Для катетов a, b и гипотенузы c: a² + b² = c².' },
  { id: 4021, topic: 'geometry', q: 'For similar figures with scale factor k, the ratio of areas is:', options: ['k', '2k', 'k²', 'k³'], answer: 2,
    exp: 'Lengths scale by k, areas by k², volumes by k³.',
    qRu: 'Для подобных фигур с коэффициентом k отношение площадей:', optionsRu: ['k', '2k', 'k²', 'k³'],
    expRu: 'Длины масштабируются в k раз, площади в k², объёмы в k³.' },
  { id: 4022, topic: 'geometry', q: 'The equation of a circle with center (a,b) and radius r:', options: ['(x−a)² + (y−b)² = r', '(x−a)² + (y−b)² = r²', '(x+a)² + (y+b)² = r²', '(x−a)² − (y−b)² = r²'], answer: 1,
    exp: 'Circle: (x − a)² + (y − b)² = r².',
    qRu: 'Уравнение окружности с центром (a,b) и радиусом r:', optionsRu: ['(x−a)² + (y−b)² = r', '(x−a)² + (y−b)² = r²', '(x+a)² + (y+b)² = r²', '(x−a)² − (y−b)² = r²'],
    expRu: 'Окружность: (x − a)² + (y − b)² = r².' },
  { id: 4023, topic: 'geometry', q: 'Standard form of a parabola with vertex at origin:', options: ['y = ax²', 'y = a/x', 'x² + y² = r²', 'y = ax³'], answer: 0,
    exp: 'A parabola with vertex at the origin is y = ax².',
    qRu: 'Стандартный вид параболы с вершиной в начале координат:', optionsRu: ['y = ax²', 'y = a/x', 'x² + y² = r²', 'y = ax³'],
    expRu: 'Парабола с вершиной в начале координат: y = ax².' },
  { id: 4024, topic: 'geometry', q: 'For an ellipse x²/a² + y²/b² = 1 with a > b, the foci lie:', options: ['on the y-axis', 'on the x-axis', 'at the origin only', 'outside the ellipse'], answer: 1,
    exp: 'The major axis is along x when a > b, so foci are on the x-axis.',
    qRu: 'У эллипса x²/a² + y²/b² = 1 при a > б фокусы лежат:', optionsRu: ['на оси Oy', 'на оси Ox', 'только в начале координат', 'вне эллипса'],
    expRu: 'При a > b большая ось идёт по Ox, значит фокусы на оси Ox.' },
  { id: 4025, topic: 'geometry', q: 'Hyperbola standard form:', options: ['x²/a² + y²/b² = 1', 'x²/a² − y²/b² = 1', 'x² + y² = r²', 'y = ax² + bx + c'], answer: 1,
    exp: 'A hyperbola has a difference of squares equal to 1.',
    qRu: 'Стандартный вид гиперболы:', optionsRu: ['x²/a² + y²/b² = 1', 'x²/a² − y²/b² = 1', 'x² + y² = r²', 'y = ax² + bx + c'],
    expRu: 'У гиперболы разность квадратов равна 1.' },
  { id: 4026, topic: 'geometry', q: 'Eccentricity of an ellipse (a > b):', options: ['e = c/a', 'e = a/c', 'e = b/a', 'e = c/b'], answer: 0,
    exp: 'Eccentricity e = c/a, where c = √(a² − b²).',
    qRu: 'Эксцентриситет эллипса (a > b):', optionsRu: ['e = c/a', 'e = a/c', 'e = b/a', 'e = c/b'],
    expRu: 'Эксцентриситет e = c/a, где c = √(a² − b²).' },
  { id: 4027, topic: 'sequences', q: 'Arithmetic sequence general term:', options: ['aₙ = a₁·rⁿ⁻¹', 'aₙ = a₁ + (n−1)d', 'aₙ = n²', 'aₙ = a₁ + nd'], answer: 1,
    exp: 'Arithmetic: add the common difference d each step.',
    qRu: 'Общий член арифметической прогрессии:', optionsRu: ['aₙ = a₁·rⁿ⁻¹', 'aₙ = a₁ + (n−1)d', 'aₙ = n²', 'aₙ = a₁ + nd'],
    expRu: 'В арифметической прогрессии каждый шаг прибавляют разность d.' },
  { id: 4028, topic: 'sequences', q: 'Geometric sequence general term:', options: ['aₙ = a₁ + (n−1)d', 'aₙ = a₁·rⁿ⁻¹', 'aₙ = a₁/n', 'aₙ = n·r'], answer: 1,
    exp: 'Geometric: multiply by the common ratio r each step.',
    qRu: 'Общий член геометрической прогрессии:', optionsRu: ['aₙ = a₁ + (n−1)d', 'aₙ = a₁·rⁿ⁻¹', 'aₙ = a₁/n', 'aₙ = n·r'],
    expRu: 'В геометрической прогрессии каждый шаг умножают на знаменатель r.' },
  { id: 4029, topic: 'sequences', q: 'Sum of first n natural numbers:', options: ['n(n−1)/2', 'n(n+1)/2', 'n²', '2n'], answer: 1,
    exp: '1 + 2 + … + n = n(n + 1)/2.',
    qRu: 'Сумма первых n натуральных чисел:', optionsRu: ['n(n−1)/2', 'n(n+1)/2', 'n²', '2n'],
    expRu: '1 + 2 + … + n = n(n + 1)/2.' },
  { id: 4030, topic: 'statistics', q: 'Arithmetic mean of x₁ … xₙ:', options: ['Σx / n', 'Σx / (n−1)', 'max − min', 'the middle value'], answer: 0,
    exp: 'Mean = sum of all values divided by their count.',
    qRu: 'Среднее арифметическое x₁ … xₙ:', optionsRu: ['Σx / n', 'Σx / (n−1)', 'max − min', 'середина ряда'],
    expRu: 'Среднее = сумма всех значений, делённая на их количество.' },
  { id: 4031, topic: 'calculus', q: 'Derivative of xⁿ:', options: ['xⁿ⁻¹', 'n·xⁿ⁻¹', 'n·xⁿ', 'xⁿ⁺¹/(n+1)'], answer: 1,
    exp: 'Power rule: (xⁿ)′ = n·xⁿ⁻¹.',
    qRu: 'Производная xⁿ:', optionsRu: ['xⁿ⁻¹', 'n·xⁿ⁻¹', 'n·xⁿ', 'xⁿ⁺¹/(n+1)'],
    expRu: 'Правило степени: (xⁿ)′ = n·xⁿ⁻¹.' },
  { id: 4032, topic: 'calculus', q: 'Derivative of sin x:', options: ['−sin x', 'cos x', '−cos x', 'tan x'], answer: 1,
    exp: '(sin x)′ = cos x.',
    qRu: 'Производная sin x:', optionsRu: ['−sin x', 'cos x', '−cos x', 'tan x'],
    expRu: '(sin x)′ = cos x.' },
  { id: 4033, topic: 'functions', q: 'logₐ(b·c) =', options: ['logₐ b + logₐ c', 'logₐ b · logₐ c', 'logₐ b − logₐ c', '(logₐ b)/(logₐ c)'], answer: 0,
    exp: 'The logarithm of a product is the sum of logarithms.',
    qRu: 'logₐ(b·c) =', optionsRu: ['logₐ b + logₐ c', 'logₐ b · logₐ c', 'logₐ b − logₐ c', '(logₐ b)/(logₐ c)'],
    expRu: 'Логарифм произведения равен сумме логарифмов.' },
  { id: 4034, topic: 'functions', q: 'a⁰ (for a ≠ 0) =', options: ['0', '1', 'a', 'undefined'], answer: 1,
    exp: 'Any non-zero base to the power 0 equals 1.',
    qRu: 'a⁰ (при a ≠ 0) =', optionsRu: ['0', '1', 'a', 'не определено'],
    expRu: 'Любое ненулевое основание в нулевой степени равно 1.' },
  { id: 4035, topic: 'numbers', q: 'Complex number i is defined by:', options: ['i = 1', 'i² = −1', 'i² = 1', 'i = −1'], answer: 1,
    exp: 'The imaginary unit satisfies i² = −1.',
    qRu: 'Мнимая единица i определяется как:', optionsRu: ['i = 1', 'i² = −1', 'i² = 1', 'i = −1'],
    expRu: 'Мнимая единица удовлетворяет i² = −1.' }
];

/* ==== app.js ==== */
/* ============================================================
   CSCA Math Prep — application logic (EN / RU)
   ============================================================ */

(function () {
  'use strict';

  const STORAGE_KEY = 'csca-math-prep-v1';
  const ALL_QUESTIONS = QUESTIONS.concat(EXAM_BANK, MOCK_BANK, CROP_BANK, FORMULA_TEST);
  const QMAP = Object.fromEntries(ALL_QUESTIONS.map(q => [q.id, q]));
  const TMAP = Object.fromEntries(TOPICS.map(t => [t.id, t]));

  const app = document.getElementById('app');
  const toastEl = document.getElementById('toast');
  const modalEl = document.getElementById('modal');

  /* ---------------- State ---------------- */
  function defaultState() {
    return {
      version: 1,
      progress: {},   // qid -> { c, w, last }
      mistakes: {},   // qid -> { misses, last }
      sessions: [],   // { date, mode, topic, total, correct, seconds }
      settings: { theme: 'light', lang: 'en', timer: true }
    };
  }

  let state;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    state = Object.assign(defaultState(), JSON.parse(raw));
    if (!state.settings) state.settings = defaultState().settings;
    if (!state.settings.lang) state.settings.lang = 'en';
  } catch (e) {
    state = defaultState();
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (e) { /* storage may be unavailable — app still works in memory */ }
  }

  /* ---------------- Localization ---------------- */
  const lang = () => (state.settings && state.settings.lang) || 'en';
  const ui = (key, en, vars) => {
    let s = (lang() === 'ru' && I18N.ru.ui[key]) ? I18N.ru.ui[key] : en;
    if (vars) Object.entries(vars).forEach(([k, v]) => { s = s.split('{' + k + '}').join(String(v)); });
    return s;
  };
  const tname = tp => lang() === 'ru' ? (I18N.ru.topics[tp.id] || tp.name) : tp.name;
  const dlabel = d => lang() === 'ru' ? I18N.ru.difficulties[d] : DIFFICULTIES[d].label;
  const tq = q => {
    if (lang() !== 'ru') return q;
    const x = I18N.ru.questions[q.id] || (I18N.ru.formulaQuestions && I18N.ru.formulaQuestions[q.id]);
    return x ? Object.assign({}, q, { q: x.q, options: x.options, exp: x.exp }) : q;
  };
  const expText = q => (lang() === 'ru' && q.id >= 1000)
    ? ui('exp_en_label', 'Solution (EN)') + ': ' + q.exp
    : q.exp;
  const qImage = q => {
    if (q && q.image) return q.image;
    if (!q || !q.source || !q.num) return null;
    const m = QUESTION_IMAGES[q.source];
    if (!m) return null;
    return `question-crops/${m.dir}/q-${String(q.num).padStart(3, '0')}.jpg`;
  };
  const answerImage = q => {
    const m = q && q.source ? QUESTION_IMAGES[q.source] : null;
    return m && m.answers ? `question-crops/${m.dir}/answers.jpg` : null;
  };
  const similarFor = id => (typeof SIMILAR !== 'undefined' && SIMILAR[id]) ? SIMILAR[id] : [];

  /* ---------------- Helpers ---------------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  const qById = id => QMAP[id];
  const shuffle = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const fmtTime = sec => {
    sec = Math.max(0, Math.floor(sec));
    return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
  };
  const dateKey = d => d.toISOString().slice(0, 10);
  const prettyDate = iso => {
    const d = new Date(iso);
    return isNaN(d) ? '—' : d.toLocaleDateString(lang() === 'ru' ? 'ru-RU' : undefined, { month: 'short', day: 'numeric' });
  };

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  let modalConfirm = null;
  function showModal(title, message, confirmLabel, onConfirm, danger) {
    modalConfirm = onConfirm;
    modalEl.innerHTML = `
      <div class="modal-box">
        <h3>${esc(title)}</h3>
        <p>${esc(message)}</p>
        <div class="modal-actions">
          <button class="btn btn-ghost" data-action="modal-cancel">${esc(ui('cancel', 'Cancel'))}</button>
          <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-action="modal-confirm">${esc(confirmLabel)}</button>
        </div>
      </div>`;
    modalEl.classList.remove('hidden');
  }
  function closeModal() { modalEl.classList.add('hidden'); modalConfirm = null; }

  /* ---------------- Analytics ---------------- */
  function totals() {
    let c = 0, w = 0;
    Object.values(state.progress).forEach(p => { c += p.c || 0; w += p.w || 0; });
    return { answered: c + w, correct: c, accuracy: pct(c, c + w) };
  }
  function topicStats(id) {
    const ids = QUESTIONS.filter(q => q.topic === id).map(q => q.id);
    let c = 0, attempted = 0;
    ids.forEach(qid => {
      const p = state.progress[qid];
      if (p) { c += p.c || 0; attempted += (p.c || 0) + (p.w || 0); }
    });
    return { total: ids.length, attempted, correct: c, accuracy: pct(c, attempted), practiced: ids.filter(qid => state.progress[qid]).length };
  }
  function streakDays() {
    const days = new Set(state.sessions.map(s => String(s.date).slice(0, 10)));
    if (!days.size) return 0;
    const d = new Date();
    if (!days.has(dateKey(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (days.has(dateKey(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  /* ---------------- View state ---------------- */
  let view = 'home';
  let formulaTopic = 'numbers';
  let formulaMode = 'sheet';
  let archiveCount = 'all';
  let archiveMode = 'tests';
  let pdfDocId = PDF_DOCS[0].id;
  let pdfDocName = Object.keys(QUESTION_IMAGES).find(n => QUESTION_IMAGES[n].questions > 0) || '';
  const config = { topic: 'all', count: 10, difficulty: 'all', mode: 'practice', timer: true };
  let quiz = null;
  let lastResults = null;

  function navigate(v) {
    document.getElementById('mainNav').classList.remove('open');
    if (view === 'quiz' && quiz && !quiz.finished && v !== 'quiz') {
      showModal(ui('leave_title', 'Leave this test?'), ui('leave_text', 'Your current answers in this session will be discarded.'),
        ui('leave_btn', 'Leave test'), () => {
          stopTimer(); quiz = null; closeModal(); navigate(v);
        }, true);
      return;
    }
    view = v;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ============================================================
     VIEWS
     ============================================================ */

  function renderHome() {
    const t = totals();
    const mistakes = Object.keys(state.mistakes).length;
    const heroStats = `
      <div class="hero-stats">
        <div><strong>${ALL_QUESTIONS.length}</strong><span>${esc(ui('hero_stat_1', 'Practice questions'))}</span></div>
        <div><strong>${TOPICS.length}</strong><span>${esc(ui('hero_stat_2', 'CSCA topics'))}</span></div>
        <div><strong>${state.sessions.length}</strong><span>${esc(ui('hero_stat_3', 'Tests completed'))}</span></div>
      </div>`;

    const streak = streakDays();
    const statCards = [
      { icon: '✍️', label: ui('st_answered', 'Questions answered'), value: t.answered,
        sub: t.answered ? ui('sub_keep', 'Keep going!') : ui('sub_start', 'Start your first session') },
      { icon: '🎯', label: ui('st_accuracy', 'Overall accuracy'), value: t.accuracy + '%',
        sub: t.answered ? `${t.correct} ${esc(ui('sub_correct', 'correct answers'))}` : ui('sub_no_data', 'No data yet') },
      { icon: '🔥', label: ui('st_streak', 'Study streak'), value: streak + ' ' + (lang() === 'ru' ? (streak === 1 ? 'день' : (streak > 1 && streak < 5) ? 'дня' : 'дней') : 'day' + (streak === 1 ? '' : 's')),
        sub: ui('sub_days', 'Consecutive active days') },
      { icon: '⚠️', label: ui('st_mistakes', 'Mistakes to review'), value: mistakes,
        sub: mistakes ? ui('sub_review', 'Clear them to improve') : ui('sub_clear', 'Nothing pending — nice!') }
    ].map(s => `
      <div class="card stat-card">
        <div class="stat-top"><span class="stat-icon">${s.icon}</span></div>
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">${esc(s.label)}</div>
        <div class="stat-sub">${esc(s.sub)}</div>
      </div>`).join('');

    const attempted = TOPICS.map(tp => ({ tp, s: topicStats(tp.id) })).filter(x => x.s.attempted > 0);
    const weak = attempted.sort((a, b) => a.s.accuracy - b.s.accuracy).slice(0, 2);

    return `
      <section class="hero">
        <div class="hero-copy">
          <span class="eyebrow">🎓 China Scholastic Competency Assessment</span>
          <h1>${esc(ui('hero_title_1', 'Master CSCA'))}<br>${esc(ui('hero_title_2', 'Mathematics.'))}</h1>
          <p>${esc(ui('hero_desc', 'Practice exam-style questions, learn from detailed explanations, and track every topic. Everything you need to walk into the test with confidence.'))}</p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-lg" data-view="setup">${esc(ui('hero_btn_start', 'Start practicing →'))}</button>
            <button class="btn btn-ghost btn-lg" data-view="formulas">${esc(ui('hero_btn_formulas', 'Formula sheet'))}</button>
          </div>
          ${heroStats}
        </div>
        <div class="hero-art"><div class="formula-orbit"><span>ƒ(x)</span></div></div>
      </section>

      <div class="section-head"><div><h2>${esc(ui('progress_title', 'Your progress'))}</h2><p>${esc(ui('progress_desc', 'A quick look at where you stand'))}</p></div></div>
      <div class="stat-grid">${statCards}</div>

      <div class="section-head">
        <div><h2>${esc(ui('explore_title', 'Explore topics'))}</h2><p>${esc(ui('explore_desc', 'Choose an area and drill down into it'))}</p></div>
        <button class="btn btn-ghost btn-sm" data-view="topics">${esc(ui('view_all', 'View all →'))}</button>
      </div>
      <div class="topic-grid">${TOPICS.slice(0, 4).map(topicCard).join('')}</div>

      ${weak.length ? `
      <div class="section-head"><div><h2>${esc(ui('focus_title', 'Focus areas'))}</h2><p>${esc(ui('focus_desc', 'Topics where you lost the most points'))}</p></div></div>
      <div class="card panel" style="display:flex;gap:18px;flex-wrap:wrap;align-items:center;justify-content:space-between">
        <div>
          <strong>${weak.map(x => esc(tname(x.tp))).join(' & ')}</strong>
          <div class="muted small">${esc(ui('focus_text', 'Average accuracy {pct}% — a little extra practice here pays off.', { pct: Math.round(weak.reduce((a, x) => a + x.s.accuracy, 0) / weak.length) }))}</div>
        </div>
        <button class="btn btn-primary" data-action="practice-topic" data-id="${weak[0].tp.id}">${esc(ui('focus_btn', 'Practice {name} →', { name: tname(weak[0].tp) }))}</button>
      </div>` : ''}`;
  }

  function topicCard(tp) {
    const s = topicStats(tp.id);
    const progress = pct(s.practiced, s.total);
    return `
      <div class="card topic-card" style="--topic-color:${tp.color}">
        <span class="topic-icon">${tp.icon}</span>
        <h3>${esc(tname(tp))}</h3>
        <div class="cn">${esc(tp.cn)}</div>
        <div class="q-count">${esc(ui('questions_n', s.total + ' questions', { n: s.total }))} · ${s.attempted ? s.accuracy + '% ' + esc(ui('topic_accuracy', 'accuracy')) : esc(ui('topic_not_started', 'Not started'))}</div>
        <div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div>
        <div class="progress-label"><span>${s.practiced}/${s.total} ${esc(ui('topic_covered', 'covered'))}</span><span>${progress}%</span></div>
        <button class="btn btn-soft btn-sm topic-action" data-action="practice-topic" data-id="${tp.id}">${esc(ui('practice_topic', 'Practice this topic →'))}</button>
      </div>`;
  }

  function renderTopics() {
    return `
      <div class="section-head" style="margin-top:0">
        <div><h2>${esc(ui('topics_title', 'All topics'))}</h2><p>${esc(ui('topics_desc', 'Eight areas covered by the CSCA mathematics test'))}</p></div>
        <button class="btn btn-primary" data-view="setup">${esc(ui('mixed_practice', 'Mixed practice →'))}</button>
      </div>
      <div class="topic-grid">${TOPICS.map(topicCard).join('')}</div>
      <div class="tip-box" style="margin-top:22px"><strong>${esc(ui('explore_title', 'Explore topics'))}:</strong> ${esc(ui('exam_tip', 'CSCA maths questions are multiple choice and time-limited. Train both speed and accuracy — use exam mode with the timer on at least once a week.'))}</div>`;
  }

  function renderSetup() {
    const topicChoices = [{ id: 'all', name: null, icon: '🎯' }, ...TOPICS].map(tp => `
      <button class="choice ${config.topic === tp.id ? 'selected' : ''}" data-action="cfg" data-field="topic" data-value="${tp.id}">
        ${tp.icon ? tp.icon + ' ' : ''}${esc(tp.id === 'all' ? ui('all_topics', 'All topics') : tname(tp))}
      </button>`).join('');

    const counts = [5, 10, 20, 'all'].map(n => `
      <button class="choice ${config.count === n ? 'selected' : ''}" data-action="cfg" data-field="count" data-value="${n}">
        ${n === 'all' ? esc(ui('all_questions', 'All questions')) : esc(ui('questions_n', n + ' questions', { n }))}
      </button>`).join('');

    const diffs = ['all', 'easy', 'medium', 'hard'].map(d => `
      <button class="choice ${config.difficulty === d ? 'selected' : ''}" data-action="cfg" data-field="difficulty" data-value="${d}">
        ${d === 'all' ? esc(ui('mixed_diff', 'Mixed')) : esc(dlabel(d))}
      </button>`).join('');

    const modes = [['practice', '📚 ' + ui('mode_practice', 'Practice — instant feedback')], ['exam', '⏱️ ' + ui('mode_exam', 'Exam — submit at the end')]].map(([m, label]) => `
      <button class="choice ${config.mode === m ? 'selected' : ''}" data-action="cfg" data-field="mode" data-value="${m}" style="width:100%;text-align:left">${esc(label)}</button>`).join('');

    const pool = filteredIds();
    const est = Math.max(1, Math.ceil(Math.min(pool.length, config.count === 'all' ? pool.length : config.count) * (config.mode === 'exam' ? 2 : 1)));

    return `
      <div class="setup-grid">
        <div class="card panel">
          <h2>${esc(ui('setup_title', 'Set up your session'))}</h2>
          <p class="lead">${esc(ui('setup_desc', 'Tailor the test to what you want to work on.'))}</p>

          <div class="field">
            <span class="field-label">${esc(ui('f_topic', 'Topic'))}</span>
            <div class="choice-row">${topicChoices}</div>
          </div>

          <div class="field">
            <span class="field-label">${esc(ui('f_count', 'Number of questions'))}</span>
            <div class="choice-row">${counts}</div>
          </div>

          <div class="field">
            <span class="field-label">${esc(ui('f_difficulty', 'Difficulty'))}</span>
            <div class="choice-row">${diffs}</div>
          </div>

          <div class="field">
            <span class="field-label">${esc(ui('f_mode', 'Mode'))}</span>
            <div class="choice-row" style="flex-direction:column">${modes}</div>
          </div>

          <div class="toggle-row">
            <div class="toggle-info"><strong>${esc(ui('timer_title', 'Turn on the timer'))}</strong><span>${esc(config.mode === 'exam' ? ui('timer_2', '2 minutes per question') : ui('timer_1', '1 minute per question'))}</span></div>
            <label class="switch"><input type="checkbox" id="timerToggle" ${config.timer ? 'checked' : ''}><span class="slider"></span></label>
          </div>
        </div>

        <div class="card panel summary-box">
          <h3>${esc(ui('summary_title', 'Session summary'))}</h3>
          <div class="summary-line"><span>${esc(ui('f_topic', 'Topic'))}</span><strong>${esc(config.topic === 'all' ? ui('all_topics', 'All topics') : tname(TMAP[config.topic]))}</strong></div>
          <div class="summary-line"><span>${esc(ui('s_questions', 'Questions'))}</span><strong>${Math.min(pool.length, config.count === 'all' ? pool.length : config.count)}</strong></div>
          <div class="summary-line"><span>${esc(ui('s_difficulty', 'Difficulty'))}</span><strong>${config.difficulty === 'all' ? esc(ui('mixed_diff', 'Mixed')) : esc(dlabel(config.difficulty))}</strong></div>
          <div class="summary-line"><span>${esc(ui('s_mode', 'Mode'))}</span><strong>${config.mode === 'exam' ? esc(ui('s_exam', 'Exam')) : esc(ui('s_practice', 'Practice'))}</strong></div>
          <div class="summary-line"><span>${esc(ui('s_time', 'Time limit'))}</span><strong>${config.timer ? '~' + est + (lang() === 'ru' ? ' мин' : ' min') : esc(ui('off', 'Off'))}</strong></div>
          <button class="btn btn-primary btn-lg" data-action="start-quiz">${esc(ui('start_test', 'Start test →'))}</button>
          <div class="tip-box"><strong>${esc(ui('explore_title', 'Explore topics'))}:</strong> ${esc(ui('setup_tip', 'Tip: wrong answers are saved automatically so you can review them later.'))}</div>
        </div>
      </div>`;
  }

  function filteredIds() {
    const ids = QUESTIONS.filter(q =>
      (config.topic === 'all' || q.topic === config.topic) &&
      (config.difficulty === 'all' || q.difficulty === config.difficulty)
    ).map(q => q.id);
    const shuffled = shuffle(ids);
    return config.count === 'all' ? shuffled : shuffled.slice(0, config.count);
  }

  /* ---------------- Quiz ---------------- */
  function startQuiz(ids, mode, topicLabel, meta) {
    if (!ids.length) { toast(ui('toast_no_questions', 'No questions match those filters.')); return; }
    stopTimer();
    const perQuestion = mode === 'exam' ? 120 : 60;
    const isCrop = meta && meta.bank === 'crop';
    const seconds = isCrop ? 3600 : (config.timer ? ids.length * perQuestion : 0);
    quiz = {
      mode,
      meta: meta || null,
      topicLabel: topicLabel || ui('all_topics', 'All topics'),
      ids: isCrop ? ids.slice().sort((a, b) => qById(a).num - qById(b).num)
        : (meta && meta.ordered ? ids.slice() : shuffle(ids)),
      answers: {},
      current: 0,
      flagged: [],
      secondsLeft: seconds,
      totalSeconds: seconds,
      startedAt: Date.now(),
      finished: false
    };
    if (seconds) {
      quiz.interval = setInterval(() => {
        quiz.secondsLeft--;
        if (quiz.secondsLeft <= 0) { finishQuiz(true); return; }
        const pill = document.getElementById('timerPill');
        if (pill) {
          pill.textContent = '⏱ ' + fmtTime(quiz.secondsLeft);
          pill.classList.toggle('low', quiz.secondsLeft <= 30);
        }
      }, 1000);
    }
    view = 'quiz';
    render();
  }
  function stopTimer() { if (quiz && quiz.interval) clearInterval(quiz.interval); }

  function renderQuiz() {
    const q = tq(qById(quiz.ids[quiz.current]));
    const total = quiz.ids.length;
    const idx = quiz.current;
    const answered = Object.keys(quiz.answers).length;

    const header = `
      <div class="quiz-top">
        <button class="back-link" data-action="quit-quiz">← ${esc(ui('exit_test', 'Exit test'))}</button>
        <div class="quiz-progress-wrap">
          <div class="quiz-progress-meta"><span>${esc(quiz.topicLabel)}</span><span>${esc(ui('question_of', 'Question {i} of {n}', { i: idx + 1, n: total }))}</span></div>
          <div class="progress-track" style="margin:0"><div class="progress-fill" style="width:${pct(idx + 1, total)}%;--topic-color:var(--primary);background:var(--primary)"></div></div>
        </div>
        ${quiz.totalSeconds ? `<span class="timer-pill ${quiz.secondsLeft <= 30 ? 'low' : ''}" id="timerPill">⏱ ${fmtTime(quiz.secondsLeft)}</span>` : ''}
        <span class="tag ${quiz.mode === 'exam' ? 'medium' : 'easy'}">${quiz.mode === 'exam' ? esc(ui('exam_mode', 'EXAM MODE')) : esc(ui('practice_mode', 'PRACTICE MODE'))}</span>
      </div>`;

    const options = (q.options || ['', '', '', '']).map((opt, i) => {
      let cls = 'option';
      const chosen = quiz.answers[q.id] === i;
      if (quiz.mode === 'practice' && chosen) cls += i === q.answer ? ' correct' : ' wrong';
      else if (chosen) cls += ' selected';
      let status = '';
      if (quiz.mode === 'practice' && chosen) status = `<span class="opt-status">${i === q.answer ? '✓' : '✕'}</span>`;
      return `<button class="${cls}" data-action="answer" data-index="${i}" ${quiz.mode === 'practice' && chosen ? 'disabled' : ''}>
        <span class="letter">${'ABCD'[i]}</span><span>${esc(opt)}</span>${status}
      </button>`;
    }).join('');

    const feedback = (quiz.mode === 'practice' && quiz.answers[q.id] !== undefined) ? `
      <div class="feedback ${quiz.answers[q.id] === q.answer ? 'ok' : 'no'}">
        <div class="fb-title">${quiz.answers[q.id] === q.answer
          ? esc(ui('correct_title', '✓ Correct!'))
          : esc(ui('wrong_title', '✕ Not quite — the correct answer is {letter}', { letter: 'ABCD'[q.answer] }))}</div>
        <div>${q.image
          ? (q.answerImage ? `<a href="${q.answerImage}" target="_blank" rel="noopener">${esc(ui('answer_key', 'Answer key'))} ↗</a>` : '')
          : esc(expText(q))}</div>
      </div>` : '';

    const navGrid = quiz.ids.map((id, i) => {
      const cls = ['nav-num', quiz.answers[id] !== undefined ? 'answered' : '',
        i === quiz.current ? 'current' : '', quiz.flagged.includes(id) ? 'flagged' : ''].filter(Boolean).join(' ');
      return `<button class="${cls}" data-action="jump" data-index="${i}">${i + 1}</button>`;
    }).join('');

    const footer = quiz.mode === 'practice' ? `
      <div class="quiz-footer">
        <button class="flag-btn ${quiz.flagged.includes(q.id) ? 'flagged' : ''}" data-action="flag">${quiz.flagged.includes(q.id) ? esc(ui('flagged', '🚩 Flagged')) : esc(ui('flag_later', '🚩 Flag for later'))}</button>
        <button class="btn btn-primary" data-action="${idx === total - 1 ? 'submit-quiz' : 'next'}">${idx === total - 1 ? esc(ui('finish_test', 'Finish test ✓')) : esc(ui('next_q', 'Next question →'))}</button>
      </div>` : `
      <div class="quiz-footer">
        <div style="display:flex;gap:8px">
          <button class="flag-btn ${quiz.flagged.includes(q.id) ? 'flagged' : ''}" data-action="flag">${esc(ui('flag', '🚩 Flag'))}</button>
          <button class="btn btn-ghost btn-sm" data-action="prev" ${idx === 0 ? 'disabled' : ''}>${esc(ui('prev', '← Previous'))}</button>
        </div>
        <div style="display:flex;gap:8px">
          <button class="btn btn-ghost btn-sm" data-action="next" ${idx === total - 1 ? 'disabled' : ''}>${esc(ui('next', 'Next →'))}</button>
          <button class="btn btn-primary" data-action="submit-quiz">${esc(ui('submit_test', 'Submit test'))}</button>
        </div>
      </div>`;

    return `${header}
      <div class="quiz-layout">
        <div class="card question-card">
          <div class="question-meta">
            <span class="question-number">${esc(ui('question_label', 'QUESTION {i}/{n}', { i: idx + 1, n: total }))}</span>
            ${q.difficulty ? `<span class="tag ${DIFFICULTIES[q.difficulty].cls}">${esc(dlabel(q.difficulty))}</span>` : ''}
            ${q.topic && TMAP[q.topic] ? `<span class="tag" style="background:var(--bg-soft);color:var(--text-muted)">${esc(tname(TMAP[q.topic]))}</span>` : ''}
            ${q.source ? `<span class="tag" style="background:var(--bg-soft);color:var(--text-muted)">${esc(String(q.sourceName || q.source).slice(0, 26))}${q.num ? ' · #' + q.num : ''}</span>` : ''}
            <span class="muted small" style="margin-left:auto">${esc(ui('answered_count', '{n}/{total} answered', { n: answered, total }))}</span>
          </div>
          ${qImage(q) ? `<img class="question-image" src="${qImage(q)}" alt="Original question" loading="lazy">
          ${q.q ? `<details class="text-toggle"><summary>${esc(ui('show_text', 'Show question text'))}</summary><p class="question-text">${esc(q.q)}</p></details>` : ''}`
            : `<p class="question-text">${esc(q.q)}</p>`}
          <div class="options">${options}</div>
          ${feedback}
          ${footer}
        </div>
        <aside class="card navigator">
          <h3>${esc(ui('navigator_title', 'Question navigator'))}</h3>
          <p>${esc(ui('navigator_desc', 'Jump to any question'))}</p>
          <div class="nav-grid">${navGrid}</div>
          <div class="legend">
            <span><i style="background:var(--primary)"></i>${esc(ui('legend_current', 'Current'))}</span>
            <span><i style="background:var(--primary-soft)"></i>${esc(ui('legend_answered', 'Answered'))}</span>
            <span><i style="background:var(--warning)"></i>${esc(ui('legend_flagged', 'Flagged'))}</span>
          </div>
          <button class="btn btn-ghost btn-sm" style="width:100%;margin-top:16px" data-action="quit-quiz">${esc(ui('exit_test', 'Exit test'))}</button>
        </aside>
      </div>`;
  }

  function finishQuiz(auto) {
    if (!quiz || quiz.finished) return;
    stopTimer();
    quiz.finished = true;
    let correct = 0;
    const details = quiz.ids.map(id => {
      const ok = quiz.answers[id] === qById(id).answer;
      if (ok) correct++;
      const p = state.progress[id] || { c: 0, w: 0, last: null };
      if (ok) p.c = (p.c || 0) + 1; else p.w = (p.w || 0) + 1;
      p.last = new Date().toISOString();
      state.progress[id] = p;

      if (!ok) {
        const m = state.mistakes[id] || { misses: 0, last: null };
        m.misses = (m.misses || 0) + 1;
        m.last = new Date().toISOString();
        state.mistakes[id] = m;
      } else if (state.mistakes[id]) {
        delete state.mistakes[id];
      }
      return { id, ok, chosen: quiz.answers[id] };
    });

    const used = quiz.totalSeconds ? quiz.totalSeconds - quiz.secondsLeft : Math.round((Date.now() - quiz.startedAt) / 1000);
    let points = null;
    if (quiz.meta && quiz.meta.bank === 'crop') {
      points = 0;
      details.forEach(d => {
        const n = qById(d.id).num || 0;
        if (d.ok) points += n <= 40 ? 2 : 2.5;
      });
    }
    state.sessions.push({
      date: new Date().toISOString(), mode: quiz.mode, topic: quiz.topicLabel,
      total: quiz.ids.length, correct, seconds: Math.max(0, used), points
    });
    if (state.sessions.length > 60) state.sessions = state.sessions.slice(-60);
    save();

    lastResults = {
      mode: quiz.mode, topic: quiz.topicLabel, total: quiz.ids.length, correct,
      seconds: Math.max(0, used), details, auto, points
    };
    view = 'results';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderResults() {
    const r = lastResults;
    const missed = r.details.filter(d => !d.ok).map(d => d.id);
    const byTopic = TOPICS.map(tp => {
      const ids = r.details.filter(d => qById(d.id).topic === tp.id);
      if (!ids.length) return '';
      const c = ids.filter(d => d.ok).length;
      return `<div class="break-row">
        <span class="break-name">${tp.icon} ${esc(tname(tp))}</span>
        <span class="break-bar"><i style="width:${pct(c, ids.length)}%;background:${tp.color}"></i></span>
        <span class="break-val">${pct(c, ids.length)}%</span>
      </div>`;
    }).filter(Boolean).join('');

    const reviews = r.details.map(d => {
      const q = tq(qById(d.id));
      return `<div class="card review-item">
        <div class="review-head">
          <span class="res-badge ${d.ok ? 'ok' : 'no'}">${d.ok ? esc(ui('badge_correct', 'CORRECT')) : esc(ui('badge_incorrect', 'INCORRECT'))}</span>
          ${q.difficulty ? `<span class="tag ${DIFFICULTIES[q.difficulty].cls}">${esc(dlabel(q.difficulty))}</span>` : ''}
          ${q.topic && TMAP[q.topic] ? `<span class="muted small">${esc(tname(TMAP[q.topic]))}</span>` : ''}
        </div>
        ${qImage(q) ? `<img class="question-image" src="${qImage(q)}" alt="Original question" loading="lazy">` : ''}
        ${q.q ? `<div class="review-q">${esc(q.q)}</div>` : ''}
        ${q.options ? `<div class="review-options">${q.options.map((o, i) => {
          let cls = 'review-opt';
          if (i === q.answer) cls += ' ok';
          else if (i === d.chosen) cls += ' no';
          return `<div class="${cls}">${'ABCD'[i]}. ${esc(o)}${i === q.answer ? ' ✓' : ''}</div>`;
        }).join('')}</div>` : ''}
        <div class="review-exp"><strong>${qImage(q) ? esc(ui('correct_answer', 'Correct answer: {letter}', { letter: 'ABCD'[q.answer] })) : esc(ui('explanation', 'Explanation: '))}</strong>
          ${q.answerImage ? `<a href="${q.answerImage}" target="_blank" rel="noopener">${esc(ui('answer_key', 'Answer key'))} ↗</a>` : (!qImage(q) ? esc(expText(q)) : '')}</div>
      </div>`;
    }).join('');

    const score = pct(r.correct, r.total);
    const hasPoints = r.points !== null && r.points !== undefined;
    const ringPct = hasPoints ? Math.round(r.points) : score;
    const headline = ringPct >= 80 ? ui('res_excellent', 'Excellent work! 🎉') : ringPct >= 60 ? ui('res_good', 'Good progress 👍') : ui('res_keep', 'Keep practising 💪');

    return `
      ${r.auto ? `<div class="tip-box" style="margin-bottom:16px"><strong>${esc(ui('res_keep', 'Keep practising 💪'))}</strong> ${esc(ui('time_up', 'Time is up! Your test was submitted automatically.'))}</div>` : ''}
      <div class="card result-hero">
        <div class="score-ring" style="--pct:${ringPct}">
          <div class="score-inner"><div class="big">${hasPoints ? r.points : score + '%'}</div><div class="pct">${r.correct} / ${r.total}</div></div>
        </div>
        <h1>${esc(headline)}</h1>
        <p>${esc(r.topic)} · ${r.mode === 'exam' ? esc(ui('s_exam', 'Exam')) : esc(ui('s_practice', 'Practice'))}</p>
        <div class="result-metrics">
          <div><strong>${r.correct}</strong><span>${esc(ui('m_correct', 'Correct'))}</span></div>
          <div><strong>${r.total - r.correct}</strong><span>${esc(ui('m_incorrect', 'Incorrect'))}</span></div>
          ${hasPoints ? `<div><strong>${r.points} / 100</strong><span>${esc(ui('m_points', 'Points'))}</span></div>` : ''}
          <div><strong>${fmtTime(r.seconds)}</strong><span>${esc(ui('m_time', 'Time used'))}</span></div>
        </div>
        ${answerImage(qById(r.details[0].id)) ? `<div style="text-align:center;margin-top:14px"><a class="btn btn-ghost btn-sm" href="${answerImage(qById(r.details[0].id))}" target="_blank" rel="noopener">${esc(ui('answer_key', 'Answer key'))} ↗</a></div>` : ''}
        <div class="result-actions">
          ${missed.length ? `<button class="btn btn-primary" data-action="retry-missed">${esc(ui('retry_missed', 'Retry {n} missed →', { n: missed.length }))}</button>` : `<button class="btn btn-primary" data-view="setup">${esc(ui('new_session', 'New session →'))}</button>`}
          <button class="btn btn-ghost" data-action="practice-again">${esc(ui('same_settings', 'Same settings'))}</button>
          <button class="btn btn-ghost" data-view="home">${esc(ui('dashboard', 'Dashboard'))}</button>
        </div>
      </div>

      <div class="section-head"><div><h2>${esc(ui('breakdown_title', 'Topic breakdown'))}</h2><p>${esc(ui('breakdown_desc', 'How you performed across areas'))}</p></div></div>
      <div class="breakdown">${byTopic}</div>

      <div class="section-head"><div><h2>${esc(ui('review_title', 'Review every question'))}</h2><p>${esc(ui('review_desc', 'Correct answers and explanations'))}</p></div></div>
      ${reviews}`;
  }

  function renderMistakes() {
    const entries = Object.entries(state.mistakes).sort((a, b) => (b[1].misses || 0) - (a[1].misses || 0));
    if (!entries.length) {
      return `<div class="section-head" style="margin-top:0"><div><h2>${esc(ui('mistakes_title', 'Mistake review'))}</h2><p>${esc(ui('mistakes_desc', 'Your wrong answers are collected here'))}</p></div></div>
        <div class="card empty-state"><div class="big-icon">✨</div><h3>${esc(ui('no_mistakes_title', 'No mistakes saved'))}</h3>
        <p class="muted">${esc(ui('no_mistakes_text', "Every question you get wrong is stored here automatically. You're all clear for now!"))}</p>
        <button class="btn btn-primary" data-view="setup">${esc(ui('hero_btn_start', 'Start practicing →'))}</button></div>`;
    }
    const rows = entries.map(([id, m]) => {
      const q = qById(id);
      if (!q) return '';
      const simIds = similarFor(id).filter(sid => qById(sid));
      const simHtml = simIds.length ? `
        <div class="similar-block">
          <div class="similar-title">${esc(ui('similar_title', 'Similar questions'))}</div>
          <div class="similar-thumbs">${simIds.map(sid => `<img src="${qImage(qById(sid))}" alt="Similar question" loading="lazy">`).join('')}</div>
          <button class="btn btn-soft btn-sm" data-action="practice-similar" data-id="${id}">${esc(ui('practice_similar', 'Practice similar ({n}) →', { n: simIds.length }))}</button>
        </div>` : '';
      return `<div class="card mistake-item">
        <span class="m-icon">${m.misses}×</span>
        <div class="mistake-body">
          <div class="mistake-meta">
            ${q.difficulty ? `<span class="tag ${DIFFICULTIES[q.difficulty].cls}">${esc(dlabel(q.difficulty))}</span>` : ''}
            ${q.topic && TMAP[q.topic] ? `<span>${esc(tname(TMAP[q.topic]))}</span>` : ''}<span>${esc(ui('missed_times', 'Missed {n} times', { n: m.misses }))}</span>
            <span>${esc(ui('last', 'Last:'))} ${prettyDate(m.last)}</span>
          </div>
          ${qImage(q) ? `<img class="question-image" src="${qImage(q)}" alt="Original question" loading="lazy">` : ''}
          ${q.q ? `<div class="m-q">${esc(tq(q).q)}</div>` : ''}
          ${simHtml}
          <button class="btn btn-soft btn-sm" data-action="clear-mistake" data-id="${id}">${esc(ui('mastered', 'Mark as mastered ✓'))}</button>
        </div>
      </div>`;
    }).join('');

    return `
      <div class="section-head" style="margin-top:0">
        <div><h2>${esc(ui('mistakes_title', 'Mistake review'))}</h2><p>${esc(ui('revisit', '{n} questions to revisit', { n: entries.length }))}</p></div>
        <div style="display:flex;gap:8px">
          <button class="btn btn-primary" data-action="review-mistakes">${esc(ui('review_with_similar', 'Review all + similar →'))}</button>
          <button class="btn btn-danger btn-sm" data-action="clear-all-mistakes">${esc(ui('clear_list', 'Clear list'))}</button>
        </div>
      </div>
      <div class="tip-box" style="margin-bottom:18px"><strong>${esc(ui('mistakes_title', 'Mistake review'))}:</strong> ${esc(ui('how_it_works', 'How it works: answer a saved question correctly in any session and it is removed automatically.'))}</div>
      ${rows}`;
  }

  function renderStats() {
    const t = totals();
    const best = state.sessions.length ? Math.max(...state.sessions.map(s =>
      (s.points !== null && s.points !== undefined) ? Math.round(s.points) : pct(s.correct, s.total))) : 0;
    const days = new Set(state.sessions.map(s => String(s.date).slice(0, 10))).size;

    const cards = [
      { icon: '📝', value: t.answered, label: ui('total_answers', 'Total answers') },
      { icon: '🎯', value: t.accuracy + '%', label: ui('st_accuracy', 'Overall accuracy') },
      { icon: '🏆', value: best + '%', label: ui('best_score', 'Best test score') },
      { icon: '📅', value: days, label: ui('active_days', 'Active days') }
    ].map(c => `<div class="card stat-card"><span class="stat-icon">${c.icon}</span><div class="stat-value">${c.value}</div><div class="stat-label">${esc(c.label)}</div></div>`).join('');

    const bars = TOPICS.map(tp => {
      const s = topicStats(tp.id);
      return `<div class="hbar">
        <div class="hbar-top"><span>${tp.icon} ${esc(tname(tp))} <span class="faint">(${s.attempted})</span></span><strong>${s.attempted ? s.accuracy + '%' : '—'}</strong></div>
        <div class="hbar-track"><div class="hbar-fill" style="width:${s.accuracy}%;background:${tp.color}"></div></div>
      </div>`;
    }).join('');

    const diff = { easy: { c: 0, w: 0 }, medium: { c: 0, w: 0 }, hard: { c: 0, w: 0 } };
    Object.entries(state.progress).forEach(([id, p]) => {
      const d = qById(Number(id));
      if (!d) return;
      const key = d.difficulty && diff[d.difficulty] ? d.difficulty : 'medium';
      diff[key].c += p.c || 0;
      diff[key].w += p.w || 0;
    });
    const dc = diff.easy.c + diff.medium.c + diff.hard.c;
    const dw = diff.easy.w + diff.medium.w + diff.hard.w;
    const easyP = pct(dc + dw ? diff.easy.c + diff.easy.w : 0, dc + dw);
    const medP = pct(dc + dw ? diff.medium.c + diff.medium.w : 0, dc + dw);
    const donut = `<div class="donut" style="--easy:${easyP}%;--medium:${easyP + medP}%">
        <div class="donut-inner"><strong>${dc + dw}</strong><span>${esc(ui('answers_word', 'answers'))}</span></div></div>
      <div class="legend-list">
        ${['easy', 'medium', 'hard'].map(d => {
          const x = diff[d], n = x.c + x.w;
          return `<div><span><i style="display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:6px;background:var(--${d === 'easy' ? 'success' : d === 'medium' ? 'warning' : 'danger'})"></i>${esc(dlabel(d))}</span><strong>${n} · ${pct(x.c, n)}%</strong></div>`;
        }).join('')}
      </div>`;

    const sessions = state.sessions.slice().reverse().slice(0, 12).map(s => `
      <tr>
        <td>${prettyDate(s.date)}</td>
        <td><span class="pill">${esc(s.topic)}</span></td>
        <td>${s.mode === 'exam' ? esc(ui('s_exam', 'Exam')) : esc(ui('s_practice', 'Practice'))}</td>
        <td>${s.correct}/${s.total}${s.points !== null && s.points !== undefined ? ' · ' + s.points + ' / 100' : ' (' + pct(s.correct, s.total) + '%)'}</td>
        <td class="muted">${fmtTime(s.seconds)}</td>
      </tr>`).join('');

    return `
      <div class="section-head" style="margin-top:0"><div><h2>${esc(ui('stats_title', 'Your statistics'))}</h2><p>${esc(ui('stats_desc', "Every answer tells a story — here's yours"))}</p></div>
        <button class="btn btn-ghost btn-sm" data-action="reset-progress">${esc(ui('reset_progress', 'Reset progress'))}</button></div>
      <div class="stat-grid">${cards}</div>
      <div class="chart-grid" style="margin-top:18px">
        <div class="card chart-panel"><h3>${esc(ui('accuracy_topic', 'Accuracy by topic'))}</h3>${bars}</div>
        <div class="card chart-panel"><h3>${esc(ui('difficulty_mix', 'Difficulty mix'))}</h3><div class="donut-wrap">${donut}</div></div>
      </div>
      <div class="section-head"><div><h2>${esc(ui('recent_title', 'Recent sessions'))}</h2><p>${esc(ui('recent_desc', 'Last 12 tests'))}</p></div></div>
      <div class="card table-wrap">
        ${sessions ? `<table class="data-table"><thead><tr><th>${esc(ui('th_date', 'Date'))}</th><th>${esc(ui('th_topic', 'Topic'))}</th><th>${esc(ui('th_mode', 'Mode'))}</th><th>${esc(ui('th_result', 'Result'))}</th><th>${esc(ui('th_time', 'Time'))}</th></tr></thead><tbody>${sessions}</tbody></table>`
          : `<div class="empty-state"><p class="muted">${esc(ui('no_sessions', 'No sessions yet. Take a test to see your history here.'))}</p></div>`}
      </div>`;
  }

  function renderFormulas() {
    const modeTabs = `
      <div class="choice-row" style="margin-bottom:18px">
        <button class="choice ${formulaMode === 'sheet' ? 'selected' : ''}" data-action="formula-mode" data-mode="sheet">${esc(ui('formula_tab_sheet', 'Formula sheet'))}</button>
        <button class="choice ${formulaMode === 'archive' ? 'selected' : ''}" data-action="formula-mode" data-mode="archive">${esc(ui('formula_tab_archive', 'Archive (27 pages)'))}</button>
        <button class="choice ${formulaMode === 'test' ? 'selected' : ''}" data-action="formula-mode" data-mode="test">${esc(ui('formula_tab_test', 'Formula test'))}</button>
      </div>`;

    if (formulaMode === 'test') {
      return `
        <div class="section-head" style="margin-top:0"><div><h2>${esc(ui('formula_tab_test', 'Formula test'))}</h2><p>${esc(ui('formula_test_desc', '35 questions from your formula booklet. Each answer shows an explanation.'))}</p></div></div>
        ${modeTabs}
        <div class="card panel" style="text-align:center;padding:40px 20px">
          <div style="font-size:52px">🧮</div>
          <h3 style="margin:12px 0 6px">${esc(ui('formula_tab_test', 'Formula test'))}</h3>
          <p class="muted">${esc(ui('formula_test_desc', '35 questions from your formula booklet. Each answer shows an explanation.'))}</p>
          <button class="btn btn-primary btn-lg" data-action="start-formula-test">${esc(ui('formula_test_start', 'Start formula test →'))}</button>
        </div>`;
    }

    if (formulaMode === 'archive') {
      const quick = FORMULA_PAGES.map(p => `
        <button class="choice btn-sm" data-action="formula-jump" data-p="${p.p}">${p.p}. ${esc(lang() === 'ru' ? p.ru : p.en)}</button>`).join('');
      const pages = FORMULA_PAGES.map(p => `
        <div class="card formula-page-card" id="fpage-${p.p}">
          <div class="formula-page-head">
            <strong>${esc(lang() === 'ru' ? p.ru : p.en)}</strong>
            <span class="faint">${esc(ui('formula_page', 'Page {n}', { n: p.p }))}</span>
          </div>
          <img src="formulas/page-${String(p.p).padStart(2, '0')}.png" alt="${esc(p.en)}" onerror="this.onerror=null;this.src=this.src.split('?')[0]+'?retry=1'">
        </div>`).join('');
      return `
        <div class="section-head" style="margin-top:0"><div><h2>${esc(ui('formulas_title', 'Formula sheet'))}</h2><p>${esc(ui('formulas_desc', 'Key CSCA maths formulas with Chinese terms for bilingual study'))}</p></div></div>
        ${modeTabs}
        <div class="tip-box" style="margin-bottom:18px">${esc(ui('formula_archive_hint', 'All 27 pages from the formula PDF — formulas, tables and graphs in their original form.'))}
          <a href="pdf/${encodeURIComponent('формулы__7_.pdf')}" target="_blank" rel="noopener">${esc(ui('formula_open_pdf', 'Open source PDF ↗'))}</a></div>
        <div class="card panel" style="margin-bottom:16px">
          <input id="formulaSearch" class="search-input" type="search" placeholder="${esc(ui('formula_search', 'Search topics...'))}" autocomplete="off">
          <div class="choice-row" style="margin-top:12px">${quick}</div>
        </div>
        <div class="formula-page-grid">${pages}</div>`;
    }

    const tabs = TOPICS.map(tp => `
      <button class="formula-tab ${formulaTopic === tp.id ? 'active' : ''}" data-action="formula-tab" data-topic="${tp.id}" style="--topic-color:${tp.color}">${tp.icon} ${esc(tname(tp))}</button>`).join('');
    const list = FORMULAS[formulaTopic].map((f, i) => {
      const tr = lang() === 'ru' ? (I18N.ru.formulas[formulaTopic] || [])[i] : null;
      return `<div class="formula-card">
        <span class="f-term">${esc(tr ? tr.term : f.term)}</span><span class="f-cn">${esc(f.cn)}</span>
        <code class="f-formula">${esc(f.formula)}</code>
        <div class="f-note">${esc(tr ? tr.note : f.note)}</div>
      </div>`;
    }).join('');
    return `
      <div class="section-head" style="margin-top:0"><div><h2>${esc(ui('formulas_title', 'Formula sheet'))}</h2><p>${esc(ui('formulas_desc', 'Key CSCA maths formulas with Chinese terms for bilingual study'))}</p></div></div>
      ${modeTabs}
      <div class="card formula-panel">
        <div class="formula-tabs">${tabs}</div>
        <div class="formula-list">${list}</div>
      </div>`;
  }

  function renderArchive() {
    const modeTabs = `
      <div class="choice-row" style="margin-bottom:18px">
        <button class="choice ${archiveMode === 'tests' ? 'selected' : ''}" data-action="archive-mode" data-mode="tests">${esc(ui('archive_tab_tests', 'Tests'))}</button>
        <button class="choice ${archiveMode === 'pages' ? 'selected' : ''}" data-action="archive-mode" data-mode="pages">${esc(ui('archive_tab_pages', 'PDF pages'))}</button>
        <button class="choice ${archiveMode === 'crops' ? 'selected' : ''}" data-action="archive-mode" data-mode="crops">${esc(ui('archive_tab_crops', 'Question images'))}</button>
      </div>`;

    if (archiveMode === 'crops') {
      const names = Object.keys(QUESTION_IMAGES).filter(n => QUESTION_IMAGES[n].questions > 0);
      const selected = names.includes(pdfDocName) ? pdfDocName : names[0];
      const m = QUESTION_IMAGES[selected];
      const docButtons = names.map(n => `
        <button class="choice ${n === selected ? 'selected' : ''}" data-action="crop-doc" data-name="${esc(n)}" title="${esc(n)}">${esc(n.slice(0, 42))}</button>`).join('');
      const cards = Array.from({ length: m.questions }, (_, i) => `
        <div class="card formula-page-card">
          <div class="formula-page-head"><strong>${esc(ui('question_n', 'Question {n}', { n: i + 1 }))}</strong></div>
          <img src="question-crops/${m.dir}/q-${String(i + 1).padStart(3, '0')}.jpg" alt="Question ${i + 1}" loading="lazy">
        </div>`).join('');
      const key = m.answers ? `<div class="card panel" style="margin-top:18px"><h3>${esc(ui('answer_key', 'Answer key'))}</h3>
        <img style="max-width:100%;border:1px solid var(--border);border-radius:10px" src="question-crops/${m.dir}/answers.jpg" alt="Answer key" loading="lazy"></div>` : '';
      return `
        <div class="section-head" style="margin-top:0"><div><h2>${esc(ui('archive_title', 'Exam archive'))}</h2><p>${esc(ui('crops_hint', 'Every question and answer key cropped from the original PDFs.'))}</p></div></div>
        ${modeTabs}
        <div class="card panel" style="margin-bottom:16px">
          <strong>${esc(ui('archive_select_doc', 'Choose a file'))}</strong>
          <div class="choice-row" style="margin-top:12px">${docButtons}</div>
        </div>
        <div class="formula-page-grid">${cards}</div>${key}`;
    }

    if (archiveMode === 'pages') {
      const doc = PDF_DOCS.find(d => d.id === pdfDocId) || PDF_DOCS[0];
      const docButtons = PDF_DOCS.map(d => `
        <button class="choice ${d.id === doc.id ? 'selected' : ''}" data-action="pdf-doc" data-id="${d.id}" title="${esc(d.name)}">${esc(d.name.slice(0, 42))} · ${d.count}</button>`).join('');
      const pages = Array.from({ length: doc.count }, (_, i) => `
        <div class="card formula-page-card">
          <div class="formula-page-head"><strong>${esc(doc.name)}</strong><span class="faint">${esc(ui('archive_page', 'Page {n}', { n: i + 1 }))}</span></div>
          <img src="pdf-pages/${doc.id}/page-${String(i + 1).padStart(3, '0')}.jpg" alt="${esc(doc.name)} — ${i + 1}" loading="lazy">
        </div>`).join('');
      return `
        <div class="section-head" style="margin-top:0"><div><h2>${esc(ui('archive_title', 'Exam archive'))}</h2><p>${esc(ui('archive_pages_hint', 'All pages of every file, exactly as in the originals.'))}</p></div></div>
        ${modeTabs}
        <div class="card panel" style="margin-bottom:16px">
          <strong>${esc(ui('archive_select_doc', 'Choose a file'))}</strong>
          <div class="choice-row" style="margin-top:12px">${docButtons}</div>
        </div>
        <div class="formula-page-grid">${pages}</div>`;
    }

    const paperCards = CROP_SOURCES.map(s => `
      <div class="card topic-card" style="--topic-color:#6366f1">
        <span class="topic-icon">📝</span>
        <h3>${esc(s.name)}</h3>
        <div class="q-count">${esc(ui('questions_count', '{n} questions', { n: s.count }))}</div>
        <button class="btn btn-soft btn-sm topic-action" data-action="start-exam" data-bank="crop" data-source="${esc(s.name)}">${esc(ui('start_paper', 'Start test →'))}</button>
      </div>`).join('');

    const pdfLinks = PDF_DOCS.map(d => `<li><a href="pdf/${encodeURIComponent(d.name)}" target="_blank" rel="noopener">${esc(ui('open_pdf', 'Open PDF ↗'))} · ${esc(d.name)}</a></li>`).join('');

    return `
      <div class="section-head" style="margin-top:0"><div><h2>${esc(ui('archive_tests_title', 'Mock exams'))}</h2><p>${esc(ui('archive_tests_desc', 'Each file is a separate test. Questions go strictly in order.'))}</p></div></div>
      ${modeTabs}
      <div class="topic-grid">${paperCards}</div>

      <div class="section-head"><div><h2>${esc(ui('archive_pdf', 'Source PDF files'))}</h2><p>${esc(ui('archive_pdf_desc', 'All files from the CSCA folder on your desktop'))}</p></div></div>
      <div class="card panel"><ul style="columns:2;margin:0;padding-left:20px">${pdfLinks}</ul></div>`;
  }

  /* ---------------- Render dispatcher ---------------- */
  function render() {
    const isRu = lang() === 'ru';
    document.documentElement.setAttribute('data-theme', state.settings.theme || 'light');
    document.documentElement.setAttribute('lang', isRu ? 'ru' : 'en');
    document.title = isRu ? 'CSCA Math Prep — Практика, обучение, успех' : 'CSCA Math Prep — Practice, Learn, Succeed';

    const themeBtn = document.getElementById('themeBtn');
    themeBtn.textContent = state.settings.theme === 'dark' ? '☀️' : '🌙';
    themeBtn.title = ui('theme_title', 'Toggle dark mode');
    themeBtn.setAttribute('aria-label', ui('theme_title', 'Toggle dark mode'));

    const langBtn = document.getElementById('langBtn');
    langBtn.textContent = isRu ? 'EN' : 'RU';
    langBtn.title = ui('header_switch', 'Switch language');

    const menuBtn = document.getElementById('menuBtn');
    menuBtn.setAttribute('aria-label', ui('menu_label', 'Menu'));

    const navKeys = {
      home: ['nav_home', 'Home'], topics: ['nav_topics', 'Topics'], setup: ['nav_practice', 'Practice'],
      mistakes: ['nav_mistakes', 'Mistakes'], stats: ['nav_stats', 'Statistics'],
      formulas: ['nav_formulas', 'Formulas'], archive: ['nav_archive', 'Exam papers']
    };
    document.querySelectorAll('.main-nav button').forEach(b => {
      const [k, en] = navKeys[b.dataset.view] || [];
      if (b.dataset.view === 'mistakes' && b.firstChild) b.firstChild.textContent = ui(k, en) + ' ';
      else if (k) b.textContent = ui(k, en);
      b.classList.toggle('active', b.dataset.view === view);
    });

    const badge = document.getElementById('navBadge');
    const bm = Object.keys(state.mistakes).length;
    badge.textContent = bm;
    badge.classList.toggle('zero', bm === 0);

    const footer = document.querySelector('.site-footer .container');
    if (footer && footer.children.length >= 2) {
      footer.children[0].textContent = ui('footer_1', 'CSCA Math Prep · Built for international applicants to Chinese universities');
      footer.children[1].textContent = ui('footer_2', 'Your progress is saved automatically in this browser.');
    }

    const views = {
      home: renderHome, topics: renderTopics, setup: renderSetup, quiz: renderQuiz,
      results: renderResults, mistakes: renderMistakes, stats: renderStats,
      formulas: renderFormulas, archive: renderArchive
    };
    app.innerHTML = (views[view] || renderHome)();
  }

  /* ---------------- Events ---------------- */
  document.addEventListener('click', async e => {
    const el = e.target.closest('[data-view],[data-action]');
    if (!el) {
      if (e.target.id === 'modal') closeModal();
      return;
    }
    if (el.dataset.view) { navigate(el.dataset.view); return; }

    const a = el.dataset.action;
    switch (a) {
      case 'cfg': {
        const field = el.dataset.field;
        let v = el.dataset.value;
        if (field === 'count') v = v === 'all' ? 'all' : Number(v);
        config[field] = v;
        if (field === 'mode') config.timer = true;
        render();
        break;
      }
      case 'start-quiz': {
        startQuiz(filteredIds(), config.mode, config.topic === 'all' ? ui('all_topics', 'All topics') : tname(TMAP[config.topic]));
        break;
      }
      case 'practice-topic': {
        config.topic = el.dataset.id; config.count = 10;
        render(); navigate('setup');
        break;
      }
      case 'answer': {
        if (quiz && !quiz.finished) {
          quiz.answers[quiz.ids[quiz.current]] = Number(el.dataset.index);
          render();
        }
        break;
      }
      case 'next': {
        if (quiz && quiz.current < quiz.ids.length - 1) { quiz.current++; render(); }
        break;
      }
      case 'prev': {
        if (quiz && quiz.current > 0) { quiz.current--; render(); }
        break;
      }
      case 'jump': {
        if (quiz) { quiz.current = Number(el.dataset.index); render(); }
        break;
      }
      case 'flag': {
        if (!quiz) break;
        const id = quiz.ids[quiz.current];
        quiz.flagged = quiz.flagged.includes(id) ? quiz.flagged.filter(x => x !== id) : [...quiz.flagged, id];
        render();
        break;
      }
      case 'submit-quiz': {
        if (!quiz) break;
        if (quiz.mode === 'exam' && Object.keys(quiz.answers).length < quiz.ids.length) {
          showModal(ui('submit_title', 'Submit unfinished test?'),
            ui('submit_text', 'You have answered {a} of {n} questions. Unanswered ones count as incorrect.', { a: Object.keys(quiz.answers).length, n: quiz.ids.length }),
            ui('submit_btn', 'Submit anyway'), () => { closeModal(); finishQuiz(false); });
        } else finishQuiz(false);
        break;
      }
      case 'quit-quiz':
        showModal(ui('leave_title', 'Leave this test?'), ui('leave_text', 'Your current answers in this session will be discarded.'),
          ui('leave_btn', 'Leave test'), () => {
            stopTimer(); quiz = null; closeModal(); navigate('home');
          }, true);
        break;
      case 'retry-missed': {
        const ids = lastResults.details.filter(d => !d.ok).map(d => d.id);
        startQuiz(ids, 'practice', ui('label_missed_questions', 'Missed questions'), { bank: 'review', ordered: true, count: ids.length });
        break;
      }
      case 'review-mistakes': {
        const ids = [];
        Object.keys(state.mistakes).map(Number).filter(id => qById(id)).forEach(id => {
          if (!ids.includes(id)) ids.push(id);
          similarFor(id).forEach(sid => { if (qById(sid) && !ids.includes(sid) && ids.length < 60) ids.push(sid); });
        });
        startQuiz(ids, 'practice', ui('label_mistake_review', 'Mistake review'), { bank: 'review', ordered: true, count: ids.length });
        break;
      }
      case 'practice-similar': {
        const id = Number(el.dataset.id);
        const ids = [id].concat(similarFor(id).filter(sid => qById(sid)));
        startQuiz(ids, 'practice', ui('similar_title', 'Similar questions'), { bank: 'review', ordered: true, count: ids.length });
        break;
      }
      case 'practice-again': {
        if (quiz && quiz.meta) {
          const bank = quiz.meta.bank === 'crop' ? CROP_BANK : quiz.meta.bank === 'mock' ? MOCK_BANK : quiz.meta.bank === 'formula' ? FORMULA_TEST : EXAM_BANK;
          let ids = bank.filter(q => quiz.meta.source === 'all' || q.source === quiz.meta.source).map(q => q.id);
          if (quiz.meta.bank === 'crop') ids.sort((a, b) => qById(a).num - qById(b).num);
          else ids = shuffle(ids).slice(0, quiz.meta.count);
          startQuiz(ids, quiz.mode, quiz.topicLabel, quiz.meta);
        } else {
          startQuiz(filteredIds(), config.mode, config.topic === 'all' ? ui('all_topics', 'All topics') : tname(TMAP[config.topic]));
        }
        break;
      }
      case 'archive-mode':
        archiveMode = el.dataset.mode; render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'pdf-doc':
        pdfDocId = el.dataset.id; render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'crop-doc':
        pdfDocName = el.dataset.name; render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'formula-jump': {
        const card = document.getElementById('fpage-' + el.dataset.p);
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        break;
      }
      case 'archive-count': {
        const v = el.dataset.value;
        archiveCount = v === 'all' ? 'all' : Number(v);
        render();
        break;
      }
      case 'start-exam': {
        const kind = el.dataset.bank;
        const bank = kind === 'crop' ? CROP_BANK : kind === 'mock' ? MOCK_BANK : EXAM_BANK;
        const src = el.dataset.source;
        let ids = bank.filter(q => src === 'all' || q.source === src).map(q => q.id);
        if (kind === 'crop') ids.sort((a, b) => qById(a).num - qById(b).num);
        else { ids = shuffle(ids); if (archiveCount !== 'all') ids = ids.slice(0, archiveCount); }
        const name = (bank.find(q => q.source === src) || {}).sourceName || src;
        startQuiz(ids, 'practice', name, { bank: kind, source: src, count: ids.length });
        break;
      }
      case 'clear-mistake':
        delete state.mistakes[Number(el.dataset.id)];
        save(); render(); toast(ui('toast_mastered', 'Marked as mastered.'));
        break;
      case 'clear-all-mistakes':
        showModal(ui('clear_mistakes_title', 'Clear all mistakes?'), ui('clear_mistakes_text', 'This removes every saved wrong answer. Your statistics are not affected.'),
          ui('clear_btn', 'Clear all'), () => {
            state.mistakes = {}; save(); closeModal(); render(); toast(ui('toast_cleared', 'Mistake list cleared.'));
          }, true);
        break;
      case 'formula-tab':
        formulaTopic = el.dataset.topic; render();
        break;
      case 'formula-mode':
        formulaMode = el.dataset.mode; render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'start-formula-test': {
        const ids = FORMULA_TEST.map(q => q.id);
        startQuiz(ids, 'practice', ui('formula_tab_test', 'Formula test'), { bank: 'formula', ordered: true, count: ids.length });
        break;
      }
      case 'reset-progress':
        showModal(ui('reset_title', 'Reset all progress?'), ui('reset_text', 'This deletes your answers, mistakes and session history. This cannot be undone.'),
          ui('reset_btn', 'Reset everything'), () => {
            state = defaultState(); save(); closeModal(); navigate('home'); toast(ui('toast_reset', 'Progress reset.'));
          }, true);
        break;
      case 'modal-confirm': {
        const fn = modalConfirm; closeModal(); if (fn) fn();
        break;
      }
      case 'modal-cancel':
        closeModal();
        break;
    }
  });

  document.addEventListener('input', e => {
    if (e.target.id === 'formulaSearch') {
      const q = e.target.value.trim().toLowerCase();
      document.querySelectorAll('.formula-page-card').forEach(card => {
        card.style.display = !q || card.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    }
  });

  document.addEventListener('change', e => {
    if (e.target.id === 'timerToggle') {
      config.timer = e.target.checked;
      render();
    }
  });

  document.getElementById('themeBtn').addEventListener('click', () => {
    state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
    save(); render();
  });

  document.getElementById('langBtn').addEventListener('click', () => {
    state.settings.lang = lang() === 'ru' ? 'en' : 'ru';
    save(); render();
    toast(state.settings.lang === 'ru' ? 'Язык переключён на русский' : 'Language switched to English');
  });

  document.getElementById('menuBtn').addEventListener('click', () => {
    document.getElementById('mainNav').classList.toggle('open');
  });

  document.addEventListener('keydown', e => {
    if (view !== 'quiz' || !quiz || quiz.finished) return;
    if (e.key >= '1' && e.key <= '4') {
      const i = Number(e.key) - 1;
      if (!(quiz.mode === 'practice' && quiz.answers[quiz.ids[quiz.current]] !== undefined)) {
        quiz.answers[quiz.ids[quiz.current]] = i; render();
      }
    }
    if (e.key === 'ArrowRight') { const b = document.querySelector('[data-action="next"]'); if (b && !b.disabled) b.click(); }
    if (e.key === 'ArrowLeft') { const b = document.querySelector('[data-action="prev"]'); if (b && !b.disabled) b.click(); }
  });

  render();
})();
