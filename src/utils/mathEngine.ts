import { AngleMode } from '../types';

/**
 * Robust Mathematical Engine for Scientific Calculator
 * Supports trigonometry (DEG/RAD), inverses, roots, powers, logs, factorials, modulo, constants, and implicit multiplication.
 */

// Helper to calculate factorial of non-negative integer or float using gamma approx
export function factorial(n: number): number {
  if (n < 0) throw new Error('Math Error: Factorial of negative number');
  if (n > 170) throw new Error('Math Error: Overflow (> 170!)');
  if (!Number.isInteger(n)) {
    // Lanczos approximation for Gamma(n+1)
    return gamma(n + 1);
  }
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

function gamma(z: number): number {
  const g = 7;
  const p = [
    0.99999999999980993,
    676.5203681218851,
    -1259.1392167224028,
    771.32342877765313,
    -176.61502916214059,
    12.507343278686905,
    -0.138571095836526,
    9.9843695780195716e-6,
    1.5056327351493116e-7,
  ];
  if (z < 0.5) {
    return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
  }
  z -= 1;
  let x = p[0];
  for (let i = 1; i < g + 2; i++) {
    x += p[i] / (z + i);
  }
  const t = z + g + 0.5;
  return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
}

// Clean floating point artifacts (e.g. 0.49999999999999994 -> 0.5)
export function formatResult(val: number): string {
  if (Number.isNaN(val)) return 'Math Error';
  if (!Number.isFinite(val)) {
    return val > 0 ? 'Infinity' : '-Infinity';
  }

  // Handle tiny numbers close to 0
  if (Math.abs(val) < 1e-14 && Math.abs(val) > 0) {
    return '0';
  }

  // Round floating point precision noise
  const precision = 12;
  const rounded = parseFloat(val.toPrecision(precision));

  // If exponential notation is warranted
  if (Math.abs(rounded) >= 1e14 || (Math.abs(rounded) < 1e-7 && rounded !== 0)) {
    return rounded.toExponential(6).replace('e+', 'e');
  }

  // Format standard float cleanly
  const str = rounded.toString();
  return str;
}

// Clean trigonometric functions for DEG mode to ensure exact values
function trigDeg(func: (rad: number) => number, deg: number): number {
  const normalized = ((deg % 360) + 360) % 360;
  if (func === Math.sin) {
    if (normalized === 0 || normalized === 180 || normalized === 360) return 0;
    if (normalized === 90) return 1;
    if (normalized === 270) return -1;
    if (normalized === 30 || normalized === 150) return 0.5;
    if (normalized === 210 || normalized === 330) return -0.5;
  } else if (func === Math.cos) {
    if (normalized === 90 || normalized === 270) return 0;
    if (normalized === 0 || normalized === 360) return 1;
    if (normalized === 180) return -1;
    if (normalized === 60 || normalized === 300) return 0.5;
    if (normalized === 120 || normalized === 240) return -0.5;
  } else if (func === Math.tan) {
    if (normalized === 90 || normalized === 270) {
      throw new Error('Math Error: Tan is undefined at 90° and 270°');
    }
    if (normalized === 0 || normalized === 180 || normalized === 360) return 0;
    if (normalized === 45 || normalized === 225) return 1;
    if (normalized === 135 || normalized === 315) return -1;
  }
  return func((deg * Math.PI) / 180);
}

// Inverse trig deg
function invTrigDeg(func: (v: number) => number, val: number): number {
  const rad = func(val);
  return (rad * 180) / Math.PI;
}

/**
 * Tokenize mathematical expression into recognizable tokens
 */
export function sanitizeExpression(raw: string): string {
  let expr = raw;
  // Replace unicode symbols with standard equivalents
  expr = expr.replace(/×/g, '*');
  expr = expr.replace(/÷/g, '/');
  expr = expr.replace(/−/g, '-');
  expr = expr.replace(/π/g, ' PI ');
  expr = expr.replace(/θ/g, ' THETA ');
  expr = expr.replace(/sin⁻¹/g, ' asin ');
  expr = expr.replace(/cos⁻¹/g, ' acos ');
  expr = expr.replace(/tan⁻¹/g, ' atan ');
  expr = expr.replace(/asin/g, ' asin ');
  expr = expr.replace(/acos/g, ' acos ');
  expr = expr.replace(/atan/g, ' atan ');
  expr = expr.replace(/sin/g, ' sin ');
  expr = expr.replace(/cos/g, ' cos ');
  expr = expr.replace(/tan/g, ' tan ');
  expr = expr.replace(/cot/g, ' cot ');
  expr = expr.replace(/sec/g, ' sec ');
  expr = expr.replace(/csc/g, ' csc ');
  expr = expr.replace(/log/g, ' log ');
  expr = expr.replace(/ln/g, ' ln ');
  expr = expr.replace(/abs/g, ' abs ');
  expr = expr.replace(/EXP/g, ' * 10 ^ ');
  expr = expr.replace(/MOD/g, ' % ');
  expr = expr.replace(/mod/g, ' % ');
  expr = expr.replace(/√/g, ' sqrt ');
  expr = expr.replace(/∛/g, ' cbrt ');
  expr = expr.replace(/sqrt/g, ' sqrt ');
  expr = expr.replace(/cbrt/g, ' cbrt ');
  expr = expr.replace(/!/g, ' ! ');

  return expr;
}

/**
 * AST Tokenizer & Parser
 */
interface Token {
  type: 'NUMBER' | 'OP' | 'FUNC' | 'LPAREN' | 'RPAREN' | 'POSTFIX';
  value: string;
}

export function tokenize(expr: string): Token[] {
  const sanitized = sanitizeExpression(expr);
  const regex = /\s*([0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?|PI|THETA|E|asin|acos|atan|sin|cos|tan|cot|sec|csc|log|ln|abs|sqrt|cbrt|\+|\-|\*|\/|\^|%|!|\(|\))\s*/g;
  
  const tokens: Token[] = [];
  let match: RegExpExecArray | null;
  let lastIndex = 0;

  while ((match = regex.exec(sanitized)) !== null) {
    // Check for unknown characters in between
    const skipped = sanitized.substring(lastIndex, match.index).trim();
    if (skipped.length > 0 && skipped !== 'e') {
      // Check if standalone 'e' (Math.E)
      if (skipped === 'e' || skipped === 'E') {
        tokens.push({ type: 'NUMBER', value: Math.E.toString() });
      } else {
        throw new Error(`Invalid token: "${skipped}"`);
      }
    }

    const val = match[1];
    lastIndex = regex.lastIndex;

    if (/^[0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?$/.test(val)) {
      tokens.push({ type: 'NUMBER', value: val });
    } else if (val === 'PI') {
      tokens.push({ type: 'NUMBER', value: Math.PI.toString() });
    } else if (val === 'E') {
      tokens.push({ type: 'NUMBER', value: Math.E.toString() });
    } else if (val === 'THETA') {
      // theta constant default π/4 (45°) or 45 in DEG mode handled dynamically
      tokens.push({ type: 'NUMBER', value: (Math.PI / 4).toString() });
    } else if (['sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'asin', 'acos', 'atan', 'log', 'ln', 'abs', 'sqrt', 'cbrt'].includes(val)) {
      tokens.push({ type: 'FUNC', value: val });
    } else if (val === '!') {
      tokens.push({ type: 'POSTFIX', value: '!' });
    } else if (val === '(') {
      tokens.push({ type: 'LPAREN', value: '(' });
    } else if (val === ')') {
      tokens.push({ type: 'RPAREN', value: ')' });
    } else if (['+', '-', '*', '/', '^', '%'].includes(val)) {
      tokens.push({ type: 'OP', value: val });
    }
  }

  const trailing = sanitized.substring(lastIndex).trim();
  if (trailing.length > 0) {
    if (trailing === 'e' || trailing === 'E') {
      tokens.push({ type: 'NUMBER', value: Math.E.toString() });
    } else {
      throw new Error(`Invalid token: "${trailing}"`);
    }
  }

  // Insert implicit multiplication:
  // e.g. NUMBER ( or NUMBER FUNC or ) NUMBER or ) ( or NUMBER PI or POSTFIX NUMBER
  const enriched: Token[] = [];
  for (let i = 0; i < tokens.length; i++) {
    const curr = tokens[i];
    const prev = tokens[i - 1];

    if (prev) {
      const isPrevVal = prev.type === 'NUMBER' || prev.type === 'RPAREN' || prev.type === 'POSTFIX';
      const isCurrVal = curr.type === 'NUMBER' || curr.type === 'FUNC' || curr.type === 'LPAREN';
      if (isPrevVal && isCurrVal) {
        enriched.push({ type: 'OP', value: '*' });
      }
    }
    enriched.push(curr);
  }

  return enriched;
}

/**
 * Parser using recursive descent for exact operator precedence
 */
class ExpressionParser {
  private tokens: Token[];
  private pos = 0;
  private angleMode: AngleMode;

  constructor(tokens: Token[], angleMode: AngleMode) {
    this.tokens = tokens;
    this.angleMode = angleMode;
  }

  private peek(): Token | undefined {
    return this.tokens[this.pos];
  }

  private consume(): Token {
    const t = this.tokens[this.pos];
    this.pos++;
    return t;
  }

  public parse(): number {
    if (this.tokens.length === 0) return 0;
    const res = this.parseExpression();
    if (this.pos < this.tokens.length) {
      throw new Error('Invalid expression: unexpected syntax');
    }
    return res;
  }

  // Expression: Addition / Subtraction
  private parseExpression(): number {
    let left = this.parseTerm();

    while (this.peek() && this.peek()!.type === 'OP' && (this.peek()!.value === '+' || this.peek()!.value === '-')) {
      const op = this.consume().value;
      const right = this.parseTerm();
      if (op === '+') left += right;
      else left -= right;
    }
    return left;
  }

  // Term: Multiplication / Division / Modulo
  private parseTerm(): number {
    let left = this.parsePower();

    while (this.peek() && this.peek()!.type === 'OP' && (this.peek()!.value === '*' || this.peek()!.value === '/' || this.peek()!.value === '%')) {
      const op = this.consume().value;
      const right = this.parsePower();
      if (op === '*') {
        left *= right;
      } else if (op === '/') {
        if (right === 0) throw new Error('Cannot divide by zero');
        left /= right;
      } else if (op === '%') {
        if (right === 0) throw new Error('Cannot divide by zero');
        left %= right;
      }
    }
    return left;
  }

  // Power: ^ (Right-associative)
  private parsePower(): number {
    let left = this.parseUnary();

    if (this.peek() && this.peek()!.type === 'OP' && this.peek()!.value === '^') {
      this.consume();
      const right = this.parsePower(); // right-associative
      if (left < 0 && !Number.isInteger(right)) {
        throw new Error('Math Error: Negative base with fractional exponent');
      }
      left = Math.pow(left, right);
    }
    return left;
  }

  // Unary operators: +, -
  private parseUnary(): number {
    if (this.peek() && this.peek()!.type === 'OP' && (this.peek()!.value === '+' || this.peek()!.value === '-')) {
      const op = this.consume().value;
      const val = this.parseUnary();
      return op === '-' ? -val : val;
    }
    return this.parsePostfix();
  }

  // Postfix operators: !
  private parsePostfix(): number {
    let val = this.parsePrimary();

    while (this.peek() && this.peek()!.type === 'POSTFIX' && this.peek()!.value === '!') {
      this.consume();
      val = factorial(val);
    }
    return val;
  }

  // Primary: Number, ( Expression ), Functions
  private parsePrimary(): number {
    const token = this.peek();
    if (!token) throw new Error('Invalid expression: unexpected end of input');

    if (token.type === 'NUMBER') {
      this.consume();
      return parseFloat(token.value);
    }

    if (token.type === 'LPAREN') {
      this.consume();
      const val = this.parseExpression();
      const closeToken = this.peek();
      if (!closeToken || closeToken.type !== 'RPAREN') {
        throw new Error('Invalid expression: Unmatched opening parenthesis');
      }
      this.consume();
      return val;
    }

    if (token.type === 'FUNC') {
      const funcName = this.consume().value;
      // Next could be ( expr ) or unary
      let arg: number;
      if (this.peek() && this.peek()!.type === 'LPAREN') {
        this.consume();
        arg = this.parseExpression();
        const closeToken = this.peek();
        if (!closeToken || closeToken.type !== 'RPAREN') {
          throw new Error(`Invalid expression: Missing closing parenthesis for ${funcName}`);
        }
        this.consume();
      } else {
        arg = this.parseUnary();
      }

      return this.evaluateFunction(funcName, arg);
    }

    throw new Error(`Invalid expression near: "${token.value}"`);
  }

  private evaluateFunction(func: string, arg: number): number {
    switch (func) {
      case 'sin':
        return this.angleMode === 'DEG' ? trigDeg(Math.sin, arg) : Math.sin(arg);
      case 'cos':
        return this.angleMode === 'DEG' ? trigDeg(Math.cos, arg) : Math.cos(arg);
      case 'tan':
        return this.angleMode === 'DEG' ? trigDeg(Math.tan, arg) : Math.tan(arg);
      case 'cot': {
        const tanVal = this.angleMode === 'DEG' ? trigDeg(Math.tan, arg) : Math.tan(arg);
        if (Math.abs(tanVal) < 1e-15) throw new Error('Math Error: Cotangent undefined');
        return 1 / tanVal;
      }
      case 'sec': {
        const cosVal = this.angleMode === 'DEG' ? trigDeg(Math.cos, arg) : Math.cos(arg);
        if (Math.abs(cosVal) < 1e-15) throw new Error('Math Error: Secant undefined');
        return 1 / cosVal;
      }
      case 'csc': {
        const sinVal = this.angleMode === 'DEG' ? trigDeg(Math.sin, arg) : Math.sin(arg);
        if (Math.abs(sinVal) < 1e-15) throw new Error('Math Error: Cosecant undefined');
        return 1 / sinVal;
      }
      case 'asin': {
        if (arg < -1 || arg > 1) throw new Error('Math Error: asin domain is [-1, 1]');
        return this.angleMode === 'DEG' ? invTrigDeg(Math.asin, arg) : Math.asin(arg);
      }
      case 'acos': {
        if (arg < -1 || arg > 1) throw new Error('Math Error: acos domain is [-1, 1]');
        return this.angleMode === 'DEG' ? invTrigDeg(Math.acos, arg) : Math.acos(arg);
      }
      case 'atan':
        return this.angleMode === 'DEG' ? invTrigDeg(Math.atan, arg) : Math.atan(arg);
      case 'sqrt':
        if (arg < 0) throw new Error('Math Error: Square root of negative number');
        return Math.sqrt(arg);
      case 'cbrt':
        return Math.cbrt(arg);
      case 'log':
        if (arg <= 0) throw new Error('Math Error: Logarithm domain is > 0');
        return Math.log10(arg);
      case 'ln':
        if (arg <= 0) throw new Error('Math Error: Natural log domain is > 0');
        return Math.log(arg);
      case 'abs':
        return Math.abs(arg);
      default:
        throw new Error(`Unknown function: ${func}`);
    }
  }
}

/**
 * Main evaluation entry point
 */
export function evaluateExpression(
  expression: string,
  angleMode: AngleMode = 'DEG'
): { result: string; error?: string } {
  const trimmed = expression.trim();
  if (!trimmed) {
    return { result: '0' };
  }

  try {
    const tokens = tokenize(trimmed);
    if (tokens.length === 0) return { result: '0' };

    const parser = new ExpressionParser(tokens, angleMode);
    const value = parser.parse();
    const formatted = formatResult(value);
    return { result: formatted };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Invalid expression';
    return {
      result: message.startsWith('Cannot') || message.startsWith('Math Error') ? message : 'Invalid expression',
      error: message,
    };
  }
}

/**
 * Evaluates live preview if valid, otherwise returns empty or previous valid state
 */
export function getLivePreview(expression: string, angleMode: AngleMode): string | null {
  const trimmed = expression.trim();
  if (!trimmed || trimmed === '0') return null;

  // Auto-close missing trailing parentheses for live preview
  let autoClosed = trimmed;
  let openCount = 0;
  for (const char of autoClosed) {
    if (char === '(') openCount++;
    if (char === ')') openCount--;
  }
  if (openCount > 0) {
    autoClosed += ')'.repeat(openCount);
  }

  // Avoid live evaluating dangling operators
  if (/[+\-×*÷/^]$/.test(trimmed)) return null;

  try {
    const { result, error } = evaluateExpression(autoClosed, angleMode);
    if (!error && result !== 'Invalid expression' && !result.includes('Error')) {
      return result;
    }
    return null;
  } catch {
    return null;
  }
}
