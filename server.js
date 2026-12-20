'use strict';

const app = require('./app');

const PORT = 3000;

const server = app.listen(PORT);

server.on('listening', () => {
  console.log(`BMI calculator running at http://localhost:${PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Stop the other process and try again.`);
  } else {
    console.error(err);
  }
  process.exit(1);
});