const express = require('express');
const client = require('prom-client');
const { calculateRemainingStock } = require('./stock');

const app = express();

// Prometheus default metrics registry (Q3b)
const register = new client.Registry();
client.collectDefaultMetrics({ register });

app.use(express.json());

// Handle malformed JSON request bodies with HTTP 400
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }
  return next(err);
});

// Q1(a): Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Inventory API is running'
  });
});

// Q1(b): Stock calculation endpoint
app.post('/stock', (req, res) => {
  const { quantity, sold } = req.body || {};

  try {
    const remaining = calculateRemainingStock(quantity, sold);
    return res.status(200).json({ quantity, sold, remaining });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

// Q3(b): Prometheus metrics endpoint
app.get('/metrics', async (req, res) => {
  try {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
  } catch (err) {
    res.status(500).end(err.message);
  }
});

module.exports = app;
