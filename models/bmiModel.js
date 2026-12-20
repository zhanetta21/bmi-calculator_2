'use strict';

// Plain decimal notation only
// Rejects things Number would silently accept such as "0x10" or "Infinity".
const DECIMAL_STRING = /^\s*[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?\s*$/;

function isMissing(value) {
  return (
    value === undefined ||
    value === null ||
    (typeof value === 'string' && value.trim() === '')
  );
}

// Accepts real numbers and numeric strings
function toNumber(value) {
  if (typeof value === 'number') return value;
  if (typeof value === 'string' && DECIMAL_STRING.test(value)) return Number(value);
  return NaN;
}

function isFinitePositive(n) {
  return Number.isFinite(n) && n > 0;
}

// Returns { ok: true, weight, height } or { ok: false, error }
function validateInput(input) {
  const { weight: rawWeight, height: rawHeight } = input || {};

  const missing = [];
  if (isMissing(rawWeight)) missing.push('Weight (kg)');
  if (isMissing(rawHeight)) missing.push('Height (m)');
  if (missing.length > 0) {
    return { ok: false, error: `${missing.join(' and ')} ${missing.length > 1 ? 'are' : 'is'} required.` };
  }

  const weight = toNumber(rawWeight);
  const height = toNumber(rawHeight);

  const problems = [];
  if (!isFinitePositive(weight)) problems.push('Weight must be a finite number greater than 0.');
  if (!isFinitePositive(height)) problems.push('Height must be a finite number greater than 0.');
  if (problems.length > 0) {
    return { ok: false, error: problems.join(' ') };
  }

  // Guard against overflow/underflow 
  const bmi = weight / (height * height);
  if (!isFinitePositive(bmi)) {
    return { ok: false, error: 'These values are outside the range that can be calculated.' };
  }

  return { ok: true, weight, height };
}

// BMI = weight (kg) / height² (m²)
function calculateBmi(weightKg, heightM) {
  return weightKg / (heightM * heightM);
}

// Category 
function getCategory(bmi) {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal weight';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

function roundToTwoDecimals(value) {
  return Number(value.toFixed(2));
}

module.exports = { validateInput, calculateBmi, getCategory, roundToTwoDecimals };