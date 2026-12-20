'use strict';

const form = document.getElementById('bmi-form');
const weightInput = document.getElementById('weight');
const heightInput = document.getElementById('height');
const submitBtn = document.getElementById('submit-btn');
const errorBox = document.getElementById('error');
const resultBox = document.getElementById('result');
const resultValue = document.getElementById('result-value');
const resultCategory = document.getElementById('result-category');

const CATEGORY_CLASS = {
  'Underweight': 'underweight',
  'Normal weight': 'normal',
  'Overweight': 'overweight',
  'Obese': 'obese',
};

// Empty field -> null, otherwise a number
function readNumber(input) {
  const raw = input.value.trim();
  return raw === '' ? null : Number(raw);
}

function showError(message) {
  resultBox.hidden = true;
  errorBox.textContent = message; // textContent, never innerHTML
  errorBox.hidden = false;
}

function showResult({ bmi, category }) {
  errorBox.hidden = true;
  resultValue.textContent = bmi.toFixed(2);
  resultCategory.textContent = category;
  resultBox.className = `result ${CATEGORY_CLASS[category] || ''}`;
  resultBox.hidden = false;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  submitBtn.disabled = true;

  try {
    const response = await fetch('/calculate-bmi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        weight: readNumber(weightInput),
        height: readNumber(heightInput),
      }),
    });

    const data = await response.json();

    if (response.ok) {
      showResult(data);
    } else {
      showError(data.error || 'Something went wrong.');
    }
  } catch (err) {
    showError('Could not reach the server. Please try again.');
  } finally {
    submitBtn.disabled = false;
  }
});