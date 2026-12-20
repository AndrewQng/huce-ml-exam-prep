/**
 * Grading & number parsing utilities for HUCE LMS numerical and conceptual questions.
 * Accepts both '.' and ',' decimal separators, trims whitespace, and enforces per-question tolerance.
 */

export function parseUserNumber(raw) {
  if (raw === null || raw === undefined) return { ok: false, value: NaN };
  const cleaned = String(raw).trim().replace(/\s+/g, '').replace(/,/g, '.');
  if (cleaned === '') return { ok: false, value: NaN };
  // Allow optional leading +/- and standard decimal format
  if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(cleaned)) {
    return { ok: false, value: NaN };
  }
  const value = Number(cleaned);
  return { ok: Number.isFinite(value), value };
}

export function gradeQuestion(question, userAnswer) {
  if (question.type === 'mcq') {
    const answered = userAnswer !== null && userAnswer !== undefined && userAnswer !== '';
    const isCorrect = answered && Number(userAnswer) === Number(question.answerIndex);
    return {
      answered,
      isCorrect,
      score: isCorrect ? 1 : 0,
      expectedDisplay: question.options[question.answerIndex]
    };
  }

  // Numerical short-answer
  const parsed = parseUserNumber(userAnswer);
  if (!parsed.ok) {
    return {
      answered: String(userAnswer || '').trim() !== '',
      isCorrect: false,
      score: 0,
      parsedValue: NaN,
      expectedDisplay: formatExpectedNumber(question)
    };
  }

  const tol = typeof question.tolerance === 'number' ? question.tolerance : 0.001;
  const diff = Math.abs(parsed.value - Number(question.answer));
  const isCorrect = diff <= tol + 1e-12;

  return {
    answered: true,
    isCorrect,
    score: isCorrect ? 1 : 0,
    parsedValue: parsed.value,
    expectedDisplay: formatExpectedNumber(question)
  };
}

export function formatExpectedNumber(question) {
  if (question.answerDisplay) return question.answerDisplay;
  return String(question.answer);
}

export function roundTo(num, decimals) {
  const factor = Math.pow(10, decimals);
  return Math.round((num + Number.EPSILON) * factor) / factor;
}
