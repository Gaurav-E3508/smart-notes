/**
 * Safely evaluates mathematical expressions
 * Supports: +, -, *, /, ^, (), decimals, negative numbers
 * @param {string} expression - The math expression to evaluate
 * @returns {number|null} The result or null if invalid
 */
export function evaluateMath(expression) {
  try {
    // Remove whitespace
    const cleaned = expression.trim().replace(/\s+/g, '');
    
    // Validate: only allow numbers, operators, parentheses, and decimal points
    const validPattern = /^[-+*\/().\d^]+$/;
    if (!validPattern.test(cleaned)) {
      console.log('❌ Invalid characters in expression:', cleaned);
      return null;
    }

    // Check for empty expression
    if (!cleaned || cleaned.length === 0) {
      console.log('❌ Empty expression');
      return null;
    }

    // Replace ^ with ** for exponentiation
    const normalized = cleaned.replace(/\^/g, '**');

    // Check for dangerous patterns
    const dangerousPatterns = [
      /\*\*\s*\*\*/,  // Multiple ** in a row
      /[\+\-\*\/]{3,}/,  // Three or more operators in a row
    ];

    for (const pattern of dangerousPatterns) {
      if (pattern.test(normalized)) {
        console.log('❌ Dangerous pattern detected:', normalized);
        return null;
      }
    }

    console.log('🧮 Evaluating:', normalized);

    // Evaluate using Function constructor (safer than eval)
    const result = new Function(`'use strict'; return (${normalized})`)();

    // Validate result
    if (typeof result !== 'number' || !isFinite(result)) {
      console.log('❌ Invalid result:', result);
      return null;
    }

    // Round to reasonable precision (avoid floating point issues)
    const rounded = Math.round(result * 1000000) / 1000000;
    
    console.log('✅ Result:', rounded);
    return rounded;

  } catch (error) {
    console.error('❌ Math evaluation error:', error.message);
    return null;
  }
}

/**
 * Check if a string contains a math expression with equals sign
 * @param {string} text - The text to check
 * @returns {boolean}
 */
export function isMathExpression(text) {
  if (!text || typeof text !== 'string') return false;
  
  // Must contain = at the end (with optional spaces)
  const hasEquals = /=\s*$/.test(text.trim());
  if (!hasEquals) return false;

  // Get the part before =
  const expression = text.split('=')[0].trim();
  
  // Must contain at least one number and one operator
  const hasNumber = /\d/.test(expression);
  const hasOperator = /[+\-*\/^]/.test(expression);
  
  return hasNumber && hasOperator;
}

/**
 * Format the result with the expression
 * @param {string} expression - The original expression
 * @param {number} result - The calculated result
 * @returns {string}
 */
export function formatMathResult(expression, result) {
  return `${expression} = ${result}`;
}