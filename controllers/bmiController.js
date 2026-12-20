'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const bmiModel = require('../models/bmiModel');

const INDEX_PATH = path.join(__dirname, '..', 'views', 'index.html');

// GET 
async function showForm(req, res, next) {
  try {
    const html = await fs.readFile(INDEX_PATH, 'utf8');
    res.status(200).type('html').send(html);
  } catch (err) {
    next(err); // goes to the error middleware in app.js (-> 500)
  }
}

// POST /calculate-bmi
function calculate(req, res) {
  const validation = bmiModel.validateInput(req.body);

  if (!validation.ok) {
    return res.status(400).json({ error: validation.error });
  }

  const bmi = bmiModel.calculateBmi(validation.weight, validation.height);

  return res.status(200).json({
    bmi: bmiModel.roundToTwoDecimals(bmi),
    category: bmiModel.getCategory(bmi), // unrounded value on purpose
  });
}

module.exports = { showForm, calculate };