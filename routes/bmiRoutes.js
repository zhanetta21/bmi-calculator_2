'use strict';

const express = require('express');
const bmiController = require('../controllers/bmiController');

const router = express.Router();

router.get('/', bmiController.showForm);
router.post('/calculate-bmi', bmiController.calculate);

module.exports = router;