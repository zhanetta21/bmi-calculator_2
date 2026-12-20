'use strict';

const path = require('node:path');
const express = require('express');
const bmiRoutes = require('./routes/bmiRoutes');

const app = express();

// Middleware
app.use(express.json());                                   
app.use(express.static(path.join(__dirname, 'public')));   

// Routes
app.use('/', bmiRoutes);

// 404 — no route matched
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler (4 arguments = error-handling middleware)
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body must be valid JSON.' });
  }
  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ error: err.message });
  }

  console.error(err);
  return res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;